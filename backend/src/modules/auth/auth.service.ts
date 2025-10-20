import { env } from '../../config/env';
import { supabase } from '../../config/supabase';
import { prisma } from '../../infrastructure/database/prisma';
import { AuthResponse, SignInPayload, SignUpPayload } from './auth.type';

export class AuthService {
  async signup({
    email,
    password,
    name,
    companyName,
    role,
  }: SignUpPayload): Promise<AuthResponse> {
    // 1️⃣ Create user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw new Error(error.message);

    const supabaseUser = data.user;
    if (!supabaseUser) throw new Error('Failed to create Supabase user');

    // 2️⃣ Create or get company in Prisma
    let company = null;
    if (companyName) {
      company = await prisma.company.upsert({
        where: { name: companyName },
        update: {},
        create: { name: companyName },
      });
    }

    // 3️⃣ Create user register in Prisma
    const user = await prisma.user.create({
      data: {
        id: supabaseUser.id, // Supabase ID
        email,
        name,
        companyId: company?.id,
        role,
      },
      include: {
        company: true,
      },
    });

    const token = data.session?.access_token || null;

    return {
      token: token || '',
      user: {
        id: user.id,
        name: user.name || '',
        email: user.email,
        phoneNumber: user.phoneNumber || '',
        address: user.address || '',
        role: user.role || '',
        company: user.company
          ? { id: user.company.id, name: user.company.name }
          : undefined,
      },
    };
  }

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
    const user = await prisma.user.findUnique({
      where: { id: supabaseUser.id },
      include: { company: true },
    });
    if (!user) throw new Error('User profile not found');

    // 3️⃣ Get all values and map to AuthResponse
    return {
      token: data.session.access_token,
      user: {
        id: user.id,
        name: user.name || '',
        email: user.email,
        phoneNumber: user.phoneNumber || '',
        address: user.address || '',
        role: user.role || '',
        company: user.company
          ? { id: user.company.id, name: user.company.name }
          : undefined,
      },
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
}
