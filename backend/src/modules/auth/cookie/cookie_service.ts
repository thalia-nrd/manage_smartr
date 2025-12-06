import { Response } from 'express';
import { env } from '../../../config/env';
import { User } from '@prisma/client';
import jwt from 'jsonwebtoken';

export class CookieService {
    static setSignInCookies(res: Response, user: User) {
        const token = jwt.sign(
            {
                id: user.id,
                userRole: user.role,
            },
            env.SUPABASE_JWT_SECRET,
        );
        res.cookie('user_token', token, {
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 3600 * 1000 * 24 * 14, // 14 days
        });
    }

    static setCookies(res: Response, supabaseToken: string, refreshToken: string) {
        res.cookie('sb_access_token', supabaseToken, {
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 3600 * 1000, // 1h
        });

        res.cookie('sb_refresh_token', refreshToken, {
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 3600 * 1000 * 24 * 14, // 14 days
        });
    }

    static clearCookies(res: Response) {
        res.clearCookie('user_token', {
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
        });

        res.clearCookie('sb_access_token', {
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
        });

        res.clearCookie('sb_refresh_token', {
            httpOnly: true,
            secure: env.NODE_ENV === 'production',
            sameSite: 'lax',
        });
    }
}