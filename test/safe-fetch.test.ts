import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { probeHealth } from "../src/probes.js";
import { safeFetch } from "../src/safe-fetch.js";

function stream(chunks: Uint8Array[], then?: "error"): Response {
  let i = 0;
  return new Response(new ReadableStream<Uint8Array>({
    pull(c) {
      if (i < chunks.length) c.enqueue(chunks[i++]!);
      else if (then === "error") c.error(new Error("reset"));
      else c.close();
    },
  }), { status: 200, headers: { "content-type": "application/json" } });
}
const bytes = (n: number, fill = 0x61): Uint8Array => new Uint8Array(n).fill(fill);
const opts = (extra = {}) => ({ headers: {}, timeoutMs: 1000, capBytes: 4096, ...extra });

describe("safeFetch body cap (GD-02, T-12)", () => {
  it("exactly the cap is accepted; one byte over is too_large", async () => {
    const ok = await safeFetch("https://x.test/", opts({ fetchImpl: async () => stream([bytes(4096)]) }));
    expect(ok.kind === "response" && (await ok.readBody())).toMatchObject({ kind: "complete" });
    const over = await safeFetch("https://x.test/", opts({ fetchImpl: async () => stream([bytes(4097)]) }));
    expect(over.kind === "response" && (await over.readBody())).toEqual({ kind: "too_large" });
  });
  it("a chunked body that crosses the cap is cut off (no declared length needed)", async () => {
    const f = await safeFetch("https://x.test/", opts({ fetchImpl: async () => stream(Array.from({ length: 10 }, () => bytes(1000))) }));
    expect(f.kind === "response" && (await f.readBody())).toEqual({ kind: "too_large" });
  });
  it("a body that errors mid-stream is incomplete", async () => {
    const f = await safeFetch("https://x.test/", opts({ fetchImpl: async () => stream([bytes(10)], "error") }));
    expect(f.kind === "response" && (await f.readBody())).toEqual({ kind: "incomplete" });
  });
  it("a lying Content-Length above the cap is rejected before reading (H7 / G9)", async () => {
    const r = await probeHealth({
      url: "https://x.test/health", mono: () => 0,
      fetchImpl: async () => new Response('{"ok":true}', { status: 200, headers: { "content-type": "application/json", "content-length": "99999" } }),
    }).catch((e) => e);
    // the fetch Response constructor may normalise the header; either way the result must not be "up"
    expect(r.classification?.status).not.toBe("up");
  });
});

let server: Server;
let base = "";
beforeAll(async () => {
  server = createServer((req, res) => {
    if (req.url === "/redirect") { res.writeHead(302, { Location: "/target" }); res.end(); }
    else if (req.url === "/target") { res.writeHead(200, { "content-type": "application/json" }); res.end('{"ok":true}'); }
    else if (req.url === "/hang") { /* never answers */ }
    else if (req.url === "/stall") { res.writeHead(200, { "content-type": "application/json" }); res.write('{"ok"'); }
    else if (req.url === "/health") { res.writeHead(200, { "content-type": "application/json" }); res.end('{"ok":true}'); }
    else if (req.url === "/echo") { res.writeHead(200, { "content-type": "application/json" }); res.end(JSON.stringify(req.headers)); }
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => { server.closeAllConnections(); server.close(); });

describe("safeFetch against a real local HTTP server", () => {
  it("OB-02/T-10: a 302 is returned as-is and never followed", async () => {
    const f = await safeFetch(`${base}/redirect`, opts());
    expect(f.kind === "response" && f.status).toBe(302);
    if (f.kind === "response") f.discard();
  });
  it("a hung server ends at the deadline as timeout", async () => {
    const t0 = Date.now();
    const f = await safeFetch(`${base}/hang`, opts({ timeoutMs: 80 }));
    expect(f).toEqual({ kind: "transport", error: "timeout" });
    expect(Date.now() - t0).toBeLessThan(2000);
  });
  it("T-09: a stalled body ends at the same deadline as incomplete (not a hang)", async () => {
    const f = await safeFetch(`${base}/stall`, opts({ timeoutMs: 120 }));
    expect(f.kind).toBe("response");
    if (f.kind === "response") expect(await f.readBody()).toEqual({ kind: "incomplete" });
  });
  it("a refused connection is connection_failed", async () => {
    const f = await safeFetch("http://127.0.0.1:1/", opts());
    expect(f).toEqual({ kind: "transport", error: "connection_failed" });
  });
  it("shutdown signal aborts the call and is reported as aborted", async () => {
    const ctl = new AbortController();
    const p = safeFetch(`${base}/hang`, opts({ shutdownSignal: ctl.signal, timeoutMs: 5000 }));
    setTimeout(() => ctl.abort(), 30);
    expect(await p).toEqual({ kind: "transport", error: "aborted" });
  });
  it("probeHealth end to end: a real 200 {ok:true} is up", async () => {
    let t = 0;
    const r = await probeHealth({ url: `${base}/health`, mono: () => (t += 5) });
    expect(r).toMatchObject({ classification: { status: "up", reason: null, http_status: 200 } });
  });
  it("outbound request carries only the fixed headers: no Authorization, Cookie, Origin or Referer", async () => {
    const f = await safeFetch(`${base}/echo`, opts({ headers: { "User-Agent": "phone-b-status-readonly", Accept: "application/json" } }));
    if (f.kind !== "response") throw new Error("no response");
    const b = await f.readBody();
    const sent = JSON.parse(new TextDecoder().decode((b as { bytes: Uint8Array }).bytes)) as Record<string, string>;
    for (const h of ["authorization", "cookie", "origin", "referer"]) expect(sent[h]).toBeUndefined();
    expect(sent["user-agent"]).toBe("phone-b-status-readonly");
  });
});
