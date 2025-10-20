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
      res.status(201).json({ user });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const clientId = req.params.clientId;

      res.status(200).json({});
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      res.status(200).json({});
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async set(req: Request, res: Response) {
    try {
      res.status(200).json({});
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      res.status(200).json({});
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
