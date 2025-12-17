'use client';

import UserFormTemplate from '@/components/common/UserForm';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useClient, useUpdateClient, useDeleteClient } from '@/hook/useClients';
import * as z from 'zod';
import ClientStatus from '@/features/clients/components/ClientStatus';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { usePathname } from 'next/navigation';
import { Spinner } from '@/components/ui/spinner';
import { ColorLabel } from '@/components/ui/color-label';
import { ChevronLeft } from 'lucide-react';

const clientSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  companyName: z.string().optional(),
  phoneNumber: z.string().optional(),
  email: z.email('Invalid email address'),
  address: z.string().optional(),
});

type ClientFormType = z.infer<typeof clientSchema>;

const AdminClientDetailPage = () => {
  const pathname = usePathname();
  const id = pathname.split('/').pop();

  const { client, isLoading } = useClient(id!);
  const updateClient = useUpdateClient();
  const deleteClient = useDeleteClient();
  const router = useRouter();

  const form = useForm<ClientFormType>({
    resolver: zodResolver(clientSchema),
    defaultValues: {},
  });

  React.useEffect(() => {
    if (client) {
      form.reset({
        name: client.name ?? '',
        companyName: client.companyName ?? undefined,
        phoneNumber: client.phoneNumber ?? undefined,
        email: client.email ?? '',
        address: client.address ?? undefined,
      });
    }
  }, [client, form]);

  const handleSave = (data: ClientFormType) => {
    updateClient.mutate(
      {
        id: id!,
        name: data.name,
        companyName: data.companyName,
        phoneNumber: data.phoneNumber,
        email: data.email,
        address: data.address,
      },
      {
        onSuccess: () => router.back(),
      }
    );
  };

  const handleDelete = () => {
    const confirmed = confirm(
      'Are you sure you want to delete this client? This action cannot be undone.'
    );

    if (!confirmed) return;

    deleteClient.mutate(id!, {
      onSuccess: () => router.back(),
    });
  };

  if (isLoading || !client) return <Spinner />;

  return (
    <div>
      <Button
        variant="none"
        type="button"
        className="self-start ml-6 text-lg font-extrabold"
        onClick={() => router.back()}
      >
        <ChevronLeft className="w-5 h-5" />
        Back
      </Button>

      <UserFormTemplate form={form} onSubmit={handleSave} client={client}>
        <div className="flex flex-col items-center mb-6 gap-2">
          <Avatar className="size-14 text-2xl">
            {client?.profileUrl ? (
              <AvatarImage src={client.profileUrl} />
            ) : (
              <AvatarFallback className="text-muted-foreground opacity-70">
                {client?.companyName?.slice(0, 2).toUpperCase() ||
                  client?.name?.slice(0, 2).toUpperCase() ||
                  '??'}
              </AvatarFallback>
            )}
          </Avatar>

          <h3 className="font-semibold text-lg">{client?.name}</h3>
          <div className="text-sm text-gray-500">
            <ClientStatus status={client?.status} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label className="block font-medium mb-1 text-sm">Name</label>
            <Input {...form.register('name')} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">
              Company Name
            </label>
            <Input {...form.register('companyName')} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Telephone</label>
            <Input {...form.register('phoneNumber')} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Email</label>
            <Input {...form.register('email')} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Address</label>
            <Input {...form.register('address')} />
          </div>

          <div>
            <label className="block font-medium mb-2 text-sm">Projects</label>
            <div className="flex flex-wrap gap-2">
              {client.projects && client.projects.length > 0 ? (
                client.projects.map((p) => (
                  <ColorLabel
                    key={typeof p === 'string' ? p : p.id}
                    variant="outline"
                    size="sm"
                    color="gray"
                  >
                    {typeof p === 'string' ? p : p.name}
                  </ColorLabel>
                ))
              ) : (
                <ColorLabel variant="outline" size="sm" color="gray">
                  —
                </ColorLabel>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            onClick={form.handleSubmit(handleSave)}
            className="w-full mt-4"
          >
            Save
          </Button>
        </div>
      </UserFormTemplate>

      <div className="flex justify-center">
        <Button variant="blue" className="my-6" onClick={handleDelete}>
          Delete Client
        </Button>
      </div>
    </div>
  );
};

export default AdminClientDetailPage;
