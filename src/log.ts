// One structured stdout line per tool call (spec v0.7.14 §8.4, T-15). Enums, status codes, integers only.
// No tokens, headers, URLs, bodies or upstream text can be logged: the entry type has no field for them.

export type Delivery = "delivered" | "client_disconnected";

export interface ToolLogEntry {
  event: "tool_call";
  tool: string;
  health?: { status: string; reason: string | null; source: string };
  repository?: { status: string; outcome: string; reason: string | null; source: string };
  latency_ms: number;
  github_calls_in_window: number;
  delivery: Delivery;
}
export interface CancelLogEntry {
  event: "cancel_ignored_unmatchable";
  delivery: Delivery;
}
export type LogEntry = ToolLogEntry | CancelLogEntry;

export interface Logger {
  log(entry: LogEntry): void;
}

const str = (v: unknown): string | null => (typeof v === "string" ? v.slice(0, 64) : null);
const int = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.round(v)) : 0);

/** Builds the line from a whitelist of fields; anything else on the object is dropped. */
export function formatLogLine(entry: LogEntry, nowMs: number): string {
  const base = { timestamp: new Date(nowMs).toISOString() };
  if (entry.event === "cancel_ignored_unmatchable") {
    return JSON.stringify({ ...base, event: entry.event, delivery: entry.delivery });
  }
  const out: Record<string, unknown> = {
    ...base,
    event: "tool_call",
    tool: str(entry.tool),
    latency_ms: int(entry.latency_ms),
    github_calls_in_window: int(entry.github_calls_in_window),
    delivery: entry.delivery,
  };
  if (entry.health) {
    out["health"] = { status: str(entry.health.status), reason: str(entry.health.reason), source: str(entry.health.source) };
  }
  if (entry.repository) {
    out["repository"] = {
      status: str(entry.repository.status), outcome: str(entry.repository.outcome),
      reason: str(entry.repository.reason), source: str(entry.repository.source),
    };
  }
  return JSON.stringify(out);
}

export function createLogger(write: (line: string) => void, now: () => number = () => Date.now()): Logger {
  return { log: (entry) => write(formatLogLine(entry, now())) };
}
