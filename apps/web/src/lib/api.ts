/**
 * Typed client for the DevPilot NestJS API. All responses share the
 * `{ success, data, timestamp }` envelope produced by TransformInterceptor.
 */
export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

interface Envelope<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

// Module-level bearer token, kept in sync by the auth store.
let authToken: string | null = null;
export function setApiToken(token: string | null) {
  authToken = token;
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...init?.headers,
    },
  });
  const body = (await res.json().catch(() => null)) as Envelope<T> | { error?: string } | null;
  if (!res.ok) {
    const message = (body as { error?: string })?.error ?? `API ${res.status}`;
    throw new ApiError(res.status, typeof message === "string" ? message : "Request failed");
  }
  return (body as Envelope<T>).data;
}

// ---------- Types ----------
export interface HealthStatus {
  status: string;
  uptime: number;
  service: string;
}

export interface AuthResult {
  accessToken: string;
  refreshToken: string;
  user: { id: string; email: string };
}

export type AnalysisStatus = "queued" | "running" | "completed" | "failed";

export interface Finding {
  severity: "critical" | "high" | "medium" | "low";
  category: "security" | "performance" | "bug" | "smell";
  title: string;
  line: number;
  description: string;
  suggestion: string;
}

export interface Analysis {
  _id: string;
  kind: "code-review" | "architecture" | "documentation";
  status: AnalysisStatus;
  progress: number;
  language?: string;
  score?: number;
  summary?: string;
  provider?: string;
  findings: Finding[];
  error?: string;
}

export interface CreateAnalysisInput {
  kind: "code-review" | "architecture" | "documentation";
  source: string;
  language?: string;
  provider?: "gemini" | "openai" | "claude";
}

// ---------- Endpoints ----------
export const api = {
  health: () => request<HealthStatus>("/health"),
  register: (body: { email: string; password: string; name?: string }) =>
    request<AuthResult>("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) =>
    request<AuthResult>("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => request<{ id: string; email: string }>("/auth/me"),
  createAnalysis: (body: CreateAnalysisInput) =>
    request<Analysis>("/analyses", { method: "POST", body: JSON.stringify(body) }),
  getAnalysis: (id: string) => request<Analysis>(`/analyses/${id}`),
  listAnalyses: () => request<Analysis[]>("/analyses"),
};
