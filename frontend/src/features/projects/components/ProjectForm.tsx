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
import PdfUploadArea from '@/features/pdfs/components/upload/PdfUploadArea';
import { sanitizeFilename } from '@/features/pdfs/services/uploadService';

export const projectFormSchema = z
  .object({
    name: z.string().min(1, 'Enter your project name'),
    siteAddress: z.string().min(1, 'Enter your site address'),
    totalCost: z.number().min(0, 'Enter your cost'),
    numberOfPdfs: z
      .number()
      .min(0, 'Number must be 0 or greater')
      .optional()
      .or(z.nan().transform(() => undefined)),
    startDate: z
      .string()
      .optional()
      .refine((val) => !val || !isNaN(Date.parse(val)), 'Invalid date format'),
    endDate: z
      .string()
      .optional()
      .refine((val) => !val || !isNaN(Date.parse(val)), 'Invalid date format'),
    structuralDrawings: z
      .instanceof(File)
      .refine((file) => file.size <= 25 * 1024 * 1024, {
        message: 'File size must be less than 25MB',
      })
      .refine((file) => file.type === 'application/pdf', {
        message: 'Only PDF files are allowed',
      })
      .optional(),
    architecturalDrawings: z
      .instanceof(File)
      .refine((file) => file.size <= 25 * 1024 * 1024, {
        message: 'File size must be less than 25MB',
      })
      .refine((file) => file.type === 'application/pdf', {
        message: 'Only PDF files are allowed',
      })
      .optional(),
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

  const [structuralFiles, setStructuralFiles] = useState<File[]>([]);
  const [architecturalFiles, setArchitecturalFiles] = useState<File[]>([]);
  const [structuralError, setStructuralError] = useState<string | null>(null);
  const [architecturalError, setArchitecturalError] = useState<string | null>(
    null
  );

  const [deleteStructural, setDeleteStructural] = useState(false);
  const [deleteArchitectural, setDeleteArchitectural] = useState(false);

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
      structuralDrawings: undefined,
      architecturalDrawings: undefined,
    },
  });

  const handleStructuralUpload = (files: File[]) => {
    setStructuralFiles(files);
    setStructuralError(null);

    if (files.length > 0) {
      const file = files[0];

      if (file.size > 25 * 1024 * 1024) {
        setStructuralError('File size must be less than 25MB');
        return;
      }
      if (file.type !== 'application/pdf') {
        setStructuralError('Only PDF files are allowed');
        return;
      }

      form.setValue('structuralDrawings', file, {
        shouldValidate: true,
      });
    } else {
      form.setValue('structuralDrawings', undefined, {
        shouldValidate: true,
      });
    }
    setServerError(null);
  };

  const handleArchitecturalUpload = (files: File[]) => {
    setArchitecturalFiles(files);
    setArchitecturalError(null);

    if (files.length > 0) {
      const file = files[0];

      if (file.size > 25 * 1024 * 1024) {
        setArchitecturalError(
          'Architectural drawing file size must be less than 25MB'
        );
        return;
      }
      if (file.type !== 'application/pdf') {
        setArchitecturalError('Architectural drawing must be a PDF file');
        return;
      }

      form.setValue('architecturalDrawings', file, {
        shouldValidate: true,
      });
    } else {
      form.setValue('architecturalDrawings', undefined, {
        shouldValidate: true,
      });
    }
    setServerError(null);
  };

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
        structuralDrawings: undefined,
        architecturalDrawings: undefined,
      });

      if (project.structuralDrawings?.fileName) {
        setStructuralFiles([]);
      }
      if (project.architecturalDrawings?.fileName) {
        setArchitecturalFiles([]);
      }
    }
  }, [project, form]);

  const submitHandler = async (data: projectFormSchemaType) => {
    setIsLoading(true);

    const formData = new FormData();

    formData.append('name', data.name);
    formData.append('siteAddress', data.siteAddress);
    formData.append('totalCost', data.totalCost.toString());

    if (data.numberOfPdfs !== undefined && !isNaN(data.numberOfPdfs)) {
      formData.append('numberOfPdfs', data.numberOfPdfs.toString());
    } else {
      formData.append('numberOfPdfs', 'null');
    }

    if (data.startDate) {
      formData.append('startDate', new Date(data.startDate).toISOString());
    } else {
      formData.append('startDate', 'null');
    }

    if (data.endDate) {
      formData.append('endDate', new Date(data.endDate).toISOString());
    } else {
      formData.append('endDate', 'null');
    }

    if (isEditMode) {
      formData.append('deleteStructuralDrawings', deleteStructural.toString());
      formData.append(
        'deleteArchitecturalDrawings',
        deleteArchitectural.toString()
      );
    }

    if (data.structuralDrawings) {
      const sanitizedName = sanitizeFilename(data.structuralDrawings.name);
      const sanitizedFile = new File([data.structuralDrawings], sanitizedName, {
        type: data.structuralDrawings.type,
      });
      formData.append('structuralDrawings', sanitizedFile);
    } else if (!isEditMode) {
      // If a new project creation and no file has been uploaded
      formData.append('structuralDrawings', 'null');
    } else if (
      isEditMode &&
      !deleteStructural &&
      project?.structuralDrawings?.fileName
    ) {
      // If in edit mode, no new file, no delete flag, and an existing file is present
      // Do nothing (the backend will retain the existing file)
    } else if (isEditMode && deleteStructural) {
      // If in edit mode and the delete flag is set
      // Prioritize the delete flag, send as no file
      formData.append('structuralDrawings', 'null');
    } else {
      // If in edit mode, no new file, no existing file, and no delete flag
      formData.append('structuralDrawings', 'null');
    }

    if (data.architecturalDrawings) {
      const sanitizedName = sanitizeFilename(data.architecturalDrawings.name);
      const sanitizedFile = new File(
        [data.architecturalDrawings],
        sanitizedName,
        { type: data.architecturalDrawings.type }
      );
      formData.append('architecturalDrawings', sanitizedFile);
    } else if (!isEditMode) {
      // If a new project creation and no file has been uploaded
      formData.append('architecturalDrawings', 'null');
    } else if (
      isEditMode &&
      !deleteArchitectural &&
      project?.architecturalDrawings?.fileName
    ) {
      // If in edit mode, no new file, no delete flag, and an existing file is present
      // Do nothing (the backend will retain the existing file)
    } else if (isEditMode && deleteArchitectural) {
      // If in edit mode and the delete flag is set
      // Prioritize the delete flag, send as no file
      formData.append('architecturalDrawings', 'null');
    } else {
      // If in edit mode, no new file, no existing file, and no delete flag
      formData.append('architecturalDrawings', 'null');
    }

    try {
      let resultProject: ProjectType;

      if (isEditMode && project) {
        resultProject = await update.mutateAsync({
          id: project.id,
          data: formData,
        });
      } else {
        resultProject = await create.mutateAsync(formData);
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
              Site Address <span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              {...form.register('siteAddress')}
              placeholder="Enter your site address"
              onInput={() => setServerError(null)}
              required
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
              Number of PDF (expected)
            </label>
            <Input
              type="number"
              {...form.register('numberOfPdfs', { valueAsNumber: true })}
              placeholder="Enter your number"
              onInput={() => setServerError(null)}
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
        </div>

        <div className="flex flex-col">
          <label className="block text-base font-bold text-gray-700 mb-2">
            Structural Drawings
          </label>
          <PdfUploadArea
            onUpload={handleStructuralUpload}
            variant="horizontal"
            maxFileSize={25}
            maxFiles={1}
          />
          {isEditMode &&
            project?.structuralDrawings?.fileName &&
            structuralFiles.length === 0 && (
              <div className="flex gap-0.5 pt-2 text-sm text-gray-600">
                <p
                  className={`font-bold ${
                    deleteStructural
                      ? 'text-red-500 line-through'
                      : 'text-gray-600'
                  }`}
                >
                  Current file:{' '}
                  <a
                    href={project.structuralDrawings.url || ''}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer hover:underline"
                  >
                    {project.structuralDrawings.fileName}
                  </a>
                </p>
                <Button
                  type="button"
                  variant={'none'}
                  size="sm"
                  onClick={() => setDeleteStructural((prev) => !prev)}
                  className={`px-3 py-1 ml-2 text-sm font-medium text-white rounded transition-colors 
                    ${
                      deleteStructural
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-red-500 hover:bg-red-600'
                    }`}
                >
                  {deleteStructural ? 'Restore' : 'Delete'}
                </Button>
              </div>
            )}
          {structuralFiles.length > 0 && (
            <div className="flex gap-0.5 pt-2 text-sm text-green-600">
              <p className="font-bold">New file: {structuralFiles[0].name}</p>
            </div>
          )}
          {structuralError && (
            <p className="text-sm text-red-500 mt-1">{structuralError}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label className="block text-base font-bold text-gray-700 mb-2">
            Architectural Drawings
          </label>
          <PdfUploadArea
            onUpload={handleArchitecturalUpload}
            maxFileSize={25}
            maxFiles={1}
            variant="horizontal"
          />
          {isEditMode &&
            project?.architecturalDrawings?.fileName &&
            architecturalFiles.length === 0 && (
              <div className="flex gap-0.5 pt-2 text-sm text-gray-600 ">
                <p
                  className={`font-bold ${
                    deleteArchitectural
                      ? 'text-red-500 line-through'
                      : 'text-gray-600'
                  }`}
                >
                  Current file:{' '}
                  <a
                    href={project.architecturalDrawings.url || ''}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer hover:underline"
                  >
                    {project.architecturalDrawings.fileName}
                  </a>
                </p>
                <Button
                  type="button"
                  variant={'none'}
                  size="sm"
                  onClick={() => setDeleteArchitectural((prev) => !prev)}
                  className={`px-3 py-1 ml-2 text-sm font-medium text-white rounded transition-colors 
                    ${
                      deleteArchitectural
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-red-500 hover:bg-red-600'
                    }`}
                >
                  {deleteArchitectural ? 'Restore' : 'Delete'}
                </Button>
              </div>
            )}
          {architecturalFiles.length > 0 && (
            <div className="flex gap-0.5 pt-2 text-sm text-green-600">
              <p className="font-bold">
                New file: {architecturalFiles[0].name}
              </p>
            </div>
          )}
          {architecturalError && (
            <p className="text-sm text-red-500 mt-1">{architecturalError}</p>
          )}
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
