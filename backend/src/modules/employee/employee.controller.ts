import { Request, Response } from 'express';
import { EmployeeService } from './employee.service';

const employeeService = new EmployeeService();

export class EmployeeController {
  async getAll(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || null;
      const users = await employeeService.pagination({ limit, page });
      res.status(200).json(users);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
