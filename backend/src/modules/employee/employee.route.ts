import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { EmployeeController } from './employee.controller';

const router = Router();
const employeeController = new EmployeeController();

router.get(
  '/',
  authenticate,
  authorize(UserRoleType.admin),
  employeeController.getAll.bind(employeeController)
);

export { router as employeeRouter };