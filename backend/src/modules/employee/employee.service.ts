import { User, UserRoleType } from '@prisma/client';
import {
  paginate,
  PaginationParams,
  PaginationResult,
} from '../../core/pagination/pagination';
import { prisma } from '../../infrastructure/database/prisma';
import { ClientPayload } from '../client/client.type';
import { supabase } from '../../config/supabase';

export class EmployeeService {
  async pagination(
    pagination: PaginationParams
  ): Promise<PaginationResult<User>> {
    const where = {
      role: {
        in: [
          UserRoleType.driver,
          UserRoleType.manufacturer,
          UserRoleType.sales,
        ],
      },
    };
    return paginate(
      (args) =>
        prisma.user.findMany({
          ...args,
          where,
          include: {
            projects: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        }),
      () => prisma.user.count({ where }),
      pagination
    );
  }

  async createEmployee(data: ClientPayload): Promise<User> {
    const { email, password, name, role, phoneNumber } = data;

    const { data: signUpData, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw new Error(error.message);

    const supabaseUser = signUpData.user;
    if (!supabaseUser) throw new Error('Failed to create Supabase user');

    return await prisma.user.create({
      data: {
        id: supabaseUser.id,
        email,
        name,
        role,
        phoneNumber,
      },
    });
  }

  async getEmployeeById(clientId: string): Promise<User | null> {
    return await prisma.user.findFirst({
      where: {
        id: clientId,
        AND: {
          role: {
            in: [
              UserRoleType.driver,
              UserRoleType.manufacturer,
              UserRoleType.sales,
            ],
          },
        },
      },
      include: {
        projects: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async updateEmployee(
    clientId: string,
    data: Partial<ClientPayload>
  ): Promise<User> {
    const { email, password, name, role, phoneNumber } = data;
    if (email || password) {
      const { error } = await supabase.auth.admin.updateUserById(clientId, {
        email,
        password,
      });
      if (error)
        throw new Error('Failed to update Supabase user: ' + error.message);
    }

    return await prisma.user.update({
      where: {
        id: clientId,
        AND: {
          role: {
            in: [
              UserRoleType.driver,
              UserRoleType.manufacturer,
              UserRoleType.sales,
            ],
          },
        },
      },
      data: {
        email,
        name,
        role,
        phoneNumber,
      },
    });
  }

  async deleteClient(clientId: string): Promise<void> {
    await prisma.user.delete({
      where: {
        id: clientId,
        AND: {
          role: {
            in: [
              UserRoleType.driver,
              UserRoleType.manufacturer,
              UserRoleType.sales,
            ],
          },
        },
      },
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

    if (error)
      throw new Error('Failed to upload profile image: ' + error.message);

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
}
