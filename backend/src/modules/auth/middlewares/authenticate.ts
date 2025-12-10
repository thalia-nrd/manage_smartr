import { Request, Response, NextFunction } from 'express';
import { supabase } from '../../../config/supabase';
import { ClientService } from '../../client/client.service';
import { CookieService } from '../cookie/cookie_service';
import { User } from '@prisma/client';

const clientService = new ClientService();

export async function authenticate(req: Request, res: Response, next: NextFunction) {
  const access_token = req.cookies?.sb_access_token;
  const refresh_token = req.cookies?.sb_refresh_token;

  try {
    var user: User | null = null;
    const { data, error } = await supabase.auth.getUser(access_token);

    if (error) {
      // Expired or invalid token, try to refresh
      if (!refresh_token) {
        return res.status(401).json({ error: 'Unauthorized: No refresh token' });
      }

      const refreshed = await supabase.auth.refreshSession({
        refresh_token,
      });

      if (refreshed.error) {
        return res.status(401).json({ error: 'Unauthorized: Invalid refresh token' });
      }

      const newAccess = refreshed.data.session!.access_token;
      const newRefresh = refreshed.data.session!.refresh_token;
      const supabaseUser = refreshed.data.session!.user;

      // 2. update cookies
      CookieService.setCookies(res, newAccess, newRefresh);

      // 3. get user info with new token
      user = await clientService.getClientById(supabaseUser.id);
      // reset session
      await CookieService.setSignInCookies(res, user!);
      setSessionToUploadFileInSupabase(newAccess);
    } else {
      // Valid Token get user info
      user = await clientService.getClientById(data.user!.id);
      // reset session
      setSessionToUploadFileInSupabase(access_token!);
    }

    req.user = user!;
    return next();
  } catch (err) {
    console.error('JWT Verification Error:', err);
    return res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
}

async function setSessionToUploadFileInSupabase(access_token: string) {
  // 1. Try to refresh token
    await supabase.auth.refreshSession({
      refresh_token: access_token!,
    })
    await supabase.auth.setSession({access_token: access_token, refresh_token: ""});
}