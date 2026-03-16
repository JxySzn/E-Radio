import { Hono } from "hono";
import { logger } from "hono/logger";

const app = new Hono();

// Middleware
app.use("*", logger());

// Routes
app.get("/", (c) => {
  return c.json({
    message: "Welcome to e-radio API!",
    status: "online",
    runtime: "Deno",
    framework: "Hono"
  });
});

app.get("/hello", (c) => {
  return c.text("Hello from Hono on Deno!");
});

// Start Deno server
Deno.serve({ port: 8000 }, app.fetch);
