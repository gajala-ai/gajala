import type {
  StatusResponse,
  RunsResponse,
  BlueprintsResponse,
  SignalsResponse,
  ActivityResponse,
} from "./types";

const BASE = process.env.API_BASE_URL || "http://localhost:3100";
const KEY = process.env.API_KEY || "";

async function apiFetch<T>(endpoint: string, revalidate = 60): Promise<T> {
  const res = await fetch(`${BASE}${endpoint}`, {
    headers: { Authorization: `Bearer ${KEY}` },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`API ${endpoint}: ${res.status}`);
  return res.json() as Promise<T>;
}

export const getStatus = () => apiFetch<StatusResponse>("/api/status", 30);
export const getRuns = () => apiFetch<RunsResponse>("/api/runs", 60);
export const getBlueprints = () => apiFetch<BlueprintsResponse>("/api/blueprints", 120);
export const getBlueprint = (slug: string) => apiFetch<Record<string, unknown>>(`/api/blueprint/${slug}`, 120);
export const getSignals = () => apiFetch<SignalsResponse>("/api/signals", 60);
export const getActivity = () => apiFetch<ActivityResponse>("/api/activity", 60);
