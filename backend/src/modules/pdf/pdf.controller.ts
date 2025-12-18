import { Request, Response } from 'express';
import { PdfService } from './pdf.service';
import { PdfFile } from './pdf.type';
import { ProjectService } from '../project/project.service';

const pdfService = new PdfService();
const projectService = new ProjectService();

export class PdfController {
  async upload(req: Request, res: Response) {
    try {
      const file = req.file;
      const { projectId } = req.params;
      if (!file) return res.status(400).json({ message: 'No file uploaded' });

      const pdfFile: PdfFile = {
        originalName: file.originalname,
        buffer: file.buffer,
        mimetype: file.mimetype,
      };

      const pdfResult = await pdfService.uploadPdf(pdfFile);
      await projectService.registerPdf(
        projectId,
        pdfResult.id,
        pdfResult.fileName
      );
      res.json({ message: 'PDF uploaded', ...pdfResult });
    } catch (err) {
      await pdfService.deletePdfByStorage(
        (req.file as Express.Multer.File).originalname
      );
      res.status(500).json({ error: (err as Error).message });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const project = await pdfService.get(id);
      res.json(project);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const project = await pdfService.getAllByProject(projectId);
      res.json(project);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await pdfService.deletePdf(id);
      res.json({ message: 'PDF uploaded' });
    } catch (err) {
      await pdfService.deletePdfByStorage(
        (req.file as Express.Multer.File).originalname
      );
      res.status(500).json({ error: (err as Error).message });
    }
  }

  async getAllAsPagination(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || null;
      const status = req.query.status as string | undefined;

      var pagination = await pdfService.paginationByProject(projectId, { page, limit }, status);

      res.status(201).json(pagination);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAllHistoryAsPagination(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || null;

      var pagination = await pdfService.paginationHistoryByProject(projectId, { page, limit });

      res.status(201).json(pagination);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
