// Compiled-in numeric constants (spec v0.7.14 §B.6, LM-01, AC-29).
// No value here is read from the environment. Each line carries its evidence label.
// Labels: Documented (D-ID), Derived (R-ID) or Proposed (P). Proposed values are untested.

export const HEALTH_TIMEOUT_MS = 70_000; // Proposed (P) health probe timeout (§6, §8.1)
export const GITHUB_TIMEOUT_MS = 10_000; // Proposed (P) GitHub probe timeout (§6, §8.1)
export const WATCHDOG_MS = 75_000; // Proposed (P) get_status watchdog (§8.1)
export const HEALTH_MIN_INTERVAL_MS = 10_000; // Proposed (P) health minimum interval, Q-4 (§8.3)
export const GITHUB_MIN_INTERVAL_MS = 10_000; // Proposed (P) GitHub minimum interval, Q-4 (§8.3)
export const GITHUB_BUDGET_CALLS = 30; // Proposed (P) process-local GitHub calls per rolling hour (§8.3)
export const GITHUB_BUDGET_WINDOW_MS = 3_600_000; // Derived (R-01) one hour, the window of the budget above
export const HEALTH_BODY_CAP_BYTES = 4_096; // Proposed (P) 4 KiB health body cap (§6)
export const GITHUB_BODY_CAP_BYTES = 262_144; // Proposed (P) 256 KiB GitHub body cap (§6)
export const INBOUND_BODY_CAP_BYTES = 65_536; // Proposed (P) 64 KiB inbound body cap (§7.1 step 5)
export const MIN_TOKEN_LENGTH = 32; // Proposed (P) minimum STATUS_AUTH_TOKEN length (§3)
export const RL_FALLBACK_BLOCK_S = 3_600; // Proposed (P) base fallback block, cases C2 C4 C6 C8 only, Q-27 (§8.5)
export const RL_ESCALATION_CAP_S = 86_400; // Proposed (P) ceiling on Phone B's own doubled blocks only, Q-27 (§8.5)
export const RL_MIN_BLOCK_S = 60; // Documented (D-02) one-minute minimum, applied as Proposed policy, Q-27 (§8.5)
export const RL_TERMINAL_EVENTS = 6; // Proposed (P) consecutive events before terminal stop, Q-27 (§8.5 RL-12a)
export const RL_MAX_DIGITS = 10; // Proposed (P) accepted length of a rate-limit integer header (§8.5 RL-1)

export const GITHUB_API_VERSION = "2026-03-10"; // Decided (DEC-06); support is a relayed documentation finding (D-19), U-13b open
