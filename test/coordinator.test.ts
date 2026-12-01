import { describe, expect, it } from "vitest";
import { GithubCoordinator, HealthCoordinator } from "../src/coordinator.js";
import {
  branchOk, FakeClock, healthOk, jsonRes, NOW_S, rl, scripted, SHA_A, SHA_B,
} from "./helpers.js";

const CTX = { isDisconnected: () => false };
const REPO_URL = "https://api.github.com/repos/o/r/branches/main";
const mk = (clock: FakeClock, steps: Parameters<typeof scripted>[0], extra: Partial<ConstructorParameters<typeof GithubCoordinator>[0]> = {}) => {
  const s = scripted(steps);
  const c = new GithubCoordinator({ url: REPO_URL, repo: "o/r", branch: "main", clock, fetchImpl: s.fetchImpl, ...extra });
  return { c, ...s };
};
const forbid = () => jsonRes(403, { message: "x" }, rl(5));

describe("GithubCoordinator: request, held SHA, guards", () => {
  it("success stores a fresh SHA; request carries the version header and no credential (OB-01, AC-4)", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [branchOk()]);
    const r = await c.read(CTX);
    expect(r).toMatchObject({ status: "known", sha: SHA_A, source: "fresh", repo: "o/r", branch: "main", age_seconds: 0 });
    expect(r.latest_attempt).toMatchObject({ outcome: "succeeded", reason: null });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe(REPO_URL);
    const h = new Headers(calls[0]!.init.headers);
    expect(h.get("x-github-api-version")).toBe("2026-03-10");
    expect(h.get("accept")).toBe("application/vnd.github+json");
    expect(h.get("user-agent")).toBe("phone-b-status-readonly");
    expect(h.has("authorization")).toBe(false);
    expect(h.has("cookie")).toBe(false);
    expect(calls[0]!.init.method).toBe("GET");
    expect(calls[0]!.init.redirect).toBe("manual");
  });

  it("with no observation: unknown / none", async () => {
    const clock = new FakeClock();
    const { c } = mk(clock, [jsonRes(500, {})]);
    const r = await c.read(CTX);
    expect(r).toMatchObject({ status: "unknown", sha: null, source: "none", observed_at: null, age_seconds: null });
    expect(r.latest_attempt).toMatchObject({ outcome: "failed", reason: "upstream_error" });
  });

  it("G-2: inside the 10 s guard no request is made; after it one is", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [branchOk(SHA_A), branchOk(SHA_B)]);
    await c.read(CTX);
    clock.advance(9_999);
    const cached = await c.read(CTX);
    expect(calls).toHaveLength(1);
    expect(cached).toMatchObject({ sha: SHA_A, source: "cached", probe_in_progress: false });
    expect(cached.age_seconds).toBe(9);
    clock.advance(1);
    const fresh = await c.read(CTX);
    expect(calls).toHaveLength(2);
    expect(fresh).toMatchObject({ sha: SHA_B, source: "fresh" });
  });

  it("G-1 / Q-18 / Q-24: concurrent callers share one probe; only the initiator waits", async () => {
    const clock = new FakeClock();
    let release!: (r: Response) => void;
    const gate = new Promise<Response>((res) => { release = res; });
    const { c, calls } = mk(clock, [() => gate]);
    const first = c.read(CTX); // initiator
    let secondSettled = false;
    const second = c.read(CTX).then((v) => { secondSettled = true; return v; });
    const third = await c.read(CTX);
    expect(calls).toHaveLength(1);
    expect(third).toMatchObject({ probe_in_progress: true, status: "unknown", source: "none" });
    expect(await second).toMatchObject({ probe_in_progress: true });
    expect(secondSettled).toBe(true);
    release(branchOk());
    expect(await first).toMatchObject({ source: "fresh", sha: SHA_A, probe_in_progress: false });
  });

  it("held SHA survives every failure (GB-01..GB-05, AC-23)", async () => {
    const clock = new FakeClock();
    const bad = [
      jsonRes(500, {}), jsonRes(404, {}), jsonRes(200, "not json"), jsonRes(200, { commit: { sha: "ZZ" } }),
      new Response("x", { status: 200, headers: { "content-type": "text/html" } }),
      new Error("boom"),
    ];
    const { c } = mk(clock, [branchOk(SHA_A), ...bad]);
    await c.read(CTX);
    for (let i = 0; i < bad.length; i++) {
      clock.advance(11_000);
      const r = await c.read(CTX);
      expect(r).toMatchObject({ status: "known", sha: SHA_A, source: "cached" });
      expect(r.latest_attempt.outcome).toBe("failed");
      expect(r.age_seconds).toBeGreaterThanOrEqual(11);
    }
  });

  it("a newer validated SHA replaces the held one", async () => {
    const clock = new FakeClock();
    const { c } = mk(clock, [branchOk(SHA_A), branchOk(SHA_B)]);
    await c.read(CTX);
    clock.advance(11_000);
    expect(await c.read(CTX)).toMatchObject({ sha: SHA_B, source: "fresh", age_seconds: 0 });
  });

  it("a transport failure and a timeout are failures, not crashes; the guard starts at settle", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [new Error("ECONNRESET"), branchOk()]);
    expect((await c.read(CTX)).latest_attempt).toMatchObject({ outcome: "failed", reason: "network_error" });
    expect(await c.read(CTX)).toMatchObject({ probe_in_progress: false });
    expect(calls).toHaveLength(1);
    const t = mk(clock, [() => new Promise<Response>(() => undefined)], { timeoutMs: 25 });
    expect((await t.c.read(CTX)).latest_attempt).toMatchObject({ outcome: "failed", reason: "timeout" });
  });

  it("CX-4: a request already disconnected starts no probe and counts nothing", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [branchOk()]);
    const r = await c.read({ isDisconnected: () => true });
    expect(calls).toHaveLength(0);
    expect(c.callsInWindow).toBe(0);
    expect(r).toMatchObject({ status: "unknown", probe_in_progress: false });
  });

  it("CX-3 / CX-6: a probe whose initiating caller gave up still completes and is stored", async () => {
    const clock = new FakeClock();
    let release!: (r: Response) => void;
    const gate = new Promise<Response>((res) => { release = res; });
    const { c } = mk(clock, [() => gate]);
    void c.read(CTX); // the caller is abandoned (nobody awaits it)
    release(branchOk());
    await new Promise((r) => setTimeout(r, 10));
    expect(await c.read(CTX)).toMatchObject({ sha: SHA_A, source: "cached" });
  });

  it("CX-7: shutdown aborts the in-flight probe and stores nothing", async () => {
    const clock = new FakeClock();
    const { c } = mk(clock, [(call) => new Promise<Response>((_, rej) => {
      (call.init.signal as AbortSignal).addEventListener("abort", () => rej(new Error("aborted")));
    })]);
    const p = c.read(CTX);
    c.shutdown();
    expect(await p).toMatchObject({ status: "unknown", source: "none" });
    expect(c.peek().probe_in_progress).toBe(false);
  });
});

describe("GithubCoordinator: budget (30 per rolling hour, process-local)", () => {
  it("the 31st call in an hour is blocked with local_budget_exhausted, nothing counted; the window rolls", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [branchOk()], { minIntervalMs: 0 });
    for (let i = 0; i < 30; i++) await c.read(CTX);
    expect(calls).toHaveLength(30);
    const blocked = await c.read(CTX);
    expect(calls).toHaveLength(30);
    expect(c.callsInWindow).toBe(30);
    expect(blocked.latest_attempt).toMatchObject({ outcome: "blocked", reason: "local_budget_exhausted" });
    expect(blocked).toMatchObject({ status: "known", sha: SHA_A, source: "cached" });
    clock.advance(3_600_001);
    expect(await c.read(CTX)).toMatchObject({ source: "fresh" });
    expect(calls).toHaveLength(31);
  });
});

describe("GithubCoordinator: rate-limit blocks (§8.5)", () => {
  it("RL-5: while blocked no request is made, nothing is counted, held SHA is returned", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [branchOk(), forbid]);
    await c.read(CTX);
    clock.advance(11_000);
    const ev = await c.read(CTX); // 403 with remaining 5 -> C7, 60 s
    expect(ev.latest_attempt).toMatchObject({ outcome: "failed", reason: "rate_limited" });
    expect(ev.rate_limit_remaining).toBe(5);
    const n = calls.length;
    const calc = c.callsInWindow;
    clock.advance(11_000);
    const blocked = await c.read(CTX);
    expect(calls).toHaveLength(n);
    expect(c.callsInWindow).toBe(calc);
    expect(blocked).toMatchObject({ status: "known", sha: SHA_A, source: "cached" });
    expect(blocked.latest_attempt).toMatchObject({ outcome: "blocked", reason: "rate_limit_reset_pending" });
  });

  it("C7 one-minute block doubling on consecutive events, then terminal stop at the 6th (RL-12a)", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [forbid]);
    const expected = [60, 120, 240, 480, 960];
    for (const secs of expected) {
      await c.read(CTX);
      const made = calls.length;
      clock.advance(secs * 1000 - 1);
      expect((await c.read(CTX)).latest_attempt.reason).toBe("rate_limit_reset_pending");
      expect(calls).toHaveLength(made); // still blocked 1 ms before expiry
      clock.advance(1);
    }
    const sixth = await c.read(CTX);
    expect(calls).toHaveLength(6);
    expect(sixth.latest_attempt).toMatchObject({ outcome: "failed", reason: "rate_limited" });
    clock.advance(10 * 24 * 3600 * 1000); // ten days later
    const after = await c.read(CTX);
    expect(calls).toHaveLength(6); // terminal stop: no further request, whatever time passes
    expect(after.latest_attempt).toMatchObject({ outcome: "blocked", reason: "rate_limit_reset_pending" });
    expect(after.rate_limit_reset_epoch).toBeNull();
  });

  it("RL-26: an intervening received non-event response breaks the run (403, 404, 403 give n = 1, 0, 1)", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [forbid, jsonRes(404, {}), forbid]);
    await c.read(CTX); clock.advance(61_000);
    await c.read(CTX); clock.advance(11_000); // the 404 resets n
    await c.read(CTX); // 403 again: M_1 = 60 s, not 120 s
    expect(calls).toHaveLength(3);
    clock.advance(61_000);
    await c.read(CTX);
    expect(calls).toHaveLength(4);
  });

  it("RL-3a(3): a transport failure leaves n and the run unchanged", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [forbid, new Error("down"), forbid]);
    await c.read(CTX); clock.advance(61_000);
    await c.read(CTX); clock.advance(11_000); // transport failure: n stays 1
    await c.read(CTX); // second consecutive event: 120 s
    expect(calls).toHaveLength(3);
    clock.advance(61_000);
    await c.read(CTX);
    expect(calls).toHaveLength(3); // still blocked at 61 s
    clock.advance(60_000);
    await c.read(CTX);
    expect(calls).toHaveLength(4);
  });

  it("RL-3a(3a): headers of a received response count even when the body fails; no SHA stored", async () => {
    const clock = new FakeClock();
    const reset = NOW_S + 600;
    const { c, calls } = mk(clock, [branchOk(), new Response("not json", { status: 200, headers: { "content-type": "application/json", ...rl(0, reset) } })]);
    await c.read(CTX);
    clock.advance(11_000);
    const r = await c.read(CTX);
    expect(r.latest_attempt).toMatchObject({ outcome: "failed", reason: "invalid_response" });
    expect(r).toMatchObject({ sha: SHA_A, source: "cached", rate_limit_remaining: 0, rate_limit_reset_epoch: reset });
    // C5: the block is T = reset - wall clock at receipt = 600 - 11 = 589 s
    clock.advance(588_000);
    expect((await c.read(CTX)).latest_attempt.reason).toBe("rate_limit_reset_pending");
    expect(calls).toHaveLength(2);
    clock.advance(1_001);
    await c.read(CTX);
    expect(calls).toHaveLength(3);
  });

  it("RL-2(b)/RL-12: a 404 carrying retry-after is classified not_found and still blocks", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [jsonRes(404, {}, { "retry-after": "120" })]);
    const r = await c.read(CTX);
    expect(r.latest_attempt.reason).toBe("not_found");
    clock.advance(119_000);
    await c.read(CTX);
    expect(calls).toHaveLength(1);
    clock.advance(1_000);
    await c.read(CTX);
    expect(calls).toHaveLength(2);
  });

  it("RL-4: a new event only extends a block, never shortens it", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [jsonRes(429, {}, { "retry-after": "1000" }), jsonRes(429, {}, { "retry-after": "5" })]);
    await c.read(CTX);
    clock.advance(1_000_000);
    await c.read(CTX); // second event, 5 s only
    expect(calls).toHaveLength(2);
  });

  it("RL-6: expiry allows exactly one ordinary attempt", async () => {
    const clock = new FakeClock();
    const { c, calls } = mk(clock, [jsonRes(429, {}, { "retry-after": "30" }), branchOk()]);
    await c.read(CTX);
    clock.advance(30_000);
    expect(await c.read(CTX)).toMatchObject({ source: "fresh" });
    expect(calls).toHaveLength(2);
  });
});

describe("HealthCoordinator", () => {
  const URL = "https://phone-a.example.test/health";
  const mkh = (clock: FakeClock, steps: Parameters<typeof scripted>[0], extra = {}) => {
    const s = scripted(steps);
    return { c: new HealthCoordinator({ url: URL, clock, fetchImpl: s.fetchImpl, ...extra }), ...s };
  };

  it("no observation: unknown / no_observation_yet / none; the probe result is up", async () => {
    const clock = new FakeClock();
    const { c, calls } = mkh(clock, [healthOk()]);
    expect(c.peek()).toMatchObject({ status: "unknown", reason: "no_observation_yet", source: "none", observed_at: null, age_seconds: null });
    const r = await c.read(CTX);
    expect(r).toMatchObject({ status: "up", reason: null, http_status: 200, source: "fresh", probe_in_progress: false, previous: null });
    const h = new Headers(calls[0]!.init.headers);
    expect(h.has("x-github-api-version")).toBe(false); // never sent to Phone A
    expect(h.get("accept")).toBe("application/json");
    expect(h.has("authorization")).toBe(false);
    expect(Number.isInteger(r.latency_ms)).toBe(true);
  });

  it("latest settled observation is always returned, including a failure; previous keeps the up", async () => {
    const clock = new FakeClock();
    const { c } = mkh(clock, [healthOk(), jsonRes(502, "bad")]);
    const up = await c.read(CTX);
    clock.advance(11_000);
    const down = await c.read(CTX);
    expect(down).toMatchObject({ status: "http_failure", reason: "http_error", http_status: 502, source: "fresh" });
    expect(down.previous).toEqual({ status: "up", observed_at: up.observed_at });
  });

  it("no_response has null latency and null http_status; it is not proof of down (CL-03)", async () => {
    const clock = new FakeClock();
    const { c } = mkh(clock, [new Error("ECONNREFUSED")]);
    expect(await c.read(CTX)).toMatchObject({ status: "no_response", reason: "connection_failed", http_status: null, latency_ms: null });
  });

  it("H-2 guard, H-1 in-flight, CX-4", async () => {
    const clock = new FakeClock();
    let release!: (r: Response) => void;
    const gate = new Promise<Response>((res) => { release = res; });
    const { c, calls } = mkh(clock, [() => gate]);
    expect((await c.read({ isDisconnected: () => true })).probe_in_progress).toBe(false);
    expect(calls).toHaveLength(0);
    const first = c.read(CTX);
    expect(await c.read(CTX)).toMatchObject({ probe_in_progress: true, status: "unknown" });
    expect(calls).toHaveLength(1);
    release(healthOk());
    await first;
    clock.advance(5_000);
    expect(await c.read(CTX)).toMatchObject({ source: "cached", status: "up" });
    expect(calls).toHaveLength(1);
  });

  it("XC-1/2/4: separate coordinators; a GitHub block never touches the health guard", async () => {
    const clock = new FakeClock();
    const h = mkh(clock, [healthOk()]);
    const g = mk(clock, [forbid]);
    await g.c.read(CTX);
    expect(await h.c.read(CTX)).toMatchObject({ source: "fresh", status: "up" });
    expect(g.calls.every((x) => x.url === REPO_URL)).toBe(true);
    expect(h.calls.every((x) => x.url === URL)).toBe(true);
  });

  it("a slow health timeout is no_response / timeout", async () => {
    const clock = new FakeClock();
    const { c } = mkh(clock, [() => new Promise<Response>(() => undefined)], { timeoutMs: 25 });
    expect(await c.read(CTX)).toMatchObject({ status: "no_response", reason: "timeout", http_status: null });
  });
});
