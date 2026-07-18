/**
 * Formats and logs the error details for internal tracking.
 * @param {Error} err
 * @param {Object} req
 */
const logInternalError = (err, req) => {
  const timestamp = new Date().toISOString();
  const requestDetails = `${req.method} ${req.originalUrl}`;
  // In production, swap console.error for a structured logger like Winston or Bunyan
  console.error(
    `[${timestamp}] [ERROR] ${requestDetails} - ${err.stack || err.message}`,
  );
};

/**
 * Constructs a standardized, secure error response body.
 * @param {Error} err
 * @returns {Object}
 */
const buildErrorResponseBody = (err) => {
  const isDevelopment = process.env.NODE_ENV === "development";

  console.log(err.message);

  return {
    success: false,
    status: err.statusCode || 500,
    message: err.message || "An unexpected error occurred.",
    ...(isDevelopment && { stack: err.stack }), // Only includes stack trace if in development
  };
};

/**
 * Express Global Error Handling Middleware
 * CRITICAL: This must be registered AFTER all routes and other middlewares.
 */
const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.log(err.message);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    status: err.status || "error",
  });
};

// Exporting as a clean, functional module
export default globalErrorHandler;
