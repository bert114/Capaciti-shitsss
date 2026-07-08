import { createUserRecord, isEmailRegistered } from "../services/user.js";
import catchAsync from "../utils/asyncFunction.js";
import { sendSuccess, throwCreateError } from "../utils/response.js";

export const handleSyncWebhook = catchAsync(async (req, res) => {
  const user = req.user;

  const valid = await isEmailRegistered(user);

  if (valid) {
    sendSuccess({ res, message: "user is good", statusCode: 200 });
    return;
  }

  const newUser = await createUserRecord(user);

  sendSuccess({ res, message: "null", data: { user }, statusCode: 201 });
});
