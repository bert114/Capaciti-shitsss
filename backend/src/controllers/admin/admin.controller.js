import { sendSuccess } from "../../utils/response.js";

export const getDashboardMetrics = async (req, res) => {
  return sendSuccess({
    res,
    statusCode: 200,
    message: "User is allowed",
    data: req.user,
  });
};
