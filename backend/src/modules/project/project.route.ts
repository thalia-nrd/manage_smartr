import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { ProjectController } from './project.controller';
import multer from 'multer';

const router = Router();
const projectController = new ProjectController();
const upload = multer({ storage: multer.memoryStorage() });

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
  upload.fields([
    { name: 'structuralDrawings', maxCount: 1 },
    { name: 'architecturalDrawings', maxCount: 1 },
  ]),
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
  upload.fields([
    { name: 'structuralDrawings', maxCount: 1 },
    { name: 'architecturalDrawings', maxCount: 1 },
  ]),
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
