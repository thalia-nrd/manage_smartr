import { useMemo } from 'react';
import { usePathname } from 'next/navigation';

const roleRoutes: Record<string, string[]> = {
  admin: ['/admin'],
  client: ['/client'],
  driver: ['/employee/driver'],
  manufacturer: ['/employee/manufacturer'],
  sales: ['/employee/sales'],
};

export const useCurrentRole = () => {
  const pathname = usePathname();

  const currentRole = useMemo(() => {
    for (const [role, routes] of Object.entries(roleRoutes)) {
      if (routes.some((route) => pathname.startsWith(route))) {
        return role;
      }
    }
    return null;
  }, [pathname]);

  return {
    role: currentRole,
    isAdmin: currentRole === 'admin',
    isClient: currentRole === 'client',
    isDriver: currentRole === 'driver',
    isManufacturer: currentRole === 'manufacturer',
    isSales: currentRole === 'sales',
  };
};
