import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { InvoiceController } from './invoice.controller';

const router = Router();
const invoiceController = new InvoiceController();

router.get(
  '/',
  authenticate,
  authorize(UserRoleType.client),
  invoiceController.getAll.bind(invoiceController)
);

export { router as orderRouter };
