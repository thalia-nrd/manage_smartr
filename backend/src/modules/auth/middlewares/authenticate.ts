import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../../config/env';
import { JwtPayloadType } from '../../../core/types/express';

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const token =
    req.cookies?.sb_token ||
    req.headers['authorization']?.replace(/^Bearer\s/, '');

  if (!token)
    return res.status(401).json({ error: 'Unauthorized: No token provided' });

  try {
    const decoded = jwt.verify(token, env.SUPABASE_JWT_SECRET, {
      algorithms: ['HS256'],
    });

    req.user = decoded as JwtPayloadType;
    next();
  } catch (err) {
    console.error('JWT Verification Error:', err);
    return res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
}
