import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { env } from '../../config/env';

const authService = new AuthService();

export class AuthController {
  // This method won't be used in the future, because it must come from /client
  async signup(req: Request, res: Response) {
    try {
      const { email, password, name, companyName } = req.body;
      const { token, user } = await authService.signup({
        email,
        password,
        name,
        companyName,
        role: 'client',
      });
      res.status(201).json({ token, user });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async signin(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const { token, user } = await authService.signin({ email, password });

      res.cookie('sb_token', token, {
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
}
