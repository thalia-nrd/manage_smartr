import { supabase } from '../../config/supabase';
import { PdfFile } from './pdf.type';

export class PdfService {
  private readonly bucketName = 'pdfs';
  private readonly signedUrlExpiry = 60; // seconds

  /**
   * Uploads a PDF file to Supabase storage and returns a signed URL.
   * @param file The PDF file to upload
   * @returns An object containing the signed URL
   */
  async uploadPdf(file: PdfFile): Promise<{ url: string }> {
    if (file.mimetype !== 'application/pdf') {
      throw new Error('Only PDF files are allowed');
    }

    const fileName = `${Date.now()}_${file.originalName}`;

    // Upload PDF to Supabase
    const { data, error: uploadError } = await supabase.storage
      .from(this.bucketName)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        cacheControl: '3600',
        upsert: false, // evita sobrescrever arquivos existentes
      });

    if (uploadError) {
      throw new Error(`Failed to upload PDF: ${uploadError.message}`);
    }

    // Create signed URL
    const { data: urlData, error: urlError } = await supabase.storage
      .from(this.bucketName)
      .createSignedUrl(fileName, this.signedUrlExpiry);

    if (urlError || !urlData?.signedUrl) {
      throw new Error(
        `Failed to create signed URL: ${urlError?.message || 'Unknown error'}`
      );
    }

    return { url: urlData.signedUrl };
  }
}
