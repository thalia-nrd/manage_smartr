import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { env } from '../../config/env';
import { CookieService } from './cookie/cookie_service';

const authService = new AuthService();

export class AuthController {
  async signin(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const { supabaseToken, refreshToken, user } = await authService.signin({ email, password });

      CookieService.setSignInCookies(res, { id: user.id, role: user.role } as any);
      CookieService.setCookies(res, supabaseToken, refreshToken);

      res.json({ message: 'Logged in', user });
    } catch (err) {
      res.status(401).json({ error: (err as Error).message });
    }
  }

  async me(req: Request, res: Response) {
    res.json({ user: req.user });
  }

  async forgotPassword(req: Request, res: Response) {
    try {
      const { email } = req.body;
      await authService.forgotPassword(email);
      res.json({ message: 'Password reset email sent' });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async resetPassword(req: Request, res: Response) {
    try {
      const { token, newPassword, refreshToken } = req.body;
      await authService.resetPassword(token, newPassword, refreshToken);
      res.json({ message: 'Password successfully reset' });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async signout(req: Request, res: Response) {
    try {
      await authService.signout(req.user?.id);

      CookieService.clearCookies(res);

      res.json({ message: 'Logged out successfully' });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
