import { Context, Hono } from "hono";
import { logger } from "hono/logger";
import { connectDB } from "./config/db.ts";

// Define a custom context type for Hono
type AppContext = {
  Variables: Record<string, never>; 
};

// Initialize Database
await connectDB();

const app = new Hono<AppContext>();

// Middleware
app.use("*", logger());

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

// Start Deno server
const port = parseInt(Deno.env.get("PORT") || "8000");
Deno.serve({ port }, app.fetch);
