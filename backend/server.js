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
import logRoute from "./src/modules/logs/energy/log.route.js";
import dashboardRoute from "./src/modules/dashboard/dashboard.route.js";
import interactionRoute from "./src/modules/logs/interaction/route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  }),
);

app.use(clerkMiddleware());

const BASE_URL = "/api/v1";

app.use(`${BASE_URL}/auth/sync`, userRoute);
app.use(`${BASE_URL}/logs/energy`, logRoute);
app.use(`${BASE_URL}/analytics/dashboard`, dashboardRoute);
app.use(`${BASE_URL}/interactions`, interactionRoute);

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`===========================================`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`===========================================`);
});
