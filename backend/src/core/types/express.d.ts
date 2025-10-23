import { User } from '@prisma/client';
import { Request } from 'express';

export interface JwtPayloadType {
  id: string;
  userRole: UserRoleType;
}

declare module 'express-serve-static-core' {
  interface Request {
    user?: JwtPayloadType;
  }
}
