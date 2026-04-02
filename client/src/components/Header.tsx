"use client";

import { useState } from "react";
import { useSports } from "@/context/SportsContext";
import { Sport } from "@/types";
import { Trophy, Bell, BellOff, X, Menu } from "lucide-react";
import Link from "next/link";

const sports: { value: Sport; label: string; color: string }[] = [
  { value: "all", label: "All Sports", color: "bg-primary-600" },
  { value: "football", label: "Football", color: "bg-sport-football" },
  { value: "cricket", label: "Cricket", color: "bg-sport-cricket" },
  { value: "basketball", label: "Basketball", color: "bg-sport-basketball" }
];

export default function Header() {
  const { selectedSport, setSelectedSport, notifications, clearNotifications, notificationsEnabled, toggleNotifications, liveMatches } = useSports();
  const [showNotifs, setShowNotifs] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="bg-dark-200 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Trophy className="w-7 h-7 text-primary-400" />
            <span className="text-xl font-bold text-white">LiveScore</span>
            {liveMatches.length > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full animate-pulse-live">
                {liveMatches.length} LIVE
              </span>
            )}
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {sports.map((s) => (
              <button
                key={s.value}
                onClick={() => setSelectedSport(s.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedSport === s.value
                    ? `${s.color} text-white`
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/standings" className="hidden md:block text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-800 transition-all">
              Standings
            </Link>
            <Link href="/players" className="hidden md:block text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-800 transition-all">
              Players
            </Link>

            <button onClick={toggleNotifications} className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-all">
              {notificationsEnabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setShowNotifs(!showNotifs)}
                className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-all relative"
              >
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {notifications.length > 9 ? "9+" : notifications.length}
                  </span>
                )}
              </button>

              {showNotifs && (
                <div className="absolute right-0 mt-2 w-80 bg-dark-100 border border-gray-700 rounded-xl shadow-2xl max-h-96 overflow-y-auto">
                  <div className="flex items-center justify-between p-3 border-b border-gray-700">
                    <span className="text-white font-semibold">Notifications</span>
                    <div className="flex gap-2">
                      <button onClick={clearNotifications} className="text-xs text-gray-400 hover:text-white">Clear all</button>
                      <button onClick={() => setShowNotifs(false)}><X className="w-4 h-4 text-gray-400" /></button>
                    </div>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="p-4 text-gray-500 text-sm text-center">No notifications yet</p>
                  ) : (
                    notifications.slice(0, 20).map((n) => (
                      <div key={n.id} className="p-3 border-b border-gray-800 hover:bg-gray-800/50 animate-slide-in">
                        <p className="text-sm text-white">{n.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{new Date(n.timestamp).toLocaleTimeString()}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2 text-gray-400 hover:text-white">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="md:hidden pb-4 space-y-1">
            {sports.map((s) => (
              <button
                key={s.value}
                onClick={() => { setSelectedSport(s.value); setMobileMenu(false); }}
                className={`block w-full text-left px-4 py-2 rounded-lg text-sm ${
                  selectedSport === s.value ? `${s.color} text-white` : "text-gray-400 hover:bg-gray-800"
                }`}
              >
                {s.label}
              </button>
            ))}
            <Link href="/standings" className="block px-4 py-2 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-gray-800">
              Standings
            </Link>
            <Link href="/players" className="block px-4 py-2 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-gray-800">
              Players
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Header component with navigation, sport filters, and notifications.
 * Dependencies: react, next/link, lucide-react, @/context/SportsContext
 * Features: Sport filter tabs, notification bell, mobile menu
 * To run: Rendered in src/app/layout.tsx
 */
