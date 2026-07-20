




const logInternalError = (err, req) => {
  const timestamp = new Date().toISOString();
  const requestDetails = `${req.method} ${req.originalUrl}`;
  
  console.error(
    `[${timestamp}] [ERROR] ${requestDetails} - ${err.stack || err.message}`,
  );
};






const buildErrorResponseBody = (err) => {
  const isDevelopment = process.env.NODE_ENV === "development";

  console.log(err.message);

  return {
    success: false,
    status: err.statusCode || 500,
    message: err.message || "An unexpected error occurred.",
    ...(isDevelopment && { stack: err.stack }), 
  };
};





const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.log(err.message);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    status: err.status || "error",
  });
};


export default globalErrorHandler;
