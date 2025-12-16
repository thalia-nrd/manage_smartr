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
  '/:projectId/upload',
  authenticate,
  authorize(UserRoleType.admin),
  upload.single('file'),
  controller.upload.bind(controller)
);

router.get(
  '/management/:projectId/',
  authenticate,
  authorize(UserRoleType.admin),
  controller.getAllAsPagination.bind(controller)
);

router.get(
  '/management/:projectId/history',
  authenticate,
  authorize(UserRoleType.admin),
  controller.getAllHistoryAsPagination.bind(controller)
);

router.get(
  '/:projectId/',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  controller.getAll.bind(controller)
);

router.get(
  '/:projectId/:id',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  controller.get.bind(controller)
);

router.delete(
  '/:projectId/:id',
  authenticate,
  authorize(UserRoleType.admin),
  controller.delete.bind(controller)
);

export { router as pdfRouter };
