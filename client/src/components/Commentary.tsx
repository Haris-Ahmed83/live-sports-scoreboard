"use client";

import { CommentaryEntry } from "@/types";
import { MessageCircle } from "lucide-react";

export default function Commentary({ entries, sport }: { entries: CommentaryEntry[]; sport: string }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="bg-dark-100 rounded-xl p-6 text-center">
        <MessageCircle className="w-8 h-8 text-gray-600 mx-auto mb-2" />
        <p className="text-gray-500">No commentary available yet.</p>
      </div>
    );
  }

  function getTimeLabel(entry: CommentaryEntry) {
    if (entry.minute !== undefined) return `${entry.minute}'`;
    if (entry.over) return `${entry.over} ov`;
    if (entry.time) return entry.time;
    return "";
  }

  function getHighlight(text: string) {
    if (text.includes("GOAL") || text.includes("SIX") || text.includes("WICKET")) return "border-l-yellow-500 bg-yellow-500/5";
    if (text.includes("FOUR") || text.includes("three-pointer") || text.includes("dunk")) return "border-l-primary-500 bg-primary-500/5";
    return "border-l-gray-700";
  }

  return (
    <div className="bg-dark-100 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-gray-800">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary-400" />
          Live Commentary
        </h3>
      </div>
      <div className="divide-y divide-gray-800/50 max-h-96 overflow-y-auto">
        {entries.map((entry, i) => (
          <div key={i} className={`p-3 border-l-2 ${getHighlight(entry.text)} animate-slide-in`}>
            <div className="flex gap-3">
              <span className="text-xs text-primary-400 font-mono min-w-[60px] pt-0.5">{getTimeLabel(entry)}</span>
              <p className="text-sm text-gray-300">{entry.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Live commentary component with highlighted events.
 * Dependencies: react, lucide-react, @/types
 * Features: Color-coded events (goals, wickets, 3-pointers), scrollable list
 * To run: Used in match detail page.
 */
