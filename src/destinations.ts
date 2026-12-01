// Builds the two outbound URLs from the compiled-in constants. Takes no argument (T-06, RC-04).
import { APPROVED_TARGETS } from "./approved-targets.js";

export function buildHealthUrl(): string {
  return `https://${APPROVED_TARGETS.PHONE_A_HOST}/health`;
}

export function buildRepositoryUrl(): string {
  const owner = APPROVED_TARGETS.APPROVED_REPO_OWNER;
  const name = APPROVED_TARGETS.APPROVED_REPO_NAME;
  const branch = encodeURIComponent(APPROVED_TARGETS.APPROVED_BRANCH);
  return `https://api.github.com/repos/${owner}/${name}/branches/${branch}`;
}
