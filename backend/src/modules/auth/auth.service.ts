import { env } from '../../config/env';
import { supabase } from '../../config/supabase';
import { prisma } from '../../infrastructure/database/prisma';
import { AuthResponse, SignInPayload, SignUpPayload } from './auth.type';
import jwt from 'jsonwebtoken';

export class AuthService {
  async signin({ email, password }: SignInPayload): Promise<AuthResponse> {
    // 1️⃣ Signin via Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new Error(error.message);
    if (!data.session || !data.user) throw new Error('Invalid credentials');

    const supabaseUser = data.user;

    // 2️⃣ Search user from Prisma
    const dbUser = await prisma.user.findUnique({
      where: { id: supabaseUser.id },
    });
    if (!dbUser) throw new Error('User profile not found');

    // 3️⃣ Get all values and map to AuthResponse
    const user = {
      id: dbUser.id,
      name: dbUser.name || '',
      email: dbUser.email,
      phoneNumber: dbUser.phoneNumber || '',
      address: dbUser.address || '',
      role: dbUser.role || '',
      companyName: dbUser.companyName || '',
    };
    const token = jwt.sign(
      {
        id: dbUser.id,
        userRole: dbUser.role,
      },
      env.SUPABASE_JWT_SECRET,
      { expiresIn: '1h' }
    );
    return {
      token: token,
      supabaseToken: data.session.access_token,
      user: user,
    };
  }

  async forgotPassword(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${env.FRONTEND_URL}/reset-password`,
    });
    if (error) throw new Error(error.message);
  }

  async resetPassword(
    token: string,
    newPassword: string,
    refreshToken: string
  ): Promise<void> {
    const { error: sessionError } = await supabase.auth.setSession({
      access_token: token,
      refresh_token: refreshToken,
    });

    if (sessionError) throw new Error(sessionError.message);

    // 2️⃣ Update the user's password
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) throw new Error(error.message);
    if (!data.user) throw new Error('Failed to reset password');
  }

  async signout(userId?: string): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  }
}
