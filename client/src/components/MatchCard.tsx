"use client";

import { Match } from "@/types";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";

const sportColors: Record<string, string> = {
  football: "border-sport-football",
  cricket: "border-sport-cricket",
  basketball: "border-sport-basketball"
};

const sportBadgeColors: Record<string, string> = {
  football: "bg-sport-football/20 text-green-400",
  cricket: "bg-sport-cricket/20 text-orange-400",
  basketball: "bg-sport-basketball/20 text-red-400"
};

function StatusBadge({ status }: { status: string }) {
  if (status === "live") {
    return (
      <span className="flex items-center gap-1 text-xs font-bold text-red-400">
        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse-live" />
        LIVE
      </span>
    );
  }
  if (status === "finished") return <span className="text-xs text-gray-500 font-medium">FT</span>;
  return <span className="text-xs text-yellow-500 font-medium">Upcoming</span>;
}

function MatchTime({ match }: { match: Match }) {
  if (match.sport === "football" && match.minute) return <span className="text-xs text-gray-400">{match.minute}&apos;</span>;
  if (match.sport === "basketball" && match.quarter) return <span className="text-xs text-gray-400">Q{match.quarter} {match.timeRemaining}</span>;
  if (match.sport === "cricket" && match.overs && match.overs !== "0") return <span className="text-xs text-gray-400">{match.overs} ov</span>;
  if (match.status === "upcoming") {
    return (
      <span className="text-xs text-gray-400 flex items-center gap-1">
        <Clock className="w-3 h-3" />
        {new Date(match.startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </span>
    );
  }
  return null;
}

export default function MatchCard({ match }: { match: Match }) {
  return (
    <Link href={`/match/${match.id}`}>
      <div className={`bg-dark-100 border-l-4 ${sportColors[match.sport]} rounded-xl p-4 hover:bg-gray-800/70 transition-all cursor-pointer group`}>
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs px-2 py-1 rounded-full ${sportBadgeColors[match.sport]}`}>
            {match.league}
          </span>
          <div className="flex items-center gap-2">
            <MatchTime match={match} />
            <StatusBadge status={match.status} />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{match.homeTeam.logo}</span>
                <span className="text-white font-medium text-sm group-hover:text-primary-400 transition-colors">
                  {match.homeTeam.name}
                </span>
              </div>
              <span className={`text-xl font-bold ${match.status === "live" ? "text-white" : "text-gray-400"}`}>
                {match.homeTeam.score}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{match.awayTeam.logo}</span>
                <span className="text-white font-medium text-sm group-hover:text-primary-400 transition-colors">
                  {match.awayTeam.name}
                </span>
              </div>
              <span className={`text-xl font-bold ${match.status === "live" ? "text-white" : "text-gray-400"}`}>
                {match.awayTeam.score}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1 text-xs text-gray-500">
          <MapPin className="w-3 h-3" />
          {match.venue}
        </div>

        {match.status === "live" && match.commentary.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-800">
            <p className="text-xs text-gray-400 truncate">
              <span className="text-primary-400">Latest:</span> {match.commentary[0].text}
            </p>
          </div>
        )}
      </div>
    </Link>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Match card component for displaying match summaries.
 * Dependencies: react, next/link, lucide-react, @/types
 * Features: Live status indicator, sport-themed borders, latest commentary
 * To run: Used in home page and match listing components.
 */
