const express = require("express");
const http = require("http");
const { WebSocketServer } = require("ws");
const cors = require("cors");
require("dotenv").config();

const matchesRouter = require("./routes/matches");
const standingsRouter = require("./routes/standings");
const playersRouter = require("./routes/players");
const { simulateScoreUpdate, getLiveMatches } = require("./data/mockData");

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/matches", matchesRouter);
app.use("/api/standings", standingsRouter);
app.use("/api/players", playersRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// WebSocket connection handling
const clients = new Set();

wss.on("connection", (ws) => {
  clients.add(ws);
  console.log(`Client connected. Total: ${clients.size}`);

  // Send current live matches on connect
  ws.send(JSON.stringify({ type: "initial", data: getLiveMatches() }));

  ws.on("close", () => {
    clients.delete(ws);
    console.log(`Client disconnected. Total: ${clients.size}`);
  });

  ws.on("error", (err) => {
    console.error("WebSocket error:", err.message);
    clients.delete(ws);
  });
});

function broadcast(data) {
  const message = JSON.stringify(data);
  clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(message);
    }
  });
}

// Simulate live score updates every 5 seconds
setInterval(() => {
  const update = simulateScoreUpdate();
  if (update) {
    broadcast({ type: "scoreUpdate", data: update });
  }
}, 5000);

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`WebSocket server running on ws://localhost:${PORT}`);
});

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Main server entry point.
 * Dependencies: express, cors, ws, dotenv, http
 * Install: cd server && npm install
 * Run dev: npm run dev (uses nodemon)
 * Run prod: npm start
 * Environment: Create .env file from .env.example
 *   PORT=5000 (default)
 * API Base URL: http://localhost:5000/api
 * WebSocket URL: ws://localhost:5000
 */
