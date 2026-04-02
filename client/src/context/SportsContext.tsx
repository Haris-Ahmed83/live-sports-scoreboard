"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { Match, Sport } from "@/types";
import { getMatches, createWebSocket } from "@/lib/api";

interface Notification {
  id: string;
  message: string;
  matchId: string;
  timestamp: number;
  type: "goal" | "score" | "update" | "yellowCard";
}

interface SportsContextType {
  matches: Match[];
  liveMatches: Match[];
  selectedSport: Sport;
  setSelectedSport: (sport: Sport) => void;
  notifications: Notification[];
  clearNotifications: () => void;
  notificationsEnabled: boolean;
  toggleNotifications: () => void;
  loading: boolean;
}

const SportsContext = createContext<SportsContextType | null>(null);

export function SportsProvider({ children }: { children: React.ReactNode }) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedSport, setSelectedSport] = useState<Sport>("all");
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const wsRef = useRef<WebSocket | null>(null);

  const liveMatches = matches.filter((m) => m.status === "live");

  const fetchMatches = useCallback(async () => {
    try {
      const data = await getMatches() as Match[];
      setMatches(data);
    } catch (err) {
      console.error("Failed to fetch matches:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  useEffect(() => {
    const ws = createWebSocket((data: unknown) => {
      const msg = data as { type: string; data: { matchId: string; match: Match; event: { type: string; text: string } } | Match[] };

      if (msg.type === "scoreUpdate" && !Array.isArray(msg.data)) {
        const update = msg.data;
        setMatches((prev) =>
          prev.map((m) => (m.id === update.matchId ? update.match : m))
        );

        if (notificationsEnabled && update.event && (update.event.type === "goal" || update.event.type === "score")) {
          const notif: Notification = {
            id: `${Date.now()}-${update.matchId}`,
            message: update.event.text,
            matchId: update.matchId,
            timestamp: Date.now(),
            type: update.event.type as Notification["type"]
          };
          setNotifications((prev) => [notif, ...prev].slice(0, 50));

          if ("Notification" in window && Notification.permission === "granted") {
            new Notification("Score Update", { body: update.event.text, icon: "/favicon.ico" });
          }
        }
      }
    });
    wsRef.current = ws;

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, [notificationsEnabled]);

  const clearNotifications = () => setNotifications([]);
  const toggleNotifications = () => {
    setNotificationsEnabled((prev) => !prev);
    if (!notificationsEnabled && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  };

  return (
    <SportsContext.Provider
      value={{ matches, liveMatches, selectedSport, setSelectedSport, notifications, clearNotifications, notificationsEnabled, toggleNotifications, loading }}
    >
      {children}
    </SportsContext.Provider>
  );
}

export function useSports() {
  const context = useContext(SportsContext);
  if (!context) throw new Error("useSports must be used within SportsProvider");
  return context;
}

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * React Context for global sports state management.
 * Dependencies: react, @/types, @/lib/api
 * Features:
 *   - Centralized match data state
 *   - WebSocket real-time updates
 *   - Push notification management
 *   - Sport filter state
 * To run: Wraps the app in src/app/layout.tsx
 */
