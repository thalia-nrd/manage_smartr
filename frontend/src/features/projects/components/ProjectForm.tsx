'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { lineBreak } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import * as z from 'zod';
import { useProjectMutations } from '@/hook/useProjects';
import { ProjectType } from '../types/project';

export const projectFormSchema = z
  .object({
    name: z.string().min(1, 'Enter your project name'),
    siteAddress: z.string(),
    totalCost: z.number().min(1, 'Enter your cost'),
    numberOfPdfs: z.number().min(1, 'Enter your number'),
    startDate: z
      .string()
      .optional()
      .refine((val) => !val || !isNaN(Date.parse(val)), 'Invalid date format'),
    endDate: z
      .string()
      .optional()
      .refine((val) => !val || !isNaN(Date.parse(val)), 'Invalid date format'),
    // TODO: add later
    // StructuralDrawings: z.file(),
    // ArchitecturalDrawings: z.file(),
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return new Date(data.startDate) <= new Date(data.endDate);
      }
      return true;
    },
    {
      message: 'End date must be after start date',
      path: ['endDate'],
    }
  );

export type projectFormSchemaType = z.infer<typeof projectFormSchema>;

interface ProjectFormProps {
  onCancel: () => void;
  onSuccess?: (project: ProjectType) => void;
  project?: ProjectType;
}

const ProjectForm = ({ onCancel, onSuccess, project }: ProjectFormProps) => {
  const { create, update } = useProjectMutations();

  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isEditMode = !!project;

  const form = useForm<projectFormSchemaType>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: '',
      siteAddress: '',
      totalCost: undefined,
      numberOfPdfs: undefined,
      startDate: '',
      endDate: '',
    },
  });

  useEffect(() => {
    if (project) {
      form.reset({
        name: project.name || '',
        siteAddress: project.siteAddress || '',
        totalCost: project.totalCost || undefined,
        numberOfPdfs: project.numberOfPdfs || undefined,
        startDate: project.startDate
          ? new Date(project.startDate).toISOString().split('T')[0]
          : '',
        endDate: project.endDate
          ? new Date(project.endDate).toISOString().split('T')[0]
          : '',
      });
    }
  }, [project, form]);

  const submitHandler = async (data: projectFormSchemaType) => {
    setIsLoading(true);
    const formattedData = {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    };

    try {
      let resultProject: ProjectType;

      if (isEditMode && project) {
        resultProject = await update.mutateAsync({
          id: project.id,
          data: formattedData,
        });
      } else {
        resultProject = await create.mutateAsync(formattedData);
      }

      onSuccess?.(resultProject);
      onCancel();
    } catch (error) {
      if (error instanceof Error) {
        setServerError(error.message);
      } else {
        setServerError('An unknown error occurred.');
      }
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
          if (e.key === 'Tab') {
            e.stopPropagation();
          }
        }}
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Project Name <span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              {...form.register('name')}
              placeholder="Enter your project name"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Site Address
            </label>
            <Input
              type="text"
              {...form.register('siteAddress')}
              placeholder="Enter your site address"
              onInput={() => setServerError(null)}
            />
          </div>

          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Total Cost <span className="text-red-500">*</span>
            </label>
            <Input
              type="number"
              {...form.register('totalCost', { valueAsNumber: true })}
              placeholder="Enter your cost"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Number of PDF (expected) <span className="text-red-500">*</span>
            </label>
            <Input
              type="number"
              {...form.register('numberOfPdfs', { valueAsNumber: true })}
              placeholder="Enter your number"
              onInput={() => setServerError(null)}
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Starting Date
            </label>
            <Input
              type="date"
              {...form.register('startDate')}
              placeholder="Enter your project start date"
              onInput={() => setServerError(null)}
            />
          </div>

          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              End Date
            </label>
            <Input
              type="date"
              {...form.register('endDate')}
              placeholder="Enter your project end date"
              onInput={() => setServerError(null)}
            />
          </div>

          {/* // TODO: add later */}
          {/* <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Structural Drawings
            </label>
            <Input
              type="file"
              {...form.register('StructuralDrawings')}
              placeholder="Upload your Structural Drawings"
              onInput={() => setServerError(null)}
            />
          </div>

          <div className="flex flex-col">
            <label className="block text-base font-bold text-gray-700 mb-2">
              Architectural Drawings
            </label>
            <Input
              type="file"
              {...form.register('ArchitecturalDrawings')}
              placeholder="Upload your Architectural Drawings"
              onInput={() => setServerError(null)}
            />
          </div> */}
        </div>
        {/* Server Error */}
        {serverError && (
          <p className="bg-red-500/10 p-2 text-center rounded-md">
            {lineBreak(serverError, 'text-sm text-red-500')}
          </p>
        )}
        {/* Input Error */}
        {!!Object.keys(form.formState.errors).length && (
          <div className="space-y-2 my-2">
            {Object.keys(form.formState.errors).map((key) => (
              <div
                key={key}
                className="w-full p-2 text-sm bg-red-500/10 text-red-500 text-center rounded-lg"
              >
                {lineBreak(
                  form.formState.errors[key as keyof projectFormSchemaType]
                    ?.message as string
                )}
              </div>
            ))}
          </div>
        )}
        <div className="flex gap-4">
          <Button type="button" onClick={onCancel} variant={'ghost'}>
            Go Back
          </Button>

          <Button
            type="submit"
            disabled={isLoading}
            size={'lg'}
            className="flex-1 w-full"
          >
            {isLoading ? (
              <Spinner />
            ) : isEditMode ? (
              'Update Project'
            ) : (
              'Create New Project'
            )}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default ProjectForm;
