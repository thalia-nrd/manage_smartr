import { User } from '@prisma/client';
import { Request } from 'express';

export interface JwtPayloadType {
  sub: string;
  email?: string;
  role?: string;
}

declare module 'express-serve-static-core' {
  interface Request {
    user?: JwtPayloadType;
  }
}
