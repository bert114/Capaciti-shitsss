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
import dashboardRoute from "./src/routes/dashboardRoute.js";
import interactionRoute from "./src/routes/interaction.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//await testConnection();

// 1. Global Middleware
app.use(express.json()); // Parses incoming JSON requests
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  }),
);

app.use(clerkMiddleware()); // Globally hooks Clerk authentication into req.auth

// base http://localhost:3000/api/v1/
const BASE_URL = "/api/v1";

app.use(`${BASE_URL}/auth/sync`, userRoute);
app.use(`${BASE_URL}/logs/energy`, logRoute);
app.use(`${BASE_URL}/analytics/dashboard`, dashboardRoute);
app.use(`${BASE_URL}/interactions`, interactionRoute);

app.use(globalErrorHandler);

// 4. Start Server Listening
app.listen(PORT, () => {
  console.log(`===========================================`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`===========================================`);
});
