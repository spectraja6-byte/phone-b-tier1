import { beforeEach, describe, expect, it } from "vitest";
import { timingSafeEqual } from "node:crypto";
import { createAuthenticator } from "../src/auth.js";

const TOKEN = "T0ken-" + "x".repeat(40);
const seen: Array<[number, number]> = [];
const counting = (a: Buffer, b: Buffer): boolean => { seen.push([a.length, b.length]); return timingSafeEqual(a, b); };
const auth = createAuthenticator(TOKEN, counting);

describe("AU-01 / AU-07 / AU-08", () => {
  beforeEach(() => { seen.length = 0; });

  it("correct token succeeds with any scheme case and one or more spaces", () => {
    for (const v of [`Bearer ${TOKEN}`, `bearer ${TOKEN}`, `BEARER ${TOKEN}`, `bEaReR ${TOKEN}`, `Bearer   ${TOKEN}`]) {
      expect(auth.authenticate([v])).toBe(true);
    }
  });
  it("wrong, truncated, longer, empty, other scheme, unicode, tab separator, case-folded token all fail", () => {
    const bad = [
      `Bearer ${TOKEN}x`, `Bearer ${TOKEN.slice(0, -1)}`, `Bearer ${TOKEN.toLowerCase()}`, `Bearer ${TOKEN.toUpperCase()}`,
      "Bearer ", "Bearer", "", `Basic ${TOKEN}`, `Bearerx ${TOKEN}`, `Bearer\t${TOKEN}`, `${TOKEN}`, "Bearer ünïcödé-" + "é".repeat(40),
    ];
    for (const v of bad) expect(auth.authenticate([v])).toBe(false);
  });
  it("missing header and repeated header lines fail, even if one line is correct", () => {
    expect(auth.authenticate([])).toBe(false);
    expect(auth.authenticate([`Bearer ${TOKEN}`, `Bearer ${TOKEN}`])).toBe(false);
    expect(auth.authenticate([`Bearer ${TOKEN}`, "Bearer nope"])).toBe(false);
  });
  it("AU-02/AU-03/AU-08: timingSafeEqual runs exactly once per call, on equal-length digests, on every path", () => {
    const inputs: string[][] = [
      [`Bearer ${TOKEN}`], [`bearer ${TOKEN}`], ["Bearer wrong"], [], [""], [`Basic ${TOKEN}`], [`Bearer ${TOKEN}`, "x"], ["Bearer ünï"],
    ];
    for (const i of inputs) {
      seen.length = 0;
      auth.authenticate(i);
      expect(seen).toEqual([[32, 32]]);
    }
  });
  it("AU-06: the token never appears in any thrown error or return value", () => {
    const out = JSON.stringify([auth.authenticate([`Bearer ${TOKEN}`]), auth.authenticate(["Bearer no"])]);
    expect(out).not.toContain(TOKEN);
  });
});
