import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

// Role-based route mapping
const roleRoutes: Record<string, string[]> = {
  admin: ['/admin'],
  client: ['/client'],
  driver: ['/employee/driver'],
  manufacturer: ['/employee/manufacturer'],
  sales: ['/employee/sales'],
};

type UserRole = keyof typeof roleRoutes;

// Public routes that don't require authentication
const publicRoutes = ['/auth', '/track-order'];

// Get JWT secret from environment
function getJwtSecret(): Uint8Array | null {
  const secret =
    process.env.SUPABASE_JWT_SECRET || process.env.NEXT_PUBLIC_JWT_SECRET;
  if (!secret) {
    console.warn(
      '[Middleware] SUPABASE_JWT_SECRET not found - token verification will fail'
    );
    return null;
  }
  return new TextEncoder().encode(secret);
}

// Verify JWT token and extract payload
async function verifyToken(
  token: string
): Promise<{ id: string; userRole: UserRole } | null> {
  try {
    const secret = getJwtSecret();
    if (!secret) {
      console.error('[Middleware] Cannot verify token - JWT secret missing');
      return null;
    }
    const { payload } = await jwtVerify(token, secret);

    if (!payload.id || !payload.userRole) {
      return null;
    }

    // Validate role is one of the expected types
    const validRoles: UserRole[] = [
      'admin',
      'client',
      'driver',
      'manufacturer',
      'sales',
    ];
    if (!validRoles.includes(payload.userRole as UserRole)) {
      return null;
    }

    return {
      id: payload.id as string,
      userRole: payload.userRole as UserRole,
    };
  } catch (error) {
    console.error('[Middleware] Token verification error:', error);
    return null;
  }
}

// Check if path matches any role-based route
function isRoleRoute(path: string): { role: UserRole | null; route: string } {
  for (const [role, routes] of Object.entries(roleRoutes)) {
    for (const route of routes) {
      if (path.startsWith(route)) {
        return { role: role as UserRole, route };
      }
    }
  }
  return { role: null, route: '' };
}

// Check if path is public
function isPublicRoute(path: string): boolean {
  return publicRoutes.some((route) => path === route || path.startsWith(route));
}

export async function middleware(request: NextRequest) {
  try {
    const { pathname } = request.nextUrl;

    // Skip Next.js internals and API routes
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/api') ||
      pathname.match(/\.(ico|png|jpg|jpeg|gif|svg|webp)$/)
    ) {
      return NextResponse.next();
    }

    // Get token from cookies (check both 'token' and 'sb_access_token')
    const token =
      request.cookies.get('token')?.value ||
      request.cookies.get('sb_access_token')?.value;

    // If accessing auth page and already authenticated, redirect to home
    if (pathname === '/auth' && token) {
      const decoded = await verifyToken(token);
      if (decoded) {
        const userHomeRoute = roleRoutes[decoded.userRole][0];
        return NextResponse.redirect(new URL(userHomeRoute, request.url));
      }
    }

    // Allow public routes (but not if authenticated, handled above)
    if (isPublicRoute(pathname)) {
      return NextResponse.next();
    }

    // If no token, redirect to auth page
    if (!token) {
      const redirectUrl = new URL('/auth', request.url);
      redirectUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(redirectUrl);
    }

    // Verify token
    const decoded = await verifyToken(token);

    if (!decoded) {
      // Invalid token, clear cookies and redirect to auth
      const response = NextResponse.redirect(new URL('/auth', request.url));
      response.cookies.delete('token');
      response.cookies.delete('sb_access_token');
      return response;
    }

    const { userRole } = decoded;

    // Check if accessing role-specific route
    const { role: requiredRole } = isRoleRoute(pathname);

    // If accessing a role-specific route
    if (requiredRole) {
      // Check if user has access to this route
      const allowedRoutes = roleRoutes[userRole];
      const hasAccess = allowedRoutes.some((route) =>
        pathname.startsWith(route)
      );

      if (!hasAccess) {
        // User doesn't have access, redirect to their role-specific home
        const userHomeRoute = roleRoutes[userRole][0];
        return NextResponse.redirect(new URL(userHomeRoute, request.url));
      }
    }

    // If accessing root, redirect to user's role-specific home
    if (pathname === '/') {
      const userHomeRoute = roleRoutes[userRole][0];
      return NextResponse.redirect(new URL(userHomeRoute, request.url));
    }

    // Allow the request if authenticated
    return NextResponse.next();
  } catch (error) {
    console.error('[Middleware] Error:', error);
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon\\.ico).*)',
  ],
};
