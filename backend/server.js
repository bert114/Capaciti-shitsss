import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import { injectUser } from "./src/middleware/inject.js";
import globalErrorHandler from "./src/middleware/globalError.js";
import { loginUser, registerUser } from "./src/controllers/registerUser.js";
import userRoute from "./src/routes/users.js";
import adminRoute from "./src/routes/adminRoute.js";
import { testConnection } from "./src/config/db.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//await testConnection();

// 1. Global Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  }),
);

app.use(express.json()); // Parses incoming JSON requests
app.use(clerkMiddleware()); // Globally hooks Clerk authentication into req.auth
app.use(injectUser);

app.post("/api/register", registerUser);
app.use("/api/user", userRoute);

app.use("/api", adminRoute);

app.use(globalErrorHandler);

// 4. Start Server Listening
app.listen(PORT, () => {
  console.log(`===========================================`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`===========================================`);
});
