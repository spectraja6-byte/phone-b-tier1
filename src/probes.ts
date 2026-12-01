// probeHealth() and probeRepositoryHead(): called only by the coordinators (spec v0.7.14 §6, §8.3).
import {
  classifyHealth, classifyRepository, declaredLengthOf, isJsonMediaType,
  type BodyResult, type HealthClassification, type RateLimitHeaders, type RepoClassification,
} from "./classify.js";
import {
  GITHUB_API_VERSION, GITHUB_BODY_CAP_BYTES, GITHUB_TIMEOUT_MS, HEALTH_BODY_CAP_BYTES, HEALTH_TIMEOUT_MS,
} from "./limits.js";
import { safeFetch, type FetchImpl } from "./safe-fetch.js";

export interface ProbeDeps {
  url: string;
  fetchImpl?: FetchImpl;
  shutdownSignal?: AbortSignal;
  /** Monotonic milliseconds. */
  mono: () => number;
  timeoutMs?: number;
  capBytes?: number;
}

export type HealthProbeResult =
  | { aborted: true }
  | { aborted?: false; classification: HealthClassification; latencyMs: number | null };

export async function probeHealth(d: ProbeDeps): Promise<HealthProbeResult> {
  const cap = d.capBytes ?? HEALTH_BODY_CAP_BYTES;
  const start = d.mono();
  const f = await safeFetch(d.url, {
    headers: { "User-Agent": "phone-b-status-readonly", Accept: "application/json" },
    timeoutMs: d.timeoutMs ?? HEALTH_TIMEOUT_MS,
    capBytes: cap,
    ...(d.fetchImpl ? { fetchImpl: d.fetchImpl } : {}),
    ...(d.shutdownSignal ? { shutdownSignal: d.shutdownSignal } : {}),
  });
  if (f.kind === "transport") {
    if (f.error === "aborted") return { aborted: true };
    return { classification: classifyHealth({ transport: f.error, capBytes: cap }), latencyMs: null };
  }
  const contentType = f.header("content-type");
  const declaredLength = declaredLengthOf(f.header("content-length"));
  // The body is read only for a 200 with a JSON media type and a declared length within the cap.
  const readIt =
    f.status === 200 && isJsonMediaType(contentType) && !(declaredLength !== null && declaredLength > cap);
  let body: BodyResult | null = null;
  if (readIt) body = await f.readBody();
  else f.discard();
  const classification = classifyHealth({ status: f.status, contentType, declaredLength, body, capBytes: cap });
  return { classification, latencyMs: Math.max(0, Math.round(d.mono() - start)) };
}

export interface RepoProbeReceived {
  headers: RateLimitHeaders;
  /** Wall clock (ms) at the moment the status line and headers arrived. */
  wallAtReceiptMs: number;
}
export type RepoProbeResult =
  | { aborted: true }
  | { aborted?: false; classification: RepoClassification; received: RepoProbeReceived | null };

export async function probeRepositoryHead(d: ProbeDeps & { wall: () => number }): Promise<RepoProbeResult> {
  const cap = d.capBytes ?? GITHUB_BODY_CAP_BYTES;
  const f = await safeFetch(d.url, {
    headers: {
      "User-Agent": "phone-b-status-readonly",
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": GITHUB_API_VERSION,
    },
    timeoutMs: d.timeoutMs ?? GITHUB_TIMEOUT_MS,
    capBytes: cap,
    ...(d.fetchImpl ? { fetchImpl: d.fetchImpl } : {}),
    ...(d.shutdownSignal ? { shutdownSignal: d.shutdownSignal } : {}),
  });
  if (f.kind === "transport") {
    if (f.error === "aborted") return { aborted: true };
    // No status line and headers: no HTTP response exists and no rate-limit information (RL-3a(3)).
    return {
      classification: classifyRepository({ transport: f.error === "timeout" ? "timeout" : "network_error", capBytes: cap }),
      received: null,
    };
  }
  // Headers are captured at receipt and survive any later body failure (RL-3a(3a)).
  const received: RepoProbeReceived = {
    headers: {
      status: f.status,
      remaining: f.header("x-ratelimit-remaining"),
      reset: f.header("x-ratelimit-reset"),
      retryAfter: f.header("retry-after"),
    },
    wallAtReceiptMs: d.wall(),
  };
  const contentType = f.header("content-type");
  const declaredLength = declaredLengthOf(f.header("content-length"));
  const readIt =
    f.status === 200 && isJsonMediaType(contentType) && !(declaredLength !== null && declaredLength > cap);
  let body: BodyResult | null = null;
  if (readIt) body = await f.readBody();
  else f.discard();
  const classification = classifyRepository({ status: f.status, contentType, declaredLength, body, capBytes: cap });
  return { classification, received };
}
