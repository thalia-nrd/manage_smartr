import { Request, Response } from 'express';
import { ProjectService } from './project.service';
import { ShortGetProjectResponse } from './project.type';

const projectService = new ProjectService();

export class ProjectController {
  async getAll(req: Request, res: Response) {
    try {
      const { user } = req;
      const projects: ShortGetProjectResponse[] = await projectService.getAll(
        user!.userRole,
        user!.id
      );
      res.json(
        projects.map((p) => ({
          id: p.id,
          name: p.name,
          user: {
            id: p.user.id,
            name: p.user.name,
          },
        }))
      );
    } catch (err) {
      res.status(403).json({ error: (err as Error).message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const project = await projectService.getById(projectId);
      res.json(project);
    } catch (err) {
      res.status(404).json({ error: (err as Error).message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const newProject = await projectService.create(req.body);
      res.status(201).json(newProject);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async set(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      const updated = await projectService.update(projectId, req.body);
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { projectId } = req.params;
      await projectService.delete(projectId);
      res.json({ message: 'Project deleted successfully' });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  }
}
