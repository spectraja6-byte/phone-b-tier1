import { describe, expect, it } from "vitest";
import {
  assessRateLimit, classifyHealth, classifyRepository, isValidSha, parseRetryAfter, parseRlInt, type BodyResult,
} from "../src/classify.js";
import { NOW_MS, NOW_S, SHA_A } from "./helpers.js";

const enc = (s: string): BodyResult => ({ kind: "complete", bytes: new TextEncoder().encode(s) });
const JSON_CT = "application/json; charset=utf-8";

describe("CL-01 health rules H1-H11", () => {
  const cases: Array<[string, Parameters<typeof classifyHealth>[0], string, string | null, number | null]> = [
    ["H1", { transport: "timeout" }, "no_response", "timeout", null],
    ["H2", { transport: "connection_failed" }, "no_response", "connection_failed", null],
    ["H3", { status: 301, contentType: JSON_CT, body: enc('{"ok":true}') }, "unexpected_response", "redirect_not_followed", 301],
    ["H4", { status: 503, contentType: JSON_CT, body: enc('{"ok":true}') }, "http_failure", "http_error", 503],
    ["H5", { status: 204 }, "unexpected_response", "unexpected_status", 204],
    ["H6", { status: 200, contentType: "text/html", body: enc('{"ok":true}') }, "unexpected_response", "invalid_content_type", 200],
    ["H7", { status: 200, contentType: JSON_CT, declaredLength: 4097, body: enc("x") }, "unexpected_response", "response_too_large", 200],
    ["H8", { status: 200, contentType: JSON_CT, body: { kind: "too_large" } }, "unexpected_response", "response_too_large", 200],
    ["H9", { status: 200, contentType: JSON_CT, body: { kind: "incomplete" } }, "unexpected_response", "body_incomplete", 200],
    ["H10a", { status: 200, contentType: JSON_CT, body: enc("") }, "unexpected_response", "unexpected_body", 200],
    ["H10b", { status: 200, contentType: JSON_CT, body: enc("not json") }, "unexpected_response", "unexpected_body", 200],
    ["H10c", { status: 200, contentType: JSON_CT, body: enc('{"ok":true,"x":1}') }, "unexpected_response", "unexpected_body", 200],
    ["H10d", { status: 200, contentType: JSON_CT, body: enc('{"ok":"true"}') }, "unexpected_response", "unexpected_body", 200],
    ["H10e", { status: 200, contentType: JSON_CT, body: enc('[{"ok":true}]') }, "unexpected_response", "unexpected_body", 200],
    ["H11", { status: 200, contentType: "Application/JSON", body: enc('{"ok":true}') }, "up", null, 200],
  ];
  for (const [id, input, status, reason, http] of cases) {
    it(id, () => expect(classifyHealth(input)).toEqual({ status, reason, http_status: http }));
  }
  it("CL-02 overlaps: first match decides", () => {
    expect(classifyHealth({ status: 500, contentType: JSON_CT, body: enc('{"ok":true}') }).reason).toBe("http_error");
    expect(classifyHealth({ status: 404, contentType: "text/plain", body: enc("x") }).status).toBe("http_failure");
    expect(classifyHealth({ status: 200, contentType: "text/plain", declaredLength: 99999, body: enc("{") }).reason).toBe("invalid_content_type");
    expect(classifyHealth({ status: 200, contentType: JSON_CT, declaredLength: 99999, body: enc("{") }).reason).toBe("response_too_large");
  });
  it("CL-03 a probe never yields unknown; http_status only with a status line", () => {
    for (const [, input] of cases) {
      const c = classifyHealth(input);
      expect(c.status).not.toBe("unknown");
      expect(c.http_status === null).toBe(input.transport !== undefined);
    }
  });
});

describe("CL-04 repository rules G1-G11", () => {
  const ok = JSON.stringify({ commit: { sha: SHA_A } });
  const r = (input: Parameters<typeof classifyRepository>[0]) => classifyRepository(input);
  it("G1 G2", () => {
    expect(r({ transport: "timeout" }).reason).toBe("timeout");
    expect(r({ transport: "network_error" }).reason).toBe("network_error");
  });
  it("G3 redirect", () => expect(r({ status: 302 }).reason).toBe("redirect_not_followed"));
  it("G4 every 403 and 429 is rate_limited", () => {
    expect(r({ status: 429 }).reason).toBe("rate_limited");
    expect(r({ status: 403 }).reason).toBe("rate_limited");
  });
  it("G5 404, G6 other 4xx/5xx incl. API-version rejection (CL-07)", () => {
    expect(r({ status: 404 }).reason).toBe("not_found");
    expect(r({ status: 400 }).reason).toBe("upstream_error");
    expect(r({ status: 500 }).reason).toBe("upstream_error");
  });
  it("G7 2xx other than 200", () => expect(r({ status: 204 }).reason).toBe("invalid_response"));
  it("G8 content type", () => expect(r({ status: 200, contentType: "text/html", body: enc(ok) }).reason).toBe("invalid_response"));
  it("G9 too large", () => {
    expect(r({ status: 200, contentType: JSON_CT, declaredLength: 300000 }).reason).toBe("response_too_large");
    expect(r({ status: 200, contentType: JSON_CT, body: { kind: "too_large" } }).reason).toBe("response_too_large");
  });
  it("G10 bad body or bad SHA (T-07: 40 lowercase hex only)", () => {
    const bad = [
      "", "x", "{}", '{"commit":{}}', '{"commit":{"sha":5}}', `{"commit":{"sha":"${"a".repeat(39)}"}}`,
      `{"commit":{"sha":"${"a".repeat(41)}"}}`, `{"commit":{"sha":"${"A".repeat(40)}"}}`, `{"commit":{"sha":"${"g".repeat(40)}"}}`,
    ];
    for (const b of bad) expect(r({ status: 200, contentType: JSON_CT, body: enc(b) })).toMatchObject({ outcome: "failed", reason: "invalid_response", sha: null });
    expect(r({ status: 200, contentType: JSON_CT, body: { kind: "incomplete" } }).reason).toBe("invalid_response");
  });
  it("G11 success", () => expect(r({ status: 200, contentType: JSON_CT, body: enc(ok) })).toEqual({ outcome: "succeeded", reason: null, sha: SHA_A }));
  it("isValidSha", () => { expect(isValidSha(SHA_A)).toBe(true); expect(isValidSha("a".repeat(39))).toBe(false); });
});

describe("RL-1 strict parsing", () => {
  it("valid integers: 1-10 ASCII digits, surrounding whitespace trimmed", () => {
    expect(parseRlInt("0")).toEqual({ state: "valid", value: 0 });
    expect(parseRlInt(" 59 ")).toEqual({ state: "valid", value: 59 });
    expect(parseRlInt("9999999999")).toEqual({ state: "valid", value: 9999999999 });
    expect(parseRlInt(null)).toEqual({ state: "absent" });
  });
  it("invalid forms", () => {
    for (const v of ["", "+5", "-5", "5.0", "1e3", "0x10", "5, 6", "5 6", "12345678901", "٣", "five"]) {
      expect(parseRlInt(v)).toEqual({ state: "invalid" });
    }
  });
  it("retry-after: delta-seconds >= 1 only; 0 and HTTP-date are invalid", () => {
    expect(parseRetryAfter("1")).toEqual({ state: "valid", value: 1 });
    expect(parseRetryAfter("0")).toEqual({ state: "invalid" });
    expect(parseRetryAfter("Wed, 21 Oct 2026 07:28:00 GMT")).toEqual({ state: "invalid" });
  });
});

describe("RL-3 case table (duration for run count n)", () => {
  const A = (status: number, h: { remaining?: string | null; reset?: string | null; retryAfter?: string | null }) =>
    assessRateLimit({ status, remaining: h.remaining ?? null, reset: h.reset ?? null, retryAfter: h.retryAfter ?? null }, NOW_MS);
  const T600 = String(NOW_S + 600);
  const expired = String(NOW_S - 5);
  const d = (a: ReturnType<typeof A>, n = 1) => a.durationSeconds(n);

  it("C1 max(A,T)", () => {
    const a = A(429, { retryAfter: "120", remaining: "0", reset: T600 });
    expect([a.event, a.rlCase, d(a)]).toEqual([true, "C1", 600]);
    expect(d(A(403, { retryAfter: "900", remaining: "0", reset: T600 }))).toBe(900);
  });
  it("C2 max(A, F_n)", () => {
    const a = A(429, { retryAfter: "120", remaining: "0" });
    expect([a.rlCase, d(a, 1), d(a, 2)]).toEqual(["C2", 3600, 7200]);
    expect(d(A(429, { retryAfter: "120", remaining: "0", reset: expired }))).toBe(3600);
    expect(d(A(429, { retryAfter: "90000", remaining: "0" }), 1)).toBe(90000); // stated wait never clamped
  });
  it("C3 A, never floored, capped or doubled", () => {
    const a = A(403, { retryAfter: "30", remaining: "5" });
    expect([a.rlCase, d(a, 1), d(a, 4)]).toEqual(["C3", 30, 30]);
    expect(d(A(429, { retryAfter: "5000" }), 3)).toBe(5000);
    expect(d(A(429, { retryAfter: "7", remaining: "abc" }))).toBe(7);
  });
  it("C4 invalid retry-after: fallback, or max with T", () => {
    const a = A(429, { retryAfter: "soon" });
    expect([a.rlCase, d(a)]).toEqual(["C4", 3600]);
    expect(d(A(429, { retryAfter: "0", remaining: "0", reset: String(NOW_S + 7200) }))).toBe(7200);
    expect(d(A(403, { retryAfter: "", remaining: "5", reset: T600 }))).toBe(3600); // T not applicable with positive remaining
  });
  it("C5 T", () => {
    const a = A(403, { remaining: "0", reset: T600 });
    expect([a.rlCase, d(a), d(a, 3)]).toEqual(["C5", 600, 600]);
  });
  it("C6 fallback", () => {
    for (const reset of [undefined, "junk", expired]) {
      const a = A(403, { remaining: "0", ...(reset === undefined ? {} : { reset }) });
      expect([a.rlCase, d(a, 1), d(a, 3)]).toEqual(["C6", 3600, 14400]);
    }
  });
  it("C7 one-minute minimum doubling; the reset never changes it (R7-1)", () => {
    for (const reset of [undefined, "junk", expired, T600]) {
      const a = A(403, { remaining: "10", ...(reset === undefined ? {} : { reset }) });
      expect([a.rlCase, d(a, 1), d(a, 2), d(a, 5)]).toEqual(["C7", 60, 120, 960]);
    }
    expect(A(429, { remaining: "1" }).rlCase).toBe("C7");
  });
  it("C8 fallback when remaining is absent or invalid", () => {
    expect([A(403, {}).rlCase, d(A(403, {}))]).toEqual(["C8", 3600]);
    expect(d(A(403, { remaining: "-1" }))).toBe(3600);
    expect(d(A(403, { remaining: "-1" }), 5)).toBe(57600);
  });
  it("own doubled blocks are capped; stated waits are not", () => {
    expect(d(A(403, {}), 20)).toBe(86400);
    expect(d(A(403, { remaining: "9" }), 20)).toBe(86400);
  });
  it("2xx: retry-after ignored; only remaining valid 0 is an event (C5/C6)", () => {
    const e5 = A(200, { remaining: "0", reset: T600, retryAfter: "5" });
    expect([e5.event, e5.rlCase, d(e5)]).toEqual([true, "C5", 600]);
    const e6 = A(200, { remaining: "0", retryAfter: "junk" });
    expect([e6.event, e6.rlCase, d(e6)]).toEqual([true, "C6", 3600]);
    for (const remaining of ["5", "x", undefined]) {
      expect(A(200, { ...(remaining ? { remaining } : {}), retryAfter: "30" }).event).toBe(false);
    }
  });
  it("RL-2: other non-2xx are events only with a retry-after header", () => {
    expect(A(404, {}).event).toBe(false);
    expect(A(500, { remaining: "0", reset: T600 }).event).toBe(false);
    expect(A(404, { retryAfter: "30" })).toMatchObject({ event: true, rlCase: "C3" });
    expect(A(502, { retryAfter: "x" })).toMatchObject({ event: true, rlCase: "C4" });
    expect(A(302, { retryAfter: "10" }).event).toBe(true);
  });
  it("RL-7 outputs only RL-1-valid values; a reset only if still in the future", () => {
    expect(A(200, { remaining: "42", reset: T600 })).toMatchObject({ remaining: 42, resetEpoch: NOW_S + 600 });
    expect(A(200, { remaining: "4x", reset: expired })).toMatchObject({ remaining: null, resetEpoch: null });
  });
  it("RL-29 exclusivity: every response yields exactly one case or none", () => {
    const statuses = [200, 204, 302, 403, 404, 429, 500];
    const rems = [null, "0", "7", "bad"];
    const resets = [null, T600, expired, "bad"];
    const afters = [null, "10", "bad", "0"];
    let events = 0;
    for (const status of statuses) for (const remaining of rems) for (const reset of resets) for (const retryAfter of afters) {
      const a = A(status, { remaining, reset, retryAfter });
      expect(a.event === (a.rlCase !== null)).toBe(true);
      if (a.event) { events++; expect(a.durationSeconds(1)).toBeGreaterThan(0); }
    }
    expect(events).toBeGreaterThan(0);
  });
});
