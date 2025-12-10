import { Request, Response } from 'express';
import { EmployeeService } from './employee.service';
import { User } from '@prisma/client';

const employeeService = new EmployeeService();

export class EmployeeController {
  async create(req: Request, res: Response) {
    var user: User | undefined;
    var fileName: string | undefined;
    try {
      const file = req.file;
      const { email, password, name, role, phoneNumber } = req.body;
      user = await employeeService.createEmployee({
        email,
        password,
        name,
        role,
        phoneNumber,
      });
      var url;
      const fileExt = file?.originalname.split('.').pop();
      fileName = `${Date.now()}.${fileExt}`;
      if (file) {
        const profileImage = await employeeService.uploadProfileImage(
          fileName,
          file,
          user.id
        );
        url = profileImage.url;
      }

      res.status(201).json({
        ...user,
        profileUrl: file ? url : undefined,
      });
    } catch (err) {
      if (user) {
        await employeeService.deleteClient(user.id);
      }
      if (fileName) {
        await employeeService.deleteProfileImage(fileName);
      }
      res.status(400).json({ error: (err as Error).message });
    }
  }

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

  async getById(req: Request, res: Response) {
    try {
      const clientId = req.params.employeeId;
      const user = await employeeService.getEmployeeById(clientId);
      res.status(200).json(user);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async set(req: Request, res: Response) {
    var fileName: string | undefined;
    try {
      const file = req.file;
      const employeeId = req.params.employeeId;
      const fileExt = file?.originalname.split('.').pop();
      fileName = `${Date.now()}.${fileExt}`;

      // get the client info before change
      const previousEmployee =
        await employeeService.getEmployeeById(employeeId);

      var profileUrl: string | undefined;
      if (file) {
        //generate the new file
        const profileImage = await employeeService.uploadProfileImage(
          fileName,
          file,
          employeeId
        );
        profileUrl = profileImage.url;
      }

      const employee = await employeeService.updateEmployee(employeeId, {
        ...req.body,
        profileUrl,
      });

      //delete the previous file
      if (previousEmployee?.profileUrl) {
        const fileName = new URL(previousEmployee.profileUrl).pathname
          .split('/')
          .pop();
        await employeeService.deleteProfileImage(fileName!);
      }

      res.status(200).json(employee);
    } catch (err) {
      if (fileName) {
        await employeeService.deleteProfileImage(fileName);
      }
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const employeeId = req.params.employeeId;
      const employee = await employeeService.getEmployeeById(employeeId);
      if (employee?.profileUrl) {
        const fileName = new URL(employee.profileUrl).pathname.split('/').pop();
        await employeeService.deleteProfileImage(fileName!);
      }
      await employeeService.deleteClient(employeeId);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
