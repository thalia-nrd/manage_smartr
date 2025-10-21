import { Router } from 'express';
import multer from 'multer';
import { PdfController } from './pdf.controller';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
const controller = new PdfController();

router.post(
  '/upload',
  upload.single('file'),
  controller.upload.bind(controller)
);

export { router as pdfRouter };
