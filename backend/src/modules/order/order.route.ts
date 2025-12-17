import { Router } from 'express';
import { authenticate } from '../auth/middlewares/authenticate';
import { authorize } from '../auth/middlewares/authorize';
import { UserRoleType } from '@prisma/client';
import { OrderController } from './order.controller';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
const orderController = new OrderController();

router.get(
  '/',
  authenticate,
  authorize(UserRoleType.admin, UserRoleType.client),
  orderController.getAll.bind(orderController)
);

router.post(
  '/edit-request',
  authenticate,
  authorize(UserRoleType.client),
  upload.array('files'),
  orderController.createEditRequest.bind(orderController)
);

router.get(
  '/edit-request/file/:editRequestId',
  authenticate,
  authorize(UserRoleType.client),
  orderController.getEditRequestFile.bind(orderController)
);

router.post(
  '/edit-request/:projectId/:editRequestId/approve',
  authenticate,
  authorize(UserRoleType.admin),
  upload.single('file'),
  orderController.approveEditRequest.bind(orderController)
);

router.post(
  '/edit-request/:editRequestId/confirm',
  authenticate,
  authorize(UserRoleType.client),
  orderController.confirmEditRequest.bind(orderController)
);

router.post(
  '/edit-request/:projectId/:editRequestId/reject',
  authenticate,
  authorize(UserRoleType.admin),
  orderController.rejectEditRequest.bind(orderController)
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
