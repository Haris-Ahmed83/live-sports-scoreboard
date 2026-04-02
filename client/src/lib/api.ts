const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const WS_URL = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:5000";

async function fetchApi<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const json = await res.json();
  return json.data;
}

export async function getMatches(sport?: string, status?: string) {
  const params = new URLSearchParams();
  if (sport && sport !== "all") params.set("sport", sport);
  if (status) params.set("status", status);
  const query = params.toString();
  return fetchApi(`/matches${query ? `?${query}` : ""}`);
}

export async function getMatchById(id: string) {
  return fetchApi(`/matches/${id}`);
}

export async function getLiveMatches() {
  return fetchApi("/matches/live");
}

export async function getUpcomingMatches() {
  return fetchApi("/matches/upcoming");
}

export async function getStandings(sport?: string) {
  return fetchApi(`/standings${sport ? `/${sport}` : ""}`);
}

export async function getPlayerStats(sport?: string) {
  return fetchApi(`/players${sport ? `/${sport}` : ""}`);
}

export function createWebSocket(onMessage: (data: unknown) => void) {
  const ws = new WebSocket(WS_URL);

  ws.onopen = () => console.log("WebSocket connected");
  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onMessage(data);
    } catch (e) {
      console.error("Failed to parse WebSocket message:", e);
    }
  };
  ws.onerror = (error) => console.error("WebSocket error:", error);
  ws.onclose = () => {
    console.log("WebSocket disconnected. Reconnecting in 3s...");
    setTimeout(() => createWebSocket(onMessage), 3000);
  };

  return ws;
}

export { API_BASE, WS_URL };

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * API utility functions for frontend-backend communication.
 * Dependencies: None (uses native fetch and WebSocket)
 * Environment variables (optional):
 *   NEXT_PUBLIC_API_URL - Backend API URL (default: http://localhost:5000/api)
 *   NEXT_PUBLIC_WS_URL  - WebSocket URL (default: ws://localhost:5000)
 * To run: Imported by hooks and components.
 */
