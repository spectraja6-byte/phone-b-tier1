// Era selection and protocol-header validation: the decision table V1-V5 of spec v0.7.14 §7.3.3.
// Pure function. The only place that decides era and protocol-header validity.
//
// Support commitment (Q-21, retained decision): the legacy era is implemented. The modern era is
// conditional on a demonstrated need and a pinned SDK line; neither condition is met, so
// MODERN_ADOPTED is false and V3a / V4a apply. The `modernAdopted` parameter exists so the table
// itself can be tested in both states; no modern dispatch exists in this build.

export const LV = Object.freeze(["2025-03-26", "2025-06-18", "2025-11-25"] as const);
export const MV = Object.freeze(["2026-07-28"] as const);
export const MODERN_ADOPTED = false;
export const META_VERSION_KEY = "io.modelcontextprotocol/protocolVersion";

export type JsonRpcId = string | number | null;

export type EraDecision =
  | { kind: "error"; status: 400 | 404; code: number; message: string; data?: unknown; id: JsonRpcId }
  | { kind: "legacy"; version: string; initialize: boolean }
  | { kind: "modern"; method: string };

export interface EraInput {
  /** The parsed JSON body (any JSON value). */
  body: unknown;
  /** Every MCP-Protocol-Version header value, one entry per header line, already OWS-trimmed. */
  protocolVersionHeaders: readonly string[];
  mcpMethodHeaders: readonly string[];
  mcpNameHeaders: readonly string[];
  modernAdopted: boolean;
}

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function messageId(body: unknown): JsonRpcId {
  if (isObject(body)) {
    const id = body["id"];
    if (typeof id === "string" || typeof id === "number") return id;
  }
  return null;
}

function inList(list: readonly string[], v: string): boolean {
  return list.includes(v);
}

export function decideEra(input: EraInput): EraDecision {
  const { body, protocolVersionHeaders: hs, modernAdopted } = input;
  const id = messageId(body);
  const supported: readonly string[] = modernAdopted ? [...LV, ...MV] : [...LV];
  const err = (status: 400 | 404, code: number, message: string, data?: unknown): EraDecision =>
    data === undefined ? { kind: "error", status, code, message, id } : { kind: "error", status, code, message, data, id };
  const headerMismatch = (msg: string) => err(400, -32020, msg);
  const unsupported = (list: readonly string[]) =>
    err(400, -32022, "Unsupported protocol version", { supported: [...list] });

  // V1: multiple values (a repeated header line, or a comma-joined value) never select an era.
  if (hs.length > 1 || hs.some((v) => v.includes(","))) return headerMismatch("Multiple MCP-Protocol-Version values");
  const H: string | null = hs.length === 1 ? (hs[0] ?? "") : null;

  const single = isObject(body) ? body : null;
  const method = single !== null && typeof single["method"] === "string" ? (single["method"] as string) : null;

  // V2: initialize is always legacy (D-11).
  if (method === "initialize") {
    if (H === null) return { kind: "legacy", version: "2025-03-26", initialize: true };
    if (inList(LV, H)) return { kind: "legacy", version: H, initialize: true };
    if (inList(MV, H)) return headerMismatch("Modern protocol version header on initialize");
    return unsupported(supported);
  }

  // M: the per-request version field in params._meta (location unconfirmed for 2026-07-28, U-14).
  let M: unknown;
  let mPresent = false;
  if (single !== null && isObject(single["params"])) {
    const meta = (single["params"] as Record<string, unknown>)["_meta"];
    if (isObject(meta) && Object.prototype.hasOwnProperty.call(meta, META_VERSION_KEY)) {
      mPresent = true;
      M = meta[META_VERSION_KEY];
    }
  }

  // V3: modern-shaped request.
  if (mPresent) {
    if (!modernAdopted) return unsupported(LV); // V3a
    if (typeof M !== "string" || !inList(MV, M)) return unsupported(supported); // V3b
    if (H === null) return headerMismatch("MCP-Protocol-Version header required"); // V3c
    if (H !== M) return headerMismatch("MCP-Protocol-Version header does not match request metadata"); // V3d
    const mm = input.mcpMethodHeaders;
    if (mm.length !== 1 || mm[0] !== method) return headerMismatch("Mcp-Method header missing or mismatched"); // V3e
    if (method === "tools/call") {
      const params = single !== null && isObject(single["params"]) ? (single["params"] as Record<string, unknown>) : {};
      const nm = input.mcpNameHeaders;
      if (nm.length !== 1 || nm[0] !== params["name"]) return headerMismatch("Mcp-Name header missing or mismatched"); // V3f
    }
    return { kind: "modern", method: method ?? "" }; // V3g
  }

  // V4: no M, H present.
  if (H !== null) {
    if (inList(MV, H)) {
      return modernAdopted ? headerMismatch("Modern version header without request metadata") : unsupported(LV); // V4a
    }
    if (inList(LV, H)) return { kind: "legacy", version: H, initialize: false }; // V4b
    return unsupported(supported); // V4c
  }

  // V5: neither marker, not initialize: legacy, version assumed 2025-03-26 (D-09).
  return { kind: "legacy", version: "2025-03-26", initialize: false };
}
