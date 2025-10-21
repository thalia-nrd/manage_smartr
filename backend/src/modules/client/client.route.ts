import { Router } from 'express';
import { ClientController } from './client.controller';

const router = Router();
const clientController = new ClientController();

router.get('/clients', clientController.getAll.bind(clientController));
router.post('/clients', clientController.create.bind(clientController));
router.get(
  '/clients/{clientId}',
  clientController.getById.bind(clientController)
);
router.put('/clients/{clientId}', clientController.set.bind(clientController));
router.delete(
  '/clients/{clientId}',
  clientController.delete.bind(clientController)
);

export { router as authRouter };
