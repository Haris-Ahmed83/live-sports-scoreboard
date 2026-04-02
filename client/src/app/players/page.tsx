"use client";

import { useState, useEffect } from "react";
import { getPlayerStats } from "@/lib/api";
import PlayerStatsTable from "@/components/PlayerStatsTable";
import { Users } from "lucide-react";

type PlayerData = Record<string, unknown[]>;

const sportTabs = [
  { value: "football", label: "Football", color: "bg-sport-football" },
  { value: "basketball", label: "Basketball", color: "bg-sport-basketball" },
  { value: "cricket", label: "Cricket", color: "bg-sport-cricket" }
];

export default function PlayersPage() {
  const [playerData, setPlayerData] = useState<PlayerData>({});
  const [activeSport, setActiveSport] = useState("football");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPlayerStats()
      .then((data) => setPlayerData(data as PlayerData))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const players = playerData[activeSport] || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Users className="w-6 h-6 text-primary-400" />
          Player Stats
        </h1>
        <div className="flex gap-1">
          {sportTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveSport(tab.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeSport === tab.value ? `${tab.color} text-white` : "text-gray-400 hover:text-white hover:bg-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <PlayerStatsTable players={players as never[]} sport={activeSport} />
    </div>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Player statistics page.
 * Dependencies: react, lucide-react, @/lib/api, @/components/PlayerStatsTable
 * Route: /players
 * Features: Sport tabs, player stats tables with sport-specific columns
 * To run: cd client && npm run dev, then visit http://localhost:3000/players
 */
