import { supabase } from '../../config/supabase';
import { prisma } from '../../infrastructure/database/prisma';
import { ClientPayload, ClientResponse } from './client.type';

export class ClientService {
  async createClient(data: ClientPayload): Promise<ClientResponse> {
    const { email, password, name, companyName, role, address, phoneNumber } = data;

    const { data: signUpData, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);

    const supabaseUser = signUpData.user;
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

    return this._mapToClientResponse(user);
  }

  async getAllClients(): Promise<ClientResponse[]> {
    const clients = await prisma.user.findMany({
      where: { role: 'client' },
      include: {
        projects: true,
      },
    });

    return clients.map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      phoneNumber: c.phoneNumber || undefined,
      address: c.address || undefined,
      role: c.role,
      companyName: c.companyName || undefined,
      status: c.status,
      profileUrl: c.profileUrl || undefined,
      projects: c.projects.map((p) => ({
        id: p.id,
        name: p.name,
      })),
    }));
  }

  async getClientById(clientId: string): Promise<ClientResponse | null> {
    const client = await prisma.user.findUnique({
      where: { id: clientId },
    });
    if (!client) throw new Error('Client not found');

    return {
      id: client.id,
      name: client.name,
      email: client.email,
      phoneNumber: client.phoneNumber || undefined,
      address: client.address || undefined,
      role: client.role,
      status: client.status,
      companyName: client.companyName || undefined,
      profileUrl: client.profileUrl || undefined
    };
  }

  async updateClient(clientId: string, data: Partial<ClientPayload>): Promise<ClientResponse> {
    const { email, password, name, companyName, role, address, phoneNumber } = data;
    if(email || password) {
      const { error } = await supabase.auth.admin.updateUserById(clientId, {
        email,
        password,
      });
      if (error) throw new Error('Failed to update Supabase user: ' + error.message);
    }

    const updated = await prisma.user.update({
      where: { id: clientId },
      data: {
        email,
        name,
        companyName,
        role,
        phoneNumber,
        address,
      },
    });
    
    return this._mapToClientResponse(updated);
  }

  async deleteClient(clientId: string): Promise<void> {
    await prisma.user.delete({
      where: { id: clientId },
    });

    await supabase.auth.admin.deleteUser(clientId);
  }

  async uploadProfileImage(
    fileName: string,
    file: Express.Multer.File,
    userId: string
  ): Promise<{ id: string; fileName: string; url: string }> {
    const { data, error } = await supabase.storage
      .from('profile-images')
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: true,
      });

    console.log('Supabase upload data:', data);

    if (error) throw new Error('Failed to upload profile image: ' + error.message);

    const { data: publicUrl } = supabase.storage
      .from('profile-images')
      .getPublicUrl(fileName);

    await prisma.user.update({
      where: { id: userId },
      data: {
        profileUrl: publicUrl.publicUrl,
      },
    });

    return { id: userId, fileName, url: publicUrl.publicUrl };
  }

  async deleteProfileImage(profileName: string) {
    await supabase.storage.from('profile-images').remove([profileName]);
  }

  private _mapToClientResponse(user: any): ClientResponse {
    return {
      id: user.id,
      name: user.name || '',
      email: user.email,
      phoneNumber: user.phoneNumber || '',
      address: user.address || '',
      role: user.role,
      status: user.status,
      companyName: user.companyName || '',
      profileUrl: user.profileUrl || null,
    };
  }
}
