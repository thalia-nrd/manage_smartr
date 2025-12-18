import { EditRequestStatusType, PdfDocument } from '@prisma/client';
import { supabase } from '../../config/supabase';
import { prisma } from '../../infrastructure/database/prisma';
import { PdfFile } from './pdf.type';
import { paginate, PaginationParams, PaginationResult } from '../../core/pagination/pagination';

export class PdfService {
  private readonly bucketName = 'pdfs';
  private readonly signedUrlExpiry = 60; // seconds

  /**
   * Retrieves a PDF document by its ID.
   * @param id - PDF Document ID
   * @returns
   */
  async get(id: string) {
    const pdfDocument = await prisma.pdfDocument.findUnique({
      where: { id },
    });

    if (!pdfDocument) {
      throw new Error('PDF document not found');
    }

    const signedUrl = await this._generateSignedUrl(pdfDocument.name || '');

    return {
      ...pdfDocument,
      url: signedUrl,
    };
  }

  /**
   * Retrieves all PDFs associated with a specific project.
   * For each unique pdfNumber, only the latest approved version is returned.
   * If no approved version exists for a pdfNumber, the original version is returned.
   *
   * @param projectId - The ID of the project to fetch PDFs for.
   * @returns An array of PdfDocument objects.
   */
  async getAllByProject(projectId?: string) {
    if (!projectId) return { ready: [], request: [], changed: [], ordered: [] };

    // 1️⃣ Fetch all PDFs with their relations
    const pdfs = await prisma.pdfDocument.findMany({
      where: { projectId },
      include: {
        editRequests: {
          select: {
            id: true,
            status: true,
            previousPdfDocumentId: true,
            nextPdfDocumentId: true,
          },
        },
        nextRequests: {
          select: {
            id: true,
            status: true,
            previousPdfDocumentId: true,
            nextPdfDocumentId: true,
          },
        },
        order: { select: { id: true, status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    // 2️⃣ Group PDFs by pdfNumber
    const grouped = pdfs.reduce(
      (acc, pdf) => {
        if (!acc[pdf.pdfNumber]) acc[pdf.pdfNumber] = [];
        acc[pdf.pdfNumber].push(pdf);
        return acc;
      },
      {} as Record<string, typeof pdfs>
    );

    // 3️⃣ Prepare result categories
    type PdfWithEditRequestId = PdfDocument & { editRequestId?: string };
    const result = {
      ready: [] as PdfWithEditRequestId[],
      request: [] as PdfWithEditRequestId[],
      changed: [] as PdfWithEditRequestId[],
      ordered: [] as PdfWithEditRequestId[],
    };

    // 4️⃣ Evaluate each pdfNumber group
    for (const group of Object.values(grouped)) {
      // Sort oldest → newest for backtracking logic
      group.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

      // Merge statuses across all EditRequests
      const allStatuses = group.flatMap((pdf) => [
        ...pdf.editRequests.map((r) => r.status),
        ...pdf.nextRequests.map((r) => r.status),
      ]);

      // Find the most recent approved PDF
      const lastApproved = [...group]
        .reverse()
        .find(
          (pdf) =>
            pdf.editRequests.some((r) => r.status === 'approved') ||
            pdf.nextRequests.some((r) => r.status === 'approved')
        );

      // Determine the latest PDF (newest one)
      const latest = group[group.length - 1];

      const hasRequested = allStatuses.includes('requested');
      const hasChanged = allStatuses.includes('changed');
      const hasOrder = !!latest.order;

      // 🧠 Classification priority (mutually exclusive)
      if (hasOrder) {
        result.ordered.push(latest);
      } else if (hasChanged) {
        // Find the editRequestId for the changed status
        const changedEditRequest = [...latest.editRequests, ...latest.nextRequests]
          .find((r) => r.status === 'changed');
        result.changed.push({
          ...latest,
          editRequestId: changedEditRequest?.id,
        });
      } else if (hasRequested) {
        result.request.push(latest);
      } else {
        // 🧩 READY CASE
        // If everything was denied → fallback to the most recent approved version or the original
        const onlyDenied =
          allStatuses.length > 0 && allStatuses.every((s) => s === 'denied');

        if (onlyDenied) {
          // Use last approved if it exists, otherwise the first original version
          result.ready.push(lastApproved ?? group[0]);
        } else {
          // Normal ready case (no EditRequest or all approved)
          result.ready.push(lastApproved ?? latest);
        }
      }
    }

    return result;
  }

  /**
   * Uploads a PDF file to Supabase storage and returns a signed URL.
   */
  async uploadPdf(
    file: PdfFile
  ): Promise<{ id: string; fileName: string; url: string }> {
    if (file.mimetype !== 'application/pdf') {
      throw new Error('Only PDF files are allowed');
    }

    const fileName = `${file.originalName.replace(/\s+/g, '_')}_${Date.now()}.pdf`;

    // Upload PDF to Supabase Storage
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

    // Signed URL
    const url = await this._generateSignedUrl(fileName);

    return { id: data.id, fileName, url };
  }

  async deletePdf(id: string): Promise<void> {
    const pdf = await prisma.pdfDocument.findUnique({
      where: { id },
    });

    if (!pdf) {
      throw new Error('PDF not found');
    }

    await prisma.pdfDocument.delete({
      where: { id },
    });

    await this.deletePdfByStorage(pdf.name);
  }

  /**
   * Delete File from supabase storage
   * @param fileName
   */
  async deletePdfByStorage(fileName: string): Promise<void> {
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

  async paginationByProject(
    projectId: string,
    pagination: PaginationParams,
    statusFilter?: string
  ) {
    // If statusFilter is provided, we need to filter by status first
    // Get all pdfNumbers and their statuses, then filter and paginate
    if (statusFilter) {
      // Get all unique pdfNumbers for this project
      const allPdfs = await prisma.pdfDocument.findMany({
        select: {
          pdfNumber: true,
          createdAt: true,
        },
        where: { projectId },
        distinct: ['pdfNumber'],
      });

      // Calculate status for each pdfNumber
      const allData: any[] = [];
      const promises: Promise<void>[] = [];
      for (const pdf of allPdfs) {
        promises.push(this.getAllFilesFromEditRequests(pdf, allData));
      }
      await Promise.all(promises);

      // Filter by status
      const filteredData = allData.filter(item => item.status === statusFilter);

      // Apply pagination manually
      const page = pagination.page ?? 1;
      const limit = pagination.limit ?? 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);

      return {
        data: paginatedData,
        pagination: {
          page,
          limit,
          total: filteredData.length,
          totalPages: Math.ceil(filteredData.length / limit),
        },
      };
    }

    // Original logic without status filter
    return await paginate(
      async (args) => {
        const pdfs = await prisma.pdfDocument.findMany({
          ...args,
          select: {
            pdfNumber: true,
            createdAt: true,
          },
          where: { projectId },
          distinct: ['pdfNumber'],
        });

        const data: any[] = [];
        const promises: Promise<void>[] = [];
        for (const pdf of pdfs) {
          promises.push(this.getAllFilesFromEditRequests(pdf, data));
        }
        await Promise.all(promises);

        return data;
      },
      async () => {
        const pdfs = await prisma.pdfDocument.findMany({
          select: {
            pdfNumber: true,
          },
          where: { projectId },
          distinct: ['pdfNumber'],
        });
        return pdfs.length;
      },
      pagination
    );
  }

  async getAllFilesFromEditRequests(pdf: PdfDocument, data: any[]) {
    const editRequests = await prisma.editRequest.findMany({
      select: {
        id: true,
        pdfNumber: true,
        description: true,
        files: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        previousPdfDocument: true,
        nextPdfDocument: true,
      },
      where: { pdfNumber: pdf.pdfNumber },
      orderBy: { updatedAt: 'asc' }
    });

    // Get a status - Map to frontend PdfStatusType values
    let status = "ready";
    const latestEditRequest = editRequests.length > 0 ? editRequests[editRequests.length - 1] : null;
    if (latestEditRequest?.status === EditRequestStatusType.requested) {
      status = "editRequested";
    } else if (latestEditRequest?.status === EditRequestStatusType.changed) {
      status = "editCompleted";
    } else if (latestEditRequest?.status === EditRequestStatusType.approved) {
      status = "ready";
    }

    // Get All PDF files for this pdfNumber (all versions including original and modified)
    const allPdfDocuments = await prisma.pdfDocument.findMany({
      where: { pdfNumber: pdf.pdfNumber },
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        name: true,
        pdfNumber: true,
        createdAt: true,
      },
    });

    // Mark which PDFs are edited versions (appear in nextPdfDocument)
    const editedPdfIds = new Set(
      editRequests
        .filter(er => er.nextPdfDocument)
        .map(er => er.nextPdfDocument!.id)
    );

    const pdfsWithMetadata = allPdfDocuments.map(pdfDoc => ({
      ...pdfDoc,
      isEdited: editedPdfIds.has(pdfDoc.id),
    }));

    // Get Latest Edit Request
    const editRequest = editRequests.length > 0 ? editRequests[editRequests.length - 1] : null;

    data.push({
      updatedAt: editRequest?.updatedAt ?? pdf.createdAt,
      pdfNumber: pdf.pdfNumber,
      pdfs: pdfsWithMetadata,
      editRequest,
      status: status
    });
  }

  async paginationHistoryByProject(
    projectId: string,
    pagination: PaginationParams
  ) {
    return await paginate(
      async (args) => {
        return await prisma.editRequest.findMany({
          ...args,
          include: {
            previousPdfDocument: true,
            nextPdfDocument: true,
            files: true,
          },
          where: {
            previousPdfDocument: { projectId },
          },
        });
      },
      async () => {
        const pdfs = await prisma.editRequest.findMany({
          include: {
            previousPdfDocument: true,
            nextPdfDocument: true,
          },
          where: {
            previousPdfDocument: { projectId },
          },
        });
        return pdfs.length;
      },
      pagination
    );
  }
}
