const footballMatches = [
  {
    id: "fb-1",
    sport: "football",
    league: "Premier League",
    status: "live",
    minute: 67,
    homeTeam: { name: "Arsenal", logo: "🔴", score: 2 },
    awayTeam: { name: "Chelsea", logo: "🔵", score: 1 },
    venue: "Emirates Stadium",
    startTime: new Date().toISOString(),
    commentary: [
      { minute: 67, text: "Arsenal maintaining possession in Chelsea's half." },
      { minute: 55, text: "GOAL! Arsenal take the lead through Saka! Brilliant finish." },
      { minute: 45, text: "Second half underway." },
      { minute: 38, text: "GOAL! Chelsea equalize through Palmer. Clinical counter-attack." },
      { minute: 12, text: "GOAL! Arsenal open the scoring. Havertz heads in from a corner." },
      { minute: 1, text: "Kick-off! Arsenal get us underway." }
    ],
    stats: {
      possession: [62, 38],
      shots: [14, 8],
      shotsOnTarget: [6, 3],
      corners: [7, 3],
      fouls: [9, 12],
      yellowCards: [1, 2],
      redCards: [0, 0]
    }
  },
  {
    id: "fb-2",
    sport: "football",
    league: "La Liga",
    status: "live",
    minute: 32,
    homeTeam: { name: "Real Madrid", logo: "⚪", score: 1 },
    awayTeam: { name: "Barcelona", logo: "🔵🔴", score: 1 },
    venue: "Santiago Bernabéu",
    startTime: new Date().toISOString(),
    commentary: [
      { minute: 32, text: "Both teams pressing hard for the lead." },
      { minute: 25, text: "GOAL! Barcelona equalize through Lamine Yamal. Stunning solo effort." },
      { minute: 15, text: "GOAL! Vinícius Jr. puts Real Madrid ahead with a thunderbolt." },
      { minute: 1, text: "The El Clásico is underway!" }
    ],
    stats: {
      possession: [48, 52],
      shots: [7, 9],
      shotsOnTarget: [3, 4],
      corners: [3, 4],
      fouls: [6, 5],
      yellowCards: [1, 1],
      redCards: [0, 0]
    }
  },
  {
    id: "fb-3",
    sport: "football",
    league: "Premier League",
    status: "upcoming",
    minute: 0,
    homeTeam: { name: "Liverpool", logo: "🔴", score: 0 },
    awayTeam: { name: "Man City", logo: "🩵", score: 0 },
    venue: "Anfield",
    startTime: new Date(Date.now() + 3 * 3600000).toISOString(),
    commentary: [],
    stats: { possession: [0, 0], shots: [0, 0], shotsOnTarget: [0, 0], corners: [0, 0], fouls: [0, 0], yellowCards: [0, 0], redCards: [0, 0] }
  },
  {
    id: "fb-4",
    sport: "football",
    league: "Serie A",
    status: "finished",
    minute: 90,
    homeTeam: { name: "AC Milan", logo: "🔴⚫", score: 3 },
    awayTeam: { name: "Inter Milan", logo: "🔵⚫", score: 2 },
    venue: "San Siro",
    startTime: new Date(Date.now() - 3 * 3600000).toISOString(),
    commentary: [
      { minute: 90, text: "Full time! AC Milan win the Derby della Madonnina!" },
      { minute: 88, text: "GOAL! Leão seals it for Milan in the dying minutes!" },
      { minute: 72, text: "GOAL! Inter pull one back through Lautaro Martínez." },
      { minute: 60, text: "GOAL! Pulisic doubles Milan's lead." },
      { minute: 34, text: "GOAL! Inter equalize through Çalhanoğlu free kick." },
      { minute: 18, text: "GOAL! Giroud puts Milan ahead." }
    ],
    stats: { possession: [45, 55], shots: [12, 15], shotsOnTarget: [6, 7], corners: [4, 8], fouls: [14, 10], yellowCards: [3, 2], redCards: [0, 0] }
  }
];

const cricketMatches = [
  {
    id: "cr-1",
    sport: "cricket",
    league: "IPL 2025",
    status: "live",
    homeTeam: { name: "Mumbai Indians", logo: "🔵", score: "186/4" },
    awayTeam: { name: "Chennai Super Kings", logo: "🟡", score: "142/3 (16.2 ov)" },
    overs: "16.2",
    target: 187,
    venue: "Wankhede Stadium",
    startTime: new Date().toISOString(),
    batting: "Chennai Super Kings",
    commentary: [
      { over: "16.2", text: "FOUR! Dhoni smashes it through covers." },
      { over: "16.1", text: "Dot ball. Good length delivery." },
      { over: "15.6", text: "SIX! Ravindra launches it into the stands!" },
      { over: "15.3", text: "Single taken, good running between wickets." },
      { over: "14.5", text: "WICKET! Caught at deep mid-wicket." }
    ],
    stats: {
      runRate: 8.69,
      requiredRate: 12.27,
      partnerships: "Current: 45 runs (28 balls)",
      topScorer: "Ravindra - 58(34)"
    }
  },
  {
    id: "cr-2",
    sport: "cricket",
    league: "IPL 2025",
    status: "upcoming",
    homeTeam: { name: "Royal Challengers", logo: "🔴", score: "-" },
    awayTeam: { name: "Kolkata Knight Riders", logo: "🟣", score: "-" },
    overs: "0",
    venue: "M. Chinnaswamy Stadium",
    startTime: new Date(Date.now() + 5 * 3600000).toISOString(),
    batting: null,
    commentary: [],
    stats: {}
  }
];

const basketballMatches = [
  {
    id: "bb-1",
    sport: "basketball",
    league: "NBA",
    status: "live",
    quarter: 3,
    timeRemaining: "4:32",
    homeTeam: { name: "LA Lakers", logo: "🟡🟣", score: 78 },
    awayTeam: { name: "Boston Celtics", logo: "🟢", score: 82 },
    venue: "Crypto.com Arena",
    startTime: new Date().toISOString(),
    commentary: [
      { time: "Q3 4:32", text: "Three-pointer by Tatum! Celtics extend the lead." },
      { time: "Q3 5:10", text: "LeBron drives to the basket for an easy layup." },
      { time: "Q3 6:45", text: "Turnover by Lakers. Brown steals and scores on the fast break." },
      { time: "Q2 0:05", text: "Buzzer beater! AD hits the mid-range jumper at the half." }
    ],
    stats: {
      fieldGoalPct: ["46.2%", "51.3%"],
      threePointPct: ["33.3%", "42.1%"],
      rebounds: [32, 28],
      assists: [18, 22],
      turnovers: [8, 5],
      blocks: [4, 6]
    }
  },
  {
    id: "bb-2",
    sport: "basketball",
    league: "NBA",
    status: "live",
    quarter: 4,
    timeRemaining: "1:15",
    homeTeam: { name: "Golden State", logo: "🟡🔵", score: 108 },
    awayTeam: { name: "Milwaukee Bucks", logo: "🟢", score: 105 },
    venue: "Chase Center",
    startTime: new Date().toISOString(),
    commentary: [
      { time: "Q4 1:15", text: "Curry hits ANOTHER three! Warriors lead by 3!" },
      { time: "Q4 2:30", text: "Giannis with a powerful dunk to tie the game." },
      { time: "Q4 3:45", text: "Timeout called by Milwaukee." }
    ],
    stats: {
      fieldGoalPct: ["49.1%", "47.8%"],
      threePointPct: ["45.5%", "35.0%"],
      rebounds: [40, 42],
      assists: [28, 24],
      turnovers: [10, 12],
      blocks: [5, 7]
    }
  },
  {
    id: "bb-3",
    sport: "basketball",
    league: "NBA",
    status: "finished",
    quarter: 4,
    timeRemaining: "0:00",
    homeTeam: { name: "Phoenix Suns", logo: "🟠", score: 121 },
    awayTeam: { name: "Denver Nuggets", logo: "🔵🟡", score: 118 },
    venue: "Footprint Center",
    startTime: new Date(Date.now() - 4 * 3600000).toISOString(),
    commentary: [
      { time: "Q4 0:00", text: "Final buzzer! Suns win a thriller!" },
      { time: "Q4 0:03", text: "Booker hits the game-winning three-pointer!" },
      { time: "Q4 0:30", text: "Jokić ties it up with a hook shot." }
    ],
    stats: {
      fieldGoalPct: ["50.5%", "48.9%"],
      threePointPct: ["40.0%", "37.5%"],
      rebounds: [44, 46],
      assists: [30, 32],
      turnovers: [11, 9],
      blocks: [6, 4]
    }
  }
];

const standings = {
  football: {
    "Premier League": [
      { pos: 1, team: "Arsenal", played: 30, won: 23, drawn: 4, lost: 3, gf: 72, ga: 24, gd: 48, points: 73 },
      { pos: 2, team: "Liverpool", played: 30, won: 22, drawn: 5, lost: 3, gf: 68, ga: 28, gd: 40, points: 71 },
      { pos: 3, team: "Man City", played: 30, won: 21, drawn: 5, lost: 4, gf: 70, ga: 30, gd: 40, points: 68 },
      { pos: 4, team: "Chelsea", played: 30, won: 17, drawn: 6, lost: 7, gf: 55, ga: 35, gd: 20, points: 57 },
      { pos: 5, team: "Aston Villa", played: 30, won: 16, drawn: 5, lost: 9, gf: 52, ga: 38, gd: 14, points: 53 },
      { pos: 6, team: "Tottenham", played: 30, won: 15, drawn: 4, lost: 11, gf: 58, ga: 48, gd: 10, points: 49 },
      { pos: 7, team: "Newcastle", played: 30, won: 14, drawn: 5, lost: 11, gf: 48, ga: 40, gd: 8, points: 47 },
      { pos: 8, team: "Man United", played: 30, won: 13, drawn: 4, lost: 13, gf: 42, ga: 45, gd: -3, points: 43 }
    ],
    "La Liga": [
      { pos: 1, team: "Real Madrid", played: 30, won: 24, drawn: 4, lost: 2, gf: 75, ga: 20, gd: 55, points: 76 },
      { pos: 2, team: "Barcelona", played: 30, won: 22, drawn: 5, lost: 3, gf: 70, ga: 32, gd: 38, points: 71 },
      { pos: 3, team: "Atlético Madrid", played: 30, won: 19, drawn: 6, lost: 5, gf: 58, ga: 30, gd: 28, points: 63 },
      { pos: 4, team: "Athletic Bilbao", played: 30, won: 16, drawn: 8, lost: 6, gf: 48, ga: 28, gd: 20, points: 56 }
    ]
  },
  basketball: {
    "NBA Western": [
      { pos: 1, team: "Golden State", wins: 48, losses: 20, pct: ".706", gb: "-", streak: "W5" },
      { pos: 2, team: "LA Lakers", wins: 45, losses: 23, pct: ".662", gb: "3", streak: "W2" },
      { pos: 3, team: "Phoenix Suns", wins: 44, losses: 24, pct: ".647", gb: "4", streak: "W1" },
      { pos: 4, team: "Denver Nuggets", wins: 42, losses: 26, pct: ".618", gb: "6", streak: "L1" }
    ],
    "NBA Eastern": [
      { pos: 1, team: "Boston Celtics", wins: 52, losses: 16, pct: ".765", gb: "-", streak: "W8" },
      { pos: 2, team: "Milwaukee Bucks", wins: 46, losses: 22, pct: ".676", gb: "6", streak: "L2" },
      { pos: 3, team: "Philadelphia 76ers", wins: 40, losses: 28, pct: ".588", gb: "12", streak: "W1" },
      { pos: 4, team: "Cleveland Cavs", wins: 39, losses: 29, pct: ".574", gb: "13", streak: "L1" }
    ]
  },
  cricket: {
    "IPL 2025": [
      { pos: 1, team: "Chennai Super Kings", played: 10, won: 7, lost: 3, nrr: "+0.892", points: 14 },
      { pos: 2, team: "Mumbai Indians", played: 10, won: 7, lost: 3, nrr: "+0.654", points: 14 },
      { pos: 3, team: "Royal Challengers", played: 10, won: 6, lost: 4, nrr: "+0.321", points: 12 },
      { pos: 4, team: "Kolkata Knight Riders", played: 10, won: 5, lost: 5, nrr: "+0.102", points: 10 }
    ]
  }
};

const playerStats = {
  football: [
    { name: "Erling Haaland", team: "Man City", goals: 24, assists: 5, matches: 28, rating: 8.2 },
    { name: "Mohamed Salah", team: "Liverpool", goals: 19, assists: 12, matches: 30, rating: 7.9 },
    { name: "Bukayo Saka", team: "Arsenal", goals: 16, assists: 11, matches: 29, rating: 7.8 },
    { name: "Cole Palmer", team: "Chelsea", goals: 18, assists: 9, matches: 28, rating: 7.7 },
    { name: "Alexander Isak", team: "Newcastle", goals: 17, assists: 4, matches: 27, rating: 7.5 },
    { name: "Vinícius Jr.", team: "Real Madrid", goals: 20, assists: 8, matches: 28, rating: 8.0 },
    { name: "Lamine Yamal", team: "Barcelona", goals: 12, assists: 14, matches: 30, rating: 7.9 }
  ],
  basketball: [
    { name: "Luka Dončić", team: "LA Lakers", ppg: 33.2, rpg: 9.1, apg: 9.5, spg: 1.4 },
    { name: "Jayson Tatum", team: "Boston Celtics", ppg: 27.8, rpg: 8.5, apg: 5.2, spg: 1.1 },
    { name: "Stephen Curry", team: "Golden State", ppg: 26.5, rpg: 4.8, apg: 5.1, spg: 0.9 },
    { name: "Giannis Antetokounmpo", team: "Milwaukee Bucks", ppg: 31.1, rpg: 11.5, apg: 5.8, spg: 1.2 },
    { name: "Nikola Jokić", team: "Denver Nuggets", ppg: 26.2, rpg: 12.1, apg: 9.0, spg: 1.3 }
  ],
  cricket: [
    { name: "Virat Kohli", team: "Royal Challengers", runs: 485, average: 53.8, strikeRate: 142.5, fifties: 4, hundreds: 1 },
    { name: "Rohit Sharma", team: "Mumbai Indians", runs: 420, average: 46.6, strikeRate: 148.2, fifties: 3, hundreds: 1 },
    { name: "MS Dhoni", team: "Chennai Super Kings", runs: 280, average: 56.0, strikeRate: 165.3, fifties: 2, hundreds: 0 },
    { name: "Sunil Narine", team: "Kolkata Knight Riders", runs: 350, average: 38.8, strikeRate: 180.4, fifties: 3, hundreds: 0 }
  ]
};

function getAllMatches() {
  return [...footballMatches, ...cricketMatches, ...basketballMatches];
}

function getMatchById(id) {
  return getAllMatches().find((m) => m.id === id) || null;
}

function getMatchesBySport(sport) {
  switch (sport) {
    case "football": return footballMatches;
    case "cricket": return cricketMatches;
    case "basketball": return basketballMatches;
    default: return [];
  }
}

function getLiveMatches() {
  return getAllMatches().filter((m) => m.status === "live");
}

function getUpcomingMatches() {
  return getAllMatches().filter((m) => m.status === "upcoming");
}

function simulateScoreUpdate() {
  const liveMatches = getLiveMatches();
  if (liveMatches.length === 0) return null;

  const match = liveMatches[Math.floor(Math.random() * liveMatches.length)];
  const isHome = Math.random() > 0.5;
  const team = isHome ? match.homeTeam : match.awayTeam;
  let event;

  if (match.sport === "football") {
    match.minute = Math.min(90, match.minute + Math.floor(Math.random() * 3) + 1);
    const eventType = Math.random();
    if (eventType < 0.15) {
      team.score += 1;
      event = { type: "goal", text: `GOAL! ${team.name} scores! (${match.minute}')` };
    } else if (eventType < 0.3) {
      event = { type: "yellowCard", text: `Yellow card shown to ${team.name} player. (${match.minute}')` };
    } else {
      event = { type: "update", text: `Play continues. ${match.minute}' on the clock.` };
    }
    match.commentary.unshift({ minute: match.minute, text: event.text });
    if (match.minute >= 90) match.status = "finished";
  } else if (match.sport === "basketball") {
    const points = [2, 2, 2, 3, 1][Math.floor(Math.random() * 5)];
    team.score += points;
    const shotType = points === 3 ? "three-pointer" : points === 1 ? "free throw" : "field goal";
    event = { type: "score", text: `${team.name}: ${shotType}! Score: ${match.homeTeam.score}-${match.awayTeam.score}` };
    match.commentary.unshift({ time: `Q${match.quarter} ${match.timeRemaining}`, text: event.text });
  } else if (match.sport === "cricket") {
    const runs = [0, 1, 1, 2, 4, 6][Math.floor(Math.random() * 6)];
    const currentScore = match.awayTeam.score.split("/");
    const totalRuns = parseInt(currentScore[0]) + runs;
    const wickets = parseInt(currentScore[1]);
    const overParts = match.overs.split(".");
    let overs = parseInt(overParts[0]);
    let balls = parseInt(overParts[1] || 0) + 1;
    if (balls >= 6) { overs += 1; balls = 0; }
    match.overs = `${overs}.${balls}`;
    match.awayTeam.score = `${totalRuns}/${wickets} (${match.overs} ov)`;
    const shotText = runs === 6 ? "SIX!" : runs === 4 ? "FOUR!" : runs === 0 ? "Dot ball." : `${runs} run(s) taken.`;
    event = { type: "score", text: `${match.overs} ov: ${shotText}` };
    match.commentary.unshift({ over: match.overs, text: event.text });
  }

  return { matchId: match.id, match, event };
}

module.exports = { getAllMatches, getMatchById, getMatchesBySport, getLiveMatches, getUpcomingMatches, standings, playerStats, simulateScoreUpdate };

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * This file provides mock data for the sports scoreboard.
 * - Contains football, cricket, and basketball match data
 * - Includes standings, player stats, and live score simulation
 * - No external dependencies required
 * - Used by: server/src/index.js, server/src/routes/*.js
 * To run: This file is imported by the server; run `npm run dev` from server/
 */
