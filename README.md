# 🏆 Live Sports Scoreboard

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express.js-4-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![WebSocket](https://img.shields.io/badge/WebSocket-Real--Time-8E44AD?style=for-the-badge&logo=socketdotio&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

A **real-time sports scoreboard** web application delivering live scores, match commentary, league standings, player statistics, and push notifications across **Football**, **Cricket**, and **Basketball** — all powered by WebSocket for instant updates.

> **No external API key required.** Ships with built-in mock data and a live score simulator that pushes updates every 5 seconds.

![Live Sports Scoreboard](https://via.placeholder.com/1200x600/0f172a/3b82f6?text=Live+Sports+Scoreboard)

---

## 📸 Screenshots

| Home Page | Match Detail | Standings |
|:---------:|:-----------:|:---------:|
| ![Home](https://via.placeholder.com/400x300/0f172a/3b82f6?text=Home+Page) | ![Match](https://via.placeholder.com/400x300/0f172a/3b82f6?text=Match+Detail) | ![Standings](https://via.placeholder.com/400x300/0f172a/3b82f6?text=Standings) |

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| ⚡ **Real-Time Score Updates** | Live scores pushed via WebSocket every 5 seconds — no page refresh needed |
| 🏟️ **Multi-Sport Support** | Football, Cricket, and Basketball with sport-specific stats and displays |
| 💬 **Live Match Commentary** | Minute-by-minute (football), ball-by-ball (cricket), play-by-play (basketball) |
| 📅 **Upcoming Schedules** | View scheduled matches with countdown timers |
| 📊 **League Tables & Standings** | Full league tables with sport-appropriate columns (GD, NRR, PCT, etc.) |
| 👤 **Player Statistics** | Top scorers, assists, PPG, batting averages, and more |
| 🔔 **Browser Push Notifications** | Get notified for goals, scores, and key match events |
| 🔕 **In-App Notification Center** | Bell icon with notification history and clear functionality |
| 🎯 **Sport Filtering** | Filter by Football, Cricket, Basketball, or view all at once |
| 📋 **Match Detail Pages** | Detailed view with live stats, commentary feed, and visual score comparisons |
| 📱 **Responsive Design** | Mobile-first UI with collapsible navigation and touch-friendly interactions |
| 🌙 **Dark Theme** | Sports-themed dark UI with sport-specific accent colors |

---

## 🛠️ Tech Stack

| Layer | Technology |
|:------|:-----------|
| **Frontend** | Next.js 14, React 18, TypeScript |
| **Styling** | Tailwind CSS 3 |
| **Icons** | Lucide React |
| **Backend** | Node.js, Express.js |
| **Real-Time** | WebSocket (`ws` library) |
| **State Management** | React Context API |
| **Build Tool** | Next.js built-in bundler |

---

## 📁 Project Structure

```
live-sports-scoreboard/
├── client/                          # Next.js frontend
│   ├── src/
│   │   ├── app/                     # Next.js App Router pages
│   │   │   ├── match/[id]/page.tsx  # Match detail page
│   │   │   ├── standings/page.tsx   # League standings page
│   │   │   ├── players/page.tsx     # Player stats page
│   │   │   ├── layout.tsx           # Root layout
│   │   │   ├── page.tsx             # Home page
│   │   │   └── globals.css          # Global styles
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Header.tsx           # Navigation header
│   │   │   ├── MatchCard.tsx        # Match summary card
│   │   │   ├── Commentary.tsx       # Live commentary feed
│   │   │   ├── MatchStats.tsx       # Match statistics display
│   │   │   ├── StandingsTable.tsx   # League table component
│   │   │   └── PlayerStatsTable.tsx # Player stats table
│   │   ├── context/
│   │   │   └── SportsContext.tsx     # Global state & WebSocket
│   │   ├── lib/
│   │   │   └── api.ts               # API & WebSocket utilities
│   │   └── types/
│   │       └── index.ts             # TypeScript type definitions
│   ├── tailwind.config.js           # Tailwind CSS configuration
│   ├── next.config.js               # Next.js configuration
│   └── package.json
├── server/                          # Express.js backend
│   ├── src/
│   │   ├── routes/
│   │   │   ├── matches.js           # Match API routes
│   │   │   ├── standings.js         # Standings API routes
│   │   │   └── players.js           # Player stats routes
│   │   ├── data/
│   │   │   └── mockData.js          # Mock data & score simulator
│   │   └── index.js                 # Server entry point
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json                     # Root package.json with scripts
└── README.md
```

---

## 🔌 API Endpoints

### REST API

| Endpoint | Method | Description |
|:---------|:------:|:------------|
| `/api/matches` | `GET` | All matches (filter: `?sport=` `&status=`) |
| `/api/matches/live` | `GET` | Currently live matches |
| `/api/matches/upcoming` | `GET` | Upcoming scheduled matches |
| `/api/matches/sport/:sport` | `GET` | Matches filtered by sport |
| `/api/matches/:id` | `GET` | Match details by ID |
| `/api/matches/:id/commentary` | `GET` | Match commentary feed |
| `/api/matches/:id/stats` | `GET` | Match statistics |
| `/api/standings` | `GET` | All league standings |
| `/api/standings/:sport` | `GET` | Standings by sport |
| `/api/standings/:sport/:league` | `GET` | Standings by specific league |
| `/api/players` | `GET` | All player statistics |
| `/api/players/:sport` | `GET` | Player stats by sport |
| `/api/health` | `GET` | Server health check |

### WebSocket

| URL | Description |
|:----|:------------|
| `ws://localhost:5000` | Real-time score updates (pushes every 5 seconds) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm** 9+
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Haris-Ahmed83/live-sports-scoreboard.git
   cd live-sports-scoreboard
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**
   ```bash
   # Server
   cp server/.env.example server/.env

   # Client
   cp client/.env.example client/.env.local
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

5. **Open the app**
   | Service | URL |
   |---------|-----|
   | Frontend | [http://localhost:3000](http://localhost:3000) |
   | Backend API | [http://localhost:5000/api](http://localhost:5000/api) |

---

## ⚙️ Environment Variables

### Server (`server/.env`)

| Variable | Description | Default |
|:---------|:------------|:--------|
| `PORT` | Server port | `5000` |
| `SPORTS_API_KEY` | Sports API key (optional) | — |
| `NODE_ENV` | Environment mode | `development` |

### Client (`client/.env.local`)

| Variable | Description | Default |
|:---------|:------------|:--------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:5000/api` |
| `NEXT_PUBLIC_WS_URL` | WebSocket server URL | `ws://localhost:5000` |

> **Note:** The app runs entirely on mock data out of the box. No external API key is needed.

---

## 📖 Usage Guide

1. **🏠 Home Page** — View all live, upcoming, and finished matches. Use the sport filter tabs to show only Football, Cricket, or Basketball.
2. **📋 Match Detail** — Click any match card for detailed scores, live commentary, and stats with visual comparison bars.
3. **📊 Standings** — Navigate to the Standings page for league tables. Switch between sports using tabs.
4. **👤 Player Stats** — Visit the Players page for top performers across all sports with sport-specific statistics.
5. **🔔 Notifications** — Toggle push notifications via the bell icon. View notification history in the dropdown.
6. **⚡ Real-Time Updates** — Scores update automatically every 5 seconds via WebSocket. No manual refresh needed.

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Guidelines

- Follow the existing code style and conventions
- Write meaningful commit messages
- Update documentation for any new features
- Test on both desktop and mobile viewports

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ using <strong>Next.js</strong>, <strong>Express</strong>, and <strong>WebSocket</strong><br/>
  ⚽ 🏏 🏀 Real-time sports at your fingertips
</p>
