const express = require("express");
const router = express.Router();
const { standings } = require("../data/mockData");

router.get("/", (req, res) => {
  res.json({ success: true, data: standings });
});

router.get("/:sport", (req, res) => {
  const sportStandings = standings[req.params.sport];
  if (!sportStandings) return res.status(404).json({ success: false, message: "Sport not found" });
  res.json({ success: true, data: sportStandings });
});

router.get("/:sport/:league", (req, res) => {
  const sportStandings = standings[req.params.sport];
  if (!sportStandings) return res.status(404).json({ success: false, message: "Sport not found" });
  const leagueStandings = sportStandings[req.params.league];
  if (!leagueStandings) return res.status(404).json({ success: false, message: "League not found" });
  res.json({ success: true, data: leagueStandings });
});

module.exports = router;

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Express router for standings/league table endpoints.
 * Dependencies: express, ../data/mockData
 * Endpoints:
 *   GET /api/standings            - All standings
 *   GET /api/standings/:sport     - Standings by sport
 *   GET /api/standings/:sport/:league - Standings by league
 * To run: This file is imported by server/src/index.js
 */
