import type { Clock } from "../src/coordinator.js";
import type { FetchImpl } from "../src/safe-fetch.js";

export const SHA_A = "a".repeat(40);
export const SHA_B = "b".repeat(40);
export const NOW_MS = 1_800_000_000_000;
export const NOW_S = NOW_MS / 1000;

export class FakeClock implements Clock {
  w = NOW_MS;
  m = 1_000;
  wall(): number { return this.w; }
  mono(): number { return this.m; }
  advance(ms: number): void { this.w += ms; this.m += ms; }
}

export function jsonRes(status: number, body: unknown, headers: Record<string, string> = {}): Response {
  return new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...headers },
  });
}
export const branchOk = (sha = SHA_A, headers: Record<string, string> = {}): Response =>
  jsonRes(200, { name: "main", commit: { sha } }, headers);
export const healthOk = (): Response => jsonRes(200, { ok: true });

export interface Call { url: string; init: RequestInit }
export type Step = Response | Error | ((call: Call) => Promise<Response> | Response);

/** Scripted outbound stub: each call consumes the next step; the last step repeats. */
export function scripted(steps: Step[]): { fetchImpl: FetchImpl; calls: Call[] } {
  const calls: Call[] = [];
  let i = 0;
  const fetchImpl: FetchImpl = async (url, init) => {
    const call = { url, init };
    calls.push(call);
    const step = steps[Math.min(i, steps.length - 1)];
    i++;
    if (step === undefined) throw new Error("no step");
    if (step instanceof Error) throw step;
    if (typeof step === "function") return step(call);
    return step.clone();
  };
  return { fetchImpl, calls };
}

export const rl = (remaining: number | string | null, reset: number | string | null = null, retryAfter: string | null = null): Record<string, string> => {
  const h: Record<string, string> = {};
  if (remaining !== null) h["x-ratelimit-remaining"] = String(remaining);
  if (reset !== null) h["x-ratelimit-reset"] = String(reset);
  if (retryAfter !== null) h["retry-after"] = retryAfter;
  return h;
};
