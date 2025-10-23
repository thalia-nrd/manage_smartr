import { Request, Response, NextFunction } from 'express';
import { UserRoleType } from '@prisma/client';

export function authorize(...roles: UserRoleType[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    console.log('Authorize middleware - User:', user, 'Required roles:', roles);

    if (!user) {
      return res.status(401).json({ error: 'Unauthorized: No user context' });
    }

    if (!roles.includes(user.userRole)) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }

    if (
      user.userRole === UserRoleType.client &&
      req.params.clientId &&
      req.params.clientId !== user.id
    ) {
      return res
        .status(403)
        .json({ error: 'Forbidden: Cannot access other client data' });
    }

    next();
  };
}
