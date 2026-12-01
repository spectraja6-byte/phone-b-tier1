// Node HTTP wrapper: body cap, request adaptation, client-disconnect detection (spec v0.7.14 §2).
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { HandlerResult, InboundRequest } from "./index.js";

function adapt(req: IncomingMessage, res: ServerResponse): { inbound: InboundRequest; markDone(): void } {
  let disconnected = false;
  let resolveDisc: () => void = () => undefined;
  const disconnectedPromise = new Promise<void>((r) => {
    resolveDisc = r;
  });
  // The response channel is lost if it closes before the response was fully written.
  res.on("close", () => {
    if (!res.writableFinished) {
      disconnected = true;
      resolveDisc();
    }
  });
  const inbound: InboundRequest = {
    method: req.method ?? "",
    url: req.url ?? "/",
    rawHeaders: req.rawHeaders,
    isDisconnected: () => disconnected,
    disconnected: disconnectedPromise,
    async readBody(limit) {
      const chunks: Buffer[] = [];
      let total = 0;
      for await (const chunk of req) {
        const b = chunk as Buffer;
        total += b.length;
        if (total > limit) return { kind: "too_large" as const }; // enforced on actual bytes
        chunks.push(b);
      }
      return { kind: "ok" as const, bytes: Buffer.concat(chunks) };
    },
  };
  return { inbound, markDone: () => undefined };
}

export function createHttpServer(handle: (req: InboundRequest) => Promise<HandlerResult>): Server {
  return createServer((req, res) => {
    const { inbound } = adapt(req, res);
    handle(inbound).then(
      (result) => {
        if (result.response === null) {
          // Client disconnected: write nothing further.
          result.finish("client_disconnected");
          return;
        }
        if (res.destroyed || res.writableEnded) {
          result.finish("client_disconnected");
          return;
        }
        const r = result.response;
        const body = Buffer.from(r.body, "utf8");
        res.writeHead(r.status, { ...r.headers, "Content-Length": String(body.length) });
        res.end(body, () => result.finish(inbound.isDisconnected() ? "client_disconnected" : "delivered"));
      },
      () => {
        // CX-8: never an unhandled rejection; a generic error with no detail.
        if (!res.headersSent && !res.destroyed) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end('{"jsonrpc":"2.0","id":null,"error":{"code":-32603,"message":"Internal error"}}');
        }
      },
    );
  });
}
