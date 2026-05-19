# e-radio Server (Bun + Hono)

A fast, modern radio streaming API built with Bun and Hono.

## 🚀 Features

- **Authentication**: JWT-based auth with email verification (OTP)
- **Radio Stations**: Access to 30,000+ worldwide radio stations via [Radio Browser API](https://www.radio-browser.info/)
- **Fast Runtime**: Powered by Bun for blazing-fast performance
- **TypeScript**: Full type safety

## 📦 Installation

```bash
cd server
bun install
```

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `RESEND_API_KEY`: API key for Resend email service
- `PORT`: Server port (default: 8000)

## 🏃‍♂️ Running the Server

**Development mode** (with hot reload):
```bash
bun run dev
```

**Production mode**:
```bash
bun run start
```

## 📡 API Endpoints

### Auth Routes
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify-otp` - Verify email OTP
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with OTP
- `GET /api/auth/me` - Get current user (requires auth)

### Radio Station Routes (Public)
- `GET /api/radio/stations` - Get all stations (supports filters: limit, offset, country, genre, search)
- `GET /api/radio/popular` - Get trending/popular stations
- `GET /api/radio/countries` - Get list of all countries with station counts
- `GET /api/radio/genres` - Get list of all genres/tags
- `GET /api/radio/search?q=query` - Search stations by name
- `GET /api/radio/country/:countryCode` - Get stations by country code (e.g., US, GB, DE)
- `GET /api/radio/genre/:genre` - Get stations by genre (e.g., jazz, pop, rock)

## 🌐 Radio API Source

This server uses the **[Radio Browser API](https://www.radio-browser.info/)** - a free, community-driven API with:
- ✅ 30,000+ radio stations worldwide
- ✅ Completely free (no API key required)
- ✅ Regular updates from community
- ✅ Stream URLs, metadata, favicons included
- ✅ Filter by country, genre, language, tags

## 📝 Example Requests

Get popular stations:
```bash
curl http://localhost:8000/api/radio/popular
```

Search for jazz stations in France:
```bash
curl "http://localhost:8000/api/radio/stations?country=FR&genre=jazz&limit=20"
```

Get stations by country:
```bash
curl http://localhost:8000/api/radio/country/US
```

Get all available genres:
```bash
curl http://localhost:8000/api/radio/genres
```

## 🛠 Tech Stack

- **Runtime**: [Bun](https://bun.sh/) - Fast JavaScript runtime
- **Framework**: [Hono](https://hono.dev/) - Lightweight web framework
- **Database**: MongoDB with Mongoose ODM
- **Auth**: JWT tokens with bcrypt password hashing
- **Email**: [Resend](https://resend.com/) for transactional emails
- **Radio Data**: [Radio Browser API](https://www.radio-browser.info/)
