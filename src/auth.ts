// The only inbound credential comparison (spec v0.7.14 §7.2, AU-01..AU-08).
// The compared values are SHA-256 digests of equal length, compared once per call with
// crypto.timingSafeEqual. No other comparison touches the candidate, the token or a digest.
import { createHash, timingSafeEqual } from "node:crypto";

const SPACE = 32;

export interface Authenticator {
  /** rawValues: every Authorization header value received (one entry per header line). */
  authenticate(rawValues: readonly string[]): boolean;
}

function digest(text: string): Buffer {
  return createHash("sha256").update(text, "utf8").digest();
}

/** Splits "scheme<spaces>candidate". The scheme is the text before the first space. */
function split(value: string): { scheme: string; rest: string; hasRest: boolean } {
  let i = 0;
  while (i < value.length && value.charCodeAt(i) !== SPACE) i++;
  const scheme = value.slice(0, i);
  let j = i;
  while (j < value.length && value.charCodeAt(j) === SPACE) j++;
  return { scheme, rest: value.slice(j), hasRest: j > i };
}

/** `compare` is a test seam to count calls; production passes nothing and uses crypto.timingSafeEqual. */
export function createAuthenticator(
  expectedToken: string,
  compare: (a: Buffer, b: Buffer) => boolean = timingSafeEqual,
): Authenticator {
  const expectedDigest = digest(expectedToken);
  return {
    authenticate(rawValues: readonly string[]): boolean {
      // A missing or repeated header yields an empty candidate and a false scheme flag; the same
      // single comparison below still runs, so every outcome shares one code path (AU-03).
      let schemeValid = false;
      let candidate = "";
      if (rawValues.length === 1) {
        const parts = split(rawValues[0] ?? "");
        schemeValid = parts.scheme.toLowerCase() === "bearer" && parts.hasRest && parts.rest.length > 0;
        candidate = schemeValid ? parts.rest : "";
      }
      const equal = compare(digest(candidate), expectedDigest);
      return equal && schemeValid;
    },
  };
}
