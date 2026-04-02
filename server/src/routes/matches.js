const express = require("express");
const router = express.Router();
const { getAllMatches, getMatchById, getMatchesBySport, getLiveMatches, getUpcomingMatches } = require("../data/mockData");

router.get("/", (req, res) => {
  const { sport, status } = req.query;
  let matches = getAllMatches();
  if (sport) matches = matches.filter((m) => m.sport === sport);
  if (status) matches = matches.filter((m) => m.status === status);
  res.json({ success: true, count: matches.length, data: matches });
});

router.get("/live", (req, res) => {
  res.json({ success: true, data: getLiveMatches() });
});

router.get("/upcoming", (req, res) => {
  res.json({ success: true, data: getUpcomingMatches() });
});

router.get("/sport/:sport", (req, res) => {
  const matches = getMatchesBySport(req.params.sport);
  res.json({ success: true, count: matches.length, data: matches });
});

router.get("/:id", (req, res) => {
  const match = getMatchById(req.params.id);
  if (!match) return res.status(404).json({ success: false, message: "Match not found" });
  res.json({ success: true, data: match });
});

router.get("/:id/commentary", (req, res) => {
  const match = getMatchById(req.params.id);
  if (!match) return res.status(404).json({ success: false, message: "Match not found" });
  res.json({ success: true, data: match.commentary });
});

router.get("/:id/stats", (req, res) => {
  const match = getMatchById(req.params.id);
  if (!match) return res.status(404).json({ success: false, message: "Match not found" });
  res.json({ success: true, data: match.stats });
});

module.exports = router;

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Express router for match-related API endpoints.
 * Dependencies: express, ../data/mockData
 * Endpoints:
 *   GET /api/matches          - All matches (filter by ?sport=&status=)
 *   GET /api/matches/live     - Live matches only
 *   GET /api/matches/upcoming - Upcoming matches only
 *   GET /api/matches/sport/:sport - Matches by sport
 *   GET /api/matches/:id      - Single match details
 *   GET /api/matches/:id/commentary - Match commentary
 *   GET /api/matches/:id/stats - Match statistics
 * To run: This file is imported by server/src/index.js
 */
