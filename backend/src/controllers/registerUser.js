import { deleteUserSession, saveToken } from "../services/session.js";
import {
  createUserRecord,
  fetchUserByEmail,
  isEmailRegistered,
} from "../services/user.js";
import catchAsync from "../utils/asyncFunction.js";
import { hashPassword, verifyPassword } from "../utils/hashPasswords.js";
import { sendSuccess } from "../utils/response.js";
import { convertToken, generateAccessToken } from "../utils/tokens.js";

export const registerUser = catchAsync(async (req, res, next) => {
  const { email, password, role = "user" } = req.body;

  // Step 3 & 4: checkEmailExists(email) -> emailStatus
  const emailExists = await isEmailRegistered(email);

  // ALT Block: [Email Already Registered]
  if (emailExists) {
    const error = new Error("Email in use");
    error.statusCode = 400; // Step 5: responseError(400, "Email in use")
    return next(error); // Hands off to the globalErrorHandler pipeline
  }

  // ALT Block: [Email Available]
  // Step 7: hashPassword(password)
  const hashedPassword = await hashPassword(password);

  // Step 8 & 9: createUserRecord(...) -> databaseSuccess
  const newUser = await createUserRecord({
    email,
    hashedPassword,
    role: "user",
  });

  // Step 10: responseSuccess(201, "User Created")
  sendSuccess({
    res,
    statusCode: 201,
    message: "User Created",
    data: { email: newUser.email },
  });
});

export const loginUsersasasasa = async (req, res) => {
  const { email, password } = req.body;

  const user = await fetchUserByEmail(email);

  // [Invalid Credentials Alt Branch] - Step 16
  // Check if user exists and verifyPasswordHash (Step 18)
  if (!(await verifyPassword(password, user.password))) {
    return sendError(res, 401, "Unauthorized");
    // The frontend catches this and runs Step 17: showNotification("Invalid email or password")
  }

  // [Valid Credentials Branch] - Step 19 & 20
  // Generate session/token details (Adapt to your JWT or session strategy)
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // e.g., 24 hours expiry

  // payload configuration mirroring step 19 & 20 parameters
  const sessionToken = generateSessionToken({
    userId: user.id,
    role: user.role,
    expiresAt,
  });

  return sendSuccess(res, 200, "Login successful", {
    role: user.role,
    uiState: {
      userId: user.id,
      email: user.email,
    },
  });
};

export const loginUser = catchAsync(async (req, res, next) => {
  const { user_id, emailAddress } = req.dbUser;

  console.log(req.dbUser);

  const sessionToken = await generateAccessToken({
    user_id,
    email: emailAddress,
  });

  const test2 = convertToken(sessionToken);

  const test = await saveToken({
    token: sessionToken,
    user_id,
    expiredAt: test2.exp,
  });

  sendSuccess({
    res,
    statusCode: 200,
    message: "User valid and save to db sessions",
    data: { token: sessionToken },
  });
});

export const logoutUser = catchAsync(async (req, res, next) => {
  const { session } = req;

  const data = await deleteUserSession(req.id);

  res.status(200).json({
    success: true,
    message: "Logout successful",
    data: { data },
  });
});
