import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { OrderController } from './order.controller';

const router = Router();
const orderController = new OrderController();

router.get(
  '/',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  orderController.getAll.bind(orderController)
);

router.post(
  '/:projectId',
  authenticate,
  authorize(UserRoleType.client),
  orderController.create.bind(orderController)
);

router.get(
  '/delivery',
  authenticate,
  authorize(UserRoleType.driver),
  orderController.getAllDelivery.bind(orderController)
);

router.get(
  '/manufacturing',
  authenticate,
  authorize(UserRoleType.manufacturer),
  orderController.getAllManufacturing.bind(orderController)
);

router.put(
  '/status/:orderId',
  authenticate,
  authorize(UserRoleType.driver, UserRoleType.manufacturer, UserRoleType.admin),
  orderController.updateOrderStatus.bind(orderController)
);

export { router as orderRouter };
