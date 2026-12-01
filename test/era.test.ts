import { describe, expect, it } from "vitest";
import { decideEra, LV, MV, META_VERSION_KEY, MODERN_ADOPTED, type EraInput } from "../src/era.js";

const base = (over: Partial<EraInput> & { body: unknown }): EraInput => ({
  protocolVersionHeaders: [], mcpMethodHeaders: [], mcpNameHeaders: [], modernAdopted: false, ...over,
});
const req = (method: string, params?: unknown, id: number | string = 1) => ({ jsonrpc: "2.0", id, method, ...(params === undefined ? {} : { params }) });
const modernMeta = (v: unknown = "2026-07-28") => ({ _meta: { [META_VERSION_KEY]: v } });
const err = (d: ReturnType<typeof decideEra>) => (d.kind === "error" ? [d.status, d.code, d.data] : d.kind);

describe("era decision table §7.3.3 (modern not adopted: the shipped configuration)", () => {
  it("modern is not adopted in this build", () => expect(MODERN_ADOPTED).toBe(false));
  it("V1 multiple values (repeated line or comma-joined) -> 400/-32020, before everything", () => {
    expect(err(decideEra(base({ body: req("tools/list"), protocolVersionHeaders: ["2025-06-18", "2025-06-18"] })))).toEqual([400, -32020, undefined]);
    expect(err(decideEra(base({ body: req("initialize"), protocolVersionHeaders: ["2025-06-18, 2025-03-26"] })))).toEqual([400, -32020, undefined]);
  });
  it("V2 initialize is legacy; header in LV proceeds; modern header -> -32020; other -> -32022; modern _meta ignored", () => {
    expect(decideEra(base({ body: req("initialize") }))).toMatchObject({ kind: "legacy", initialize: true, version: "2025-03-26" });
    expect(decideEra(base({ body: req("initialize"), protocolVersionHeaders: ["2025-11-25"] }))).toMatchObject({ kind: "legacy", version: "2025-11-25" });
    expect(err(decideEra(base({ body: req("initialize"), protocolVersionHeaders: ["2026-07-28"] })))).toEqual([400, -32020, undefined]);
    expect(err(decideEra(base({ body: req("initialize"), protocolVersionHeaders: ["1999-01-01"] })))).toEqual([400, -32022, { supported: [...LV] }]);
    expect(decideEra(base({ body: req("initialize", modernMeta()) })).kind).toBe("legacy");
  });
  it("V3a a modern-shaped request -> 400/-32022 supported = LV (also with a modern header)", () => {
    expect(err(decideEra(base({ body: req("tools/list", modernMeta()) })))).toEqual([400, -32022, { supported: [...LV] }]);
    expect(err(decideEra(base({ body: req("tools/list", modernMeta()), protocolVersionHeaders: ["2026-07-28"] })))).toEqual([400, -32022, { supported: [...LV] }]);
  });
  it("V4a modern header without metadata -> -32022 (not adopted); V4b legacy; V4c unknown -> -32022", () => {
    expect(err(decideEra(base({ body: req("tools/list"), protocolVersionHeaders: ["2026-07-28"] })))).toEqual([400, -32022, { supported: [...LV] }]);
    for (const v of LV) expect(decideEra(base({ body: req("tools/list"), protocolVersionHeaders: [v] }))).toMatchObject({ kind: "legacy", version: v });
    for (const v of ["2026-07-29", "2025-03-26 ", "latest", "", "2025-6-18"]) {
      expect(err(decideEra(base({ body: req("tools/list"), protocolVersionHeaders: [v.trim() === v ? v : v] })))[0], v).toBe(400);
    }
  });
  it("V5 neither marker -> legacy, 2025-03-26 assumed (a bare tools/list)", () => {
    expect(decideEra(base({ body: req("tools/list") }))).toMatchObject({ kind: "legacy", version: "2025-03-26", initialize: false });
    expect(decideEra(base({ body: [req("tools/list")] })).kind).toBe("legacy"); // arrays are not inspected for _meta
    expect(decideEra(base({ body: [req("tools/list", modernMeta())] })).kind).toBe("legacy");
  });
  it("the id is echoed on errors when it is a string or number, else null", () => {
    expect(decideEra(base({ body: req("tools/list", modernMeta(), "abc") }))).toMatchObject({ id: "abc" });
    expect(decideEra(base({ body: { ...req("tools/list", modernMeta()), id: { x: 1 } } }))).toMatchObject({ id: null });
  });
});

describe("era decision table: V3b-V3g exist and are correct if modern were ever adopted", () => {
  const m = (over: Partial<EraInput> & { body: unknown }) => decideEra(base({ modernAdopted: true, ...over }));
  const call = (name: string) => req("tools/call", { name, ...modernMeta() });
  it("V3b unknown M; V3c absent H; V3d H != M; V3e Mcp-Method; V3f Mcp-Name; V3g modern", () => {
    expect(err(m({ body: req("tools/list", modernMeta("2099-01-01")) }))).toEqual([400, -32022, { supported: [...LV, ...MV] }]);
    expect(err(m({ body: req("tools/list", modernMeta()) }))[1]).toBe(-32020);
    expect(err(m({ body: req("tools/list", modernMeta()), protocolVersionHeaders: ["2025-06-18"] }))[1]).toBe(-32020);
    expect(err(m({ body: req("tools/list", modernMeta()), protocolVersionHeaders: ["2026-07-28"], mcpMethodHeaders: ["tools/call"] }))[1]).toBe(-32020);
    expect(err(m({ body: call("get_status"), protocolVersionHeaders: ["2026-07-28"], mcpMethodHeaders: ["tools/call"], mcpNameHeaders: [] }))[1]).toBe(-32020);
    expect(m({ body: call("get_status"), protocolVersionHeaders: ["2026-07-28"], mcpMethodHeaders: ["tools/call"], mcpNameHeaders: ["get_status"] }).kind).toBe("modern");
    expect(m({ body: req("tools/list", modernMeta()), protocolVersionHeaders: ["2026-07-28"], mcpMethodHeaders: ["tools/list"], mcpNameHeaders: ["ignored"] }).kind).toBe("modern");
  });
  it("V4a adopted: modern header without metadata -> -32020", () => {
    expect(err(m({ body: req("tools/list"), protocolVersionHeaders: ["2026-07-28"] }))[1]).toBe(-32020);
  });
});
