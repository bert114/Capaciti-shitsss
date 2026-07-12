export const sendSuccess = ({
  res,
  statusCode = 200,
  message = "Success",
  data = null,
}) => {
  const responsePayload = {
    success: true,
    message,
  };

  if (data !== null && data !== undefined) {
    responsePayload.data = data;
  }

  return res.status(statusCode).json(responsePayload);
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
  error.statusCode = statusCode;
  error.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
  error.isOperational = true; // Marks it as a trusted, handled error

  throw error;
};
