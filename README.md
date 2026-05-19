# 📻 RadioFlow

<div align="center">

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Bun](https://img.shields.io/badge/runtime-Bun-latest-orange.svg)
![React Native](https://img.shields.io/badge/React%20Native-Expo-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg)

**A modern, full-stack mobile radio application connecting you to 30,000+ stations worldwide.**

![App Preview](https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=2070&auto=format&fit=crop)

</div>

---

## ✨ Features

### 📱 Mobile Client (Expo + NativeWind)
- **Onboarding Flow**: Beautiful 3-step introduction to the app.
- **Authentication**: Secure login, signup, OTP verification, and password reset.
- **Tab Navigation**: 
  - 🎵 **Now Playing**: Current station and player controls.
  - 🔍 **Browse**: Discover stations by country, genre, or search.
  - ⭐ **Favorites**: Save and access your favorite stations.
- **Sidebar Menu**: Quick access to profile, settings, and app info via user icon.
- **Styling**: Powered by **NativeWind** (Tailwind CSS for React Native) for a consistent, beautiful UI.
- **State Management**: Centralized UI state for modals, sidebars, and player controls.

### 🚀 Backend API (Bun.js)
- **Runtime**: Migrated to **Bun.js** (latest version) for blazing-fast performance.
- **Database**: MongoDB with Mongoose ODM.
- **Authentication**: JWT-based auth with bcrypt hashing.
- **Email Service**: Integrated with Resend for transactional emails (OTP, resets).
- **Radio Integration**: 
  - 🌐 **Radio Browser API**: Free access to 30,000+ global radio stations.
  - Endpoints for searching, filtering by country/genre, and fetching popular stations.
- **Architecture**: Clean MVC pattern (Models, Views, Controllers).

---

## 🏗️ Project Structure

```bash
/workspace
├── client/                 # React Native / Expo App
│   ├── app/                # Expo Router file-based routing
│   │   ├── (auth)/         # Auth screens (login, signup, onboarding)
│   │   ├── (tabs)/         # Main tab navigation (Home, Browse, Favorites)
│   │   ├── _layout.tsx     # Root layout with Sidebar integration
│   │   └── ...
│   ├── components/         # Reusable UI components (Sidebar, Player, Cards)
│   ├── store/              # State management (UI Store, User Store)
│   ├── utils/              # Helper functions and constants
│   └── package.json        # Dependencies (NativeWind, Expo, etc.)
│
└── server/                 # Bun.js API Server
    ├── config/             # Database and environment config
    ├── controllers/        # Request handlers (Auth, Radio, User)
    ├── models/             # Mongoose schemas (User, Station)
    ├── routes/             # API route definitions
    ├── middleware/         # Auth guards, error handling
    ├── utils/              # JWT helpers, email templates
    ├── main.ts             # Entry point
    └── package.json        # Bun dependencies
```

---

## 🛠️ Tech Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Mobile** | React Native + Expo | Cross-platform mobile framework |
| **Styling** | NativeWind | Tailwind CSS for React Native |
| **Routing** | Expo Router | File-based navigation |
| **Language** | TypeScript | Type-safe JavaScript |
| **Backend Runtime** | **Bun.js** | Ultra-fast JavaScript runtime |
| **Database** | MongoDB | NoSQL database |
| **ORM** | Mongoose | Elegant MongoDB object modeling |
| **Auth** | JWT + Bcrypt | Secure token-based authentication |
| **Email** | Resend | Modern email API |
| **Radio Data** | Radio Browser API | Free, open radio station directory |

---

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (latest version)
- [Node.js](https://nodejs.org/) (v18+, for Expo CLI)
- MongoDB instance (local or Atlas)
- Expo CLI (`npm install -g expo-cli`)

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd RadioFlow
```

### 2. Server Setup (Bun)
```bash
cd server

# Install dependencies
bun install

# Create .env file
cp .env.example .env

# Edit .env with your credentials:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# RESEND_API_KEY=your_resend_key

# Start the server
bun run dev
```
*Server runs on `http://localhost:3000` by default.*

### 3. Client Setup (Expo)
```bash
cd ../client

# Install dependencies
bun install  # or npm install

# Create .env file
cp .env.example .env

# Edit .env:
# API_URL=http://localhost:3000/api

# Start the development server
bun run android  # or 'ios' or 'web'
```

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login user |
| `POST` | `/api/auth/forgot-password` | Request password reset |
| `POST` | `/api/auth/reset-password` | Reset password with OTP |

### Radio Stations (Powered by Radio Browser)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/radio/stations` | Get all stations (paginated) |
| `GET` | `/api/radio/search?query=...` | Search stations by name/tag |
| `GET` | `/api/radio/country/:code` | Filter stations by country code |
| `GET` | `/api/radio/genre/:name` | Filter stations by genre |
| `GET` | `/api/radio/popular` | Get top trending stations |
| `GET` | `/api/radio/random` | Get a random station |

---

## 🎨 UI Highlights

- **Dark Mode First**: Designed with a sleek dark theme perfect for music apps.
- **Responsive Layouts**: Adapts to various screen sizes seamlessly.
- **Smooth Animations**: Transitions between screens and sidebar toggles.
- **Custom Icons**: Consistent iconography using Lucide/Expo Vector Icons.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Made with ❤️ using Bun, Expo, and React Native**

</div>
