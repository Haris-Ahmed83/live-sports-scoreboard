"use client";

import { FootballPlayer, BasketballPlayer, CricketPlayer } from "@/types";

type Player = FootballPlayer | BasketballPlayer | CricketPlayer;

export default function PlayerStatsTable({ players, sport }: { players: Player[]; sport: string }) {
  return (
    <div className="bg-dark-100 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 text-xs uppercase border-b border-gray-800">
              <th className="text-left p-3">#</th>
              <th className="text-left p-3">Player</th>
              <th className="text-left p-3">Team</th>
              {sport === "football" && (
                <>
                  <th className="p-3 text-center">Goals</th>
                  <th className="p-3 text-center">Assists</th>
                  <th className="p-3 text-center">Matches</th>
                  <th className="p-3 text-center">Rating</th>
                </>
              )}
              {sport === "basketball" && (
                <>
                  <th className="p-3 text-center">PPG</th>
                  <th className="p-3 text-center">RPG</th>
                  <th className="p-3 text-center">APG</th>
                  <th className="p-3 text-center">SPG</th>
                </>
              )}
              {sport === "cricket" && (
                <>
                  <th className="p-3 text-center">Runs</th>
                  <th className="p-3 text-center">Avg</th>
                  <th className="p-3 text-center">SR</th>
                  <th className="p-3 text-center">50s</th>
                  <th className="p-3 text-center">100s</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {players.map((p, i) => (
              <tr key={p.name} className="hover:bg-gray-800/30 transition-colors">
                <td className="p-3 text-gray-500">{i + 1}</td>
                <td className="p-3 text-white font-medium">{p.name}</td>
                <td className="p-3 text-gray-400">{p.team}</td>
                {sport === "football" && "goals" in p && (
                  <>
                    <td className="p-3 text-center text-yellow-400 font-bold">{p.goals}</td>
                    <td className="p-3 text-center text-gray-300">{p.assists}</td>
                    <td className="p-3 text-center text-gray-400">{p.matches}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${p.rating >= 8 ? "bg-green-500/20 text-green-400" : p.rating >= 7 ? "bg-yellow-500/20 text-yellow-400" : "bg-gray-500/20 text-gray-400"}`}>
                        {p.rating}
                      </span>
                    </td>
                  </>
                )}
                {sport === "basketball" && "ppg" in p && (
                  <>
                    <td className="p-3 text-center text-yellow-400 font-bold">{p.ppg}</td>
                    <td className="p-3 text-center text-gray-300">{p.rpg}</td>
                    <td className="p-3 text-center text-gray-300">{p.apg}</td>
                    <td className="p-3 text-center text-gray-400">{p.spg}</td>
                  </>
                )}
                {sport === "cricket" && "runs" in p && (
                  <>
                    <td className="p-3 text-center text-yellow-400 font-bold">{p.runs}</td>
                    <td className="p-3 text-center text-gray-300">{p.average}</td>
                    <td className="p-3 text-center text-gray-300">{p.strikeRate}</td>
                    <td className="p-3 text-center text-gray-400">{p.fifties}</td>
                    <td className="p-3 text-center text-primary-400 font-bold">{p.hundreds}</td>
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
 * Player statistics table component.
 * Dependencies: react, @/types
 * Features: Sport-specific stats columns, color-coded ratings
 * To run: Used in players page.
 */
