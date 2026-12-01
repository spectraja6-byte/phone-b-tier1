// Environment validation (spec v0.7.14 §3). Receives the environment as an argument; main.ts passes it.
import { MIN_TOKEN_LENGTH } from "./limits.js";

const SECRET_TRIPWIRE = ["MCP_AUTH_TOKEN", "GITHUB_TOKEN", "RENDER_API_KEY"];
const DESTINATION_TRIPWIRE = ["HEALTH_URL", "GITHUB_REPO", "GITHUB_BRANCH", "ALLOWED_REPOS"];

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

export interface Config {
  statusAuthToken: string;
  port: number;
  host: string;
}

/** Throws ConfigError naming the variable, never its value. */
export function loadConfig(env: Record<string, string | undefined>): Config {
  for (const name of Object.keys(env)) {
    if (SECRET_TRIPWIRE.includes(name) || name.startsWith("RENDER_API")) {
      throw new ConfigError(`Refusing to start: forbidden secret variable present: ${name}`);
    }
  }
  for (const name of DESTINATION_TRIPWIRE) {
    if (Object.prototype.hasOwnProperty.call(env, name)) {
      throw new ConfigError(`Refusing to start: destination variable present: ${name}`);
    }
  }
  const token = env["STATUS_AUTH_TOKEN"];
  if (token === undefined || token.length === 0) {
    throw new ConfigError("Refusing to start: STATUS_AUTH_TOKEN is missing or empty");
  }
  if (token.length < MIN_TOKEN_LENGTH) {
    throw new ConfigError(`Refusing to start: STATUS_AUTH_TOKEN is shorter than ${MIN_TOKEN_LENGTH} characters`);
  }
  const rawPort = env["PORT"];
  let port = 10000; // Render's documented default is injected via PORT; this is only a local fallback
  if (rawPort !== undefined && rawPort.length > 0) {
    if (!/^[0-9]{1,5}$/.test(rawPort) || Number(rawPort) < 1 || Number(rawPort) > 65535) {
      throw new ConfigError("Refusing to start: PORT is not a valid port number");
    }
    port = Number(rawPort);
  }
  const host = env["HOST"] !== undefined && env["HOST"].length > 0 ? env["HOST"] : "0.0.0.0";
  return { statusAuthToken: token, port, host };
}
