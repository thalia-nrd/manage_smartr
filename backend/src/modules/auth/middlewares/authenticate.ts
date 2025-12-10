import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../../config/env';
import { JwtPayloadType } from '../../../core/types/express';
import { supabase } from '../../../config/supabase';

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token =
    req.cookies?.sb_token ||
    req.headers['authorization']?.replace(/^Bearer\s/, '');
  const supabaseToken = req.cookies?.supabase_token;

  if (!token)
    return res.status(401).json({ error: 'Unauthorized: No token provided' });

  try {
    await supabase.auth.refreshSession({
      refresh_token: supabaseToken!,
    });
    await supabase.auth.setSession(supabaseToken);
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
