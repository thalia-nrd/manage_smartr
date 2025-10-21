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
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);

    const supabaseUser = data.user;
    if (!supabaseUser) throw new Error('Failed to create Supabase user');

    const user = await prisma.user.create({
      data: {
        id: supabaseUser.id,
        email,
        name,
        companyName,
        role,
        phoneNumber,
        address,
      },
    });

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

  async getAllClients(): Promise<CreateClientResponse[]> {
    const clients = await prisma.user.findMany({
      where: { role: 'client' },
    });

    return clients.map((c) => ({
      id: c.id,
      name: c.name || '',
      email: c.email,
      phoneNumber: c.phoneNumber || '',
      address: c.address || '',
      role: c.role,
      companyName: c.companyName || '',
    }));
  }

  async getClientById(clientId: string): Promise<CreateClientResponse | null> {
    const client = await prisma.user.findUnique({
      where: { id: clientId },
    });
    if (!client) throw new Error('Client not found');

    return {
      id: client.id,
      name: client.name || '',
      email: client.email,
      phoneNumber: client.phoneNumber || '',
      address: client.address || '',
      role: client.role,
      companyName: client.companyName || '',
    };
  }

  async updateClient(
    clientId: string,
    data: Partial<CreateClientPayload>
  ): Promise<CreateClientResponse> {
    const updated = await prisma.user.update({
      where: { id: clientId },
      data,
    });

    return {
      id: updated.id,
      name: updated.name || '',
      email: updated.email,
      phoneNumber: updated.phoneNumber || '',
      address: updated.address || '',
      role: updated.role,
      companyName: updated.companyName || '',
    };
  }

  async deleteClient(clientId: string): Promise<void> {
    await prisma.user.delete({
      where: { id: clientId },
    });

    await supabase.auth.admin.deleteUser(clientId);
  }
}
