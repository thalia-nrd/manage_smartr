'use client';

import { FormProvider, useForm, UseFormReturn } from "react-hook-form";

interface UserFormTemplateProps {
  children: React.ReactNode;
  onSubmit: (data: any) => void;
  form: UseFormReturn<any>;
}

const UserFormTemplate = ({ children, onSubmit, form }: UserFormTemplateProps) => {

  //todo: replace with actual user data fetching logic
  const user = {
    name: "John Doe",
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white rounded-md shadow-md p-12 mb-6 w-full max-w-md">
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <img
            src="/logo"
            alt="avatar"
            className="rounded-full w-16 h-16 mb-2"
          />
          <h3 className="font-semibold text-lg">{user.name}</h3>
          <p className="text-sm text-gray-500">Active</p>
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