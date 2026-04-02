"use client";

import { useSports } from "@/context/SportsContext";
import MatchCard from "@/components/MatchCard";
import { Zap, Clock, CheckCircle } from "lucide-react";

export default function Home() {
  const { matches, selectedSport, loading } = useSports();

  const filtered = selectedSport === "all" ? matches : matches.filter((m) => m.sport === selectedSport);
  const live = filtered.filter((m) => m.status === "live");
  const upcoming = filtered.filter((m) => m.status === "upcoming");
  const finished = filtered.filter((m) => m.status === "finished");

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading matches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {live.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-red-500" />
            Live Now
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">{live.length}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {live.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-500" />
            Upcoming Matches
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcoming.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      )}

      {finished.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-gray-500" />
            Recent Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {finished.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No matches found for this sport.</p>
        </div>
      )}
    </div>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Home page showing all matches grouped by status.
 * Dependencies: react, lucide-react, @/context/SportsContext, @/components/MatchCard
 * Features: Live/Upcoming/Finished sections, sport filtering, loading state
 * To run: cd client && npm run dev, then visit http://localhost:3000
 */
