import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import { injectUser } from "./src/middleware/inject.js";
import globalErrorHandler from "./src/middleware/globalError.js";
import userRoute from "./src/routes/users.js";
import adminRoute from "./src/routes/adminRoute.js";
import { testConnection } from "./src/config/db.js";
import { verigySigniture } from "./src/middleware/verifySigniture.js";
import logRoute from "./src/routes/logs.route.js";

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
app.use(verigySigniture);

app.use("/api/v1/auth/sync", userRoute);
app.use("/api/logs", logRoute);

app.use(globalErrorHandler);

// 4. Start Server Listening
app.listen(PORT, () => {
  console.log(`===========================================`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`===========================================`);
});
