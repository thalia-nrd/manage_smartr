'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import PdfUploadInfo from './PdfUploadInfo';
import PdfUploadArea from './PdfUploadArea';
import { useState, useEffect } from 'react';
import ValidationErrorAlert, {
  ValidationError,
} from '@/components/common/ValidationErrorAlert';
import {
  uploadPdfToStorage,
  deleteUploadedFile,
} from '../../services/uploadService';
import { useStore } from '@/store';
import { useRouter } from 'next/navigation';
import { SuccessDialog } from '@/components/common/Success';

type UploadStatus = 'success' | 'failed' | 'uploading';

interface FileData {
  id: string;
  file: File;
  status: UploadStatus;
  progress: number;
  uploadedId?: string; // id of database
  uploadedUrl?: string; // for cloud service
  uploadedAt: Date;
}
interface PdfUploadDialogProps {
  title?: string;
  buttonLabel?: string;
  successRoute?: string;
  isDialog?: boolean;
  successConfirmMsg?: string;
  successTitle?: string;
}

const PdfUploadDialog = ({
  title = 'Upload PDF',
  buttonLabel = 'Finish',
  isOpen,
  onOpenChange,
  successRoute = '/success',
  isDialog = false,
  successConfirmMsg = 'Go Back',
  successTitle = 'PDF Saved',
}: PdfUploadDialogProps & {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const router = useRouter();
  const [files, setFiles] = useState<FileData[]>([]);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>(
    []
  );
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const MAX_FILE_SIZE = 15; // MB
  const MAX_FILE_NUMBER = 15;

  const { selectedProject } = useStore((state) => state.project);

  useEffect(() => {
    if (!isOpen) {
      setFiles([]);
      setValidationErrors([]);
      setDeletingIds(new Set());
      setIsSuccess(false);
    }
  }, [isOpen]);

  if (!selectedProject) {
    console.error('No project selected');
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="bg-background max-w-2xl w-full">
          <DialogHeader>
            <DialogTitle>Error</DialogTitle>
          </DialogHeader>
          <p className="text-center text-red-600">
            Please select a project first.
          </p>
        </DialogContent>
      </Dialog>
    );
  }

  const projectId = selectedProject.id;

  // Generate a unique ID for temporary client-side use
  // (not for database persistence)
  const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  const addValidationError = (message: string): void => {
    const error: ValidationError = {
      id: generateId(),
      message,
      timestamp: new Date(),
    };
    setValidationErrors((prev) => [...prev, error]);
  };

  const dismissError = (errorId: string): void => {
    setValidationErrors((prev) => prev.filter((e) => e.id !== errorId));
  };

  const dismissAllErrors = (): void => {
    setValidationErrors([]);
  };

  const updateFileProgress = (fileId: string, progress: number) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, progress } : f))
    );
  };

  const updateFileStatus = (
    fileId: string,
    status: UploadStatus,
    uploadedId?: string,
    uploadedUrl?: string
  ) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === fileId ? { ...f, status, uploadedId, uploadedUrl } : f
      )
    );
  };

  const uploadFileToStorage = async (fileId: string, file: File) => {
    try {
      const uploadResponse = await uploadPdfToStorage(
        file,
        projectId,
        (progress: number) => {
          updateFileProgress(fileId, progress);
        }
      );

      updateFileStatus(
        fileId,
        'success',
        uploadResponse.id,
        uploadResponse.url
      );
      console.log(`Upload success: ${file.name} -> ${uploadResponse.url}`);
    } catch (error) {
      updateFileStatus(fileId, 'failed');
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      addValidationError(`Failed to upload "${file.name}": ${errorMessage}`);
      console.error(`Upload failed: ${file.name}`, error);
    }
  };

  const validateFiles = (
    newFiles: File[],
    options: { checkDuplicates?: boolean; checkCount?: boolean } = {}
  ): File[] => {
    const { checkDuplicates = true, checkCount = true } = options;
    const validFiles: File[] = [];

    // Check file count limit
    if (checkCount && files.length + newFiles.length > MAX_FILE_NUMBER) {
      addValidationError(
        `Maximum ${MAX_FILE_NUMBER} files allowed. You tried to upload ${newFiles.length} more files.`
      );
      return [];
    }

    newFiles.forEach((file) => {
      // Check file type
      if (file.type !== 'application/pdf') {
        addValidationError(
          `"${file.name}" is not a PDF file. Only PDF files are allowed.`
        );
        return;
      }

      // Check file size
      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > MAX_FILE_SIZE) {
        addValidationError(
          `"${file.name}" (${fileSizeMB.toFixed(
            1
          )}MB) exceeds the maximum file size of ${MAX_FILE_SIZE}MB.`
        );
        return;
      }

      // Check for duplicates(optional)
      if (checkDuplicates) {
        const isDuplicate = files.some(
          (existingFile) =>
            existingFile.file.name === file.name &&
            existingFile.file.size === file.size
        );

        if (isDuplicate) {
          addValidationError(`"${file.name}" has already been uploaded.`);
          return;
        }
      }

      validFiles.push(file);
    });

    return validFiles;
  };

  const handleUpload = (newFiles: File[], retryFileId?: string): void => {
    // clear error
    dismissAllErrors();

    if (retryFileId) {
      // Retry failed upload
      const retryingFile = files.find((f) => f.id === retryFileId);
      if (!retryingFile) return;

      // Validate the retry file (no duplicate/count check needed)
      const validFiles = validateFiles([retryingFile.file], {
        checkDuplicates: false,
        checkCount: false,
      });

      if (validFiles.length === 0) return;

      setFiles((prev) =>
        prev.map((f) =>
          f.id === retryFileId ? { ...f, status: 'uploading', progress: 0 } : f
        )
      );

      uploadFileToStorage(retryFileId, retryingFile.file);
      return;
    }

    // Validate files
    const validFiles = validateFiles(newFiles);

    if (validFiles.length === 0) return;

    // Create file metadata and add to state
    const filesWithMetadata: FileData[] = validFiles.map((file) => ({
      id: generateId(),
      file,
      status: 'uploading',
      progress: 0,
      uploadedAt: new Date(),
    }));

    setFiles((prev) => [...prev, ...filesWithMetadata]);

    // Start upload for each file
    filesWithMetadata.forEach((fileData) => {
      uploadFileToStorage(fileData.id, fileData.file);
    });
  };

  const handleDelete = async (id: string): Promise<void> => {
    const fileToDelete = files.find((f) => f.id === id);
    if (!fileToDelete) return;

    setDeletingIds((prev) => new Set(prev).add(id));

    // delete file from server
    if (fileToDelete.status === 'success' && fileToDelete.uploadedId) {
      try {
        await deleteUploadedFile(fileToDelete.uploadedId, projectId);
        console.log(`Deleted from server: ${fileToDelete.file.name}`);
      } catch (error) {
        console.error(
          `Failed to delete from server: ${fileToDelete.file.name}`,
          error
        );
        addValidationError(
          `Failed to delete "${fileToDelete.file.name}" from server`
        );
        return;
      } finally {
        setDeletingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }
    }

    // delete file from front
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const retryUpload = (fileId: string) => {
    handleUpload([], fileId);
  };

  const handleFinish = (): void => {
    if (!isDialog && successRoute) {
      router.push(successRoute);
      return;
    }
    setIsSuccess(true);
  };

  const isUploading = files.some((f) => f.status === 'uploading');
  const hasSuccessfulUploads = files.some((f) => f.status === 'success');

  return (
    <>
      {!isSuccess ? (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
          <DialogContent className="bg-background max-w-2xl w-full max-h-5/6 overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-left">{title}</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-8 max-w-xl w-full mx-auto">
              <PdfUploadArea
                onUpload={handleUpload}
                maxFileSize={MAX_FILE_SIZE}
                maxFiles={MAX_FILE_NUMBER}
                variant="vertical"
              />
              <ValidationErrorAlert
                errors={validationErrors}
                onDismiss={dismissError}
                onDismissAll={dismissAllErrors}
              />
              {files.length > 0 && (
                <ul className="space-y-2 max-h-96 overflow-y-auto">
                  {files.map((item) => (
                    <PdfUploadInfo
                      key={item.id}
                      file={item.file}
                      status={item.status}
                      progress={item.progress}
                      uploadedUrl={item.uploadedUrl}
                      previewMode={true}
                      onDelete={() => handleDelete(item.id)}
                      onRetry={() => retryUpload(item.id)}
                      isDeleting={deletingIds.has(item.id)}
                    />
                  ))}
                </ul>
              )}
              <Button
                onClick={
                  isUploading || !hasSuccessfulUploads
                    ? undefined
                    : handleFinish
                }
                size={'xl'}
                variant={'secondary'}
                disabled={isUploading || !hasSuccessfulUploads}
              >
                {buttonLabel}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      ) : (
        <SuccessDialog
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          title={successTitle}
          onConfirm={() => onOpenChange(false)}
          showCancel={false}
          confirmMsg={successConfirmMsg}
          className="bg-white max-w-2xl w-full overflow-y-hidden"
        />
      )}
      ;
    </>
  );
};

export default PdfUploadDialog;
