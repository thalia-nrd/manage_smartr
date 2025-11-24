'use client';

import UserFormTemplate from "@/components/common/UserForm";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useClient, useUpdateClient } from "@/hook/useClients";
import * as z from "zod";
import ClientStatus from "@/features/clients/components/ClientStatus";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { usePathname } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

const clientSchema = z.object({
  profileUrl: z.url().optional(),
  name: z.string().min(1, "Name is required"),
  companyName: z.string().min(1, "Company Name is required"),
  phoneNumber: z.string().min(1, "Telephone is required"),
  email: z.email("Invalid email address"),
  address: z.string().min(1, "Address is required"),
});

type ClientFormType = z.infer<typeof clientSchema>;

const AdminClientDetailPage = () => {

  const pathname = usePathname();
  const id = pathname.split("/").pop();

  const { client, isLoading } = useClient(id!);
  const updateClient = useUpdateClient();
  const router = useRouter();

  const [profileUrl, setProfileUrl] = React.useState(client?.profileUrl);
  
    React.useEffect(() => {
      setProfileUrl(client?.profileUrl);
    }, [client?.profileUrl]);
  
    const handleAvatarChange = async (file: File) => {
      try {
        const url = URL.createObjectURL(file);
        setProfileUrl(url);
      } catch (err) {
        console.error("Avatar upload failed:", err);
      }
    };

  const handleBack = () => {
    router.back();
  };

  const form = useForm<ClientFormType>({
    resolver: zodResolver(clientSchema),
    defaultValues: {},
  });

  React.useEffect(() => {
  if (client) {
    form.reset({
      profileUrl: client.profileUrl ?? "",
      name: client.name ?? "",
      companyName: client.companyName ?? "",
      phoneNumber: client.phoneNumber ?? "",
      email: client.email ?? "",
      address: client.address ?? "",
    });
  }
}, [client, form]);

  const handleSave = (data: ClientFormType) => {
    updateClient.mutate(
      {
        id: id!,
        profileUrl: data.profileUrl,
        name: data.name,
        companyName: data.companyName,
        phoneNumber: data.phoneNumber,
        email: data.email,
        address: data.address,
      },
      {
        onSuccess: () => {
          router.back();
        },
      }
    );
  };

  if (isLoading || !client) {
    return <Spinner />;
  }

  return (
    <div>
      <Button
        variant="none"
        type="button"
        className="self-start ml-6"
        onClick={handleBack}
      >
        Back
      </Button>

      <UserFormTemplate form={form} onSubmit={handleSave} client={client}>
        <div className="flex flex-col items-center mb-6 gap-2">
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleAvatarChange(file);
              }}
            />

            <Avatar className="size-14 text-2xl">
              {profileUrl ? (
                <AvatarImage src={profileUrl} />
              ) : (
                <AvatarFallback className="text-muted-foreground opacity-70">
                  {client?.companyName?.slice(0, 2).toUpperCase() || "??"}
                </AvatarFallback>
              )}
            </Avatar>
          </label>

          <h3 className="font-semibold text-lg">
            {client?.name || "Loading..."}
          </h3>

          <p className="text-sm text-gray-500">
            <ClientStatus status={client?.status} />
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label className="block font-medium mb-1 text-sm">Name</label>
            <Input {...form.register('name')} />
          </div>
          <div>
            <label className="block font-medium mb-1 text-sm">Company Name</label>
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
            <label className="block font-medium mb-1 text-sm">Projects</label>
            <span className="text-sm">
              {Array.isArray(client?.projects) && client.projects.length > 0
                ? client.projects
                    .map((p) => (typeof p === 'string' ? p : p.name))
                    .join(', ')
                : '—'}
            </span>
          </div>
        </div>

        <div className="flex justify-center">
          <Button onClick={form.handleSubmit(handleSave)} className="w-full mt-4">
            Save
          </Button>
        </div>
      </UserFormTemplate>
    </div>
  );
};

export default AdminClientDetailPage;
