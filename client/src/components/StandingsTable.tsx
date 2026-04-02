"use client";

import { FootballStanding, BasketballStanding, CricketStanding } from "@/types";

type Standing = FootballStanding | BasketballStanding | CricketStanding;

function isFootball(s: Standing): s is FootballStanding {
  return "gd" in s;
}
function isBasketball(s: Standing): s is BasketballStanding {
  return "pct" in s;
}
function isCricket(s: Standing): s is CricketStanding {
  return "nrr" in s;
}

export default function StandingsTable({ league, standings, sport }: { league: string; standings: Standing[]; sport: string }) {
  return (
    <div className="bg-dark-100 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-gray-800">
        <h3 className="text-white font-semibold">{league}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 text-xs uppercase border-b border-gray-800">
              <th className="text-left p-3 w-8">#</th>
              <th className="text-left p-3">Team</th>
              {sport === "football" && (
                <>
                  <th className="p-3 text-center">P</th>
                  <th className="p-3 text-center">W</th>
                  <th className="p-3 text-center">D</th>
                  <th className="p-3 text-center">L</th>
                  <th className="p-3 text-center hidden sm:table-cell">GF</th>
                  <th className="p-3 text-center hidden sm:table-cell">GA</th>
                  <th className="p-3 text-center">GD</th>
                  <th className="p-3 text-center font-bold">Pts</th>
                </>
              )}
              {sport === "basketball" && (
                <>
                  <th className="p-3 text-center">W</th>
                  <th className="p-3 text-center">L</th>
                  <th className="p-3 text-center">PCT</th>
                  <th className="p-3 text-center">GB</th>
                  <th className="p-3 text-center">Streak</th>
                </>
              )}
              {sport === "cricket" && (
                <>
                  <th className="p-3 text-center">P</th>
                  <th className="p-3 text-center">W</th>
                  <th className="p-3 text-center">L</th>
                  <th className="p-3 text-center">NRR</th>
                  <th className="p-3 text-center font-bold">Pts</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {standings.map((s) => (
              <tr key={s.pos} className="hover:bg-gray-800/30 transition-colors">
                <td className="p-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    s.pos <= 4 ? "bg-primary-600/20 text-primary-400" : "text-gray-500"
                  }`}>
                    {s.pos}
                  </span>
                </td>
                <td className="p-3 text-white font-medium">{s.team}</td>
                {isFootball(s) && (
                  <>
                    <td className="p-3 text-center text-gray-400">{s.played}</td>
                    <td className="p-3 text-center text-green-400">{s.won}</td>
                    <td className="p-3 text-center text-gray-400">{s.drawn}</td>
                    <td className="p-3 text-center text-red-400">{s.lost}</td>
                    <td className="p-3 text-center text-gray-400 hidden sm:table-cell">{s.gf}</td>
                    <td className="p-3 text-center text-gray-400 hidden sm:table-cell">{s.ga}</td>
                    <td className="p-3 text-center text-gray-300">{s.gd > 0 ? `+${s.gd}` : s.gd}</td>
                    <td className="p-3 text-center text-white font-bold">{s.points}</td>
                  </>
                )}
                {isBasketball(s) && (
                  <>
                    <td className="p-3 text-center text-green-400">{s.wins}</td>
                    <td className="p-3 text-center text-red-400">{s.losses}</td>
                    <td className="p-3 text-center text-gray-300">{s.pct}</td>
                    <td className="p-3 text-center text-gray-400">{s.gb}</td>
                    <td className="p-3 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded ${s.streak.startsWith("W") ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                        {s.streak}
                      </span>
                    </td>
                  </>
                )}
                {isCricket(s) && (
                  <>
                    <td className="p-3 text-center text-gray-400">{s.played}</td>
                    <td className="p-3 text-center text-green-400">{s.won}</td>
                    <td className="p-3 text-center text-red-400">{s.lost}</td>
                    <td className="p-3 text-center text-gray-300">{s.nrr}</td>
                    <td className="p-3 text-center text-white font-bold">{s.points}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Standings/league table component with sport-specific columns.
 * Dependencies: react, @/types
 * Features: Football (Pts, GD), Basketball (PCT, Streak), Cricket (NRR)
 * To run: Used in standings page.
 */
