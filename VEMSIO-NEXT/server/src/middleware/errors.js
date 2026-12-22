export function notFoundHandler(_req, res) {
  res.status(404).json({ error: 'Not found' });
}

export function errorHandler(error, _req, res, _next) {
  if (error?.type === 'entity.too.large') return res.status(413).json({ error: 'Request body too large' });
  if (error?.message === 'Origin is not allowed by CORS') return res.status(403).json({ error: 'Origin not allowed' });
  if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ error: 'Invalid JSON' });
  if (process.env.NODE_ENV !== 'production') console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
}
