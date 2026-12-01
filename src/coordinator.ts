// Two independent coordinators (spec v0.7.14 §8.3, §8.5, §8.2 CX-3..CX-8).
// In-process state only. The only module that calls probes.ts. Nothing here runs on a timer.
import { assessRateLimit, type HealthReason, type HealthStatus, type RepoReason } from "./classify.js";
import {
  GITHUB_BUDGET_CALLS, GITHUB_BUDGET_WINDOW_MS, GITHUB_MIN_INTERVAL_MS, HEALTH_MIN_INTERVAL_MS, RL_TERMINAL_EVENTS,
} from "./limits.js";
import { probeHealth, probeRepositoryHead } from "./probes.js";
import type { FetchImpl } from "./safe-fetch.js";

export interface Clock {
  /** Wall clock, milliseconds since the epoch. Used for timestamps and RL-1 epoch conversion only. */
  wall(): number;
  /** Monotonic milliseconds. Used for every guard, budget and block (GD-07). */
  mono(): number;
}

export const systemClock: Clock = {
  wall: () => Date.now(),
  mono: () => performance.now(),
};

export interface CallContext {
  /** True when the inbound request's response channel is already gone (CX-4). */
  isDisconnected(): boolean;
}

const iso = (ms: number): string => new Date(ms).toISOString();

// ---------------------------------------------------------------------------------------------
// Types of the tool output (spec §4.4)

export interface Health {
  status: HealthStatus;
  reason: HealthReason | null;
  http_status: number | null;
  latency_ms: number | null;
  source: "fresh" | "cached" | "none";
  observed_at: string | null;
  age_seconds: number | null;
  probe_in_progress: boolean;
  previous: { status: HealthStatus; observed_at: string } | null;
}

export interface LatestAttempt {
  outcome: "succeeded" | "failed" | "blocked" | "none";
  reason: RepoReason | null;
  attempted_at: string | null;
}

export interface Repository {
  status: "known" | "unknown";
  repo: string;
  branch: string;
  sha: string | null;
  source: "fresh" | "cached" | "none";
  observed_at: string | null;
  age_seconds: number | null;
  latest_attempt: LatestAttempt;
  probe_in_progress: boolean;
  rate_limit_remaining: number | null;
  rate_limit_reset_epoch: number | null;
}

// ---------------------------------------------------------------------------------------------
// HealthCoordinator

interface HealthObs {
  status: Exclude<HealthStatus, "unknown">;
  reason: HealthReason | null;
  http_status: number | null;
  latency_ms: number | null;
  wall: number;
  mono: number;
}

export interface HealthCoordinatorDeps {
  url: string;
  clock?: Clock;
  fetchImpl?: FetchImpl;
  /** Constructor parameters exist for tests only; production passes none (XC-6). */
  minIntervalMs?: number;
  timeoutMs?: number;
}

export class HealthCoordinator {
  private readonly clock: Clock;
  private readonly shutdownCtl = new AbortController();
  private inflight = false;
  private lastSettleMono: number | null = null;
  private last: HealthObs | null = null;
  private previous: { status: HealthStatus; observed_at: string } | null = null;

  constructor(private readonly deps: HealthCoordinatorDeps) {
    this.clock = deps.clock ?? systemClock;
  }

  private minInterval(): number {
    return this.deps.minIntervalMs ?? HEALTH_MIN_INTERVAL_MS;
  }

  private view(source: "fresh" | "cached", inProgress: boolean): Health {
    if (this.last === null) {
      return {
        status: "unknown", reason: "no_observation_yet", http_status: null, latency_ms: null, source: "none",
        observed_at: null, age_seconds: null, probe_in_progress: inProgress, previous: null,
      };
    }
    const o = this.last;
    return {
      status: o.status, reason: o.reason, http_status: o.http_status, latency_ms: o.latency_ms, source,
      observed_at: iso(o.wall), age_seconds: Math.max(0, Math.floor((this.clock.mono() - o.mono) / 1000)),
      probe_in_progress: inProgress, previous: this.previous,
    };
  }

  /** The Q-18 form: the stored result, never a wait and never a probe (used by the watchdog too). */
  peek(): Health {
    return this.view("cached", this.inflight);
  }

  /** H-1..H-3. Steps 1-3 run synchronously: no await before `inflight` is set. */
  read(ctx: CallContext): Promise<Health> {
    if (this.inflight) return Promise.resolve(this.view("cached", true)); // H-1
    const now = this.clock.mono();
    if (this.lastSettleMono !== null && now - this.lastSettleMono < this.minInterval()) {
      return Promise.resolve(this.view("cached", false)); // H-2
    }
    if (ctx.isDisconnected()) return Promise.resolve(this.view("cached", false)); // CX-4
    this.inflight = true; // H-3
    const probe = this.runProbe();
    return probe.then((fresh) => (fresh ? this.view("fresh", false) : this.view("cached", false)));
  }

  /** Owned by the coordinator; receives no request-derived signal (CX-3). Never rejects. */
  private async runProbe(): Promise<boolean> {
    try {
      const r = await probeHealth({
        url: this.deps.url,
        mono: () => this.clock.mono(),
        shutdownSignal: this.shutdownCtl.signal,
        ...(this.deps.fetchImpl ? { fetchImpl: this.deps.fetchImpl } : {}),
        ...(this.deps.timeoutMs !== undefined ? { timeoutMs: this.deps.timeoutMs } : {}),
      });
      if (r.aborted) return false; // shutdown: store nothing (CX-7)
      const settledMono = this.clock.mono();
      if (this.last !== null) this.previous = { status: this.last.status, observed_at: iso(this.last.wall) };
      this.last = {
        status: r.classification.status, reason: r.classification.reason, http_status: r.classification.http_status,
        latency_ms: r.latencyMs, wall: this.clock.wall(), mono: settledMono,
      };
      this.lastSettleMono = settledMono;
      return true;
    } catch {
      return false; // CX-8: no crash, no retry
    } finally {
      this.inflight = false;
    }
  }

  shutdown(): void {
    this.shutdownCtl.abort();
  }
}

// ---------------------------------------------------------------------------------------------
// GithubCoordinator

export interface GithubCoordinatorDeps {
  url: string;
  repo: string;
  branch: string;
  clock?: Clock;
  fetchImpl?: FetchImpl;
  minIntervalMs?: number;
  timeoutMs?: number;
  budgetCalls?: number;
}

export class GithubCoordinator {
  private readonly clock: Clock;
  private readonly shutdownCtl = new AbortController();
  private inflight = false;
  private lastSettleMono: number | null = null;
  private held: { sha: string; wall: number; mono: number } | null = null;
  private lastAttempt: { outcome: "succeeded" | "failed"; reason: RepoReason | null; wall: number } | null = null;
  private callTimestamps: number[] = [];
  private blockUntilMono = 0;
  private n = 0;
  private terminal = false;
  private rl: { remaining: number | null; reset: number | null } = { remaining: null, reset: null };

  constructor(private readonly deps: GithubCoordinatorDeps) {
    this.clock = deps.clock ?? systemClock;
  }

  private minInterval(): number {
    return this.deps.minIntervalMs ?? GITHUB_MIN_INTERVAL_MS;
  }

  /** Number of real calls in the rolling hour (for the log counter). */
  get callsInWindow(): number {
    this.prune();
    return this.callTimestamps.length;
  }

  private prune(): void {
    const cutoff = this.clock.mono() - GITHUB_BUDGET_WINDOW_MS;
    this.callTimestamps = this.callTimestamps.filter((t) => t > cutoff);
  }

  private latest(blocked: RepoReason | null): LatestAttempt {
    if (blocked !== null) return { outcome: "blocked", reason: blocked, attempted_at: iso(this.clock.wall()) };
    if (this.lastAttempt === null) return { outcome: "none", reason: null, attempted_at: null };
    return { outcome: this.lastAttempt.outcome, reason: this.lastAttempt.reason, attempted_at: iso(this.lastAttempt.wall) };
  }

  private view(source: "fresh" | "cached", inProgress: boolean, blocked: RepoReason | null = null): Repository {
    const h = this.held;
    return {
      status: h !== null ? "known" : "unknown",
      repo: this.deps.repo,
      branch: this.deps.branch,
      sha: h !== null ? h.sha : null,
      source: h !== null ? source : "none",
      observed_at: h !== null ? iso(h.wall) : null,
      age_seconds: h !== null ? Math.max(0, Math.floor((this.clock.mono() - h.mono) / 1000)) : null,
      latest_attempt: this.latest(blocked),
      probe_in_progress: inProgress,
      rate_limit_remaining: this.rl.remaining,
      rate_limit_reset_epoch: this.terminal ? null : this.rl.reset,
    };
  }

  /** The Q-18 form: the held SHA as cached, never a wait and never a probe. */
  peek(): Repository {
    return this.view("cached", this.inflight);
  }

  /** G-1..G-4. Steps run synchronously: no await before `inflight` is set. */
  read(ctx: CallContext): Promise<Repository> {
    if (this.inflight) return Promise.resolve(this.view("cached", true)); // G-1
    const now = this.clock.mono();
    if (this.lastSettleMono !== null && now - this.lastSettleMono < this.minInterval()) {
      return Promise.resolve(this.view("cached", false)); // G-2
    }
    // G-3: terminal stop, rate-limit block, or the local budget. No call, nothing counted, no guard.
    if (this.terminal || now < this.blockUntilMono) {
      return Promise.resolve(this.view("cached", false, "rate_limit_reset_pending"));
    }
    this.prune();
    if (this.callTimestamps.length >= (this.deps.budgetCalls ?? GITHUB_BUDGET_CALLS)) {
      return Promise.resolve(this.view("cached", false, "local_budget_exhausted"));
    }
    if (ctx.isDisconnected()) return Promise.resolve(this.view("cached", false)); // CX-4
    this.inflight = true; // G-4
    this.callTimestamps.push(now);
    const probe = this.runProbe();
    return probe.then((fresh) => (fresh ? this.view("fresh", false) : this.view("cached", false)));
  }

  /** Resolves true only when this call's own probe succeeded and stored a SHA ("fresh"). */
  private async runProbe(): Promise<boolean> {
    const attemptWall = this.clock.wall();
    try {
      const r = await probeRepositoryHead({
        url: this.deps.url,
        mono: () => this.clock.mono(),
        wall: () => this.clock.wall(),
        shutdownSignal: this.shutdownCtl.signal,
        ...(this.deps.fetchImpl ? { fetchImpl: this.deps.fetchImpl } : {}),
        ...(this.deps.timeoutMs !== undefined ? { timeoutMs: this.deps.timeoutMs } : {}),
      });
      if (r.aborted) return false; // shutdown: store nothing (CX-7)
      const settledMono = this.clock.mono();

      // RL-3a: process the headers of any received response, even if its body then failed.
      if (r.received !== null) {
        const a = assessRateLimit(r.received.headers, r.received.wallAtReceiptMs);
        this.rl = { remaining: a.remaining, reset: a.resetEpoch };
        if (a.event) {
          this.n += 1;
          if (this.n >= RL_TERMINAL_EVENTS) {
            this.terminal = true; // RL-12a: no duration is computed
          } else {
            const until = settledMono + a.durationSeconds(this.n) * 1000;
            this.blockUntilMono = Math.max(this.blockUntilMono, until); // RL-4: one-way
          }
        } else {
          this.n = 0; // a received non-event response breaks the run
        }
      } else {
        // Transport failure: no HTTP response, no rate-limit information; n and any block unchanged.
        this.rl = { remaining: null, reset: null };
      }

      const c = r.classification;
      if (c.outcome === "succeeded" && c.sha !== null) {
        this.held = { sha: c.sha, wall: this.clock.wall(), mono: settledMono };
        this.lastAttempt = { outcome: "succeeded", reason: null, wall: attemptWall };
      } else {
        this.lastAttempt = { outcome: "failed", reason: c.reason, wall: attemptWall }; // held SHA retained
      }
      this.lastSettleMono = settledMono; // the guard starts when an attempt settles
      return c.outcome === "succeeded";
    } catch {
      return false; // CX-8
    } finally {
      this.inflight = false;
    }
  }

  shutdown(): void {
    this.shutdownCtl.abort();
  }
}
