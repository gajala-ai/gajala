export interface Agent {
  id: string;
  name: string;
  emoji: string;
  role: string;
  status: "active" | "idle" | "not_onboarded";
  lastActivity: string | null;
}

export interface PipelineInfo {
  status: string;
  lastScoutRun: string | null;
  lastCompletedRun: Record<string, unknown> | null;
  velocityEnforcement: string;
}

export interface StatusResponse {
  pipeline: PipelineInfo;
  agents: Agent[];
}

export interface RunEntry {
  timestamp: number;
  jobId: string;
  status: string;
  summary: string;
  durationMs: number;
  model: string;
  error: string | null;
  usage: Record<string, unknown> | null;
}

export interface RunsResponse {
  runs: RunEntry[];
  total: number;
}

export interface BlueprintSummary {
  slug: string;
  name: string;
  tagline: string;
  techStack: string[];
  status: string;
  date: string;
  type: string;
}

export interface BlueprintsResponse {
  blueprints: BlueprintSummary[];
}

export interface SignalsResponse {
  scout: Record<string, unknown> | null;
  signals: Record<string, unknown> | null;
  validator: Record<string, unknown> | null;
}

export interface ActivityEvent {
  type: string;
  date: string;
  timestamp?: number;
  status?: string;
  summary?: string;
  content?: string;
  durationMs?: number;
  model?: string;
  error?: string | null;
}

export interface ActivityResponse {
  events: ActivityEvent[];
}
