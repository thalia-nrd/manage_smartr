'use client';

import { FormProvider, UseFormReturn } from "react-hook-form";
import React from "react";

interface UserFormTemplateProps {
  children: React.ReactNode;
  onSubmit: (data: any) => void;
  form: UseFormReturn<any>;
  client?: any;
}

const UserFormTemplate = ({
  children,
  onSubmit,
  form,
}: UserFormTemplateProps) => {

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white rounded-md shadow-md p-12 mb-6 w-full max-w-md">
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