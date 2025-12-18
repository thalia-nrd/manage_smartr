const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export interface UploadError {
  message: string;
  code?: string;
  details?: unknown;
}

export interface UploadResponse {
  id: string;
  fileName: string;
  url: string;
}

export const uploadPdfToStorage = async (
  file: File,
  projectId: string,
  onProgress?: (progress: number) => void
): Promise<UploadResponse> => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    // Progress event handler
    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && onProgress) {
        const percentage = Math.round((event.loaded / event.total) * 100);
        onProgress(percentage);
      }
    });

    // Success handler
    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response: UploadResponse = JSON.parse(xhr.responseText);

          if (!response.id || !response.fileName || !response.url) {
            reject(new Error('Invalid response format from server'));
            return;
          }

          resolve(response);
        } catch (error) {
          reject(new Error('Invalid response from server'));
        }
      } else {
        try {
          const errorResponse = JSON.parse(xhr.responseText);
          reject(new Error(errorResponse.message || 'Upload failed'));
        } catch {
          reject(new Error(`Upload failed with status: ${xhr.status}`));
        }
      }
    });

    // Error handler
    xhr.addEventListener('error', () => {
      reject(new Error('Network error occurred during upload'));
    });

    // Abort handler
    xhr.addEventListener('abort', () => {
      reject(new Error('Upload was cancelled'));
    });

    // translate safe name
    const safeFileName = sanitizeFilename(file.name);

    // Prepare form data
    const formData = new FormData();
    formData.append('file', file, safeFileName);
    formData.append('fileName', file.name);
    formData.append('fileSize', file.size.toString());

    // Send request
    xhr.open('POST', `${BACKEND_URL}/api/pdf/${projectId}/upload`);
    xhr.withCredentials = true;
    xhr.send(formData);
  });
};

export const deleteUploadedFile = async (
  uploadedFileId: string,
  projectId: string
): Promise<void> => {
  const response = await fetch(
    `${BACKEND_URL}/api/pdf/${projectId}/${uploadedFileId}`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    }
  );

  if (!response.ok) {
    throw new Error('Failed to delete file');
  }
};

export const sanitizeFilename = (originalName: string): string => {
  const lastDotIndex = originalName.lastIndexOf('.');
  const extension =
    lastDotIndex > 0 ? originalName.substring(lastDotIndex) : '';
  const baseName =
    lastDotIndex > 0 ? originalName.substring(0, lastDotIndex) : originalName;

  const safeBaseName = baseName
    // Normalize special whitespace characters (causes garbled text) to regular spaces
    .replace(/[\u00A0\u2000-\u200B\u202F\u205F\u3000]/g, ' ')
    // Replace regular spaces with underscores (optional, spaces are also OK)
    .replace(/ /g, '_')
    // Remove characters that cause issues in file systems/URLs
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
    // Collapse consecutive underscores into one
    .replace(/_{2,}/g, '_')
    // Remove leading and trailing underscores
    .replace(/^_|_$/g, '');

  return `${safeBaseName}${extension}`;
};
