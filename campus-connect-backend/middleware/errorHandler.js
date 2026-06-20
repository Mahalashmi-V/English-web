/**
 * Centralized Express error-handling middleware.
 * Works with asyncHandler — any thrown/rejected error lands here.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, _next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ message: err.message });
};

export default errorHandler;
