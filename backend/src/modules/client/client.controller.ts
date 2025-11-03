import { Request, Response } from 'express';
import { ClientService } from './client.service';

const clientService = new ClientService();

export class ClientController {
  async create(req: Request, res: Response) {
    try {
      const { email, password, name, companyName, address, phoneNumber } =
        req.body;
      const user = await clientService.createClient({
        email,
        password,
        name,
        companyName,
        role: 'client',
        address,
        phoneNumber,
      });
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const users = await clientService.getAllClients();
      res.status(200).json(users);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const user = await clientService.getClientById(clientId);
      res.status(200).json(user);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async set(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const updated = await clientService.updateClient(clientId, req.body);
      res.status(200).json(updated);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      const updated = await clientService.updateClient(clientId, {
        status: req.body.status,
      });
      res.status(200).json(updated);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;
      await clientService.deleteClient(clientId);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
