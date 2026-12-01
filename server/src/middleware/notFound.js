import { HttpError } from '../lib/httpError.js';

// Any request that no route handled ends up here.
export function notFound(req, res, next) {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}
