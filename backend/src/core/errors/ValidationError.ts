import { AppError } from './ApiError';

export class ValidationError extends AppError {
  constructor(entity: string) {
    super(`${entity} validation error`, 404);
  }
}
