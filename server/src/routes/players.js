const express = require("express");
const router = express.Router();
const { playerStats } = require("../data/mockData");

router.get("/", (req, res) => {
  res.json({ success: true, data: playerStats });
});

router.get("/:sport", (req, res) => {
  const stats = playerStats[req.params.sport];
  if (!stats) return res.status(404).json({ success: false, message: "Sport not found" });
  res.json({ success: true, data: stats });
});

module.exports = router;

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Express router for player statistics endpoints.
 * Dependencies: express, ../data/mockData
 * Endpoints:
 *   GET /api/players        - All player stats
 *   GET /api/players/:sport - Player stats by sport
 * To run: This file is imported by server/src/index.js
 */
