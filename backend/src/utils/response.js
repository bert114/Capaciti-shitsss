export const sendSuccess = ({
  res,
  statusCode = 200,
  message = "Success",
  result = null,
  success = null,
}) => {
  return res.status(statusCode).json({
    success,
    message,
    result,
  });
};

export const sendError = ({ res, statusCode = 500, message = null }) => {
  const responsePayload = {
    statusCode,
    success: false,
    message,
  };

  return res.status(statusCode).json(responsePayload);
};

export const throwCreateError = (message, statusCode) => {
  const error = new Error(message);
  error.message = message;
  error.statusCode = statusCode;
  error.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
  error.isOperational = true;

  throw error;
};
