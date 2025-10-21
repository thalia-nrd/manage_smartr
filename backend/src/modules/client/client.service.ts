import { supabase } from '../../config/supabase';
import { prisma } from '../../infrastructure/database/prisma';
import { CreateClientPayload, CreateClientResponse } from './client.type';

export class ClientService {
  async createClient({
    email,
    password,
    name,
    companyName,
    role,
    address,
    phoneNumber,
  }: CreateClientPayload): Promise<CreateClientResponse> {
    // 1️⃣ Create user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw new Error(error.message);

    const supabaseUser = data.user;
    if (!supabaseUser) throw new Error('Failed to create Supabase user');

    // 3️⃣ Create user register in Prisma
    const user = await prisma.user.create({
      data: {
        id: supabaseUser.id, // Supabase ID
        email,
        name,
        companyName,
        role,
        phoneNumber,
        address,
      },
    });

    const token = data.session?.access_token || null;

    return {
      id: user.id,
      name: user.name || '',
      email: user.email,
      phoneNumber: user.phoneNumber || '',
      address: user.address || '',
      role: user.role,
      companyName: user.companyName || '',
    };
  }
}
