import { Router } from 'express';
import multer from 'multer';
import { PdfController } from './pdf.controller';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
const controller = new PdfController();

router.post(
  '/project/:projectId/upload',
  authenticate,
  authorize(UserRoleType.admin),
  upload.single('file'),
  controller.upload.bind(controller)
);

export { router as pdfRouter };
