/**
 * Wraps an async Express route handler to forward errors to the
 * centralized error-handling middleware (or fall back to a generic
 * 500 response when no custom error middleware is registered).
 *
 * Usage:
 *   router.get('/items', asyncHandler(async (req, res) => { ... }));
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
