/**
 * Lightweight helper for sending uniform JSON error responses.
 *
 *   sendError(res, 404, "User not found");
 *   sendError(res, 500, err);          // accepts an Error object
 */
export function sendError(res, statusCode, messageOrError) {
  const message =
    messageOrError instanceof Error
      ? messageOrError.message
      : messageOrError;

  return res.status(statusCode).json({ message });
}
