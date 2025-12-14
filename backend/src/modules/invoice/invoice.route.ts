import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { InvoiceController } from './invoice.controller';

const router = Router();
const invoiceController = new InvoiceController();

router.get(
  '/:projectId',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  invoiceController.getAll.bind(invoiceController)
);
router.get(
  '/:projectId/:invoiceId',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client, UserRoleType.driver),
  invoiceController.get.bind(invoiceController)
);
router.post(
  '/generate/:orderId',
  authenticate,
  authorize(UserRoleType.admin),
  invoiceController.generateInvoice.bind(invoiceController)
);

export { router as invoiceRouter };
