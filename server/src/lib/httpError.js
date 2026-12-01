// Throw this from routes or services to send a specific status code, e.g.
//   throw new HttpError(404, 'Company not found');
//   throw new HttpError(400, 'Invalid input', { field: 'state' });
export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    if (details !== undefined) this.details = details;
  }
}
