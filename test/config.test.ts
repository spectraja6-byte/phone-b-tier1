import { describe, expect, it } from "vitest";
import { checkTargets, PLACEHOLDER, APPROVED_TARGETS, type Targets } from "../src/approved-targets.js";
import { ConfigError, loadConfig } from "../src/config.js";
import { buildHealthUrl, buildRepositoryUrl } from "../src/destinations.js";

const TOKEN = "k".repeat(40);

describe("config (T-01, T-02, RC-05)", () => {
  it("accepts a 32+ character token; PORT and HOST are optional", () => {
    expect(loadConfig({ STATUS_AUTH_TOKEN: "k".repeat(32) })).toMatchObject({ port: 10000, host: "0.0.0.0" });
    expect(loadConfig({ STATUS_AUTH_TOKEN: TOKEN, PORT: "8080", HOST: "127.0.0.1" })).toMatchObject({ port: 8080, host: "127.0.0.1" });
  });
  it("T-01 missing, empty or short token refuses to start", () => {
    for (const env of [{}, { STATUS_AUTH_TOKEN: "" }, { STATUS_AUTH_TOKEN: "k".repeat(31) }]) {
      expect(() => loadConfig(env)).toThrow(ConfigError);
    }
  });
  it("T-02 secret tripwire: names refuse to start and the error holds no value", () => {
    const secret = "SUPER-SECRET-VALUE-123";
    for (const name of ["MCP_AUTH_TOKEN", "GITHUB_TOKEN", "RENDER_API_KEY", "RENDER_API_ANYTHING"]) {
      let msg = "";
      try { loadConfig({ STATUS_AUTH_TOKEN: TOKEN, [name]: secret }); } catch (e) { msg = (e as Error).message; }
      expect(msg).toContain(name);
      expect(msg).not.toContain(secret);
    }
  });
  it("RC-05 destination variables each stop startup", () => {
    for (const name of ["HEALTH_URL", "GITHUB_REPO", "GITHUB_BRANCH", "ALLOWED_REPOS"]) {
      expect(() => loadConfig({ STATUS_AUTH_TOKEN: TOKEN, [name]: "x" })).toThrow(name);
    }
  });
  it("Render's injected variables (RENDER, RENDER_EXTERNAL_URL, RENDER_GIT_COMMIT) are not tripwires", () => {
    expect(() => loadConfig({ STATUS_AUTH_TOKEN: TOKEN, RENDER: "true", RENDER_EXTERNAL_URL: "x", RENDER_GIT_COMMIT: "y" })).not.toThrow();
  });
  it("a bad PORT refuses to start", () => {
    for (const p of ["0", "70000", "80a", "-1"]) expect(() => loadConfig({ STATUS_AUTH_TOKEN: TOKEN, PORT: p })).toThrow(ConfigError);
  });
});

const good: Targets = {
  PHONE_A_HOST: "phone-a-test.example.com", APPROVED_REPO_OWNER: "owner", APPROVED_REPO_NAME: "repo", APPROVED_BRANCH: "main",
};
const withHost = (h: string): Targets => ({ ...good, PHONE_A_HOST: h });

describe("approved targets self-check (§5.1, §5.2; T-03, RC-01, RC-03)", () => {
  it("a good set passes", () => expect(checkTargets(good)).toEqual([]));
  it("RC-01 the shipped constants refuse to start while the host is a placeholder (no value printed)", () => {
    const p = checkTargets(APPROVED_TARGETS);
    expect(p).toEqual(["host_placeholder"]);
    expect(APPROVED_TARGETS.PHONE_A_HOST).toBe(PLACEHOLDER);
    expect(Object.isFrozen(APPROVED_TARGETS)).toBe(true);
  });
  it("T-03 near-miss hostnames are rejected", () => {
    const bad = [
      "", "localhost", "127.0.0.1", "10.0.0.1", "1.2.3.4", "Upper.example.com", "example.com.", "-a.example.com", "a-.example.com",
      "exämple.com", "a b.example.com", "a@b.example.com", "a#b.example.com", "a/b.example.com", "a:8080.example.com",
      "https://a.example.com", "a.example.com/health", "a.example.com?x=1", "single", "a..example.com", "a.example.123",
      "bücher.example.com", "xn--bcher-kva.example.com​",
    ];
    for (const h of bad) expect(checkTargets(withHost(h)).length, h).toBeGreaterThan(0);
    expect(checkTargets(withHost("xn--bcher-kva.example.com"))).toEqual([]); // punycode is plain ASCII
  });
  it("RC-03 segment and branch shape", () => {
    for (const v of [".", "..", "a/b", "a b", "a\nb", "", "x".repeat(101), "a;b", "a%2Fb"]) {
      expect(checkTargets({ ...good, APPROVED_REPO_OWNER: v }).length, v).toBeGreaterThan(0);
      expect(checkTargets({ ...good, APPROVED_REPO_NAME: v }).length, v).toBeGreaterThan(0);
      expect(checkTargets({ ...good, APPROVED_BRANCH: v }).length, v).toBeGreaterThan(0);
    }
    expect(checkTargets({ ...good, APPROVED_BRANCH: "a..b" })).toContain("branch_dotdot");
    expect(checkTargets({ ...good, APPROVED_REPO_OWNER: "__OWNER_APPROVAL_REQUIRED__" })).toContain("owner_placeholder");
  });
  it("T-06 / RC-04 destinations: exactly two parameterless builders; URLs derive from constants only", () => {
    expect(buildHealthUrl.length).toBe(0);
    expect(buildRepositoryUrl.length).toBe(0);
    expect(buildRepositoryUrl()).toBe("https://api.github.com/repos/spectraja6-byte/phone-b-tier1/branches/main");
  });
});
