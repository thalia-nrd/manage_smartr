import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { ProjectController } from './project.controller';

const router = Router();
const projectController = new ProjectController();

router.get(
  '/',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  projectController.getAll.bind(projectController)
);
router.post(
  '/',
  authenticate,
  authorize(UserRoleType.admin),
  projectController.create.bind(projectController)
);
router.get(
  '/:projectId',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  projectController.getById.bind(projectController)
);
router.put(
  '/:projectId',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  projectController.set.bind(projectController)
);
router.delete(
  '/:projectId',
  authenticate,
  authorize(UserRoleType.admin),
  projectController.delete.bind(projectController)
);
router.get(
  '/:projectId/progress',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  projectController.getProgress.bind(projectController)
);

export { router as projectRouter };
