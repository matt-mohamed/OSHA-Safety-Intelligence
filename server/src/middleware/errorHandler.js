import { env } from '../config/env.js';

// One JSON error shape for the whole API:
//   { "error": { "message": "...", "details": ... } }
// Must stay the last app.use() in app.js (Express identifies it by its 4 arguments).
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const status = Number.isInteger(err.status) ? err.status : Number.isInteger(err.statusCode) ? err.statusCode : 500;
  const isServerError = status >= 500;

  if (isServerError) {
    req.log?.error({ err }, 'Unhandled error');
  }

  const body = {
    error: {
      // Don't leak internal error messages to users in production.
      message: isServerError && env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    },
  };
  if (err.details !== undefined) body.error.details = err.details;

  res.status(status).json(body);
}
