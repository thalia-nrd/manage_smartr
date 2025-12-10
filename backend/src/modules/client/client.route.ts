import { Router } from 'express';
import { ClientController } from './client.controller';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
const clientController = new ClientController();

router.get(
  '/',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.sales),
  clientController.getAll.bind(clientController)
);
router.post(
  '/',
  authenticate,
  authorize(UserRoleType.admin),
  upload.single('file'),
  clientController.create.bind(clientController)
);
router.get(
  '/:clientId',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  clientController.getById.bind(clientController)
);
router.put(
  '/:clientId',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  upload.single('file'),
  clientController.set.bind(clientController)
);
router.delete(
  '/:clientId',
  authenticate,
  authorize(UserRoleType.admin),
  clientController.delete.bind(clientController)
);
router.put(
  '/status/:clientId',
  authenticate,
  authorize(UserRoleType.sales),
  clientController.updateStatus.bind(clientController)
);
router.get(
  '/:projectId/dashboard',
  authenticate,
  authorize(UserRoleType.client),
  clientController.dashboard.bind(clientController)
);

export { router as clientRouter };
