"use client";

import { useSports } from "@/context/SportsContext";
import Commentary from "@/components/Commentary";
import MatchStats from "@/components/MatchStats";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar } from "lucide-react";
export default function MatchDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const { matches } = useSports();
  const match = matches.find((m) => m.id === id);

  if (!match) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg mb-4">Match not found</p>
        <Link href="/" className="text-primary-400 hover:underline">Back to home</Link>
      </div>
    );
  }

  const sportLabel = match.sport.charAt(0).toUpperCase() + match.sport.slice(1);

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to matches
      </Link>

      <div className="bg-dark-100 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-1 rounded-full ${
              match.sport === "football" ? "bg-sport-football/20 text-green-400" :
              match.sport === "cricket" ? "bg-sport-cricket/20 text-orange-400" :
              "bg-sport-basketball/20 text-red-400"
            }`}>
              {sportLabel} - {match.league}
            </span>
          </div>
          {match.status === "live" && (
            <span className="flex items-center gap-1 text-sm font-bold text-red-400">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse-live" />
              LIVE
              {match.sport === "football" && match.minute && <span className="text-gray-400 font-normal ml-1">{match.minute}&apos;</span>}
              {match.sport === "basketball" && <span className="text-gray-400 font-normal ml-1">Q{match.quarter} {match.timeRemaining}</span>}
            </span>
          )}
          {match.status === "finished" && <span className="text-gray-500 font-medium">Full Time</span>}
          {match.status === "upcoming" && <span className="text-yellow-500 font-medium">Upcoming</span>}
        </div>

        <div className="flex items-center justify-center gap-8 mb-6">
          <div className="text-center flex-1">
            <span className="text-4xl mb-2 block">{match.homeTeam.logo}</span>
            <h2 className="text-white font-bold text-lg">{match.homeTeam.name}</h2>
          </div>
          <div className="text-center px-6">
            <div className="text-4xl font-bold text-white mb-1">
              {match.homeTeam.score} - {match.awayTeam.score}
            </div>
            {match.sport === "cricket" && match.batting && (
              <p className="text-xs text-primary-400">{match.batting} batting</p>
            )}
          </div>
          <div className="text-center flex-1">
            <span className="text-4xl mb-2 block">{match.awayTeam.logo}</span>
            <h2 className="text-white font-bold text-lg">{match.awayTeam.name}</h2>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{match.venue}</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(match.startTime).toLocaleDateString()} {new Date(match.startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Commentary entries={match.commentary} sport={match.sport} />
        <MatchStats match={match} />
      </div>
    </div>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Match detail page with scores, commentary, and statistics.
 * Dependencies: react, next/link, lucide-react, @/context/SportsContext, @/components/*
 * Route: /match/[id] (dynamic route)
 * Features: Live score header, commentary feed, match stats
 * To run: cd client && npm run dev, click any match card to navigate here.
 */
