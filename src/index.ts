// Request handler: path, auth, Origin, method, Content-Type, body cap, JSON parse, era, legacy dispatch
// (spec v0.7.14 §7.1, §7.3.4). Stateless; JSON responses only; no Mcp-Session-Id is minted or echoed.
import type { Authenticator } from "./auth.js";
import { INBOUND_BODY_CAP_BYTES } from "./limits.js";
import { decideEra, LV, MODERN_ADOPTED, type JsonRpcId } from "./era.js";
import type { Delivery, Logger, LogEntry } from "./log.js";
import { TOOL_DEFINITIONS, type ToolContext, type createTools } from "./tools.js";

export interface InboundRequest {
  method: string;
  /** Request target as received (path and optional query). */
  url: string;
  /** Alternating name, value pairs exactly as received; repeated header lines stay visible. */
  rawHeaders: readonly string[];
  readBody(limit: number): Promise<{ kind: "ok"; bytes: Uint8Array } | { kind: "too_large" }>;
  isDisconnected(): boolean;
  disconnected: Promise<void>;
}

export interface OutboundResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

export interface HandlerResult {
  /** null when the client disconnected: nothing further is written. */
  response: OutboundResponse | null;
  /** Call once the delivery outcome is known; writes the structured log lines. */
  finish(delivery: Delivery): void;
}

export interface HandlerDeps {
  authenticator: Authenticator;
  tools: ReturnType<typeof createTools>;
  logger: Logger;
  /** Initial allow-list is empty (Q-20): any Origin header is refused. */
  allowedOrigins?: readonly string[];
  modernAdopted?: boolean;
}

const JSON_HEADERS = { "Content-Type": "application/json" } as const;
const SERVER_INFO = Object.freeze({ name: "phone-b-status-readonly", version: "0.1.0" });

export function headerValues(raw: readonly string[], name: string): string[] {
  const lower = name.toLowerCase();
  const out: string[] = [];
  for (let i = 0; i + 1 < raw.length; i += 2) {
    if ((raw[i] ?? "").toLowerCase() === lower) out.push((raw[i + 1] ?? "").replace(/^[ \t]+|[ \t]+$/g, ""));
  }
  return out;
}

function rpcError(id: JsonRpcId, code: number, message: string, data?: unknown): string {
  return JSON.stringify({ jsonrpc: "2.0", id, error: data === undefined ? { code, message } : { code, message, data } });
}

function send(status: number, body: string, extra: Record<string, string> = {}): OutboundResponse {
  return { status, headers: { ...JSON_HEADERS, ...extra }, body };
}

/** §7.1 step 4a: exactly one Content-Type, application/json, charset (if any) utf-8. */
function contentTypeAcceptable(values: readonly string[]): boolean {
  if (values.length !== 1) return false;
  const parts = (values[0] ?? "").split(";");
  if ((parts[0] ?? "").trim().toLowerCase() !== "application/json") return false;
  for (const p of parts.slice(1)) {
    const eq = p.indexOf("=");
    if (eq === -1) continue;
    if (p.slice(0, eq).trim().toLowerCase() === "charset") {
      const v = p.slice(eq + 1).trim().replace(/^"(.*)"$/, "$1").toLowerCase();
      if (v !== "utf-8") return false;
    }
  }
  return true;
}

type Msg = Record<string, unknown>;
const isObj = (v: unknown): v is Msg => typeof v === "object" && v !== null && !Array.isArray(v);

export function createHandler(deps: HandlerDeps): (req: InboundRequest) => Promise<HandlerResult> {
  const modernAdopted = deps.modernAdopted ?? MODERN_ADOPTED;
  const allowedOrigins = deps.allowedOrigins ?? [];

  return async function handle(req: InboundRequest): Promise<HandlerResult> {
    const pending: Array<Omit<LogEntry, "delivery">> = [];
    const done = (response: OutboundResponse | null): HandlerResult => ({
      response,
      finish(delivery: Delivery): void {
        for (const e of pending) deps.logger.log({ ...e, delivery } as LogEntry);
      },
    });

    const q = req.url.indexOf("?");
    const path = q === -1 ? req.url : req.url.slice(0, q);

    // Step 1: path. Phone B's own /health is outside /mcp: open, constant body, never contacts Phone A.
    if (path === "/health") {
      if (req.method !== "GET") return done(send(405, '{"error":"method_not_allowed"}', { Allow: "GET" }));
      return done(send(200, '{"ok":true}'));
    }
    if (path !== "/mcp") return done(send(404, '{"error":"not_found"}'));

    // Step 2: authentication, for every method and message type, before the body is read.
    if (!deps.authenticator.authenticate(headerValues(req.rawHeaders, "authorization"))) {
      return done(send(401, '{"error":"unauthorized"}', { "WWW-Authenticate": "Bearer" }));
    }
    // Step 3: Origin. Absent: continue. Present and not allowed: 403.
    const origins = headerValues(req.rawHeaders, "origin");
    if (origins.length > 0 && !origins.every((o) => allowedOrigins.includes(o))) {
      return done(send(403, '{"error":"forbidden_origin"}'));
    }
    // Step 4: method gate.
    if (req.method !== "POST") {
      return done(send(405, rpcError(null, -32000, "Method not allowed."), { Allow: "POST" }));
    }
    // Step 4a: Content-Type, before the body is read.
    if (!contentTypeAcceptable(headerValues(req.rawHeaders, "content-type"))) {
      return done(send(415, rpcError(null, -32000, "Unsupported Media Type: Content-Type must be application/json")));
    }
    // Step 5: body cap on actual bytes.
    const raw = await req.readBody(INBOUND_BODY_CAP_BYTES);
    if (raw.kind === "too_large") return done(send(413, rpcError(null, -32000, "Payload too large")));
    // Step 6: parse once.
    let body: unknown;
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(raw.bytes);
      if (text.length === 0) throw new Error("empty");
      body = JSON.parse(text);
    } catch {
      return done(send(400, rpcError(null, -32700, "Parse error")));
    }

    // Step 7: era selection and protocol validation.
    const era = decideEra({
      body,
      protocolVersionHeaders: headerValues(req.rawHeaders, "mcp-protocol-version"),
      mcpMethodHeaders: headerValues(req.rawHeaders, "mcp-method"),
      mcpNameHeaders: headerValues(req.rawHeaders, "mcp-name"),
      modernAdopted,
    });
    if (era.kind === "error") {
      return done(send(era.status, rpcError(era.id, era.code, era.message, era.data)));
    }
    if (era.kind === "modern") {
      // Unreachable while MODERN_ADOPTED is false; refuse rather than guess if it is ever mis-set.
      return done(send(400, rpcError(null, -32022, "Unsupported protocol version", { supported: [...LV] })));
    }

    // Step 8: legacy dispatch.
    const ctx: ToolContext = { isDisconnected: () => req.isDisconnected(), disconnected: req.disconnected };

    async function dispatchOne(msg: unknown): Promise<{ json: string | null; dropped?: boolean; invalid?: boolean }> {
      const invalid = { json: rpcError(null, -32600, "Invalid Request"), invalid: true };
      if (!isObj(msg) || msg["jsonrpc"] !== "2.0") return invalid;
      const hasMethod = typeof msg["method"] === "string";
      const rawId = msg["id"];
      const hasId = Object.prototype.hasOwnProperty.call(msg, "id");
      if (!hasMethod) {
        // A JSON-RPC response from the client: accepted, nothing to answer.
        if (hasId && ("result" in msg || "error" in msg)) return { json: null };
        return invalid;
      }
      const method = msg["method"] as string;
      if (!hasId) {
        // Notification. notifications/cancelled is classified unmatchable and ignored (CX-5).
        if (method === "notifications/cancelled") pending.push({ event: "cancel_ignored_unmatchable" });
        return { json: null };
      }
      if (typeof rawId !== "string" && typeof rawId !== "number") return invalid;
      const id: JsonRpcId = rawId;
      const params = isObj(msg["params"]) ? (msg["params"] as Msg) : null;
      const ok = (result: unknown): { json: string } => ({ json: JSON.stringify({ jsonrpc: "2.0", id, result }) });

      switch (method) {
        case "initialize": {
          const asked = params !== null ? params["protocolVersion"] : undefined;
          const version = typeof asked === "string" && (LV as readonly string[]).includes(asked) ? asked : (LV[LV.length - 1] as string);
          return ok({ protocolVersion: version, capabilities: { tools: {} }, serverInfo: SERVER_INFO });
        }
        case "ping":
          return ok({});
        case "tools/list":
          return ok({ tools: TOOL_DEFINITIONS });
        case "tools/call": {
          if (params === null || typeof params["name"] !== "string") {
            return { json: rpcError(id, -32602, "Invalid params") };
          }
          const out = await deps.tools.call(params["name"] as string, params["arguments"], ctx);
          if (out.kind === "dropped") {
            if (out.log) pending.push(out.log);
            return { json: null, dropped: true };
          }
          if (out.kind === "unknown_tool") return { json: rpcError(id, -32602, "Unknown tool") };
          if (out.log) pending.push(out.log);
          return ok({ content: [{ type: "text", text: out.text }], isError: out.isError });
        }
        default:
          return { json: rpcError(id, -32601, "Method not found") };
      }
    }

    try {
      if (Array.isArray(body)) {
        if (body.length === 0) return done(send(400, rpcError(null, -32600, "Invalid Request")));
        const outs: string[] = [];
        for (const m of body) {
          const r = await dispatchOne(m);
          if (r.dropped) return done(null);
          if (r.json !== null) outs.push(r.json);
        }
        if (outs.length === 0) return done({ status: 202, headers: {}, body: "" });
        return done(send(200, `[${outs.join(",")}]`));
      }
      const r = await dispatchOne(body);
      if (r.dropped) return done(null);
      if (r.json === null) return done({ status: 202, headers: {}, body: "" });
      // A single malformed message is a client error; a well-formed request always answers 200.
      return done(send(r.invalid ? 400 : 200, r.json));
    } catch {
      return done(send(500, rpcError(null, -32603, "Internal error")));
    }
  };
}
