"use client";

import { useState, useEffect } from "react";
import { getStandings } from "@/lib/api";
import StandingsTable from "@/components/StandingsTable";
import { Trophy } from "lucide-react";

type StandingsData = Record<string, Record<string, unknown[]>>;

const sportTabs = [
  { value: "football", label: "Football", color: "bg-sport-football" },
  { value: "basketball", label: "Basketball", color: "bg-sport-basketball" },
  { value: "cricket", label: "Cricket", color: "bg-sport-cricket" }
];

export default function StandingsPage() {
  const [standings, setStandings] = useState<StandingsData>({});
  const [activeSport, setActiveSport] = useState("football");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStandings()
      .then((data) => setStandings(data as StandingsData))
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

  const sportData = standings[activeSport] || {};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-500" />
          Standings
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

      <div className="space-y-6">
        {Object.entries(sportData).map(([league, data]) => (
          <StandingsTable key={league} league={league} standings={data as never[]} sport={activeSport} />
        ))}
      </div>
    </div>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Standings page showing league tables for all sports.
 * Dependencies: react, lucide-react, @/lib/api, @/components/StandingsTable
 * Route: /standings
 * Features: Sport tabs, league tables with sport-specific columns
 * To run: cd client && npm run dev, then visit http://localhost:3000/standings
 */
