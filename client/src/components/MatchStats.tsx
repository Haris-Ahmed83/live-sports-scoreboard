"use client";

import { Match } from "@/types";
import { BarChart3 } from "lucide-react";

function StatBar({ label, home, away }: { label: string; home: number | string; away: number | string }) {
  const h = typeof home === "string" ? parseFloat(home) : home;
  const a = typeof away === "string" ? parseFloat(away) : away;
  const total = h + a || 1;

  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-white font-medium">{home}</span>
        <span className="text-gray-400 text-xs uppercase">{label}</span>
        <span className="text-white font-medium">{away}</span>
      </div>
      <div className="flex gap-1 h-2">
        <div className="flex-1 bg-gray-800 rounded-full overflow-hidden flex justify-end">
          <div className="bg-primary-500 rounded-full transition-all duration-500" style={{ width: `${(h / total) * 100}%` }} />
        </div>
        <div className="flex-1 bg-gray-800 rounded-full overflow-hidden">
          <div className="bg-red-500 rounded-full transition-all duration-500" style={{ width: `${(a / total) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

export default function MatchStats({ match }: { match: Match }) {
  const stats = match.stats;
  if (!stats || Object.keys(stats).length === 0) {
    return (
      <div className="bg-dark-100 rounded-xl p-6 text-center">
        <BarChart3 className="w-8 h-8 text-gray-600 mx-auto mb-2" />
        <p className="text-gray-500">No statistics available yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-dark-100 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-gray-800">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary-400" />
          Match Statistics
        </h3>
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>{match.homeTeam.name}</span>
          <span>{match.awayTeam.name}</span>
        </div>
      </div>
      <div className="p-4">
        {match.sport === "football" && "possession" in stats && (
          <>
            <StatBar label="Possession %" home={stats.possession[0]} away={stats.possession[1]} />
            <StatBar label="Shots" home={stats.shots[0]} away={stats.shots[1]} />
            <StatBar label="Shots on Target" home={stats.shotsOnTarget[0]} away={stats.shotsOnTarget[1]} />
            <StatBar label="Corners" home={stats.corners[0]} away={stats.corners[1]} />
            <StatBar label="Fouls" home={stats.fouls[0]} away={stats.fouls[1]} />
            <StatBar label="Yellow Cards" home={stats.yellowCards[0]} away={stats.yellowCards[1]} />
            <StatBar label="Red Cards" home={stats.redCards[0]} away={stats.redCards[1]} />
          </>
        )}
        {match.sport === "basketball" && "fieldGoalPct" in stats && (
          <>
            <StatBar label="FG %" home={stats.fieldGoalPct[0]} away={stats.fieldGoalPct[1]} />
            <StatBar label="3PT %" home={stats.threePointPct[0]} away={stats.threePointPct[1]} />
            <StatBar label="Rebounds" home={stats.rebounds[0]} away={stats.rebounds[1]} />
            <StatBar label="Assists" home={stats.assists[0]} away={stats.assists[1]} />
            <StatBar label="Turnovers" home={stats.turnovers[0]} away={stats.turnovers[1]} />
            <StatBar label="Blocks" home={stats.blocks[0]} away={stats.blocks[1]} />
          </>
        )}
        {match.sport === "cricket" && "runRate" in stats && (
          <div className="space-y-3">
            <div className="flex justify-between p-3 bg-gray-800/50 rounded-lg">
              <span className="text-gray-400 text-sm">Run Rate</span>
              <span className="text-white font-medium">{stats.runRate}</span>
            </div>
            <div className="flex justify-between p-3 bg-gray-800/50 rounded-lg">
              <span className="text-gray-400 text-sm">Required Rate</span>
              <span className="text-yellow-400 font-medium">{stats.requiredRate}</span>
            </div>
            {stats.partnerships && (
              <div className="flex justify-between p-3 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400 text-sm">Partnership</span>
                <span className="text-white font-medium text-xs">{stats.partnerships}</span>
              </div>
            )}
            {stats.topScorer && (
              <div className="flex justify-between p-3 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400 text-sm">Top Scorer</span>
                <span className="text-primary-400 font-medium text-xs">{stats.topScorer}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Match statistics component with visual stat bars.
 * Dependencies: react, lucide-react, @/types
 * Features: Sport-specific stats, animated bars, color-coded comparisons
 * To run: Used in match detail page.
 */
