// The only place the owner-approved destinations exist (spec v0.7.14 §5.1, §5.2, AC-18).
//
// OWNER APPROVAL RECORD (RC-07, AC-18)
//   Repository owner, repository name and branch: recorded in the specification as supplied by
//   the owner on 2026-11-29 (O-19; Q-19(b); A-26): spectraja6-byte / phone-b-tier1 / main.
//   The owner's verbatim approval message is NOT reproduced here: the builder does not hold the
//   verbatim text. The owner must quote it in the build handover; a missing quote fails RC-07.
//
//   Phone A hostname: supplied by the owner (O-19) but deliberately NOT written here, because this
//   repository is Public and the specification withholds it (A-25). It stays a placeholder, so the
//   startup self-check refuses to start. The owner sets it locally before any deployment, which is a
//   separate act (IA-2) and is not done by this build.

export const PLACEHOLDER = "__OWNER_APPROVAL_REQUIRED__";

export interface Targets {
  readonly PHONE_A_HOST: string;
  readonly APPROVED_REPO_OWNER: string;
  readonly APPROVED_REPO_NAME: string;
  readonly APPROVED_BRANCH: string;
}

export const APPROVED_TARGETS: Targets = Object.freeze({
  PHONE_A_HOST: PLACEHOLDER,
  APPROVED_REPO_OWNER: "spectraja6-byte",
  APPROVED_REPO_NAME: "phone-b-tier1",
  APPROVED_BRANCH: "main",
});

const HOST_RE = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/;
const SEGMENT_RE = /^[A-Za-z0-9_.-]{1,100}$/;

function hasPlaceholder(v: string): boolean {
  return v.includes("OWNER_APPROVAL_REQUIRED") || v.includes("__");
}

function isIpv4Literal(host: string): boolean {
  const labels = host.split(".");
  return labels.length === 4 && labels.every((l) => /^[0-9]{1,3}$/.test(l));
}

/** Startup self-check (§5.1, §5.2). Returns a list of violation codes; empty means acceptable. */
export function checkTargets(t: Targets): string[] {
  const problems: string[] = [];

  const host = t.PHONE_A_HOST;
  if (typeof host !== "string" || host.length === 0) problems.push("host_empty");
  else {
    if (hasPlaceholder(host)) problems.push("host_placeholder");
    else {
      if (!HOST_RE.test(host)) problems.push("host_shape");
      if (isIpv4Literal(host)) problems.push("host_ip_literal");
      if (host === "localhost") problems.push("host_localhost");
      const lastLabel = host.split(".").pop() ?? "";
      if (/^[0-9]+$/.test(lastLabel)) problems.push("host_numeric_tld");
      if (!problems.some((p) => p.startsWith("host_"))) {
        try {
          const u = new URL(`https://${host}/health`);
          const ok =
            u.protocol === "https:" &&
            u.username === "" &&
            u.password === "" &&
            u.port === "" &&
            u.search === "" &&
            u.hash === "" &&
            u.pathname === "/health" &&
            u.hostname === host;
          if (!ok) problems.push("host_url_shape");
        } catch {
          problems.push("host_url_parse");
        }
      }
    }
  }

  const segs: Array<[string, string]> = [
    ["owner", t.APPROVED_REPO_OWNER],
    ["repo", t.APPROVED_REPO_NAME],
    ["branch", t.APPROVED_BRANCH],
  ];
  for (const [label, v] of segs) {
    if (typeof v !== "string" || v.length === 0) {
      problems.push(`${label}_empty`);
      continue;
    }
    if (hasPlaceholder(v)) {
      problems.push(`${label}_placeholder`);
      continue;
    }
    if (!SEGMENT_RE.test(v)) problems.push(`${label}_shape`);
    if (v === "." || v === "..") problems.push(`${label}_dot`);
    if (label === "branch" && v.includes("..")) problems.push("branch_dotdot");
  }
  return problems;
}
