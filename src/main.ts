// Boot: validate configuration and targets, refuse to start on any violation, listen, handle SIGTERM
// (spec v0.7.14 §2, §3; CX-7). Only config.ts and main.ts read process.env.
import { APPROVED_TARGETS, checkTargets } from "./approved-targets.js";
import { createAuthenticator } from "./auth.js";
import { ConfigError, loadConfig } from "./config.js";
import { GithubCoordinator, HealthCoordinator } from "./coordinator.js";
import { buildHealthUrl, buildRepositoryUrl } from "./destinations.js";
import { createHandler } from "./index.js";
import { createLogger } from "./log.js";
import { createHttpServer } from "./server.js";
import { createTools } from "./tools.js";

function fail(message: string): never {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function main(): void {
  let config;
  try {
    config = loadConfig(process.env);
  } catch (e) {
    fail(e instanceof ConfigError ? e.message : "Refusing to start: configuration error");
  }
  const problems = checkTargets(APPROVED_TARGETS);
  if (problems.length > 0) {
    // Codes only: no value is printed.
    fail(`Refusing to start: approved-targets self-check failed: ${problems.join(", ")}`);
  }

  const health = new HealthCoordinator({ url: buildHealthUrl() });
  const github = new GithubCoordinator({
    url: buildRepositoryUrl(),
    repo: `${APPROVED_TARGETS.APPROVED_REPO_OWNER}/${APPROVED_TARGETS.APPROVED_REPO_NAME}`,
    branch: APPROVED_TARGETS.APPROVED_BRANCH,
  });
  const tools = createTools({ health, github, now: () => Date.now(), mono: () => performance.now() });
  const logger = createLogger((line) => process.stdout.write(`${line}\n`));
  const handle = createHandler({ authenticator: createAuthenticator(config.statusAuthToken), tools, logger });
  const server = createHttpServer(handle);

  const stop = (): void => {
    // CX-7: stop accepting, abort in-flight probes and store nothing from them, then exit.
    server.close();
    health.shutdown();
    github.shutdown();
    server.closeAllConnections();
    process.exit(0);
  };
  process.on("SIGTERM", stop);
  process.on("SIGINT", stop);

  server.listen(config.port, config.host);
}

main();
