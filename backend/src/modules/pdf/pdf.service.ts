import { supabase } from '../../config/supabase';
import { prisma } from '../../infrastructure/database/prisma';
import { PdfFile } from './pdf.type';

export class PdfService {
  private readonly bucketName = 'pdfs';
  private readonly signedUrlExpiry = 60; // seconds

  /**
   * Uploads a PDF file to Supabase storage and returns a signed URL.
   */
  async uploadPdf(file: PdfFile, projectId: string): Promise<{ url: string }> {
    if (file.mimetype !== 'application/pdf') {
      throw new Error('Only PDF files are allowed');
    }

    const fileName = `${Date.now()}_${file.originalName}`;

    // 1️⃣ Upload PDF to Supabase Storage
    const { data, error: uploadError } = await supabase.storage
      .from(this.bucketName)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Failed to upload PDF: ${uploadError.message}`);
    }

    try {
      // 2️⃣ Register PDF in the database
      await prisma.pdfDocument.create({
        data: {
          id: data!.id,
          projectId,
          name: fileName,
        },
      });

      // 3️⃣ Signed URL
      const url = await this._generateSignedUrl(fileName);

      return { url };
    } catch (err) {
      // ⚠️ Delete file from supabase if any error occurs.
      await this.deletePdf(fileName);
      throw err;
    }
  }

  async deletePdf(fileName: string): Promise<void> {
    const { error } = await supabase.storage
      .from(this.bucketName)
      .remove([fileName]);
    if (error) {
      throw new Error(`Failed to delete PDF: ${error.message}`);
    }
  }

  async _generateSignedUrl(fileName: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from(this.bucketName)
      .createSignedUrl(fileName, this.signedUrlExpiry);

    if (error || !data?.signedUrl) {
      throw new Error(
        `Failed to create signed URL: ${error?.message || 'Unknown error'}`
      );
    }

    return data.signedUrl;
  }
}
