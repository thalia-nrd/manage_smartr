import { AppError } from "./ApiError";

export class NotFoundError extends AppError {
  constructor(entity: string) {
    super(`${entity} not found`, 404);
  }
}
