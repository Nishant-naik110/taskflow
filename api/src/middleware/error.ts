import type { ErrorRequestHandler, RequestHandler } from 'express';

// Runs when no route matched the request.
export const notFound: RequestHandler = (req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: `No route for ${req.method} ${req.path}` },
  });
};

// Catches any error thrown in a route and turns it into one consistent JSON shape.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = typeof err.status === 'number' ? err.status : 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error: {
      code: err.code ?? 'INTERNAL_ERROR',
      message: status >= 500 ? 'Something went wrong' : err.message,
    },
  });
};