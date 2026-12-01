// The only outbound wrapper and the only module that references fetch (spec v0.7.14 §5.3, §6).
// GET only, no redirect following, no credentials, one timeout created inside the call and never
// derived from an inbound request (CX-3), a streamed body read with a hard byte cap.
import type { BodyResult } from "./classify.js";

export type FetchImpl = (input: string, init: RequestInit) => Promise<Response>;

export interface SafeFetchOptions {
  /** Fixed outbound headers chosen by the probe; never caller input. */
  headers: Record<string, string>;
  timeoutMs: number;
  capBytes: number;
  /** Test seam only. Production uses the global fetch. */
  fetchImpl?: FetchImpl;
  /** Process-level shutdown signal (CX-7). Never a request-derived signal. */
  shutdownSignal?: AbortSignal;
}

export type Fetched =
  | { kind: "transport"; error: "timeout" | "connection_failed" | "aborted" }
  | {
      kind: "response";
      status: number;
      /** Header values needed by the probes. Everything else is discarded. */
      header(name: string): string | null;
      /** Read the body under the cap. Call this or discard(), exactly once. */
      readBody(): Promise<BodyResult>;
      discard(): void;
    };

export async function safeFetch(url: string, opts: SafeFetchOptions): Promise<Fetched> {
  const impl: FetchImpl = opts.fetchImpl ?? ((u, i) => globalThis.fetch(u, i));
  const ac = new AbortController();
  let timedOut = false;
  let shutDown = false;
  const timer = setTimeout(() => {
    timedOut = true;
    ac.abort();
  }, opts.timeoutMs);
  const onShutdown = (): void => {
    shutDown = true;
    ac.abort();
  };
  if (opts.shutdownSignal) {
    if (opts.shutdownSignal.aborted) onShutdown();
    else opts.shutdownSignal.addEventListener("abort", onShutdown, { once: true });
  }
  const cleanup = (): void => {
    clearTimeout(timer);
    opts.shutdownSignal?.removeEventListener("abort", onShutdown);
  };

  // The deadline and shutdown must end the call even if the fetch implementation ignores its signal.
  const aborted = new Promise<never>((_, reject) => {
    if (ac.signal.aborted) reject(new Error("aborted"));
    else ac.signal.addEventListener("abort", () => reject(new Error("aborted")), { once: true });
  });
  aborted.catch(() => undefined);

  let res: Response;
  try {
    res = await Promise.race([
      impl(url, { method: "GET", redirect: "manual", headers: opts.headers, signal: ac.signal }),
      aborted,
    ]);
  } catch {
    cleanup();
    return { kind: "transport", error: shutDown ? "aborted" : timedOut ? "timeout" : "connection_failed" };
  }

  return {
    kind: "response",
    status: res.status,
    header: (name: string) => (res.headers.has(name) ? res.headers.get(name) : null),
    async readBody(): Promise<BodyResult> {
      try {
        if (res.body === null) return { kind: "complete", bytes: new Uint8Array(0) };
        const reader = res.body.getReader();
        const chunks: Uint8Array[] = [];
        let total = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          total += value.byteLength;
          if (total > opts.capBytes) {
            await reader.cancel().catch(() => undefined);
            return { kind: "too_large" };
          }
          chunks.push(value);
        }
        const out = new Uint8Array(total);
        let off = 0;
        for (const c of chunks) {
          out.set(c, off);
          off += c.byteLength;
        }
        return { kind: "complete", bytes: out };
      } catch {
        return { kind: "incomplete" };
      } finally {
        cleanup();
      }
    },
    discard(): void {
      cleanup();
      res.body?.cancel().catch(() => undefined);
    },
  };
}
