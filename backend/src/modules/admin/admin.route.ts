import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { AdminController } from './admin.controller';

const router = Router();
const adminController = new AdminController();

router.get(
  '/:projectId/dashboard',
  authenticate,
  authorize(UserRoleType.client),
  adminController.dashboard.bind(adminController)
);

export { router as adminRouter };
