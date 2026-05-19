import { Context, Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { connectDB } from "./config/db.ts";
import { signup, login, verifyOTP, forgotPassword, resetPassword, getMe } from "./controllers/authController.ts";
import { authMiddleware } from "./middleware/authMiddleware.ts";
import { 
  getAllStations, 
  getPopularStations, 
  getStationsByCountry, 
  getStationsByGenre, 
  searchStations, 
  getCountries, 
  getGenres 
} from "./controllers/radioController.ts";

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
    runtime: "Bun",
    framework: "Hono"
  });
});

app.get("/hello", (c: Context) => {
  return c.text("Hello from Hono on Bun!");
});

// Auth Routes
app.post("/api/auth/signup", signup);
app.post("/api/auth/login", login);
app.post("/api/auth/verify-otp", verifyOTP);
app.post("/api/auth/forgot-password", forgotPassword);
app.post("/api/auth/reset-password", resetPassword);
app.get("/api/auth/me", authMiddleware, getMe);

// Radio Station Routes (Public - No auth required)
app.get("/api/radio/stations", getAllStations);
app.get("/api/radio/popular", getPopularStations);
app.get("/api/radio/countries", getCountries);
app.get("/api/radio/genres", getGenres);
app.get("/api/radio/search", searchStations);
app.get("/api/radio/country/:countryCode", getStationsByCountry);
app.get("/api/radio/genre/:genre", getStationsByGenre);

// Start Bun server
const port = process.env.PORT || "8000";
console.log(`🚀 Server running on http://localhost:${port}`);

export default app;
