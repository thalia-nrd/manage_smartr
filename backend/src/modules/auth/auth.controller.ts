import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { env } from '../../config/env';

const authService = new AuthService();

export class AuthController {
  async signin(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const { token, supabaseToken, user } = await authService.signin({
        email,
        password,
      });

      res.cookie('sb_token', token, {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 3600 * 1000, // 1h
      });

      res.cookie('supabase_token', supabaseToken, {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 3600 * 1000, // 1h
      });

      res.json({ message: 'Logged in', token, user });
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

      res.clearCookie('sb_token', {
        httpOnly: true,
        secure: env.NODE_ENV === 'production',
        sameSite: 'lax',
      });

      res.json({ message: 'Logged out successfully' });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
