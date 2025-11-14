import { Router } from 'express';
import { AuthController } from './auth.controller';
import { authenticate } from './middlewares/authenticate';

const router = Router();
const authController = new AuthController();

router.post('/signin', authController.signin.bind(authController));
router.get('/me', authenticate, authController.me.bind(authController));
router.post(
  '/forgot-password',
  authController.forgotPassword.bind(authController)
);
router.post(
  '/reset-password',
  authController.resetPassword.bind(authController)
);
router.post(
  '/signout',
  authenticate,
  authController.signout.bind(authController)
);

export { router as authRouter };
