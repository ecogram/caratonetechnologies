export function notFoundHandler(_req, res) {
  res.status(404).json({
    success: false,
    message: 'API route not found',
  });
}

export function errorHandler(err, _req, res, _next) {
  console.error('Unhandled API error:', err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
  });
}
