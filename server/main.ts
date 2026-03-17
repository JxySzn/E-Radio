import { Context, Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { connectDB } from "./config/db.ts";
import { signup, login, verifyOTP, forgotPassword, resetPassword, getMe } from "./controllers/authController.ts";
import { authMiddleware } from "./middleware/authMiddleware.ts";

// Define a custom context type for Hono
type AppContext = {
  Variables: {
    userId: string;
  };
};

// Initialize Database
await connectDB();

const app = new Hono<AppContext>();

// Middleware
app.use("*", logger());
app.use("*", cors());

// Routes
app.get("/", (c: Context) => {
  return c.json({
    message: "Welcome to e-radio API!",
    status: "online",
    runtime: "Deno",
    framework: "Hono"
  });
});

app.get("/hello", (c: Context) => {
  return c.text("Hello from Hono on Deno!");
});

// Auth Routes
app.post("/api/auth/signup", signup);
app.post("/api/auth/login", login);
app.post("/api/auth/verify-otp", verifyOTP);
app.post("/api/auth/forgot-password", forgotPassword);
app.post("/api/auth/reset-password", resetPassword);
app.get("/api/auth/me", authMiddleware, getMe);

// Start Deno server
const port = parseInt(Deno.env.get("PORT") || "8000");
Deno.serve({ port, hostname: "0.0.0.0" }, app.fetch);
