// Pure classification and rate-limit functions (spec v0.7.14 §4.6, §8.5). No I/O.
import {
  GITHUB_BODY_CAP_BYTES,
  HEALTH_BODY_CAP_BYTES,
  RL_ESCALATION_CAP_S,
  RL_FALLBACK_BLOCK_S,
  RL_MAX_DIGITS,
  RL_MIN_BLOCK_S,
} from "./limits.js";

export type BodyResult =
  | { kind: "complete"; bytes: Uint8Array }
  | { kind: "too_large" }
  | { kind: "incomplete" };

export type HealthReason =
  | "timeout" | "connection_failed" | "http_error" | "redirect_not_followed" | "unexpected_status"
  | "invalid_content_type" | "response_too_large" | "body_incomplete" | "unexpected_body" | "no_observation_yet";
export type HealthStatus = "up" | "http_failure" | "no_response" | "unexpected_response" | "unknown";
export type RepoReason =
  | "rate_limited" | "rate_limit_reset_pending" | "local_budget_exhausted" | "not_found" | "timeout"
  | "network_error" | "upstream_error" | "invalid_response" | "response_too_large" | "redirect_not_followed";

export interface HealthClassification {
  status: Exclude<HealthStatus, "unknown">;
  reason: HealthReason | null;
  http_status: number | null;
}

export interface HealthInput {
  transport?: "timeout" | "connection_failed";
  status?: number;
  contentType?: string | null;
  declaredLength?: number | null;
  body?: BodyResult | null;
  capBytes?: number;
}

/** Media type compared case-insensitively; parameters allowed (H6, G8). */
export function isJsonMediaType(contentType: string | null | undefined): boolean {
  if (contentType === null || contentType === undefined) return false;
  const semi = contentType.indexOf(";");
  const media = (semi === -1 ? contentType : contentType.slice(0, semi)).trim().toLowerCase();
  return media === "application/json";
}

/** Content-Length as a non-negative integer, or null if absent or not plain digits. */
export function declaredLengthOf(value: string | null): number | null {
  if (value === null) return null;
  const t = value.trim();
  if (!/^[0-9]{1,15}$/.test(t)) return null;
  return Number(t);
}

function decodeUtf8(bytes: Uint8Array): string | null {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

/** Health probe rules H1-H11; the first match decides. */
export function classifyHealth(input: HealthInput): HealthClassification {
  const cap = input.capBytes ?? HEALTH_BODY_CAP_BYTES;
  if (input.transport === "timeout") return { status: "no_response", reason: "timeout", http_status: null }; // H1
  if (input.transport === "connection_failed") return { status: "no_response", reason: "connection_failed", http_status: null }; // H2
  const s = input.status ?? 0;
  const r = (status: HealthClassification["status"], reason: HealthReason): HealthClassification => ({
    status, reason, http_status: s,
  });
  if (s >= 300 && s <= 399) return r("unexpected_response", "redirect_not_followed"); // H3
  if (s >= 400 && s <= 599) return r("http_failure", "http_error"); // H4
  if (s !== 200) return r("unexpected_response", "unexpected_status"); // H5
  if (!isJsonMediaType(input.contentType)) return r("unexpected_response", "invalid_content_type"); // H6
  if (input.declaredLength !== null && input.declaredLength !== undefined && input.declaredLength > cap) {
    return r("unexpected_response", "response_too_large"); // H7
  }
  const body = input.body ?? null;
  if (body !== null && body.kind === "too_large") return r("unexpected_response", "response_too_large"); // H8
  if (body === null || body.kind === "incomplete") return r("unexpected_response", "body_incomplete"); // H9
  const text = decodeUtf8(body.bytes);
  let ok = false;
  if (text !== null && text.length > 0) {
    try {
      const v: unknown = JSON.parse(text);
      if (typeof v === "object" && v !== null && !Array.isArray(v)) {
        const keys = Object.keys(v);
        ok = keys.length === 1 && keys[0] === "ok" && (v as Record<string, unknown>)["ok"] === true;
      }
    } catch {
      ok = false;
    }
  }
  if (!ok) return r("unexpected_response", "unexpected_body"); // H10
  return { status: "up", reason: null, http_status: s }; // H11
}

export interface RepoInput {
  transport?: "timeout" | "network_error";
  status?: number;
  contentType?: string | null;
  declaredLength?: number | null;
  body?: BodyResult | null;
  capBytes?: number;
}
export interface RepoClassification {
  outcome: "succeeded" | "failed";
  reason: RepoReason | null;
  sha: string | null;
}

const SHA_RE = /^[0-9a-f]{40}$/;
export function isValidSha(v: unknown): v is string {
  return typeof v === "string" && SHA_RE.test(v);
}

/** Repository probe rules G1-G11; the first match decides. */
export function classifyRepository(input: RepoInput): RepoClassification {
  const cap = input.capBytes ?? GITHUB_BODY_CAP_BYTES;
  const fail = (reason: RepoReason): RepoClassification => ({ outcome: "failed", reason, sha: null });
  if (input.transport === "timeout") return fail("timeout"); // G1
  if (input.transport === "network_error") return fail("network_error"); // G2
  const s = input.status ?? 0;
  if (s >= 300 && s <= 399) return fail("redirect_not_followed"); // G3
  if (s === 429 || s === 403) return fail("rate_limited"); // G4
  if (s === 404) return fail("not_found"); // G5
  if (s >= 400 && s <= 599) return fail("upstream_error"); // G6 (includes an API-version rejection)
  if (s !== 200) return fail("invalid_response"); // G7
  if (!isJsonMediaType(input.contentType)) return fail("invalid_response"); // G8
  if (input.declaredLength !== null && input.declaredLength !== undefined && input.declaredLength > cap) {
    return fail("response_too_large"); // G9
  }
  const body = input.body ?? null;
  if (body !== null && body.kind === "too_large") return fail("response_too_large"); // G9
  if (body === null || body.kind === "incomplete") return fail("invalid_response"); // G10
  const text = decodeUtf8(body.bytes);
  if (text === null) return fail("invalid_response");
  let sha: unknown;
  try {
    const v: unknown = JSON.parse(text);
    if (typeof v === "object" && v !== null && !Array.isArray(v)) {
      const commit = (v as Record<string, unknown>)["commit"];
      if (typeof commit === "object" && commit !== null && !Array.isArray(commit)) {
        sha = (commit as Record<string, unknown>)["sha"];
      }
    }
  } catch {
    return fail("invalid_response");
  }
  if (!isValidSha(sha)) return fail("invalid_response"); // G10
  return { outcome: "succeeded", reason: null, sha }; // G11
}

// ---------------------------------------------------------------------------------------------
// Rate-limit handling (§8.5)

/** The only header text that leaves the probe: null = header absent, otherwise the raw value. */
export interface RateLimitHeaders {
  status: number;
  remaining: string | null;
  reset: string | null;
  retryAfter: string | null;
}

export type Parsed = { state: "absent" } | { state: "valid"; value: number } | { state: "invalid" };

const INT_RE = new RegExp(`^[0-9]{1,${RL_MAX_DIGITS}}$`);

/** RL-1: a rate-limit integer is valid only as 1-10 ASCII digits; a comma list (repeated line) is invalid. */
export function parseRlInt(raw: string | null): Parsed {
  if (raw === null) return { state: "absent" };
  const t = raw.replace(/^[ \t]+|[ \t]+$/g, "");
  return INT_RE.test(t) ? { state: "valid", value: Number(t) } : { state: "invalid" };
}

/** RL-1: retry-after is delta-seconds of at least 1; zero and the HTTP-date form are invalid. */
export function parseRetryAfter(raw: string | null): Parsed {
  const p = parseRlInt(raw);
  if (p.state === "valid" && p.value < 1) return { state: "invalid" };
  return p;
}

export type RlCase = "C1" | "C2" | "C3" | "C4" | "C5" | "C6" | "C7" | "C8";

export interface RlAssessment {
  event: boolean;
  /** RL-1-valid remaining value, for output; else null. */
  remaining: number | null;
  /** RL-1-valid reset epoch that was still in the future at receipt, for output; else null. */
  resetEpoch: number | null;
  rlCase: RlCase | null;
  /** Block seconds for a run count n (n counts this event), or null when the case has none. */
  durationSeconds(n: number): number;
}

const doubled = (base: number, n: number): number => Math.min(base * 2 ** (n - 1), RL_ESCALATION_CAP_S);

/** RL-2 and RL-3: classify one received response (status line and headers only). */
export function assessRateLimit(h: RateLimitHeaders, wallNowMs: number): RlAssessment {
  const rem = parseRlInt(h.remaining);
  const after = parseRetryAfter(h.retryAfter);
  const resetP = parseRlInt(h.reset);
  const is2xx = h.status >= 200 && h.status <= 299;
  const remainingOut = rem.state === "valid" ? rem.value : null;

  // RL-1 conversion at receipt: delta = reset_epoch - wall clock; delta <= 0 is expired (invalid).
  let resetEpochOut: number | null = null;
  let delta: number | null = null;
  if (resetP.state === "valid") {
    const d = resetP.value - Math.floor(wallNowMs / 1000);
    if (d > 0) {
      resetEpochOut = resetP.value;
      delta = d;
    }
  }
  // T exists only when remaining is valid 0.
  const T: number | null = rem.state === "valid" && rem.value === 0 ? delta : null;
  const remZero = rem.state === "valid" && rem.value === 0;
  const retryPresent = h.retryAfter !== null;

  const none = (): RlAssessment => ({
    event: false, remaining: remainingOut, resetEpoch: resetEpochOut, rlCase: null, durationSeconds: () => 0,
  });

  // RL-2 event test.
  const event = h.status === 403 || h.status === 429 || (!is2xx && retryPresent) || (is2xx && remZero);
  if (!event) return none();

  let rlCase: RlCase;
  let duration: (n: number) => number;
  if (is2xx) {
    // retry-after is ignored on every 2xx; only remaining 0 reaches here (C5 / C6).
    if (T !== null) { rlCase = "C5"; duration = () => T; }
    else { rlCase = "C6"; duration = (n) => doubled(RL_FALLBACK_BLOCK_S, n); }
  } else if (after.state === "valid") {
    const A = after.value;
    if (remZero) {
      if (T !== null) { rlCase = "C1"; duration = () => Math.max(A, T); }
      else { rlCase = "C2"; duration = (n) => Math.max(A, doubled(RL_FALLBACK_BLOCK_S, n)); }
    } else { rlCase = "C3"; duration = () => A; }
  } else if (retryPresent) {
    // present but invalid (C4)
    rlCase = "C4";
    duration = (n) => Math.max(doubled(RL_FALLBACK_BLOCK_S, n), T ?? 0);
  } else if (remZero) {
    // retry-after absent, 403/429
    if (T !== null) { rlCase = "C5"; duration = () => T; }
    else { rlCase = "C6"; duration = (n) => doubled(RL_FALLBACK_BLOCK_S, n); }
  } else if (rem.state === "valid") {
    rlCase = "C7"; // valid positive remaining: the one-minute minimum; the reset is not applicable
    duration = (n) => doubled(RL_MIN_BLOCK_S, n);
  } else {
    rlCase = "C8";
    duration = (n) => doubled(RL_FALLBACK_BLOCK_S, n);
  }
  return { event: true, remaining: remainingOut, resetEpoch: resetEpochOut, rlCase, durationSeconds: duration };
}
