'use client';

import { FormProvider, UseFormReturn } from "react-hook-form";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import ClientStatus from "@/features/clients/components/ClientStatus";

interface UserFormTemplateProps {
  children: React.ReactNode;
  onSubmit: (data: any) => void;
  form: UseFormReturn<any>;
  client?: any;
  onAvatarUpload?: (file: File) => void;
}

const UserFormTemplate = ({ children, onSubmit, form, client, onAvatarUpload }: UserFormTemplateProps) => {
  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white rounded-md shadow-md p-12 mb-6 w-full max-w-md">

        {/* Header */}
        <div className="flex flex-col items-center mb-6 gap-2">

          {/* Avatar upload */}
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onAvatarUpload?.(file);
              }}
            />
            
            <Avatar className="size-14 text-2xl">
              {client?.profileUrl ? (
                <AvatarImage src={client?.profileUrl} />
              ) : (
                <AvatarFallback className="text-muted-foreground opacity-70">
                  {client?.companyName?.slice(0, 2).toUpperCase()}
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

        {/* Form */}
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            {children}
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default UserFormTemplate;