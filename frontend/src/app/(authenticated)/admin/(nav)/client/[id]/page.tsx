'use client';

import UserFormTemplate from "@/components/common/UserForm";
import React from "react";
import { uploadProfileImage } from "@/lib/uploadProfileImage";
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
import { ColorLabel } from "@/components/ui/color-label";

const clientSchema = z.object({
  profileUrl: z.string().nullable(),
  name: z.string().min(1, "Name is required"),
  companyName: z.string().optional(),
  phoneNumber: z.string().optional(),
  email: z.email("Invalid email address"),
  address: z.string().optional(),
});

type ClientFormType = z.infer<typeof clientSchema>;

const AdminClientDetailPage = () => {
  const pathname = usePathname();
  const id = pathname.split("/").pop();

  const { client, isLoading } = useClient(id!);
  const updateClient = useUpdateClient();
  const router = useRouter();

  const [profileUrl, setProfileUrl] = React.useState<string | null>(null);

  const form = useForm<ClientFormType>({
    resolver: zodResolver(clientSchema),
    defaultValues: {},
  });

  React.useEffect(() => {
    if (client) {
      setProfileUrl(client.profileUrl);
      form.reset({
        profileUrl: client.profileUrl ?? null,
        name: client.name ?? "",
        companyName: client.companyName ?? undefined,
        phoneNumber: client.phoneNumber ?? undefined,
        email: client.email ?? "",
        address: client.address ?? undefined,
      });
    }
  }, [client, form]);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !id) return;

    const uploadResult = await uploadProfileImage(file, id);
    if (uploadResult?.publicUrl) {
      setProfileUrl(uploadResult.publicUrl);
      form.setValue("profileUrl", uploadResult.publicUrl);
    }
  };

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
        onSuccess: () => router.back(),
      }
    );
  };

  if (isLoading || !client) return <Spinner />;

  return (
    <div>
      <Button
        variant="none"
        type="button"
        className="self-start ml-6"
        onClick={() => router.back()}
      >
        Back
      </Button>

      <UserFormTemplate form={form} onSubmit={handleSave} client={client}>
        {/* Avatar upload + preview */}
        <div className="flex flex-col items-center mb-6 gap-2">
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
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

          <h3 className="font-semibold text-lg">{client?.name}</h3>
          <p className="text-sm text-gray-500">
            <ClientStatus status={client?.status} />
          </p>
        </div>

        {/* Form fields */}
        <div className="flex flex-col gap-3">
          <div>
            <label className="block font-medium mb-1 text-sm">Name</label>
            <Input {...form.register("name")} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Company Name</label>
            <Input {...form.register("companyName")} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Telephone</label>
            <Input {...form.register("phoneNumber")} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Email</label>
            <Input {...form.register("email")} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Address</label>
            <Input {...form.register("address")} />
          </div>

          <div>
            <label className="block font-medium mb-2 text-sm">Projects</label>
            <ColorLabel variant="outline" size="sm" color="gray">
              {Array.isArray(client?.projects) && client.projects.length > 0
                ? client.projects
                    .map((p) => (typeof p === "string" ? p : p.name))
                    .join(", ")
                : "—"}
            </ColorLabel>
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