import { Request, Response } from 'express';
import { PdfService } from './pdf.service';
import { PdfFile } from './pdf.type';

const pdfService = new PdfService();

export class PdfController {
  async upload(req: Request, res: Response) {
    try {
      const file = req.file;
      const { orderId, projectId } = req.body;
      if (!file) return res.status(400).json({ message: 'No file uploaded' });

      const pdfFile: PdfFile = {
        originalName: file.originalname,
        buffer: file.buffer,
        mimetype: file.mimetype,
      };

      const result = await pdfService.uploadPdf(pdfFile, orderId, projectId);
      res.json({ message: 'PDF uploaded', url: result.url });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
}
