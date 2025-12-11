import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { EmployeeController } from './employee.controller';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
const employeeController = new EmployeeController();

router.get(
  '/',
  authenticate,
  authorize(UserRoleType.admin),
  employeeController.getAll.bind(employeeController)
);
router.get(
  '/:employeeId',
  authenticate,
  authorize(UserRoleType.admin),
  employeeController.getById.bind(employeeController)
);
router.put(
  '/:employeeId',
  authenticate,
  authorize(UserRoleType.admin),
  upload.single('file'),
  employeeController.set.bind(employeeController)
);
router.delete(
  '/:employeeId',
  authenticate,
  authorize(UserRoleType.admin),
  employeeController.delete.bind(employeeController)
);
router.post(
  '/',
  authenticate,
  authorize(UserRoleType.admin),
  upload.single('file'),
  employeeController.create.bind(employeeController)
);

export { router as employeeRouter };
