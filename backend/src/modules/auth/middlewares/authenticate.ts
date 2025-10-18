import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../../config/env';

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const token =
    req.cookies?.sb_token ||
    req.headers['authorization']?.toString().replace(/^Bearer\s/, '');

  if (!token) return res.status(401).json({ error: 'Unauthorized: No token provided' });

  try {
    const decoded = jwt.verify(token, env.SUPABASE_JWT_SECRET);
    (req as any).user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
}
