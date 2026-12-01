// Source-level checks. These are heuristic text scans of src/, not proofs; each says what it covers.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(import.meta.dirname, "..", "src");
const files = readdirSync(SRC).filter((f) => f.endsWith(".ts"));
const read = (f: string): string => readFileSync(join(SRC, f), "utf8");
const code = (f: string): string => read(f).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/\s\/\/ .*$/gm, "");
const all = files.map((f) => [f, code(f)] as const);

describe("source scans", () => {
  it("T-55 / Q-9 Option A: no DNS, IP-resolution or socket-level lookups anywhere in src", () => {
    for (const [f, c] of all) expect(c, f).not.toMatch(/node:dns|from "dns"|\bisIP\b|\bisIPv[46]\b|node:net|\.lookup\(|\.resolve4\(|\.resolve6\(/);
  });
  it("only safe-fetch.ts calls fetch", () => {
    for (const [f, c] of all) {
      if (f === "safe-fetch.ts") continue;
      expect(c, f).not.toMatch(/\bfetch\s*\(|globalThis\.fetch/);
    }
  });
  it("only coordinator.ts imports probes.ts; only probes.ts imports safe-fetch.ts for calls", () => {
    for (const [f, c] of all) {
      if (f !== "coordinator.ts") expect(c, f).not.toMatch(/from "\.\/probes\.js"/);
      if (f !== "probes.ts" && f !== "coordinator.ts") expect(c, f).not.toMatch(/from "\.\/safe-fetch\.js"/);
    }
  });
  it("process.env is read only in main.ts (config.ts receives the environment as a parameter)", () => {
    for (const [f, c] of all) if (f !== "main.ts") expect(c, f).not.toMatch(/process\.env/);
  });
  it("no timers or background work: no setInterval anywhere; setTimeout only in safe-fetch.ts and tools.ts", () => {
    for (const [f, c] of all) {
      expect(c, f).not.toMatch(/setInterval|node-cron|schedule\(/);
      if (f !== "safe-fetch.ts" && f !== "tools.ts") expect(c, f).not.toMatch(/setTimeout/);
    }
  });
  it("no outbound credential, cookie, Origin or Referer header; no Render API host (AC-4, AC-7)", () => {
    for (const f of ["safe-fetch.ts", "probes.ts", "coordinator.ts"]) {
      expect(code(f), f).not.toMatch(/authorization|cookie|referer|["']origin["']/i);
    }
    for (const [f, c] of all) expect(c, f).not.toMatch(/api\.render\.com/);
  });
  it("AU-04 (heuristic): auth.ts has no regex, indexOf, startsWith, localeCompare, or ==/!= on candidate, digest or token", () => {
    const c = code("auth.ts");
    expect(c).not.toMatch(/\.indexOf\(|\.startsWith\(|\.endsWith\(|localeCompare|\.match\(|\.test\(|\.includes\(|new RegExp/);
    expect(c.replace(/"[^"\n]*"/g, '""')).not.toMatch(/\/[^/\n]+\/[gimsuy]*\.(test|exec)|\.replace\(\//);
    for (const line of c.split("\n")) {
      if (/\b(candidate|expectedDigest|expectedToken|digest)\b/.test(line)) expect(line, line).not.toMatch(/[!=]==?(?!=)/);
    }
    expect((c.match(/compare\(/g) ?? []).length).toBe(1); // exactly one comparison call site
    expect(c).toMatch(/timingSafeEqual/);
  });
  it("LM-01: every numeric constant in limits.ts carries an evidence label", () => {
    const lines = read("limits.ts").split("\n").filter((l) => /^export const \w+ = [\d_]+;/.test(l));
    expect(lines.length).toBeGreaterThanOrEqual(15);
    for (const l of lines) expect(l, l).toMatch(/\/\/ (Documented|Derived|Proposed)/);
  });
  it("T-06: destinations.ts exports exactly two builders, neither takes a parameter", () => {
    const exports = [...read("destinations.ts").matchAll(/^export (?:async )?function (\w+)\(([^)]*)\)/gm)];
    expect(exports.map((m) => m[1])).toEqual(["buildHealthUrl", "buildRepositoryUrl"]);
    for (const m of exports) expect(m[2]).toBe("");
    expect(read("destinations.ts")).not.toMatch(/process|env/);
  });
  it("no destination or credential value is a literal anywhere except approved-targets.ts (RC-02, AC-18)", () => {
    for (const [f, c] of all) {
      if (f === "approved-targets.ts") continue;
      expect(c, f).not.toMatch(/spectraja6|phone-b-tier1|\.onrender\.com/);
      if (f !== "destinations.ts" && f !== "probes.ts") expect(c, f).not.toMatch(/api\.github\.com/);
    }
  });
  it("tools.ts does not name or reach any write-capable operation: no POST/PUT/PATCH/DELETE outbound", () => {
    for (const f of ["safe-fetch.ts", "probes.ts"]) expect(code(f)).not.toMatch(/method:\s*"(POST|PUT|PATCH|DELETE)"/);
    expect(code("safe-fetch.ts")).toMatch(/method: "GET"/);
    expect(code("safe-fetch.ts")).toMatch(/redirect: "manual"/);
  });
  it("the three tools are the only registered tools", () => {
    expect([...code("tools.ts").matchAll(/^\s+name: "(\w+)"/gm)].map((m) => m[1])).toEqual(["get_status", "check_health", "get_repository_head"]);
  });
  it("no runtime dependencies are declared (package.json)", () => {
    const pkg = JSON.parse(readFileSync(join(SRC, "..", "package.json"), "utf8")) as Record<string, unknown>;
    expect(pkg["dependencies"]).toBeUndefined();
    for (const v of Object.values(pkg["devDependencies"] as Record<string, string>)) expect(v).toMatch(/^\d/); // exact pins, no ^ or ~
  });
});
