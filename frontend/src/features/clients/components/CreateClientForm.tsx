'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { lineBreak } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCreateClient } from "@/hook/useClients";
import * as z from "zod";

const clientSchema = z.object({
  name: z.string().min(1, "Name is required"),
  companyName: z.string().optional(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phoneNumber: z.string().optional(),
  email: z.string().email("Invalid email address"),
  address: z.string().optional(),
});

export type ClientFormType = z.infer<typeof clientSchema>;

const CreateClientForm = () => {
  const router = useRouter();
  const createClient = useCreateClient();

  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ClientFormType>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: "",
      companyName: "",
      password: "",
      phoneNumber: "",
      email: "",
      address: "",
    },
  });

  const submitHandler = async (data: ClientFormType) => {
    setIsLoading(true);
    try {
      await createClient.mutateAsync(data);
      router.back();
    } catch (err: any) {
      setServerError(err?.message || "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(submitHandler)}
        className="w-full flex flex-col gap-10"
        onKeyDown={(e) => {
          if (e.key === "Tab") e.stopPropagation();
        }}
      >
        <div className="flex flex-col gap-6">
          {/* NAME */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Name <span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              {...form.register("name")}
              placeholder="Enter full name"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          {/* COMPANY NAME */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Company Name
            </label>
            <Input
              type="text"
              {...form.register("companyName")}
              placeholder="Enter company name"
              onInput={() => setServerError(null)}
            />
          </div>

          {/* PASSWORD */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Password <span className="text-red-500">*</span>
            </label>
            <Input
              type="password"
              {...form.register("password")}
              placeholder="Enter password"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          {/* PHONE */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Telephone
            </label>
            <Input
              type="text"
              {...form.register("phoneNumber")}
              placeholder="Enter phone number"
              onInput={() => setServerError(null)}
            />
          </div>

          {/* EMAIL */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <Input
              type="email"
              {...form.register("email")}
              placeholder="Enter email address"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          {/* ADDRESS */}
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Address
            </label>
            <Input
              type="text"
              {...form.register("address")}
              placeholder="Enter address"
              onInput={() => setServerError(null)}
            />
          </div>
        </div>

        {/* SERVER ERROR */}
        {serverError && (
          <p className="bg-red-500/10 p-2 text-center rounded-md">
            {lineBreak(serverError, "text-sm text-red-500")}
          </p>
        )}

        {/* INPUT ERRORS */}
        {!!Object.keys(form.formState.errors).length && (
          <div className="space-y-2 my-2">
            {Object.keys(form.formState.errors).map((key) => (
              <div
                key={key}
                className="w-full p-2 text-sm bg-red-500/10 text-red-500 text-center rounded-lg"
              >
                {
                  form.formState.errors[
                    key as keyof ClientFormType
                  ]?.message as string
                }
              </div>
            ))}
          </div>
        )}

        {/* BUTTONS */}
        <div className="flex gap-4">
          <Button type="button" onClick={() => router.back()} variant="ghost">
            Go Back
          </Button>

          <Button
            type="submit"
            disabled={isLoading}
            size="lg"
            className="flex-1 w-full"
          >
            {isLoading ? <Spinner /> : "Create New Client"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default CreateClientForm;