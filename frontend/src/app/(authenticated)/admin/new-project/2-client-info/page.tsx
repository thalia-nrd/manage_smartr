'use client';

import UserFormTemplate from "@/components/common/UserForm";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateClient } from "@/hook/useClients";
import * as z from "zod";

const clientSchema = z.object({
  name: z.string().min(1, "Name is required"),
  companyName: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phoneNumber: z.string().optional(),
  email: z.email("Invalid email address"),
  address: z.string().optional(),
});

export type ClientFormType = z.infer<typeof clientSchema>;

const CreateClientPage = () => {
  const router = useRouter();

  const createClient = useCreateClient();

  const form = useForm<ClientFormType>({
    resolver: zodResolver(clientSchema),
    defaultValues: {},
  });

    const handleCreate = (data: ClientFormType) => {
    createClient.mutate(
      {
        name: data.name,
        companyName: data.companyName,
        password: data.password,
        phoneNumber: data.phoneNumber,
        email: data.email,
        address: data.address,
      },
      {
        onSuccess: () => router.back(),
      }
    );
  };

    return (
    <div>
        <UserFormTemplate form={form} onSubmit={handleCreate}>

        <div className="flex flex-col gap-3">

          <div className="flex justify-center mb-6">
            <h3>Client Information</h3>
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Name</label>
            <Input {...form.register("name")} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Company Name</label>
            <Input {...form.register("companyName")} />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Password</label>
            <Input {...form.register("password")} />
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
        </div>

        <div className="flex justify-around mt-6 gap-4">
          <Button 
            variant="none"
            onClick={() => router.back()} 
          >
            Go back
          </Button>
          <Button 
            variant="default"
            onClick={form.handleSubmit(handleCreate)} 
          >
            Create New Client
          </Button>
        </div>
      </UserFormTemplate>
    </div>
  );
};

export default CreateClientPage;