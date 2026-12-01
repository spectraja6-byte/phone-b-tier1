# MCP CONNECT — PHONE B — TIER 1 SPECIFICATION (DRAFT v0.7.14)

**Version:** 0.7.14 **Prepared:** 2026-12-01 **Scope:** specification only (narrow record-keeping revision of v0.7.13 recording three owner inputs of 2026-12-01: Q-14, the implementation repository, and the intended V-4 workflow; no rule changed)
**Status:** DRAFT for independent review. **Not approved.** Phone B implementation **NOT AUTHORISED**. Spending **$0.00**. **The deployment and cost gate is CLOSED.**
**Supersedes:** v0.7.13, v0.7.12, v0.7.11, v0.7.10, v0.7.9, v0.7.8, v0.7.7, v0.7.6, v0.7.5, v0.7.4, v0.7.3, v0.7.2, v0.7.1, v0.7, v0.6, v0.5, v0.4, v0.3, v0.2, v0.1 (none approved; the Tier 1 core architecture remains approved by ChatGPT).
**Binding policy:** GitHub MCP Connector — Project Management & Operating Boundaries Policy v1.0; Team A/B Communication, Cooperation and Project Status Governance Protocol v1.0 (principles as relayed by the owner; see §0.2).
**Project financial limit: $0.00 — absolute, fail closed.** Zero-cost operation is never assumed. Where it cannot be reliably established, deployment is blocked (§9.4).
**Authority:** nothing in this document, in any review of it, or in the state of the gate authorises implementation, deployment or spending. Those need separate, explicit owner authorisation (§1.1).

**Terminology (as established by the owner).** Team A = the team operating from the device used to prepare this specification. Team B = the team operating from the Spectra device. Phone A = the existing GitHub MCP connector. Phone B = the proposed read-only deployment-status connector. Team A/B are governance and responsibility roles; Phone A/B are devices and connectors. They are separate naming systems and are not interchanged in this document.

---

## 0. Statement of what did and did not happen

### 0.1 Actions in this revision
- **Did not occur:** implementation, repository creation or change, commit, push, merge, Render service, deployment, Phone A change, connector change, credential or token creation, install, project test run, experiment, live probe, billing or spending change, expenditure, external configuration change. No billing or account setting was inspected.
- **Documentation reads in v0.6 (read-only, no live API call, no account access):** MCP cancellation pages (2025-11-25 and 2026-07-28), the 2026-07-28 changelog and versioning pages, the TypeScript SDK 2026-07-28 support page, and GitHub's REST rate-limit page, read on 2026-11-26 through a summarising fetch tool (quotations as returned, not full-page reads). They produced the new entries D-15..D-18 and the update to D-02. Every other Documented entry is carried forward unchanged from v0.3 and was **not re-verified**. D-19 (GitHub API version) is relayed from ChatGPT's documentation check and was **not read by me**.
- **What did occur in v0.6:** (a) I copied v0.5 to a v0.6 file and patched it in place; unchanged sections are byte-identical to v0.5 except for version and cross-reference updates; (b) I read the owner's v0.6 correction instruction, which relays ChatGPT's review findings on v0.5; (c) the documentation reads above; (d) I ran a local text cross-reference check of the file (no network, no project code executed). Nothing was written to any repository.
- **v0.7:** I patched a copy of v0.6 in place; unchanged sections are identical to v0.6 except version, status and cross-reference updates. **No documentation was read and no web search or fetch was performed in v0.7.** Every Documented entry is as recorded in v0.6, and the corrections rest on text already quoted there (D-02, D-16, D-18, D-19). **After ChatGPT's review of v0.7 only two targeted corrections were applied in place (R7-1, R7-2; §0.4).** **No documentation was re-read in v0.7, no code was written, no test was written or performed, and no external service, repository, connector, Phone A or account was changed or accessed.** No evidence was invented. The owner's v0.7 instruction is O-06.
- **v0.7.1:** I patched a copy of v0.7 in place. **Text-only corrections of record-keeping and cross-reference defects found in my own review of v0.7 (§0.4, row v0.7.1); no technical rule, number, test result or decision was changed.** No documentation was read, no web search or fetch was performed, no code or test was written or run, and no external service, repository, connector, Phone A or account was accessed or changed. That review was by me, not independent, and does not replace ChatGPT's review.
- **v0.7.2:** I patched a copy of v0.7.1 in place to address the four findings of ChatGPT's review of v0.7.1 as relayed in the owner's v0.7.2 instruction (O-08; §A.000). **Finding 1 (R71-1)** clarifies §8.5 wording only: no block duration changes. **Finding 2 (R71-2)** defines the consecutive-event counter, which **changes behaviour**: a received non-event response now breaks the run (RL-3a). **Finding 3 (R71-3)** withdraws the process-wide request-ID association and classifies every legacy cancellation as unmatchable and ignored, which **changes behaviour** (CX-5). **Finding 4 (R71-4)** changes no rule. I ran local text consistency checks only (cross-references, ID coverage, cross-section agreement). No documentation was read, no web search or fetch was performed, no code or project test was written or run, and no repository, connector, Phone A or account was accessed or changed. Unchanged sections are identical to v0.7.1 except version, status and cross-reference updates.
- **v0.7.3:** I patched a copy of v0.7.2 in place to address the three remaining findings of ChatGPT's review of v0.7.2 as relayed in the owner's v0.7.3 instruction (O-09; §A.0000). **R72-1** states the response class of each RL-3 case (C1..C4 apply only to a non-2xx event response; every 2xx with remaining `0` follows C5 or C6) and adds tests; **no duration changes**. **R72-2** separates a failure before any response metadata arrives (transport failure) from a failure after the status line and headers arrived but the body cannot be read or parsed; this **changes behaviour**: a body failure after headers is no longer treated as a transport failure, and its rate-limit headers are processed (RL-3a(3a)). **R72-3** corrects stale cancellation wording only. No documentation was read, no web search or fetch was performed, no code or project test was written or run, and no repository, connector, Phone A or account was accessed or changed. Local text consistency checks only.
- **v0.7.4:** I patched a copy of v0.7.3 in place for the single finding R73-1 of ChatGPT's review of v0.7.3 as relayed in the owner's v0.7.4 instruction (O-10; §A.00000). **Wording only:** §8.2, §16, AC-16 and the R72-3 entry now say an **authenticated** legacy `notifications/cancelled` is unmatchable, ignored, `202`, logged, and an unauthenticated one is rejected `401` with no effect, as CX-5 and CA-04 already state. CX-5, CA-04 and the architecture are unchanged. No research, probe, code, test or repository access.
- **v0.7.5:** I patched a copy of v0.7.4 in place for the four items of the independent inspection of v0.7.4 by Gemini (referred to by the owner as "Gemini 4 Hydrogen"), the owner-assigned replacement inspection reviewer (owner statement and inspection notice, O-11; §A.000000). **Wording, cross-reference and provenance only:** R74-1 corrects the 404 references (CL-04 and RL-10 to G5; RL-12 to G3..G6); R74-2 qualifies CX-10; R74-3 orders the §0.2 provenance rows; R74-4 records the inspection. No rule, duration, test, enum or open question changed. No research, probe, code, test or repository access. I checked each claimed defect against the v0.7.4 text before changing it; the inspector did not have v0.7.3, so its diff statements were not independently verified by it.
- **v0.7.6:** I patched a copy of v0.7.5 in place (owner instruction to prepare v0.7.6, 2026-11-29; O-12; §A.0000000). **Record-keeping only:** (1) the owner's answer to Q-6 is recorded (repository `spectraja6-byte/phone-b-tier1`, shown as Public in the owner's screenshot; §13 Q-6, §14 item 4, §15.3 and §18.3 DB-8, §18.1; R76-2 corrects the earlier section references); (2) the Status line and the §17 closing sentence no longer name ChatGPT alone as the reviewer; (3) the §0.1 bullets are in chronological order. **The repository was created by the owner in the GitHub app, and the owner uploaded the v0.7.5 file himself; I did not create, open, read, clone, commit to or change it, and I have not verified its contents or visibility beyond the owner's screenshots and statements.** No rule, duration, enum, test, acceptance criterion or open question other than Q-6 and DB-8 changed. No research, probe, code, test or external action.
- **v0.7.7:** I patched a copy of v0.7.6 in place for the three items of the independent inspection of v0.7.6 by Gemini (O-13; §A.00000000), each checked against the v0.7.6 text first. **Record-keeping and cross-reference only:** R76-1 aligns §18.3 DB-8 with §15.3 DB-8; R76-2 corrects the section references of the R75-1 entry (Q-6 is in §13, DB-8 in §15.3, §14 item 4 is the owner confirmation item; §0.4, §B.2 and §18.2 added); R76-3 annotates Q-6 as answered in §15.1 DEP-2 and §18.1. **I did not open or change the repository.** Gemini likewise did not access it; the repository, its files and its live visibility remain unverified beyond the owner's screenshots. No rule, duration, enum, test, acceptance criterion or open question changed; V-6(c)/EC-G/Q-32 and EG-18 remain unresolved for the owner. No research, probe, code, test or external action.
- **v0.7.8:** I patched a copy of v0.7.7 in place to adopt the owner's decision on Q-32 (O-14; §A.000000000). The owner delegated the choice to me with the instruction to decide on best practice, then confirmed "Go with B". **Substantive but narrow:** Q-32 = (B); V-6(c) becomes a post-deployment operational check and is no longer a gate precondition; EG-18 is resolved; EG-14 becomes a post-deployment gap. Sections changed: §14 V-6, FC-2, AC-22, FG-02, FG-11, §13 Q-32, §14 item 6, DEP-8, DB-12, EG-14, EG-18, §18.5 Q-32, plus records. **This relaxes a fail-closed condition and is stated as such.** The best-practice reasoning is mine and was not checked against documentation (A-20). V-2, V-3, V-5, FC-5 and every other rule, duration, enum and test are unchanged. No research, probe, code, test, repository access or external action; the gate stays CLOSED and implementation NOT AUTHORISED.
- **v0.7.9:** I patched a copy of v0.7.8 in place for the three review findings R78-1..R78-3 (O-15; §A.0000000000). **Specification-only and narrow:** R78-1 replaces the stale EG-18 entry with a concise record of its resolution under Q-32(B); R78-2 reconciles §14 reviewer items, §15.1 DEP-3, §17, §18.1 and the §18.5 heading and table header with Q-32 being decided; R78-3 adds RK-20 (alert-delivery residual), owner decision Q-36 (§13, §14 item 7, §18.5) and DEP-10 (numbered DEP-9 in v0.7.9 to v0.7.10; renumbered in v0.7.11, R710-1), all recorded as **unaccepted** with no acceptance inferred. Q-32(B), V-6, FC-2, AC-22, FG-02, FG-11, V-2, V-3, V-5, FC-5, RL-3, RL-3a, CX-5, CA-04 and the OV/ER/IA separation are unchanged. I did not see the review text; the findings are as relayed in the owner's instruction (A-21). No research, probe, code, test, repository access or external action; the gate stays CLOSED and implementation NOT AUTHORISED.
- **v0.7.10:** I patched a copy of v0.7.9 in place for the single review finding R79-1 (O-16; §A.00000000000), after confirming that §18.1 contained no Q-36. **Record-keeping only:** a "New in v0.7.9" row for Q-36 is added to the §18.1 consolidated questions register, stating that it is a new v0.7.9 owner decision awaiting the owner's decision and unaccepted. Q-32(B) is unchanged and is not read as accepting RK-20. No rule, duration, enum, test, acceptance criterion or decision changed. The review text was not seen; the finding is as relayed (A-22). No research, probe, code, test, repository access or external action; the gate stays CLOSED and implementation NOT AUTHORISED.
- **v0.7.11:** I patched a copy of v0.7.10 in place for the inspection note R710-1 by Gemini on v0.7.10 (O-17; §A.000000000000). **ID correction only:** the Q-36 / RK-20 dependency, which I added in v0.7.9 as DEP-9 without checking that DEP-9 already existed ("An ER record from ChatGPT on the supplied gate evidence"), is renumbered **DEP-10**, and its five references are updated (§15.1, §18.1 Q-36 row, the R78-3 matrix row, §0.1 and §0.4). The existing DEP-9 is unchanged. The error was mine. No rule, duration, enum, test, acceptance criterion or decision changed; Q-36 stays unaccepted and open for the owner. No research, probe, code, test, repository access or external action; the gate stays CLOSED and implementation NOT AUTHORISED.
- **v0.7.12:** I patched a copy of v0.7.11 in place to record the owner's decision on Q-36 (O-18; §A.0000000000000): **accepted**. The owner stated "Q-36: accept" on 2026-11-29 and asked for a narrow v0.7.12. RK-20 (alert-delivery residual) is now an **accepted residual risk**; Q-36 is shown as decided in §13, §14 item 7, §15.1 DEP-10, §15.2 RK-20, §18.1, §18.4 EG-18, §18.5 (accepted-risks text and Q-36 row), §17 and A-21. I recorded the scope as the owner's explicit decision, not inferred from Q-32(B): V-6(c) is not a preventative cost control, protection rests on V-2, V-3, V-5 and the owner's manual response, and the acceptance opens no gate and authorises nothing. Q-32(B) and every other rule, duration, enum, test, acceptance criterion and decision are unchanged. No research, probe, code, test, repository access or external action; the gate stays CLOSED and implementation NOT AUTHORISED.
- **v0.7.13:** I patched a copy of v0.7.12 in place to record the Q-19 values supplied by the owner on 2026-11-29 (O-19; §A.00000000000000). **Record-keeping only:** (a) the Phone A hostname was supplied; **I deliberately did not reproduce its value, because this document sits in a Public repository and the value would expose Phone A's address** (A-25; the owner may ask for it to be added); (b) the monitored repository is `spectraja6-byte/phone-b-tier1` (the Phone B specification repository, the owner's choice A; A-26), branch `main`; (c) public: yes. Recorded in §13 Q-19, §14 items 1-3, §5 notes, DB-3, DEP-2 and §18.1. All are unverified by me, and no probe was made. No rule, duration, enum, test, acceptance criterion or decision changed. Nothing is compiled in or implemented; the gate stays CLOSED and implementation NOT AUTHORISED.
- **v0.7.14:** I patched a copy of v0.7.13 in place to record three owner inputs of 2026-12-01 and the items of ChatGPT's planning review of v0.7.13 as relayed by the owner (R713-1..R713-3; O-20; §A.000000000000000). **Record-keeping only:** (1) Q-14 (stability of Phone A's `/health` contract) is recorded as confirmed by the owner (§13, §14, DEP-2, §18.1); (2) the implementation files are to live in the existing Phone B repository `spectraja6-byte/phone-b-tier1` (Q-6), the same repository that holds this specification and is the monitored repository of Q-19 (§12, Q-6); (3) the owner's intended ZIP-to-`main` then Render auto-deploy workflow is recorded under V-4(ii) as an undertaking only (§14). **No documentation was re-read, no code was written, no test was written or run, and no external service, repository, connector, Phone A or account was changed or accessed.** No rule, duration, enum, test, acceptance criterion or decision changed. No IA-1 or IA-2 is recorded; the gate stays CLOSED and implementation NOT AUTHORISED.
- No Team B device, account or connector was accessed or changed. Nothing here was executed against Phone A. No test result exists or is claimed.

### 0.2 Input provenance and its limits
| Input | Status |
|---|---|
| v0.4 specification, full text | Supplied by the owner; read in full |
| Independent review findings against v0.4 | **Not supplied as a document.** Known only through the six areas restated in the owner's task-recovery instruction, labelled RF-1..RF-6 here. **The full review text was not seen.** Any further finding in it is **not addressed and is Unknown** (DEP-1, RK-10) |
| Task-recovery instruction | Supplied by the owner. Its statements about earlier events (the 23 November instruction, the usage limit) are taken as given; I hold no independent record of them |
| ChatGPT's independent review of v0.5, and the v0.6 correction instruction | Supplied as the owner's instruction (O-05). The six findings, three technical findings and the API-version finding are known only through that instruction. The review text itself was not seen; any further finding is Unknown (DEP-1, EG-01) |
| ChatGPT's independent review of v0.6, and the v0.7 correction instruction | Supplied as the owner's instruction (O-06). The five findings (R6-1..R6-5) are known only as relayed; the review text was not seen; any further finding is Unknown (DEP-1, EG-01) |
| ChatGPT's independent review of v0.7 (source of R7-1 and R7-2) | Known only as relayed by the owner (O-07). The review text was **not seen**; any further finding in it is Unknown (DEP-1, EG-01, A-13) |
| ChatGPT's independent review of v0.7.1 (four findings, R71-1..R71-4) and the v0.7.2 instruction | Supplied as the owner's instruction (O-08). The review text was **not seen**; the findings are known only as relayed; any further finding is Unknown (DEP-1, EG-01, A-14) |
| ChatGPT's independent review of v0.7.2 (three findings, R72-1..R72-3) and the v0.7.3 instruction | Supplied as the owner's instruction (O-09). The review text was **not seen**; the findings are known only as relayed; any further finding is Unknown (DEP-1, EG-01, A-15) |
| ChatGPT's independent review of v0.7.3 (one finding, R73-1) and the v0.7.4 instruction | Supplied as the owner's instruction (O-10). The review text was **not seen**; the finding is known only as relayed |
| Independent inspection of v0.7.4 by Gemini (referred to by the owner as "Gemini 4 Hydrogen") (inspection notice) and the owner's statement accepting Gemini as an equal team member | Supplied by the owner (O-11). The inspection text was seen; the inspector reports it inspected the full v0.7.4 text and was not given v0.7.3 or earlier review transcripts. Its four items were each checked against the v0.7.4 text by me. Passing an inspection is an ER-type specification review only; it grants no IA-1, no IA-2 and does not open the gate (§1.1, AS-2) |
| Owner's v0.7.6 instruction, repository URL and screenshots (2026-11-29) | Supplied by the owner (O-12): the repository `spectraja6-byte/phone-b-tier1` exists, is shown as Public, contains the uploaded v0.7.5 file (named `phone-b-tier1-specification-v0.7.5.md` after the owner's rename), and the project is described by the owner as a GitHub connector for Claude. I saw screenshots and the URL only; I did not open the repository. Creation and upload were the owner's own actions |
| Independent inspection of v0.7.6 by Gemini (inspection notice, 2026-11-29) | Supplied by the owner (O-13). Gemini inspected the full v0.7.6 text, verified R75-2, R75-3 and preservation of all rules, and did not access the repository. Its three items were checked against the v0.7.6 text by me. An ER-type review only: no IA-1, no IA-2, gate unchanged (§1.1, AS-2) |
| Owner decision on Q-32, 2026-11-29 (O-14) | Supplied by the owner: after my analysis of options A and B the owner asked me to decide on best practice, then replied "Go with B". Recorded as the owner's decision; the reasoning is mine and not checked against documentation (A-20) |
| Independent review findings R78-1..R78-3 on v0.7.8 and the v0.7.9 instruction (2026-11-29) | Supplied by the owner as an instruction (O-15). The review text was **not seen**; the findings are known only as relayed (A-21) |
| Independent review finding R79-1 on v0.7.9 and the v0.7.10 instruction (2026-11-29) | Supplied by the owner as an instruction (O-16). The review text was **not seen**; the finding is known only as relayed (A-22) |
| Gemini's inspection of v0.7.10 (2026-11-29) and the v0.7.11 instruction | Supplied by the owner (O-17). Gemini verified R79-1 and the boundaries, and noted the duplicate DEP-9 (non-blocking). I checked the note against the v0.7.10 text: it was correct (A-23) |
| Gemini's inspection of v0.7.11 and the owner's Q-36 decision (2026-11-29) | Supplied by the owner (O-18): Gemini passed v0.7.11 (no blocking defects); the owner then decided Q-36 ("accept") and asked for a narrow v0.7.12. The scope wording of the acceptance is mine (A-24) |
| Gemini's inspection of v0.7.12 and the owner's Q-19 values (2026-11-29) | Supplied by the owner (O-19): Gemini passed v0.7.12; the owner then supplied Q-19(a) (Phone A hostname; after correcting a first answer that named a different service), (b) repository `spectraja6-byte/phone-b-tier1` and branch `main` (choice A), and (c) public: yes. I did not contact the host or open the repository |
| ChatGPT's documentation check of the GitHub API version | Relayed in the same instruction (O-05, D-19). Not re-read by me |
| Retained decisions Q-9, Q-10, Q-11, Q-18, Q-21, Q-22, Q-24, Q-25; unratified items Q-1, Q-4 values, Q-20, Q-26 | As listed in the recovery instruction (O-04). Ratification records for any of them were not supplied |
| ChatGPT's v0.3 review findings and the v0.3 specification | v0.3's text and the relayed RV-1..RV-5 list were supplied in the earlier revision; they are not re-supplied for v0.5 |
| Governance Protocol v1.0 | **Full text not supplied.** I worked from the principles the owner stated: independent review, clear ownership, explicit authorisation boundaries, evidence-based reporting, transparent unknowns, no unauthorised implementation or expenditure. I cannot certify conformance to any reporting format the Protocol may prescribe (DEP-1) |
| v0.1, v0.2 and ChatGPT's v0.1/v0.2 reviews | Not supplied. v0.3's references to v0.2 test IDs are re-specified, not assumed (§10.8) |

### 0.3 Team boundary
Phone A facts come only from the read-only source reading recorded in v0.3 (F-nn). Nothing in this specification changes Phone A or its repository. Facts that depend on Team B's environment (the second account, its plan, connector availability, which MCP era its client speaks) are **Unverified** and routed to the owner (U-04, V-8). I make no claim about Team B's current state.

---

## 0.4 Revision history

| Version | Date | Status | Summary |
|---|---|---|---|
| v0.1 | 2026-11-23 | Not approved (core architecture approved) | First Tier 1 draft. Its text was not available to v0.4 or v0.5 |
| v0.2 | 2026-11-23 | Not approved | Applied ten corrections to v0.1 (unknown health state, cold-start/timeout semantics, exact hostname, shared probe coordinator, MCP protocol tests, process-local GitHub budget, fixed repository/branch, questions Q-1..Q-17 retained, evidence labels, updated tests), per project notes |
| v0.3 | 2026-11-23 | Not approved | Corrections A–I against v0.2: legacy/modern MCP split, cancellation, Render cost, repository constants, constant-time comparison, classification precedence, cached results, evidence labels, connector evidence; decisions Q-9 (Option A) and Q-18 |
| v0.4 | 2026-11-23 | Not approved; independent review returned six areas (RF-1..RF-6) | Addressed five relayed v0.3 findings (RV-1..RV-5); retained Q-9, Q-10, Q-18, Q-24; added document-integrity corrections. Dates for v0.1–v0.3 are taken from v0.3's "Prepared" line and project notes |
| v0.5 | 2026-11-25 | Not approved; independent review returned findings R5-1..R5-6 and four further findings (R5-A..R5-D) | Addresses the six v0.4 review areas. **(1) RF-1:** new §8.5 rate-limit handling that fails closed on missing, malformed, expired or implausible reset and `Retry-After` information; §4.6 rules G4/G6 changed so a 403 whose rate-limit status cannot be excluded is treated as rate limited. **(2) RF-2:** new evidence classes EC-A..EC-F (§9.4.1); each gate item states the class it needs; documentation, defaults, declarations and review statements are separated from evidence. **(3) RF-3:** V-2 and V-3 given exact pass conditions; a configured spend limit is never proof that no charge can occur (§9.4.2, §14). **(4) RF-4:** new §1.1 separates owner verification (OV), ChatGPT's independent evidence review (ER) and separate owner authorisation (IA); FC-7 and DEC-09 rewritten. **(5) RF-5:** §8.2 rewritten to separate transport disconnection, handler cleanup and MCP cancellation; CX-1..CX-8 reworded; CA tests extended. **(6) RF-6:** new §9.4.3 states exactly what the seven-day evidence-age rule means and does not mean. Also: new questions Q-27..Q-30, risks RK-14..RK-16, blockers DB-11..DB-12, tests RL-01..RL-18 and FG-05..FG-09, criteria AC-30..AC-32, and a consolidated outstanding-items list (§18). No decision is reversed. Earlier v0.5 work could not be recovered (§0.1) |
| v0.6 | 2026-11-26 | Not approved; independent review returned five findings (R6-1..R6-5) | Controlled correction of v0.5. **R5-1:** §8.5 rewritten: every 403/429 is a rate-limit event; a 403/429 with positive remaining and no `Retry-After` blocks for at least one minute (documented), doubling on repeats; server-stated waits are never clamped or shortened; the one-hour fallback is justified honestly as a bounded conservative choice; restart and spin-down limits stated; 404 and `Retry-After` made consistent. **R5-2:** V-6 split into configuration, undertaking and actual delivery; a declaration never proves delivery. **R5-3:** V-2/V-3 unchanged. **R5-4:** OV, ER, IA-1 and IA-2 are four separately identifiable records. **R5-5:** §8.2 rewritten around four distinct things; modern disconnect is documented as MCP cancellation; legacy cancellation is matched to request-scoped work through a process-local request-ID association that never touches the shared probe. **R5-6:** age-out, invalidation and reassessment separated; §9.4.3, FC-1, FC-6, FG-03, FG-08, AC-22, AC-27 and AC-32 aligned. **R5-A:** modern `clientCapabilities` not validated by Phone B. **R5-B:** inbound `Content-Type` handling. **R5-C:** `Bearer` scheme case-insensitive. **R5-D:** U-13 partly resolved by a documentation finding (relayed). New: Q-31, Q-32, U-17..U-19, EG-14..EG-16, tests RL-19..RL-21, CA-14..CA-22, PC-09..PC-11, AU-07..AU-08, FG-10..FG-11, PM-13..PM-14, AC-33..AC-34 |
| **v0.7** | 2026-11-26 | **Not approved. Reviewed by ChatGPT; two post-review corrections (R7-1, R7-2) applied in place (the text carried the same label before and after those corrections; v0.7.1 removes that ambiguity).** | Narrow correction of v0.6. **R6-1:** a disconnection of a modern JSON response is no longer described as MCP cancellation; modern JSON-response cancellation/disconnect handling is recorded as **unsupported and unresolved** (§8.2, CX-1, CX-5m, U-06, Q-33); the legacy request-ID cancellation work is kept with its open points. **R6-2:** new evidence class **EC-G** for an actually received provider-issued email notice; V-6(c) uses EC-G, not an account-page capture; Q-32 restated as an unresolved owner policy choice; the gate stays fail-closed; no usage event may be triggered to obtain evidence. **R6-3:** §8.5 principle, AC-30 and the decision table reconciled with RL-3; a terminal-stop policy added (RL-12a, `RL_TERMINAL_EVENTS`); loss of state on restart kept open (Q-31); terminal-stop acceptance and reporting open (Q-34). **R6-4:** stale U-13 references reconciled with D-19 and the open U-13b (§B.6, §6, G6, CL-07, §10.9, RK-06); DB-2 corrected. **R6-5:** FC-8 reconciled with §9.4.3: a documentation or terms change bearing on a relied-on statement is a recorded invalidation event, assessed at the next decision point (§9.4.3, FC-6, FC-8, FG-12). New: Q-33, Q-34, EC-G, EG-17, RK-18, A-12, O-06, tests RL-22..RL-24, CA-23, FG-12. **Post-review corrections (ChatGPT's review of v0.7), applied in place:** **R7-1** RL-3, the Principle and the decision table: the one-minute minimum is not suppressed by a valid reset when remaining is positive (the reset applies only when remaining is `0`); new test RL-25. **R7-2** AC-22, FG-03, FG-09, §B.6 and §9.4.3: the seven-day age rule explicitly covers EC-A (capture time) and EC-G (actual received timestamp) |
| **v0.7.1** | 2026-11-27 | **Not approved. ChatGPT's review returned four findings (R71-1..R71-4).** | Narrow traceability and consistency correction of v0.7 (text only; no rule, number, test or decision changed). **(1) FC-2 and FG-01** now require the artefact reference (file name and checksum) for EC-G as well as EC-A and EC-B, as §9.4.1 already required. **(2) AC-27** cites FG-01..FG-12 (FG-12 was missing). **(3) Stale status wording** in DB-2, §18.3, §17 and this table: v0.7 had already been reviewed. **(4) Provenance:** O-07, A-13 and a §0.2 row record that R7-1 and R7-2 are known only as relayed and the review text was not seen. **(5) Version label:** v0.7.1 distinguishes the post-correction text from the text ChatGPT reviewed. **(6) Open point flagged, not resolved:** V-6(c) versus the invalidation rules (new EG-18; note on Q-32). Findings from my own non-independent review of v0.7 |
| **v0.7.2** | 2026-11-27 | **Not approved. ChatGPT's review returned three findings (R72-1..R72-3).** | Controlled revision of v0.7.1 (specification only). **R71-1:** §8.5 Principle items 2–3, RL-3 (now eight mutually exclusive cases C1..C8), the decision summary, §B.6, §16 and AC-30 aligned; the one-minute minimum applies only to a 403/429 with `retry-after` absent and a valid positive remaining count (C7), the 3,600 s fallback only in C2, C4, C6 and C8; no duration changed. **R71-2:** new RL-3a defines the consecutive-event counter (every received non-event response, including a plain 404 or 5xx without `retry-after`, breaks the run; a transport failure neither increments nor resets it; calls that make no request leave it unchanged); tests RL-26, RL-27; Q-35, RK-19. **R71-3:** the process-wide request-ID association is **withdrawn**; every legacy `notifications/cancelled` is classified unmatchable (uncancellable) and ignored under D-15's MAY; CX-2..CX-6, CX-9, CX-5, CX-10, new CX-11; CA-03..CA-06, CA-11, CA-12, CA-15, CA-16, CA-18, CA-19, CA-21, CA-22 reworded, new CA-24 (Client A cannot cancel Client B), CA-25; AC-16; Q-22, U-17, RK-05, RK-17. **R71-4:** the V-6(c)/EC-G/Q-32 contradiction is preserved as an unresolved owner decision (EG-18 rewritten; Q-32, V-6, FG-11 aligned); neither option chosen; gate stays fail-closed. Accepted v0.7.1 improvements retained |
| **v0.7.3** | 2026-11-28 | **Not approved. ChatGPT's review returned one finding (R73-1).** | Controlled revision of v0.7.2 (specification only; no durations or numbers changed). **R72-1:** the RL-3 case table states the response class of each case; C1..C4 apply only to a non-2xx event response, and every 2xx with remaining valid `0` follows C5 or C6 whatever `retry-after` says; cases mutually exclusive; Principle, decision summary, §B.6, §16, AC-30 aligned; new tests RL-28, RL-29. **R72-2:** a failure before any response metadata (transport failure) neither increments nor resets `n` and starts no block; a failure after status and headers arrived (body unreadable, oversize, incomplete or invalid) is a received response whose rate-limit headers are processed under RL-1..RL-3 (new RL-3a(3a)); no SHA is stored and the held SHA is kept; RL-26 split into RL-26, RL-26T, RL-26B; RL-7, §4.6, AC-23, AC-30, Q-35 aligned. **R72-3:** §16 stale wording replaced; stale "(legacy) cancelled" in §8.3 H-3 and G-4 removed. Accepted v0.7.2 corrections retained; V-6(c)/EC-G/Q-32 left unresolved for the owner |
| **v0.7.4** | 2026-11-28 | **Not approved. Inspected by Gemini (owner-assigned): R73-1 verified resolved; four further items (R74-1..R74-4).** | Wording-only revision of v0.7.3 (specification only). **R73-1:** §8.2 (Legacy and Both-eras bullets), §16, AC-16 and the R72-3 entry in §A.0000 qualified to say **authenticated** legacy `notifications/cancelled` is unmatchable, ignored, `202`, logged; unauthenticated is rejected `401` with no effect. CX-5, CA-04 and all other rules, tests and durations unchanged |
| **v0.7.5** | 2026-11-29 | **DRAFT for review. Not approved.** | Wording, cross-reference and provenance revision of v0.7.4 (specification only). **R74-1:** CL-04 and RL-10 name G5 for a 404 (G3 is 3xx); RL-12 reads G3..G6. **R74-2:** CX-10 reads "every authenticated legacy cancellation notification". **R74-3:** §0.2 rows in version order. **R74-4:** inspection by Gemini recorded (§0.1, §0.2, §0.4, §A.000000, O-11, A-17, DB-2, §17, §18.3). No rule, duration, test, enum or open question changed |
| **v0.7.6** | 2026-11-29 | **Not approved. Inspected by Gemini: R75-2 and R75-3 verified; three record-keeping items (R76-1..R76-3).** | Record-keeping revision of v0.7.5 (specification only). **R75-1:** Q-6 answered by the owner (repository `spectraja6-byte/phone-b-tier1`, Public as shown), recorded in §13 Q-6, §14 item 4, §15.3 DB-8, §0.1 and §0.2 (references corrected in v0.7.7, R76-2); **R75-2:** Status line and §17 closing sentence say "independent review"; **R75-3:** §0.1 bullets in chronological order. No rule, duration, enum, test or open question other than Q-6 and DB-8 changed |
| **v0.7.7** | 2026-11-29 | **Not approved. Inspected by Gemini: PASS (R76-1..R76-3 resolved).** | Record-keeping and cross-reference revision of v0.7.6 (specification only). **R76-1:** §18.3 DB-8 aligned with §15.3. **R76-2:** R75-1 section references corrected. **R76-3:** Q-6 annotated as answered in §15.1 DEP-2 and §18.1. No rule, duration, enum, test, acceptance criterion or open question changed |
| **v0.7.8** | 2026-11-29 | **Not approved. Independent review returned three findings (R78-1..R78-3).** | Narrow revision of v0.7.7 (specification only). **R77-1 (owner decision, Q-32 = B):** V-6(c) is a post-deployment operational check, not a gate precondition; V-6 gate = (a) and (b); EG-18 resolved; EG-14 post-deployment; FC-2, AC-22, FG-02, FG-11, DEP-8, DB-12 aligned. Relaxes a fail-closed condition; V-2, V-3, V-5, FC-5 unchanged. No other rule changed |
| **v0.7.9** | 2026-11-29 | **Not approved. Independent review returned one finding (R79-1).** | Narrow correction of v0.7.8 (specification only). **R78-1:** EG-18 entry replaced by a concise resolution record. **R78-2:** Q-32 shown as decided in §14 reviewer items, DEP-3, §17, §18.1, §18.5 heading and header. **R78-3:** RK-20 and Q-36 added (alert-delivery residual), unaccepted; DEP-10 (numbered DEP-9 in v0.7.9 to v0.7.10; renumbered in v0.7.11, R710-1). No rule changed; Q-32(B) unchanged |
| **v0.7.10** | 2026-11-29 | **Inspected by Gemini: R79-1 verified; one non-blocking note (R710-1).** | Record-keeping correction of v0.7.9 (specification only). **R79-1:** Q-36 added to the §18.1 consolidated questions register as a new v0.7.9 owner decision awaiting the owner's decision (unaccepted). No rule changed; Q-32(B) unchanged |
| **v0.7.11** | 2026-11-29 | **Inspected by Gemini: PASS (R710-1 verified).** | ID correction of v0.7.10 (specification only). **R710-1:** duplicate DEP-9 resolved: the Q-36 / RK-20 dependency renumbered DEP-10; existing DEP-9 (ChatGPT ER record) unchanged; five references updated. No rule changed |
| **v0.7.12** | 2026-11-29 | **Inspected by Gemini: PASS.** | Narrow revision of v0.7.11 (specification only). **Owner decision Q-36 = ACCEPT (O-18):** RK-20 (alert-delivery residual) becomes an accepted residual risk; Q-36 shown as decided in §13, §14 item 7, DEP-10, §15.2, §18.1, §18.4 EG-18, §18.5, §17, A-21. Acceptance opens no gate and authorises nothing; Q-32(B) and all rules unchanged |
| **v0.7.13** | 2026-11-29 | **DRAFT for review. Not approved.** | Narrow revision of v0.7.12 (specification only). **Q-19 values recorded (O-19):** hostname supplied (value not reproduced in this Public document), repository `spectraja6-byte/phone-b-tier1`, branch `main`, public yes; unverified by me. §13, §14, §5 notes, DB-3, DEP-2, §18.1 updated. No rule changed |
| **v0.7.14** | 2026-12-01 | **DRAFT for review. Not approved.** | Narrow record-keeping revision of v0.7.13 (specification only). **R713-1:** Q-14 recorded as owner-confirmed (§13, §14, DEP-2, §18.1). **R713-2:** implementation repository stated (§12, Q-6): the existing `spectraja6-byte/phone-b-tier1`, which also holds this specification and is the Q-19 monitored repository. **R713-3:** V-4(ii) records the intended ZIP-to-`main` and Render auto-deploy workflow as an undertaking only (§14). New: O-20. No rule changed; no IA-1 or IA-2 |

---

## A. Change summary: correction matrices (v0.7.14 against v0.7.13 in §A.000000000000000; v0.7.13 against v0.7.12 in §A.00000000000000; v0.7.12 against v0.7.11 in §A.0000000000000; v0.7.11 against v0.7.10 in §A.000000000000; v0.7.10 against v0.7.9 in §A.00000000000; v0.7.9 against v0.7.8 in §A.0000000000; v0.7.8 against v0.7.7 in §A.000000000; v0.7.7 against v0.7.6 in §A.00000000; v0.7.6 against v0.7.5 in §A.0000000; v0.7.5 against v0.7.4 in §A.000000; v0.7.4 against v0.7.3 in §A.00000; v0.7.3 against v0.7.2 in §A.0000; v0.7.2 against v0.7.1 in §A.000; v0.7 against v0.6 in §A.00; v0.6 against v0.5 in §A.0; v0.5 against v0.4 in §A.1)

### A.000000000000000 v0.7.14 correction matrix (owner inputs and ChatGPT's planning review of v0.7.13)

IDs **R713-1..R713-3** are this document's labels for the three items in ChatGPT's planning review of v0.7.13, known only as relayed by the owner (O-20); the review text was not seen. They are record-keeping items, not rule changes.

| Ref | Item (as relayed) | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R713-1 | Q-14 out of date: the owner has since confirmed that Phone A's `/health` is stable | §13 Q-14; §14 item 6; §15.1 DEP-2; §18.1; §0.1, §0.4, O-20 | Recorded as owner-confirmed on 2026-12-01 (wording not supplied to me; an owner statement, EC-C, not evidence). Authorises no probing of Phone A and no change to Phone A | Recorded. Unverified by me |
| R713-2 | Repository destination ambiguous: Q-19 and §12 did not say whether implementation lives in the specification repository or a separate one | §12; §13 Q-6; §0.1, §0.4, O-20 | The owner answered: the implementation files live in the **same** repository, `spectraja6-byte/phone-b-tier1`. It also holds this specification and is the monitored repository of Q-19 (A-26). Nothing is created or uploaded; this is not an authorisation | Recorded. Unverified by me |
| R713-3 | Auto-deploy needs an explicit record (V-4) | §14 V-4 | The owner's intended workflow (package uploaded to `main` through Zip2Git, then Render automatic deployment) is recorded as an EC-C **undertaking** only. It is not evidence that Render is configured for it and not an authorisation to change any Render setting; it is re-captured as EC-A at first deployment under IA-2 | Recorded. V-4 still needs (i) EC-A |

**Preserved unchanged:** every rule, duration, enum, test and acceptance criterion of v0.7.13; Q-32(B), Q-36 (accepted), RK-20; V-2, V-3, V-5, V-6, FC-2, FC-5, RL-3, RL-3a, CX-5, CA-04; the OV/ER/IA authority separation; the Q-19 treatment of the hostname (value not reproduced); the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.00000000000000 v0.7.13 correction matrix (owner-supplied Q-19 values)

ID **R712-1** is this document's label for the owner's Q-19 values (O-19). It is an owner input, not a review finding; Gemini's inspection of v0.7.12 returned PASS.

| Ref | Item | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R712-1 | Q-19: Phone A hostname; monitored repository and branch; public confirmation | §13 Q-19; §14 items 1-3; §5 (PHONE_A_HOST and public-accessibility notes); §15.1 DEP-2; §15.3 DB-3 (and the DB summary line); §18.1; §0.1, §0.2, §0.4, O-19, A-25, A-26 | Recorded as supplied: (a) hostname supplied, **value not reproduced** because the document is in a Public repository (A-25); (b) repository `spectraja6-byte/phone-b-tier1`, branch `main` (A-26); (c) public: yes. All unverified by me; no probe; nothing compiled in; no IA-1 | Recorded. Unverified. Gate stays CLOSED (§15.3) |

**Preserved unchanged:** every rule, duration, enum, test and acceptance criterion of v0.7.12; Q-32(B), Q-36 (accepted), RK-20; V-2, V-3, V-5, V-6, FC-2, FC-5, RL-3, RL-3a, CX-5, CA-04; the OV/ER/IA authority separation; the placeholder status of PHONE_A_HOST in the architecture text; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.0000000000000 v0.7.12 correction matrix (owner decision on Q-36)

ID **R711-1** is this document's label for the owner's Q-36 decision (O-18). It is a decision, not a review finding; Gemini's inspection of v0.7.11 returned PASS.

| Ref | Item | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R711-1 | Q-36: whether the owner accepts the alert-delivery residual (RK-20) under Q-32(B) | §13 Q-36; §14 item 7; §15.1 DEP-10; §15.2 RK-20; §17; §18.1; §18.2 A-21; §18.4 EG-18; §18.5 (accepted-risks text and Q-36 row); §0.1, §0.2, §0.4, O-18, A-24 | **Accepted by the owner (2026-11-29).** RK-20 is now an accepted residual risk, recorded as an explicit owner decision and not inferred from Q-32(B). The scope (V-6(c) not a preventative control; protection rests on V-2, V-3, V-5 and the owner's manual response; no automatic stop) is stated. The acceptance opens no gate and authorises nothing | Decided by the owner. **Inspection pending.** Gate stays CLOSED (§15.3) |

**Preserved unchanged:** Q-32(B) and its status as decided; every rule, duration, enum, test and acceptance criterion of v0.7.11; V-2, V-3, V-5, V-6, FC-2, FC-5, RL-3, RL-3a, CX-5, CA-04; the OV/ER/IA authority separation; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.000000000000 v0.7.11 correction matrix (inspection note on v0.7.10)

ID **R710-1** is this document's label for Gemini's non-blocking note on v0.7.10 (O-17). I checked it against the v0.7.10 text before acting; it was correct, and the error was mine.

| Ref | Note | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R710-1 | DEP-9 appears twice in §15.1 with different owners | §15.1; §18.1; §A.0000000000 (R78-3 row); §0.1; §0.4 | The Q-36 / RK-20 dependency (added in v0.7.9) renumbered **DEP-10**; the original DEP-9 (ER record from ChatGPT on gate evidence) is unchanged; the five references to my entry updated, with a note of the former number | Resolved |

The other inspection note (the §A.000 precedence line) introduced no conflicting rule and is not changed.

**Preserved unchanged:** every rule, duration, enum, test, acceptance criterion and decision of v0.7.10; Q-32(B) decided; Q-36 and RK-20 unaccepted and open for the owner; V-2, V-3, V-5, FC-5, RL-3, RL-3a, CX-5, CA-04; the OV/ER/IA authority separation; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.00000000000 v0.7.10 correction matrix (finding from the independent review of v0.7.9)

ID **R79-1** is this document's label for the finding in the v0.7.10 instruction (O-16). Known only as relayed (A-22). It is a non-blocking record-keeping defect.

| Ref | Finding (as relayed) | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R79-1 | Q-36 is introduced in §18.5 (and §13, §14 item 7) but is missing from the §18.1 consolidated questions register | §18.1 | New row "New in v0.7.9" lists Q-36 as a new v0.7.9 owner decision awaiting the owner's decision, unaccepted, with no acceptance inferred from Q-32(B). Q-32(B) and every other decision unchanged | Resolved. **Q-36 stays OPEN for the owner** |

**Preserved unchanged:** every rule, duration, enum, test, acceptance criterion and decision of v0.7.9; Q-32(B) and its status as decided; RK-20 unaccepted; V-2, V-3, V-5, FC-5, RL-3, RL-3a, CX-5, CA-04; the OV/ER/IA authority separation; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.0000000000 v0.7.9 correction matrix (findings from the independent review of v0.7.8)

IDs **R78-n** are this document's labels for the three findings in the v0.7.9 instruction (O-15). Known only as relayed (A-21).

| Ref | Finding (as relayed) | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R78-1 | The EG-18 entry still carried the obsolete v0.7.2 text (unresolved, neither option chosen, V-6(c) a gate precondition) | §18.4 EG-18 | Entry replaced by a concise record of its resolution under Q-32(B); the obsolete text removed from the current evidence-gap entry; history kept in §A.000, §A.0000000, §A.000000000 and the §0.4 rows | Resolved |
| R78-2 | Q-32 still appeared as awaiting a reviewer or owner position | §14 reviewer items; §15.1 DEP-3; §17; §18.1; §18.5 heading and table header | Q-32 removed from the reviewer and open-owner lists and shown as decided (B, v0.7.8, O-14); the original unresolved issue remains in the historical matrices; §18.5 heading and header clarified (the Q-32 row there is marked DECIDED) | Resolved |
| R78-3 | Q-32(B) lets the first deployment go ahead without evidence that an actual provider notice reached the owner's mailbox; this residual was not recorded as a risk | §15.2 RK-20; §13 Q-36; §14 item 7; §15.1 DEP-10 (numbered DEP-9 in v0.7.9 to v0.7.10; renumbered in v0.7.11, R710-1); §18.5 (accepted-risks text and Q-36 row) | RK-20 added and recorded as **UNACCEPTED**; owner decision Q-36 added; **no acceptance is inferred from the owner's Q-32(B) choice**; Q-32(B) itself unchanged | Resolved as a record. **Q-36 is OPEN for the owner** |

**Preserved unchanged:** every rule, duration, enum, test and acceptance criterion of v0.7.8; Q-32(B), V-6 (a)/(b) gate and (c) post-deployment, FC-2, AC-22, FG-02, FG-11, V-2, V-3, V-5, FC-5, RL-3, RL-3a, CX-5, CA-04; the OV/ER/IA authority separation; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.000000000 v0.7.8 correction matrix (owner decision on Q-32)

ID **R77-1** is this document's label for the owner's Q-32 decision (O-14). It is a decision, not a review finding; Gemini's inspection of v0.7.7 returned PASS.

| Ref | Item | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R77-1 | Q-32 / EG-18: whether receipt of a provider usage notice (V-6(c), EC-G) must precede deployment (A) or is verified in later operations (B); under (A) the evidence could itself close the gate | §14 V-6; FC-2; AC-22; FG-02; FG-11; §13 Q-32; §14 item 6; §15.1 DEP-8; §18.3 DB-12; §18.4 EG-14, EG-18; §18.5 Q-32; §0.1, §0.2, §0.4, O-14, A-20 | **(B) adopted.** V-6 passes at the gate on (a) EC-A and (b) undertaking; (c) is a recorded post-deployment check (EC-G, owner-set review date in the IA-2 record, "not evidenced" until a real notice arrives); a notice after deployment is both (c)'s evidence and an invalidation event (FC-6(2), FC-8), with no automatic stop and the owner acting by hand; no event may be provoked; V-2, V-3, V-5 and FC-5 unchanged; Q-28 stays open. **EG-18 resolved** because (c) no longer gates anything. **This relaxes a fail-closed condition.** The best-practice reasoning is mine, unchecked against documentation | Decided by the owner. **Inspection pending.** Gate stays CLOSED (§15.3) |

**Preserved unchanged:** every other rule, duration, enum, test, acceptance criterion and open question of v0.7.7; CX-5, CA-04, R73-1, R74-1..R74-4, R75-1..R75-3, R76-1..R76-3; RL-3 and the rate-limit rules; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged). No deployment, IA-1 or IA-2 is created by this decision.

### A.00000000 v0.7.7 correction matrix (items from the inspection of v0.7.6 by Gemini)

IDs **R76-n** are this document's labels for the three items in the inspection notice (O-13). Each was checked against the v0.7.6 text.

| Ref | Item | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R76-1 | §18.3's DB-8 still read "undecided" while §15.3 DB-8 said answered | §18.3 | §18.3 DB-8 now matches §15.3 DB-8 (answered by the owner, unverified, no longer a blocker) | Resolved |
| R76-2 | The "Sections changed" cell of R75-1 gave wrong references (Q-6 is in §13, not §14; DB-8 is in §15.3; §14 item 4 is the owner confirmation item, not the blocker list) and omitted sections | §A.0000000 R75-1; §0.1; §0.4 | Cell corrected to §13 Q-6; §14 item 4; §15.3 DB-8; §0.1; §0.2; §0.4; §B.2 O-12; §18.2 A-18, with a note that §15.1, §18.1 and §18.3 were completed in v0.7.7. The same wrong references in the v0.7.6 §0.1 bullet and §0.4 row corrected | Resolved |
| R76-3 | §15.1 DEP-2 and the §18.1 "Owner decisions" row listed Q-6 as an open owner decision | §15.1; §18.1 | Q-6 removed from the open lists and annotated: answered (v0.7.6, O-12), unverified, no longer undecided (kept in DEP-2 for traceability) | Resolved |

**Preserved unchanged:** every rule, duration, enum, test, acceptance criterion and open question of v0.7.6 (other than the Q-6 status wording above); CX-5, CA-04, R73-1, R74-1..R74-4, R75-1..R75-3; V-6(c)/EC-G/Q-32 and EG-18 unresolved for the owner; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.0000000 v0.7.6 correction matrix (owner record and cosmetic items noted in the v0.7.5 inspection)

IDs **R75-n** are this document's labels. R75-2 and R75-3 are the two non-blocking cosmetic notes in the v0.7.5 inspection; R75-1 is the owner's Q-6 answer (O-12).

| Ref | Item | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R75-1 | Q-6 (Phone B repository name and visibility) was undecided | §13 Q-6; §14 item 4 (owner confirmation item); §15.3 DB-8; §0.1; §0.2; §0.4; §B.2 O-12; §18.2 A-18 (**corrected in v0.7.7, R76-2**; §15.1 DEP-2, §18.1 and §18.3 DB-8 were completed in v0.7.7, R76-1, R76-3) | Recorded as supplied by the owner: repository `spectraja6-byte/phone-b-tier1`, **Public** as shown in the owner's screenshot (2026-11-29); the v0.7.5 file was uploaded by the owner. The owner created and populated it himself; I did not access it, and name and visibility are not independently verified. Public visibility means the specification text is publicly readable; the owner can change visibility; the specification contains no token, credential or Phone A hostname (Q-19 values were never supplied). Recording this is not IA-1 and creates no implementation authority | Answered by the owner. Contents and visibility **unverified** by me |
| R75-2 | Status line and the final sentence of §17 still named "ChatGPT's independent review" | Header Status line; §17 | Now "independent review" (ChatGPT and Gemini are both owner-assigned reviewers). Historical references in earlier matrices unchanged | Resolved |
| R75-3 | §0.1 listed the v0.7.5 bullet above v0.7.4 | §0.1 | Bullets in chronological order | Resolved |

**Preserved unchanged:** every rule, duration, enum, test, acceptance criterion and open question of v0.7.5 except Q-6 and DB-8; CX-5, CA-04, R73-1, R74-1..R74-4; V-6(c)/EC-G/Q-32 and EG-18 unresolved for the owner; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.000000 v0.7.5 correction matrix (items from the inspection of v0.7.4 by Gemini (referred to by the owner as "Gemini 4 Hydrogen"))

IDs **R74-n** are this document's labels for the four items in the inspection notice (O-11). Each was checked against the v0.7.4 text.

| Ref | Item | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R74-1 | §4.6 defines G3 = 3xx, G4 = 429/403, **G5 = 404**, G6 = other 400–599, but CL-04 and RL-10 sent a 404 to G3, and RL-12 omitted G5 | §10.2 CL-04; §10.5A RL-10; §8.5 RL-12 | CL-04 and RL-10 now name **G5**; RL-12 now reads "G3..G6", so a 404 (G5) and a 3xx (G3) carrying `retry-after` are both stated as blocked by RL-2(b). Cross-reference fix only: §4.6 and RL-2 unchanged | Resolved |
| R74-2 | CX-10 still read "ignoring every legacy cancellation" | §8.2 CX-10 | Now "every authenticated legacy cancellation notification (CX-5)". Historical v0.7.2 wording in §0.1 and the matrices is retained as record | Resolved |
| R74-3 | §0.2 rows for the v0.7.3 and v0.7.4 instructions were out of order | §0.2 | Rows in version order (v0.7.3 before v0.7.4); the Gemini inspection row added after them | Resolved |
| R74-4 | The independent inspection of v0.7.4 by a reviewer other than ChatGPT must be recorded accurately | §0.1; §0.2; §0.4; §B.2 (O-11); §B.2 and §18.2 (A-17); DB-2; §17; §18.3 | Recorded: the owner assigned Gemini as replacement inspection reviewer and stated that it is an equal team member (O-11). The inspector did not have v0.7.3 and its diff statements were not verified by it. The inspection is an ER-type review only | Resolved as provenance |

**Preserved unchanged:** every rule, duration, enum, test, acceptance criterion and open question of v0.7.4; CX-5, CA-04, R73-1; V-6(c)/EC-G/Q-32 and EG-18 unresolved for the owner; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.00000 v0.7.4 correction matrix (finding from ChatGPT's review of v0.7.3)

ID **R73-1** is this document's label for the finding in the v0.7.4 instruction (O-10). Known only as relayed.

| Ref | Finding (as relayed) | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R73-1 | CX-5 and CA-04 are consistent (authenticated legacy `notifications/cancelled`: unmatchable, ignored, `202`, `cancel_ignored_unmatchable`; unauthenticated: `401`, no effect), but the explanatory wording in §8.2, the §16 exclusion and the R72-3 entry said "every legacy cancellation" without stating authentication | §8.2 (Legacy bullet, two places; Both-eras bullet); §16; §A.0000 R72-3 row; AC-16 (same phrase, for consistency) | Each now refers to an **authenticated** legacy cancellation notification and states that an unauthenticated one is rejected through the normal authentication handling (`401`) with no effect. **Wording only.** CX-5 and CA-04 preserved verbatim; no request-ID matching, no cross-client cancellation, no change to the cancellation architecture | Resolved as wording |

### A.0000 v0.7.3 correction matrix (findings from ChatGPT's review of v0.7.2)

IDs **R72-n** are this document's labels for the three findings in the v0.7.3 instruction (O-09). They are known only as relayed. Where §A.0000 and an earlier matrix differ, §A.0000 governs.

| Ref | Finding (as relayed) | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R72-1 | The RL-3 case table was inconsistent: C1..C4 were stated for any event although `retry-after` is ignored on a 2xx, so a 2xx with remaining `0` and a `retry-after` could be read as falling in C1..C4 | §8.5 (Principle items 3 and 4; RL-3 introduction, case table, new applicability paragraph, fallback paragraph; decision summary); §B.6 (`RL_FALLBACK_BLOCK`); §16; AC-30; new RL-28, RL-29 | **C1..C4 apply only to a non-2xx event response.** **Every 2xx with remaining valid `0` follows C5 or C6**, whether `retry-after` is absent, valid or invalid (it is ignored on a 2xx). The cases are mutually exclusive by response class, `retry-after` state, remaining and reset. Principle, decision summary, AC-30, §B.6, §16 and tests use the same case list. **No duration changes** | Resolved as specification |
| R72-2 | A transport failure and a failure to read or parse the body after the status and headers arrived were not distinguished; RL-26 treated a body-read error as a transport failure | §4.6 closing note; §8.5 (Principle item 4; RL-3a items 2, 3 and new 3a; RL-7; decision summary); RL-26 split into RL-26, RL-26T, RL-26B; AC-23; AC-30; Q-35 (§13, §18.1, §18.5) | **(T) No response metadata** (no status line and headers: DNS, connection, TLS, reset or deadline before the status line): no HTTP response exists, `n` unchanged, no block, held SHA unaffected. **(B) Response metadata received, body then fails** (unreadable, incomplete, oversize, invalid JSON, wrong content type, missing or invalid `commit.sha`, deadline during body): a received response; its status and rate-limit headers are processed under RL-1..RL-3 and are never discarded or reclassified; it increments `n` and blocks if it is an event (for example a 200 with remaining `0`: C5 or C6) and otherwise sets `n = 0`; no SHA is stored and the held SHA is retained; the body failure changes only the reported classification (G7..G10). Counter, block and held-SHA behaviour is stated for both | **OPEN:** Q-35 (reviewer) |
| R72-3 | §16 referred to a "valid, matchable legacy `notifications/cancelled`" | §16; §8.3 H-3 and G-4 (stale "(legacy) cancelled") | §16 now states the current behaviour: every **authenticated** legacy `notifications/cancelled` is classified unmatchable, ignored, answered `202` and logged (`cancel_ignored_unmatchable`); an unauthenticated one is rejected `401` with no effect (qualification made precise by R73-1); none cancels any request; no request-ID association exists; no cross-client cancellation (CX-5, CX-10, CX-11). The two stale phrases in §8.3 are removed to agree with CX-4. No rule changes | Resolved as wording. Q-22 status unchanged |

**Preserved unchanged (v0.7.3 instruction):** all accepted v0.7.2 corrections; the positive-remaining rule and one-minute minimum (C7); the consecutive-event counter and reset rules (RL-3a items 1, 2, 4, 5, 6); the withdrawal of process-wide request-ID matching and the Client A / Client B protection (CX-5, CX-10, CX-11, CA-24); the D-15 interpretation (unmatchable reading, SHOULD not met) and Q-22 status; V-6(c)/EC-G/Q-32 and EG-18 **unresolved for the owner** (neither option chosen); all evidence, cost, authority and fail-closed safeguards; the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.000 v0.7.2 correction matrix (findings from ChatGPT's review of v0.7.1)

IDs **R71-n** are this document's labels for the four findings in the v0.7.2 instruction (O-08). They are known only as relayed. Where §A.00000000000000, §A.0000000000000, §A.000000000000, §A.00000000000, §A.0000000000, §A.000000000, §A.00000000, §A.0000000, §A.000000, §A.00000, §A.0000, §A.000, §A.00 and §A.0 differ, the later matrix governs (§A.00000000000000, then §A.0000000000000, then §A.000000000000, then §A.00000000000, then §A.0000000000, then §A.000000000, then §A.00000000, then §A.0000000, then §A.000000, then §A.00000, then §A.0000, then §A.000, then §A.00, then §A.0).

| Ref | Finding (as relayed) | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R71-1 | §8.5 Principle item 3 and AC-30 were broader than RL-3, the decision table and RL-25; a 403/429 with a valid positive remaining count and no `retry-after` must not trigger the 3,600 s fallback merely because reset information is absent or invalid | §8.5 (Principle items 2–4, RL-3 case table C1..C8, decision summary); §B.6 (`RL_FALLBACK_BLOCK`); §16; AC-30; RL-08, RL-09, RL-19, RL-23, new RL-27 | RL-3 is restated as eight mutually exclusive cases. The **one-minute minimum applies only in C7** (403/429, `retry-after` absent, valid positive remaining), whatever the reset header says. The **3,600 s fallback applies only in C2, C4, C6 and C8**. Principle, decision table, tests and AC-30 use the same case list; the broad "missing, malformed, expired or contradictory information" wording is removed. **No duration changes**: the case table is equivalent to the v0.7.1 components 1–3. The decision-table row for a non-403/429 status with a valid `retry-after` now follows C1..C3 (it said only `A`; RL-3 already applied the remaining-`0` rules to any status) | Resolved as specification |
| R71-2 | The specification did not say which responses reset the consecutive-event counter, how ordinary non-events and transport failures are handled, or whether it counts genuinely consecutive events | §8.5 (RL-3 definition of `n`, new RL-3a, Principle item 4, decision summary); §8.3 state table; RL-09, RL-19, new RL-26; AC-30; Q-35; RK-19 | `n` counts an **unbroken run** of rate-limit events. Every received HTTP response that is not an event (a non-event 2xx, or a non-2xx without `retry-after` such as a plain 404 or 5xx) sets `n = 0`. A transport failure (no HTTP response) neither increments nor resets `n` and starts no block. Calls that make no request leave `n` unchanged. Terminal stop is not cleared by anything but a restart. The 403 / 404 / 403 sequence is test RL-26 and gives `n` = 1, 0, 1 | **OPEN:** Q-35 (reviewer); RK-19 |
| R71-3 | CX-5 allowed a single process-wide id match to cancel a request, which can cancel another client's request | §8.2 (Legacy and Both-eras bullets, conceptual decision, SDK dependence); CX-2..CX-6, CX-5, CX-9, CX-10, new CX-11; §7.3.4; CA-03..CA-06, CA-11, CA-12, CA-15, CA-16, CA-18, CA-19, CA-21, CA-22, new CA-24, CA-25; AC-16; Q-22; U-17; RK-05, RK-17; DEC-12; IN-7; A-11; EG-05 | The **request-ID association is withdrawn**. Client identity cannot be reliably established in Tier 1, so a single process-wide match is never proof of identity. Every authenticated legacy `notifications/cancelled` is **classified unmatchable (uncancellable)** and ignored under D-15's MAY; it is answered `202` and `cancel_ignored_unmatchable` is logged; no request is stopped, shortened or suppressed. CA-24 shows that Client A's delayed cancellation cannot cancel Client B's request. Cross-client cancellation is not accepted as expected behaviour (CX-11). The D-15 SHOULD is not met for any cancelled request; this rests on a reading of "cannot be cancelled" that the documentation does not state | **OPEN:** Q-22 (reviewer; the classification and the unmet SHOULD); U-17; RK-17 |
| R71-4 | V-6(c), EC-G and Q-32: the evidence required (a provider usage notice) is itself an invalidation event that closes the gate; owner decision required | EG-18; §13 Q-32; §18.5 Q-32; §14 V-6; FG-11 | Preserved as an **unresolved owner decision**. Neither Q-32(A) nor Q-32(B) is chosen. No usage event may be provoked to obtain evidence. The gate stays fail-closed until the owner explicitly resolves the contradiction by a recorded decision that a specification revision then adopts. No rule is changed | **OPEN:** Q-32 (owner); EG-18. Gate CLOSED |

**Preserved unchanged (v0.7.2 instruction):** the Tier 1 architecture; all accepted v0.7.1 improvements (R7-1 and R7-2 fixes, EC-G in FC-2 and FG-01, AC-27 range, provenance entries); the RF-3 safeguards (V-2/V-3); the OV/ER/IA-1/IA-2 separation; the seven-day decision-point model; the retained decisions (Q-9, Q-10, Q-11, Q-18, Q-21, Q-22 concept, Q-24, Q-25); the unratified items (Q-1, Q-4 values, Q-20, Q-26); the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged).

### A.00 v0.7 correction matrix (findings from ChatGPT's review of v0.6)

IDs **R6-n** are this document's labels for the five findings in the v0.7 instruction (which labels them RF-5, RF-2, RF-1, R5-D and RF-6). They are known only as relayed (O-06). Where §A.00 and §A.0 differ, §A.00 governs (and §A.000 governs both).

| Ref | Finding (as relayed) | Sections changed | Resolution | Status |
|---|---|---|---|---|
| R6-1 (RF-5) | Disconnecting a modern JSON-response connection was claimed to be a documented MCP cancellation signal; the cited SDK documentation does not establish it | §8.2 (heading, term table, "What this means", SDK dependence); §7.3.4; CX-1, CX-5m; CA-02, CA-13, CA-21, CA-23; AC-16; IN-7; Q-22, Q-33; U-06, U-17; D-16; EG-17; §A.2, §A.0 R5-5 row; DEC-12; §16; DEP-4 | D-16's MUST is documented for the SSE response stream; Phone B uses JSON responses only; D-18 is silent on stateless/JSON handling. A modern JSON-response disconnect is **handler cleanup only and is not claimed to be cancellation**. Recorded as **unsupported and unresolved**. The transport is not changed (option B in Q-33). Legacy request-ID association kept, with SDK behaviour, response-suppression form and id collisions still open | **OPEN:** modern JSON-response cancellation (U-06, Q-33). **OPEN:** U-17, CA-22, RK-17 |
| R6-2 (RF-2) | V-6(c) evidence for a received email; Q-32 must not be decided for the owner | §9.4.1 (EC-G added; EC-A and EC-C rows); §14 V-6; FG-02, FG-11; AC-22; Q-32; EG-14; DEP-8; DB-12; §16 | **EC-G** (received provider communication) is a separate class and is never described as an account-page capture. Receipt (EC-G) stays distinct from an undertaking (EC-C) and from configuration (EC-A). Q-32 is restated as the owner's policy choice (mandatory before deployment, or verified in later operations). Neither is adopted; V-6 stays fail-closed as written. No usage event may be triggered to obtain a notice | **OPEN:** Q-32 (owner). Gate CLOSED |
| R6-3 (RF-1) | §8.5 principle and AC-30 broader than RL-3 and the table; repeated-failure policy; restart | §8.5 (principle, RL-3 clause, "Why 3,600 s", RL-6, RL-10(e), new RL-12a, decision table); §8.3 (state table, G-3); IN-2; §B.6; Q-27, Q-34; RL-09, RL-19, RL-22..RL-24; AC-30; A-04; §16 | The principle and AC-30 now state the required behaviour case by case and match RL-3 and the table (a `retry-after`-valid row was inconsistent and is split). A **terminal stop** after 6 consecutive events ends the escalation (D-02: stop after a number of retries); it lasts for the process lifetime only. Process-local loss on restart is kept and stated; no cross-restart protection is claimed | **OPEN:** Q-31 (restart residual), Q-34 (terminal-stop acceptance and reporting) |
| R6-4 (R5-D) | Stale U-13 references; DB-2 names v0.5 | §B.6 (`2026-03-10` row); §6; §4.6 G6; CL-07; §10.9; RK-06; DB-2; §18.3; §17 | References now follow D-19 (support: relayed documentation finding) and U-13b (`commit.sha`/endpoint unchanged: unconfirmed). DB-2 states that v0.6 was reviewed with findings and v0.7 awaits review | Resolved for references. **OPEN:** U-13b |
| R6-5 (RF-6) | FC-8 vs §9.4.3 on documentation change | §9.4.3 (event list, "Documentation or terms changes"); FC-6, FC-8; FG-03, FG-12; AC-32; RK-18 | A documentation or terms change is not evidence, but is a **relevant change event** when it bears on a statement the gate relies on. It is recorded (date, source, what changed, affected items), closes the gate for the affected items, and is assessed at the next decision point (D-entries re-read, an ER record, re-capture, FC-7). Phone B cannot detect such changes | Resolved as specification. **OPEN:** nothing detects changes automatically (Q-28) |

**Post-review corrections to v0.7 (R7-1, R7-2):** R7-1 clarified RL-3 (§8.5 Principle, RL-3 definition of `T` and component 2, decision table row, AC-30) and added test RL-25; R7-2 extended the seven-day age rule to EC-G by its received timestamp (AC-22, FG-03, FG-09, §B.6, §9.4.3, C-11). No other change.

**Preserved unchanged (v0.7 instruction):** RF-3 billing and zero-cost safeguards (V-2/V-3); RF-4 separation of OV, ER, IA-1 and IA-2; RF-6 seven-day decision-point freshness model; R5-A client-capability treatment; R5-B Content-Type rules; R5-C case-insensitive Bearer scheme with case-sensitive token comparison; existing fail-closed controls, authority boundaries and explicit unknown states.

### A.0 v0.6 correction matrix (findings from ChatGPT's review of v0.5)

IDs **R5-n** are this document's labels for the instruction's RF-n (the existing RF-n IDs in §A.1 refer to the review of v0.4 and are kept). Findings are known only as relayed (O-05).

| Ref | Finding (as relayed) | Where changed | Resolution | Residual |
|---|---|---|---|---|
| R5-1 | Secondary rate limits; RL-09; Retry-After and clamp; fallback vs "fail closed"; restart; 404 vs Retry-After | §4.6 G4/G6; §8.5 (rewritten); §B.6; D-02; U-10; RL-01..RL-21; CL-04; GB-04; AC-30; Q-27, Q-31; RK-16; A-07 | Every 403 or 429 is a rate-limit event (D-02). With remaining not 0 and no `Retry-After`: block at least 60 s, doubling per consecutive event. Server-stated waits are honoured in full and never clamped or doubled. The 3,600 s fallback is described as a bounded conservative choice, not a guarantee. Process-local state and spin-down limits are stated as limits. A `Retry-After` on a 404 is an event; a 404 without one is not | GitHub can be contacted after a restart or spin-down while still limiting; other tenants share the egress address; values are Proposed |
| R5-2 | EC-C / V-6 inconsistency | §9.4.1 EC-C; §14 V-6; FG-02, FG-11; Q-32; EG-14 | V-6 split: (a) configuration, EC-A; (b) undertaking, EC-C; (c) actual delivery, EC-A of a received notice. No declaration or undertaking is ever recorded as delivery. EC-A..EC-F kept | Delivery cannot be shown before a notice exists; default is fail-closed pending Q-32 |
| R5-3 | V-2/V-3 | None | Retained unchanged (ChatGPT: satisfactory) | None |
| R5-4 | Record count in AC-11 | §1.1 AS-1; AC-11; FG-04..FG-06, FG-10 | OV, ER, IA-1 and IA-2 are four separately identifiable records; none substitutes for another | Q-29 unchanged |
| R5-5 | Disconnection, cleanup, MCP cancellation, coordinator probe; valid cancellation must not simply be ignored | §8.2 (rewritten); §7.3.4; D-15, D-16, D-18; U-06, U-17; Q-22; CX-1..CX-10; CA-01..CA-22; AC-16; RK-05, RK-17 | Four things separated. **Modern (withdrawn in v0.7, R6-1):** v0.6 treated a client disconnect as D-16 cancellation; v0.7 does not claim this for JSON responses. Legacy: disconnect is not cancellation; `notifications/cancelled` is matched to exactly one in-flight request through a process-local ID association and stops only that request's waiting and response work; unknown, completed or ambiguous ids are ignored (documented MAY). The probe is never aborted | Whether the pinned SDK permits dropping a response in stateless mode is unverified (U-17); the association is Proposed and unratified; wrong-client id collision is a stated risk |
| R5-6 | §9.4.3 vs FG-08 contradiction | §9.4.3; FC-1, FC-6; FG-03, FG-08; AC-22, AC-27, AC-32 | Three distinct things: age-out (fails the next decision point, changes no recorded state), invalidation event (closes the gate when recorded), reassessment (at each decision point). No scheduler | Nothing detects events automatically (Q-28) |
| R5-A | Modern `_meta` client capabilities | §7.3.4; D-17, D-18; U-18; PM-13, PM-14; AC-26 | Phone B requires no client capability, never returns `-32021`, and does not validate `clientCapabilities`; SDK behaviour is recorded, not invented | Missing/malformed-capabilities behaviour of the pinned SDK unverified |
| R5-B | Inbound Content-Type | §7.1 step 4a; PC-09..PC-11; U-19; AC-33 | Strict `application/json` (charset `utf-8` only) after Origin and method, before the body is read; otherwise `415`; authentication order and body cap kept | Strictness is Proposed; no client behaviour verified |
| R5-C | Bearer scheme casing | §7.2; AU-01, AU-07, AU-08; AC-34 | Scheme matched case-insensitively (RFC 9110); the token stays case-sensitive; comparison unchanged | None |
| R5-D | GitHub API version | U-13, D-19; DEC-06; Q-10; DB-6; AC-28; EG-04 | Version support recorded as a documentation finding (relayed, not a live test). `commit.sha` unchanged under it is not covered by the relayed finding and stays open (U-13b) | U-13b |


### A.1 Findings on v0.4 (v0.5 matrix, kept for traceability; where v0.6 supersedes a row, §A.0 governs)

The six findings below are known only from the recovery instruction. Their wording here is that instruction's, not the reviewer's original text. IDs RF-n are new to v0.5 and are not the v0.3-era IDs RV-n.

| Ref | Finding (as restated) | Where addressed | How resolved | Residual |
|---|---|---|---|---|
| RF-1 | **GitHub rate-limit handling.** Fail closed when rate-limit information is missing, malformed or expired; address both reset information and `Retry-After`; no unsafe retry on incomplete information | §8.5 (RL-1..RL-12, new); §4.6 G4, G6 and closing note; §4.4 field comments; §8.3 state table and G-3; §10.1 T-10; §10.2 CL-04; §10.5 GB-04; §10.5A RL-01..RL-18 (new); AC-30; U-10, U-16; Q-27 | v0.4 parsed a reset epoch "if valid", mentioned `retry-after` only as an unknown (U-10), and let a 403 without a zero remaining count fall to G6, where the next call could retry after the 10 s guard. v0.5 defines strict parsing, a three-state view (absent, valid, invalid) of each header, the exact triggers for a rate-limit event, a block duration that is the **maximum** of every valid candidate and a conservative fallback whenever any input is missing, malformed, expired or contradictory, a monotonic one-way block, and the rule that block expiry permits one ordinary attempt and proves nothing. A 403 whose rate-limit status cannot be excluded is treated as rate limited | GitHub's real secondary-limit headers are unverified (U-10); the wall clock cannot be validated (U-16); block state is lost on restart (RL-10); all new numbers are Proposed (Q-27) |
| RF-2 | **Cost-gate evidence.** Correct the evidence sources used to show the zero-cost requirements are met; distinguish actual evidence from assumptions or declarations | §9.4.1 (EC-A..EC-F, new); §9.4 FC-2, FC-3, FC-5; §14 gate-item table (new "evidence class" column); §10.8 CO note, FG-01, FG-02; §10.9; AC-21, AC-22, AC-27; Q-30; EG-register §18.4 | v0.4 accepted "the owner's direct view" and "owner confirms" without saying what is shown, mixed provider documentation, owner statements and software checks, and presented mocked and source checks next to cost items. v0.5 classifies every candidate source. Only provider-state captures (EC-A) and inspectable artefacts (EC-B, for software properties) can satisfy an item. Owner declarations (EC-C) are recorded and labelled and may stand only for undertakings. Documentation (EC-D), assumptions and defaults (EC-E) and review statements (EC-F) never satisfy an item. Mocked tests and source scans are stated to show software properties only, never that no platform charge can occur | EC-A is supplied by the owner and **cannot be authenticated** by me or by ChatGPT; V-4(ii) and V-7 rest on undertakings, which are not proof; Q-30 awaits reviewer/owner |
| RF-3 | **V-2 and V-3.** Precise pass conditions for the spend-limit controls; a configured limit alone is not proof that no charge can occur | §9.4.2 (new); §14 V-2, V-3; §9.3 C-1, C-10; FC-5; §10.8 FG-07 (table-driven); AC-22 | V-2 passes only on EC-A showing **no payment method** on the account billing profile and every relevant workspace. V-3 passes only when EC-A shows the spend-limit state, no limit above $0.00 exists, the provider's stated scope of the control is recorded (or "scope not stated"), the control is recorded as **not relied upon**, and V-2 has passed. V-3 can never rescue a failed or unknown V-2. A configured limit of any value is stated not to establish that no charge can occur, with four reasons | Render's spend-limit semantics are not documented in the register (D-04, D-05 silent on bandwidth); the pass conditions therefore never depend on them |
| RF-4 | **Authority separation.** Distinguish owner verification, ChatGPT's independent evidence review, and separate owner authorisation for implementation; passing a review does not authorise implementation | §1.1 (new, AS-1..AS-8); §9.4 FC-7, FC-10; §A.4 DEC-09; §10.8 FG-04..FG-06, FG-08; AC-11, AC-31; DEP-7; DB-2, DB-11; §17 | Three acts with three authors, separately identifiable records (OV, ER, IA-1, IA-2; the count is clarified in v0.6) and three limits. OV is owner-supplied and not independent. ER assesses the sufficiency of supplied evidence and cannot verify any provider state. IA is a separate written act naming the action, the specification version, the scope and the date; it is never inferred from OV, ER, an open gate, approval of the specification, silence, or an instruction to continue. The gate opens on OV plus ER (FC-7); an open gate is not an authorisation (FC-10) | The requirement that both the owner and ChatGPT record before the gate opens (FC-7, retained from v0.4) makes ChatGPT's availability a dependency; confirmation requested (Q-29) |
| RF-5 | **Cancellation and disconnect.** Separate transport disconnection and handler cleanup from actual MCP cancellation semantics; do not present them as interchangeable | §8.2 (rewritten, CX-1..CX-8); §8.3 H-3, G-4; §8.4; §10.7 CA-01..CA-13; AC-16; Q-22; U-06; RK-05 | v0.4's CX-1 said a request is "cancelled on disconnect in both eras", which merges three things. v0.5 defines each: transport disconnection (a channel fact), handler cleanup (Phone B's own behaviour, independent of any protocol) and MCP cancellation (legacy `notifications/cancelled`; modern SSE-stream closure, D-10). It states that Phone B implements **no** MCP cancellation in either era, that cleanup is done in both, and why cleanup is compatible with D-09 and D-10. The conceptual Q-22 decision (a probe is coordinator-owned and is never aborted by a request-scoped event) is preserved unchanged | Whether D-10's rule reaches a JSON response is unverified (U-06). v0.4 labelled Q-22 as awaiting reviewer ratification; no ratification record was supplied, so none is asserted |
| RF-6 | **Seven-day evidence freshness.** Explain exactly what the requirement means; a recent check is not proof of continuing assurance or compliance | §9.4.3 (new); §9.4 FC-6; §10.8 FG-03, FG-09; AC-32; Q-26, Q-28 | The seven days are a **maximum age of each EC-A capture at each decision time**, measured from the time shown inside the capture. The section lists what the rule does not mean: not proof the state held between capture and decision, not proof it holds afterwards, not derived from any provider rule, not monitoring, not authentication of the capture. Documents must state "as of <capture time>" and may not claim continuing compliance | The number 7 is Proposed and unratified (Q-26). After a decision nothing re-checks the evidence unless the owner so decides (Q-28) |

### A.2 Retained decisions and items that stay unratified

| Item | Treatment in v0.5 |
|---|---|
| Q-9: Option A, no DNS/IP validation | **Retained, unchanged** (§5.4, T-55) |
| Q-18: immediate return while a probe is running | **Retained, unchanged** (§8.3 H-1, G-1) |
| Q-24: the initiating caller waits for its bounded result | **Retained, unchanged** (§8.3). Bound = the probe's own timeout, and the 75 s watchdog for `get_status` |
| Q-10: GitHub REST API version `2026-03-10` | **Retained.** Version support is now a **documentation finding** (ChatGPT's check, relayed; not a live API test; D-19, U-13a). The check that the branches endpoint and `commit.sha` are unchanged under it remains open (U-13b; DB-6; OB-01; CL-07) |
| Q-11: branch endpoint | **Retained** (§5.2, §4.6). v0.4's register labelled it PROPOSED; the recovery instruction lists it among decisions to preserve. Recorded as retained on that instruction; no separate ratification record was supplied |
| Q-21: era support | **Retained.** Legacy support is **required**. Modern support is **conditional on demonstrated need and a pinned SDK** (§7.3.2). v0.4 worded the condition as "the owner's client check, the reviewer, or the pinned SDK"; v0.5 aligns it to the instruction |
| Q-22: cancellation interpretation | **Conceptual decision retained** (a started probe is coordinator-owned and is never aborted by a request-scoped event). **Semantics corrected in v0.6 and again in v0.7** (§8.2): legacy cancellation is ignored as unmatchable from v0.7.2; a modern JSON-response disconnect is **not** claimed to be MCP cancellation. The request-ID association mechanism of v0.5 to v0.7.1 is **withdrawn in v0.7.2** (R71-3); legacy cancellations are ignored as unmatchable (CX-5), **Proposed and unratified** |
| Q-25: retire T-16..T-30; use SB-01..SB-12 | **Retained** (§10.8) |
| Q-1: health timeout | **Unratified.** 70 s with a 75 s watchdog remain Proposed; the 25 s alternative remains open |
| Q-4: interval and budget values | **Unratified.** 10 s, 10 s and 30 per hour remain Proposed and untested. The new rate-limit numbers are listed separately under Q-27 |
| Q-20: `Origin` policy | **Unratified.** Empty allow-list remains Proposed |
| Q-26: staleness window | **Unratified.** 7 days remains Proposed; its meaning is now specified (§9.4.3) |

### A.3 Other integrity corrections

| Ref | Change |
|---|---|
| IN-1 | (v0.4, retained) T-16..T-30 are retired; their behaviours are SB-01..SB-12 (§10.8) |
| IN-2 | (v0.4, retained) `schema_version` stays **3**. v0.5 adds no output field and no enum value: every rate-limit block, including the v0.7 terminal stop, is reported with the existing reason `rate_limit_reset_pending` (§8.5, RL-7, RL-12a; the imprecision for terminal stop is Q-34) |
| IN-3 | (v0.4, retained) modules `era.ts` and `limits.ts`. v0.5 adds the new Proposed numbers to `limits.ts` (§B.6) |
| IN-6 | (v0.4, retained) Not changed and not reopened: Tier 1 conditions (§1), architecture, classification rules H1–H11, authentication design, repository-constant approach, SSRF design. **G4 and G6 are changed by RF-1** |
| IN-7 | Terminology: "cancelled request" and "cancelled" are removed wherever they meant a transport disconnection; "cancel" appears only for MCP-defined legacy cancellation (`notifications/cancelled`), quoted documentation, the unresolved-status statements for modern JSON responses (§8.2, CX-5m), or the CX-5 enums (test CA-13). **v0.7 revises v0.6:** a modern JSON-response disconnect is not described as cancellation. Phone B ignores legacy cancellation as unmatchable (§8.2, CX-5; v0.7.2) |
| IN-8 | "Owner confirms" in v0.4's gate table meant different things (a screen view, a decision, an undertaking). Each is now classified (§9.4.1, §14) |
| IN-9 | FC-7 in v0.4 combined three acts (verification, review, authorisation). They are now separated (§1.1) |
| IN-10 | New §18 consolidates outstanding questions, assumptions, blockers and evidence gaps. §13..§15 remain the registers |
| IN-11 | v0.4's §A.1 matrix for the five v0.3 findings is condensed in §A.5 and not repeated |

### A.4 Decision register

| ID | Decision | Source |
|---|---|---|
| DEC-01 | Tier 1 core architecture approved | ChatGPT review, relayed (O-03) |
| DEC-02 | The twelve Tier 1 conditions (§1) | Approved earlier; unchanged |
| DEC-03 | Q-9 = Option A | Settled |
| DEC-04 | Q-18 = immediate return | Settled |
| DEC-05 | Q-24 = initiating caller waits | Settled (relayed) |
| DEC-06 | Q-10 = GitHub API version 2026-03-10 | Settled (relayed). Support is a relayed documentation finding (D-19); `commit.sha` unchanged under it still open (U-13b) |
| DEC-07 | $0.00 absolute; deployment blocked if zero cost cannot be reliably established | Settled |
| DEC-08 | Render first; Cloudflare deferred | Settled |
| DEC-09 | **Revised.** Implementation NOT AUTHORISED. It needs a separate explicit owner authorisation (IA-1, §1.1). Approval of this specification, a passed ChatGPT review and an open gate are not that authorisation | Settled (v0.4 stop-for-review); wording clarified by RF-4 |
| DEC-10 | Q-11 = branch endpoint | Retained per the 25 Nov recovery instruction (O-04) |
| DEC-11 | Q-21 = legacy required; modern conditional on demonstrated need and a pinned SDK | Retained per O-04 |
| DEC-12 | Q-22 = probes are coordinator-owned; request-scoped events never abort a probe | Retained per O-04; semantics corrected in v0.6 and v0.7 (§8.2); request-ID association withdrawn in v0.7.2; unmatchable classification Proposed, unratified |
| DEC-13 | Q-25 = T-16..T-30 retired; SB-01..SB-12 | Retained per O-04 |

### A.5 Earlier review history (condensed)

| Ref | v0.3 finding | Where it lives now |
|---|---|---|
| RV-1 | Cancellation semantics | §8.2 (reworded by RF-5) |
| RV-2 | Modern MCP header validation contradiction | §7.3, §10.6 (unchanged) |
| RV-3 | Fail-closed $0.00 gate | §9.4 (strengthened by RF-2, RF-3, RF-4, RF-6) |
| RV-4 | Separate interval guards | §8.3, §10.5 (unchanged) |
| RV-5 | Evidence and numeric labels | §B, §B.6 (extended) |

---

## B. Evidence register and classification

**Labels (mutually exclusive).**
- **Documented (D-nn):** stated on an official page. All D-entries are **carried forward from v0.3's register as recorded there (fetched 2026-11-23 per v0.3). They were not re-fetched or re-verified in v0.4 or v0.5.**
- **v0.6 documentation reads:** D-02 (updated) and D-15..D-18 were read on 2026-11-26 through a summarising fetch tool (§0.1). D-19 is relayed and not read by me.
- **Observed (O-nn):** something the owner showed or told us. Not independently verified.
- **Found (F-nn):** read in Phone A's source at `21e50a7` (read-only), as recorded in v0.3.
- **Derived (R-nn):** arithmetic or inference. The inputs are named.
- **Proposed:** a design choice. Evidence of nothing. Marked "(P)".
- **Unverified (U-nn):** insufficient evidence; must be settled by the owner or a later test.

Decisions (DEC-nn, §A.4) are not evidence of facts and are kept separate.

**Numeric labelling rule (replaces v0.3's blanket statement).** A number is Documented only where it is cited to a D-ID. It is Derived only where an R-ID names its inputs. It is Observed only where an O-ID supplies it. Every other number is **Proposed and untested** and is marked "(P)" or listed as such in §B.6. All Proposed numbers live in one compiled-in file, `limits.ts`, each with an adjacent label comment (test LM-01).

### B.1 Documented (carried forward)
| ID | Source | Statement |
|---|---|---|
| D-01 | GitHub REST, branches | `GET /repos/{owner}/{repo}/branches/{branch}` returns the head commit SHA at `commit.sha`; usable without authentication for public resources |
| D-02 | GitHub REST rate limits (read 2026-11-26; updated) | Unauthenticated primary limit 60 requests/hour per originating IP; `x-ratelimit-*` headers. A secondary-limit breach returns **`403` or `429`**. If `retry-after` is present, do not retry until that many seconds have elapsed. If `x-ratelimit-remaining` is `0`, do not retry until the `x-ratelimit-reset` UTC epoch. **Otherwise wait at least one minute.** On repeated failure, wait an exponentially increasing time and stop after a number of retries. Continuing to request while limited may result in the integration being banned |
| D-03 | Render, Free page | 750 Free instance hours per workspace per calendar month, no rollover. If all are consumed, Render suspends all Free web services in the workspace until the next month. Spun-down services do not consume hours. Spins down after 15 min without inbound traffic; spins up on the next HTTP request or new WebSocket connection, taking about one minute. Free web services count against monthly included outbound bandwidth and build pipeline minutes. **Bandwidth exhausted:** with a payment method Render bills a supplementary amount; without one, Render suspends all Free services for the rest of the month. **Build minutes exhausted:** with a payment method (and spend limit not reached) Render bills a supplementary amount; without one, or at the spend limit, new builds are disabled for the workspace for the rest of the month and existing services keep running. Render may suspend a Free web service that initiates an uncommonly high volume of public-internet traffic (restoring it requires a paid plan). Render may restart a Free service at any time. Local filesystem changes are lost on redeploy, restart or spin-down. No outbound ports 25, 465, 587. Email notice when approaching and when exceeding a usage limit. Upgrading the plan does not remove Free-instance limitations |
| D-04 | Render, new workspace plans | Hobby plan fee "Free"; included build pipeline minutes 500/month; included outbound bandwidth 5 GB; extra bandwidth $0.15 per additional GB. The page does not say whether a payment method is required and does not describe spend-limit behaviour |
| D-05 | Render, outbound bandwidth | Hobby includes 5 GB/month; overage $0.15/GB over the public internet. With a payment method extra usage is charged; without one "Render spins down your workspace's services until the start of the next month." The page does not address whether Free instances count, and its wording ("spins down") differs from D-03 ("suspends"). Direction treated as the same; wording **not reconciled** |
| D-06 | Claude support, custom connectors | Custom connectors available on Free, Pro, Max, Ultra, Team and Enterprise plans. "Free users are limited to one custom connector." URL must use HTTPS on the standard port 443. Authentication options include "No sign in", OAuth, and **request headers** for fixed credentials such as bearer tokens, sent on every request. The page names no transport and states no timeout. Shown as "Updated over a week ago" |
| D-07 | Claude developer docs (connectors/building) | Tool-call timeout 240 s on claude.ai and Desktop; maximum tool result about 150,000 characters; Streamable HTTP recommended; legacy HTTP+SSE being deprecated |
| D-08 | Claude connectors FAQ | **Conflicts with D-06 and D-07:** states 300 s and 25,000 tokens, and that Free plans have no connector access. Which page is current is unknown |
| D-09 | MCP 2025-06-18, Transports | Single JSON-RPC message per POST; client `Accept` lists `application/json` and `text/event-stream`; notification/response → `202`, no body; request → JSON or SSE; GET must return SSE or `405`; sessions optional; DELETE may be `405`; protocol-version header absent → assume `2025-03-26`, invalid → `400`; servers MUST validate `Origin`; **disconnection SHOULD NOT be interpreted as cancellation; to cancel, the client SHOULD send `CancelledNotification`** |
| D-10 | MCP 2026-07-28 (the `latest` Streamable HTTP page) | POST-only endpoint; GET stream and protocol-level sessions removed; every POST MUST carry `MCP-Protocol-Version` equal to `_meta` `io.modelcontextprotocol/protocolVersion`, `Mcp-Method`, and `Mcp-Name` for `tools/call`; mismatch → `400` `HeaderMismatch` (`-32020`); unsupported version → `400` `UnsupportedProtocolVersionError` listing supported versions; unknown method → `404` with `-32601`; GET/DELETE → `405`; `Mcp-Session-Id` ignored, never minted or echoed; invalid `Origin` → `403`; notifications → `202`; **closing the SSE response stream MUST be treated as cancellation of that request; the server SHOULD stop work as soon as practical and MUST NOT send further messages for it**; no `notifications/cancelled` over HTTP; no `Last-Event-ID` resumability |
| D-11 | MCP versioning page (fetched at the `draft` path; describes the modern revision) | Terms: Modern (`2026-07-28` and later, per-request metadata), Legacy (`2025-11-25` and earlier, `initialize` handshake), Dual-era. No negotiation handshake. Servers MUST implement `server/discover`. `UnsupportedProtocolVersion` code `-32022` with `data.supported`. A dual-era server MAY serve both eras on one endpoint; a request carrying modern `_meta` is served per the modern revision, an `initialize` request selects legacy semantics. Compatibility: modern client against legacy-only server fails; dual-era client falls back; legacy client against modern-only server fails. A modern-only server SHOULD name its supported versions in any error returned to `initialize`. Caveat: this is the `draft` path, not the dated 2026-07-28 path |
| D-12 | MCP 2026-07-28 changelog | Sessions and `initialize`/`notifications/initialized` removed; `server/discover` added (MUST); every request carries version and capabilities in `_meta`; results carry required `resultType`; `tools/list` and other list results require `ttlMs` and `cacheScope`; required `Mcp-Method`/`Mcp-Name` headers; error codes `-32020` HeaderMismatch, `-32021` MissingRequiredClientCapability, `-32022` UnsupportedProtocolVersion; servers SHOULD return tools in deterministic order; SSE resumability removed |
| D-13 | MCP `server/discover` (draft path) | `DiscoverResult` has `supportedVersions`, `capabilities`, `_meta` `serverInfo` (SHOULD), optional `instructions`, plus `ttlMs`/`cacheScope`; request carries standard `_meta` |
| D-14 | TypeScript SDK v2 migration page | `createMcpHandler` serves 2026-07-28 per request and, by default, also serves 2025-era traffic statelessly (`legacy: 'reject'` for strict modern). A hand-built v1-style server stays 2025-era. The page refers to alpha releases and states no stability stage |
| D-15 | MCP 2025-11-25, Cancellation (read 2026-11-26) | `notifications/cancelled` carries `requestId` and an optional reason. It MUST reference a request that was previously issued and is believed still in progress. `initialize` MUST NOT be cancelled. Receivers SHOULD stop processing, free resources and **not send a response** for the cancelled request. Receivers MAY ignore the notification **only if** the request is unknown, already completed, or cannot be cancelled. Races (notification after completion) MUST be handled gracefully; invalid notifications SHOULD be ignored. The page does not mention transport disconnection; D-09's note that a disconnection SHOULD NOT be read as cancellation (legacy) is retained from v0.3. Earlier legacy revisions' pages appeared in search but were not read |
| D-16 | MCP 2026-07-28, Cancellation pattern (read 2026-11-26) | Over Streamable HTTP, closing the SSE response stream is the cancellation signal, and **"the server MUST treat a client disconnect as cancellation of that request"**; no `notifications/cancelled` is required or expected. Servers MUST NOT send `notifications/cancelled` except to tear down a `subscriptions/listen` stream. Servers receiving a cancellation SHOULD stop processing, free resources and not send a response, and MAY ignore it if the request is unknown, complete or cannot be cancelled. The page is written around SSE response streams; whether the "client disconnect" wording extends to a JSON (non-SSE) response is **not stated** (U-06) |
| D-17 | MCP 2026-07-28 changelog and versioning pages (read 2026-11-26) | Every request carries `io.modelcontextprotocol/protocolVersion` and `io.modelcontextprotocol/clientCapabilities` in `_meta`; clients SHOULD send `clientInfo`. `MissingRequiredClientCapability` is `-32021`. The pages do **not** state that a server must validate the presence or shape of `clientCapabilities` when it needs no capability |
| D-18 | TypeScript SDK 2026-07-28 support page (read 2026-11-26) | A request with no `clientInfo` is served; a present but malformed value is rejected. Presence of the `_meta` envelope decides the era; a malformed modern claim is answered by the modern path (`-32602` or `-32020`), not treated as legacy. `-32021` is raised when the `input_required` gate meets an embedded request whose capability was not declared. Aborting a request on 2026-07-28 Streamable HTTP closes its SSE stream; 2025-era connections and stdio send `notifications/cancelled`. The page does **not** describe server-side cancellation or client-disconnect handling in stateless or JSON-response modes, does not label v2 stable or alpha, and names packages `@modelcontextprotocol/sdk` (v1.x), `@modelcontextprotocol/server` and `@modelcontextprotocol/node` |
| D-19 | GitHub API version (relayed, not read by me) | ChatGPT's documentation check confirmed that GitHub supports `X-GitHub-Api-Version: 2026-03-10` for the relevant REST API. A documentation finding, **not a live API test**. It does not say that `commit.sha` at the branches endpoint is unchanged (U-13b) |

### B.2 Observed (owner-supplied; not independently verified)
| ID | Observation |
|---|---|
| O-01 | Screenshot, 2026-11-22: on the owner's first account the Phone A connector shows "Connected" with six tools. At that time and on that account the Claude client could connect to Phone A's bearer-authenticated stateless Streamable HTTP server. It does not show which MCP revision was used and says nothing about the second account |
| O-02 | Owner messages in project notes: Phone A's allowlist contains `walkerphbp-rgb/github-mcp` and the owner described that repository as public. This is **not** approval of any monitored repository for Phone B (§5.2) |
| O-03 | 2026-11-23, relayed by the owner: ChatGPT's v0.3 review findings (RV-1..RV-5); decisions Q-9, Q-10, Q-18, Q-24; the Team A/B terminology; the principles of Governance Protocol v1.0; the absolute $0.00 limit. I have not seen the review or Protocol text (§0.2) |
| O-04 | Owner-supplied task-recovery instruction, received 2026-11-25: restates the assignment to prepare v0.5; the six review areas on v0.4 (RF-1..RF-6); the decisions to preserve (Q-9, Q-10, Q-11, Q-18, Q-21, Q-22, Q-24, Q-25); the items that stay unratified (Q-1, Q-4 values, Q-20, Q-26); and the boundaries (specification only; gate CLOSED; limit $0.00). I have not seen the underlying review text, and I hold no independent record of the earlier events it describes (§0.2) |
| O-05 | Owner-supplied v0.6 correction instruction, received 2026-11-26: relays ChatGPT's review findings on v0.5 (R5-1..R5-6, R5-A..R5-C) and ChatGPT's GitHub API-version documentation finding (D-19); restates the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED). Review text not seen |
| O-06 | Owner-supplied v0.7 correction instruction, received 2026-11-26: relays five findings on v0.6 (R6-1..R6-5), the preservation requirements, and the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED). Review text not seen |
| O-07 | Owner-relayed findings of ChatGPT's review of v0.7, applied in place as R7-1 and R7-2 (§A.00). Date of receipt not recorded in this document. Review text not seen |
| O-08 | Owner-supplied v0.7.2 revision instruction, received 2026-11-27: relays four findings of ChatGPT's review of v0.7.1 (rate-limit fallback wording, consecutive-event counter, legacy cancellation correlation, V-6(c)/EC-G/Q-32 contradiction), the revision requirements and the strict boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged). Review text not seen |
| O-09 | Owner-supplied v0.7.3 revision instruction, received 2026-11-28: relays three remaining findings of ChatGPT's independent review of v0.7.2 (R72-1 rate-limit case-table inconsistency; R72-2 transport failure versus response-body failure; R72-3 stale cancellation wording), the preservation requirements, the cost-conscious working method (no browsing, probes or experiments) and the strict boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged). Review text not seen |
| O-10 | Owner-supplied v0.7.4 revision instruction, received 2026-11-28: relays one finding of ChatGPT's independent review of v0.7.3 (R73-1, authentication qualification of legacy cancellation wording), requires a wording-only correction preserving CX-5 and CA-04, and restates the boundaries (specification only; gate CLOSED; $0.00; implementation NOT AUTHORISED; Phone A unchanged). Review text not seen |
| O-11 | Owner-supplied v0.7.5 instruction and Gemini inspection notice, received 2026-11-29: the owner states that the ChatGPT upload-limit resets hinder the project and that Gemini (referred to by the owner as "Gemini 4 Hydrogen") is an active team member equally capable of verifying v0.7.4; the notice (dated 2026-11-29) records Gemini's role transition, its verification that R73-1 is resolved, four wording and provenance items, and an authorised next action (specification-only v0.7.5), and restates the boundaries (implementation NOT AUTHORISED; gate CLOSED; $0.00; Phone A unchanged; no code, repositories, packages, tests, searches or probes) |
| O-12 | Owner statements, URL and screenshots, 2026-11-29: authorisation to create an empty repository; the project is described as a GitHub connector for Claude; repository https://github.com/spectraja6-byte/phone-b-tier1 (created by the owner in the GitHub app; shown as Public; contains the owner-uploaded v0.7.5 file); instruction to prepare v0.7.6 |
| O-13 | Gemini inspection notice for v0.7.6 supplied by the owner, 2026-11-29: R75-2 and R75-3 verified resolved; rules and safeguards preserved; three items R76-1..R76-3; the repository was not accessed by the inspector; authorised action is a specification-only v0.7.7; implementation, repository writes, commits, deployment, probes, searches and spending remain NOT AUTHORISED |
| O-14 | Owner decision on Q-32, 2026-11-29: the owner asked for the choice to be made on best practice for the connector and then confirmed "Go with B" (verified in later operations). Gemini's inspection of v0.7.7 (PASS) was supplied by the owner the same day |
| O-15 | Owner instruction, 2026-11-29: prepare v0.7.9 as a narrow specification-only correction of v0.7.8 for independent review findings R78-1..R78-3, with the preservation list and boundaries restated (specification only; no IA-1; gate CLOSED; $0.00; Phone A unchanged; no repository action, probe, deployment, external configuration change or spending). Review text not seen |
| O-16 | Owner instruction, 2026-11-29: prepare v0.7.10 as a targeted record-keeping correction of v0.7.9 for independent review finding R79-1, preserving all decisions and rules (Q-32(B) not changed and not read as accepting RK-20), with the boundaries restated (specification only; no IA-1; gate CLOSED; $0.00; no repository access, probe, deployment, external configuration change or spending). Review text not seen |
| O-17 | Gemini's inspection of v0.7.10 supplied by the owner, 2026-11-29 (R79-1 verified; boundaries intact; one non-blocking note on the duplicate DEP-9), and the owner's instruction "do v0.7.11" to correct it |
| O-18 | Owner decision on Q-36, 2026-11-29: "Q-36: accept" (the alert-delivery residual RK-20), and the instruction "prepare a narrow v0.7.12". Gemini's inspection of v0.7.11 (PASS) was supplied the same day |
| O-19 | Owner statements, 2026-11-29, supplying Q-19: (a) Phone A hostname (first given for a different service, then corrected by the owner to the GitHub MCP service; value not reproduced here), (b) monitored repository `spectraja6-byte/phone-b-tier1` (the owner chose option A) and branch `main`, (c) "Public, yes". Gemini's inspection of v0.7.12 (PASS) supplied the same day |
| O-20 | Owner statements, 2026-12-01: (a) Phone A's `/health` contract is stable (Q-14), (b) the implementation files will live in the same repository `spectraja6-byte/phone-b-tier1`, (c) the intended workflow is a package uploaded to `main` through Zip2Git followed by Render automatic deployment, recorded as an intention only, and (d) permission to move into implementation and deployment **planning**, which is **not** IA-1 or IA-2 (AS-5). Also relayed: ChatGPT's planning review of v0.7.13 (NOT APPROVED for implementation; three items, R713-1..R713-3). The review text was not seen |

### B.3 Found (Phone A source `21e50a7`, read-only; carried forward)
| ID | Finding |
|---|---|
| F-01 | `/health`: unauthenticated GET/HEAD, `200`, `{"ok":true}`, `application/json` (`src/server.ts:42-44`) |
| F-02 | Bearer check with constant-time intent (`src/index.ts:11-19`); order 404 → 500 on missing config → auth → 405 (`:24-48`); per-request McpServer plus stateless transport with JSON responses; 64 KiB body cap |
| F-03 | Phone A's tests cover only `initialize` (`2025-03-26`), `tools/list`, `tools/call`; not notifications, sessions, `Origin`, version headers or other revisions; never run |
| F-04 | `fetch` follows redirects (`github.ts:49`); no failure logging; `NAME_RE` permits `.`/`..` (`github.ts:14`); no explicit Node HTTP timeouts |

### B.4 Derived (corrected)
| ID | Derivation (inputs) |
|---|---|
| R-01 | One service awake all month uses about 720–744 instance hours (24 h × 30–31 days) against 750 pooled (D-03). Two always-awake services in one workspace would need about 1,440–1,488 hours and exceed the pool |
| R-02 | Each wake costs at least the 15-minute idle window before spin-down, during which the service is running (D-03: only spun-down services stop consuming hours). Whether the roughly one-minute spin-up also counts is **not documented** (U-15), so the cost is "15 minutes plus an undetermined share of about one minute". v0.3's "roughly 15+ minutes" implied the spin-up was counted; corrected |
| R-03 | Any caller using Phone A more often than every 15 minutes keeps it awake and continuously consuming hours (D-03) |
| R-04 | Worst case with both services asleep. `check_health` alone: Phone B wake (about 60 s, D-03) + 70 s health timeout (P) ≈ **130 s**. `get_status`: Phone B wake + the 75 s watchdog (P) ≈ **135 s** (the probes run in parallel inside the watchdog). v0.3 gave only the 130 s figure. Both are below 240 s (D-07) and 300 s (D-08), and above the unverified 60 s client report (U-02). The margin of the 70 s timeout over Phone A's roughly 60 s wake is about 10 s |
| R-05 | If each tool output is about 2 KB (P, an unmeasured shape), thousands of calls use a few megabytes against the 5 GB pool (D-04), which is shared workspace-wide with Phone A. Derived from a Proposed size, not a measurement |

### B.5 Unverified
| ID | Unverified assumption |
|---|---|
| U-01 | Which MCP revision Claude's connector client speaks, and whether it sends `Origin`, `MCP-Protocol-Version`, `Mcp-Method` or `Mcp-Session-Id` |
| U-02 | Whether Claude drops long tool calls client-side before 240 s (an unfetched issue report claims 60 s) |
| U-03 | Which of D-06/D-07 vs D-08 is current on Free-plan connector access and timeouts |
| U-04 | Whether the second Claude account is Free and can add a connector (a Team B environment fact) |
| U-05 | Which MCP revisions the pinned SDK supports, how it treats notifications, pre-parsed bodies and unsupported versions in stateless mode, and the stability of the SDK line that supports 2026-07-28 (D-14) |
| U-06 | **Re-opened in v0.7 (v0.6 had treated it as narrowed).** D-16's MUST (a client disconnect is cancellation) is documented for the **SSE response stream**; D-18 says aborting a request on 2026-07-28 Streamable HTTP closes its SSE stream and is silent on stateless and JSON-response modes. Phone B uses JSON responses only. Whether disconnecting a **JSON** response is a cancellation signal, and what a server must then do, is **unresolved**; Phone B claims nothing (§8.2, CX-5m, Q-33). The reading that a shared coordinator-owned probe is not "the request's processing" is mine, not documented (Q-22) |
| U-07 | Whether Render holds a request ~70 s on a Free service, and what a request receives during a wake (502/503, held, or loading page) |
| U-08 | Whether Render health checks or external requests keep a Free service awake |
| U-09 | Whether Render's Hobby plan is the owner's workspace plan, whether a payment method or spend limit exists on it, and whether spend limits apply to bandwidth |
| U-10 | **Narrowed in v0.6.** Secondary-limit status codes (403 or 429), `retry-after`, the one-minute minimum and backoff are documented (D-02). Still unverified: which headers actually accompany each response from Render's shared egress address, and whether other tenants' traffic causes limits for Phone B. §8.5 does not depend on the answer |
| U-11 | Whether the owner's monitored repository is public, whether the branch exists, whether Render allows a freed `onrender.com` name to be re-registered |
| U-12 | Licences and cost status of the exact dependency versions |
| U-13 | **(a) Resolved as a documentation finding (relayed, D-19):** GitHub supports `X-GitHub-Api-Version: 2026-03-10` for the relevant REST API. Not a live test; not read by me. **(b) Still open (U-13b):** that `commit.sha` at the branches endpoint is unchanged under that version; the relayed finding does not cover it. Settle by reading documentation, not by a live call |
| U-14 | **New.** Whether the dated `2026-07-28` pages match the `draft`/`latest` pages (D-10..D-13) on: the location of the per-request version field (`params._meta` is the MCP convention, not confirmed for this revision), required-header rules, and behaviour when a modern request lacks `MCP-Protocol-Version` |
| U-15 | **New.** Whether the Render spin-up period counts as instance hours (R-02) |
| U-16 | **New.** Whether the Phone B host's wall clock is accurate. §8.5 converts `x-ratelimit-reset` (an epoch) into a duration once, at receipt, using the wall clock. A wrong but plausible clock yields a wrong duration that Phone B cannot detect |
| U-17 | **Revised (v0.7.2).** Whether the pinned SDK, in stateless mode, exposes a client disconnect to handlers, and whether it would act on a legacy `notifications/cancelled` if one reached it. Phone B intercepts the notification before the SDK and ignores it (CX-5), so only the SDK's handling of a disconnect and the absence of a second effect are recorded (CA-02, CA-20). The v0.7.1 question whether Phone B can end a cancelled request's HTTP response without a JSON-RPC response is **moot** (nothing is cancelled). D-18 is silent for modern JSON responses (U-06). Also open for the reviewer: whether reading D-15's "cannot be cancelled" as covering a cancellation that cannot be reliably matched is acceptable (Q-22) |
| U-18 | **New.** The pinned SDK's behaviour on a modern request whose `clientCapabilities` is missing or malformed (D-17, D-18 are silent on missing `protocolVersion` or `clientCapabilities` alone). Phone B imposes no requirement of its own (§7.3.4); the behaviour is recorded by PM-14 |
| U-19 | **New.** Whether any client sends a `Content-Type` other than `application/json` (or a non-UTF-8 charset) on MCP POSTs. None is known. §7.1 step 4a is a Proposed strictness; PC-09..PC-11 record the pinned SDK's own behaviour for comparison |

### B.6 Numeric register

| Number | Meaning | Label |
|---|---|---|
| 15 min | Render idle spin-down | Documented (D-03) |
| ~1 min | Render wake | Documented, approximate (D-03) |
| 750 h | Pooled Free instance hours/month | Documented (D-03) |
| 500 min / 5 GB / $0.15 per GB | Build minutes, bandwidth, overage | Documented (D-04) |
| 60 per hour per IP | GitHub unauthenticated limit | Documented (D-02) |
| 240 s | Claude tool-call timeout | Documented (D-07); conflicts with 300 s (D-08) |
| 300 s | FAQ timeout | Documented but conflicting (D-08) |
| 60 s (client drop) | Report of an earlier client-side limit | **Unverified** (U-02) |
| `-32020`, `-32021`, `-32022`, `-32601` | JSON-RPC codes | Documented (D-10, D-12) |
| `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` | MCP revision strings | Documented (D-09..D-12); membership lists in §7.3 are Proposed |
| `2026-03-10` | GitHub API version header | Decided (DEC-06); support: relayed documentation finding, not read by me (D-19, U-13a); `commit.sha`/endpoint unchanged under it Unverified (U-13b) |
| 720–744 h, 1,440–1,488 h, ~130 s, ~135 s | Hour and latency bounds | Derived (R-01, R-04) |
| 70 s | Health probe timeout | Proposed (P) |
| 10 s | GitHub probe timeout | Proposed (P) |
| 75 s | `get_status` watchdog | Proposed (P) |
| 10 s | Health minimum interval | Proposed (P), Q-4 |
| 10 s | GitHub minimum interval | Proposed (P), Q-4 |
| 30 per rolling hour | Process-local GitHub budget | Proposed (P) |
| 4 KiB / 256 KiB / 64 KiB | Health, GitHub, inbound body caps | Proposed (P) |
| 32 characters | Minimum `STATUS_AUTH_TOKEN` length | Proposed (P) |
| 40 lowercase hex | Accepted SHA shape (Git SHA-1 object name) | Proposed validation rule; not stated in D-01 |
| 7 days (168 h) | Maximum age of each EC-A capture (capture time) and each EC-G message (received time) at each decision time (FC-6, §9.4.3). Not derived from any provider rule | Proposed (P), Q-26 (unratified) |
| ~2 KB | Assumed tool output size | Proposed (P), unmeasured |
| 3,600 s | `RL_FALLBACK_BLOCK`: base block in the cases C2, C4, C6 and C8 only (remaining valid `0` with no valid reset, with `retry-after` valid on a non-2xx (C2) or absent / ignored on a 2xx (C6); `retry-after` present but invalid on a non-2xx (C4); a 403/429 with `retry-after` absent and remaining absent or invalid (C8)) (§8.5 RL-3); **never** because a reset header is missing, invalid or expired beside a valid positive remaining count. Chosen to be far above the documented one-minute minimum; **not documented as a safe wait**; bounded so Phone B can recover | Proposed (P), Q-27 |
| 86,400 s | `RL_ESCALATION_CAP`: ceiling on Phone B's **own** doubled blocks only. It never applies to a wait stated by GitHub (§8.5 RL-3) | Proposed (P), Q-27 |
| 60 s | `RL_MIN_BLOCK`: documented minimum wait for a 403/429 without `retry-after` and with remaining not `0` (D-02 "wait at least one minute"); doubles on consecutive events | Documented value (D-02), applied as Proposed policy; escalation Q-27 |
| 6 events | `RL_TERMINAL_EVENTS`: consecutive rate-limit events after which Phone B stops all GitHub requests for the rest of the process lifetime (§8.5 RL-12a). Chosen as the event at which the doubling sequence would first reach the 86,400 s cap; D-02 says to stop after a set number of retries but gives no number | Proposed (P), Q-27, Q-34 |
| 1–10 digits | Accepted length of a rate-limit integer header (§8.5 RL-1). The value is honoured in full, never clamped | Proposed (P), Q-27 |

### Sources (carried forward from v0.3; not re-fetched in v0.4 or v0.5)
Render Free (https://render.com/docs/free); Render new workspace plans (https://render.com/docs/new-workspace-plans.md); Render outbound bandwidth (https://render.com/docs/outbound-bandwidth); Claude custom connectors (https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp); Claude connectors developer docs and FAQ (D-07, D-08); MCP Streamable HTTP latest (https://modelcontextprotocol.io/specification/latest/basic/transports/streamable-http); MCP transports 2025-06-18 (https://modelcontextprotocol.io/specification/2025-06-18/basic/transports); MCP versioning, draft path (https://modelcontextprotocol.io/specification/draft/basic/lifecycle); MCP changelog 2026-07-28 (https://modelcontextprotocol.io/specification/2026-07-28/changelog); MCP `server/discover`, draft path (https://modelcontextprotocol.io/specification/draft/server/discover); TypeScript SDK 2026-07-28 support (https://ts.sdk.modelcontextprotocol.io/v2/migration/support-2026-07-28); GitHub REST branches, commits and rate limits. v0.3 records that the MCP cancellation page and the Render pricing page were refused by its fetch allow-list; their content is not used.

---

## 1. Purpose and scope

Phone B Tier 1 is a read-only MCP connector that answers three narrow questions on demand, as separate facts:
1. What did Phone A's public `/health` last show, and how fresh is that observation?
2. What is the head commit SHA of the owner-approved repository and branch on GitHub?
3. What does Tier 1 not know? Deployed SHA and deployment status are always unknown.

**In scope (the 12 approved conditions, unchanged)**
1. Credential-free probe of Phone A's existing `/health`.
2. Public branch head SHA from the owner-approved repository.
3. Health, repository SHA, deployed SHA and deployment status as separate fields.
4. Deployed SHA and deployment status always unknown.
5. Phone B never holds or forwards Phone A's `MCP_AUTH_TOKEN` or `GITHUB_TOKEN`.
6. No Render API key, no Render API or deployment endpoints.
7. No change to Phone A.
8. No write operations.
9. Fixed destination allowlists. No user-supplied URL, host, path, repo or ref.
10. On-demand probing only, with disclosure that probing may wake Phone A and consume Render instance hours.
11. Phone B has its own authentication token.
12. Render assessed first. Cloudflare deferred.

**Added constraint (binding policy):** total project expenditure is $0.00. No paid service, upgrade, dependency, usage purchase or payment-method change is proposed anywhere in this specification.

### 1.1 Authority separation (RF-4)

Three different acts are involved in moving this project forward. They are done by different parties, recorded separately, and none implies another. v0.4's single FC-7 sentence mixed them; this section replaces that.

| Act | By | What it is | What it can establish | What it cannot do |
|---|---|---|---|---|
| **OV** — owner verification | The owner | The owner looks at their own accounts and supplies the evidence and values this specification asks for (gate items V-1..V-10, the Q-19 values) | That the owner observed and recorded particular states at particular times | It is not independent: the party supplying the evidence is the party vouching for it. It does not open the gate alone and does not authorise anything |
| **ER** — ChatGPT's independent evidence review | ChatGPT | An independent review of (a) this specification's completeness and consistency and (b) whether the evidence the owner supplied is sufficient under the evidence classes in §9.4.1 | That the supplied evidence is sufficient, insufficient or inconsistent, and findings on the specification | It cannot verify any provider account (it has no access) and cannot make a claimed state true. It is a review of evidence, not a verification of facts. It does not open the gate alone and does not authorise anything |
| **IA** — separate owner authorisation | The owner, separately and explicitly | A written authorisation of one named consequential act: **IA-1** building Phone B; **IA-2** deploying it; **IA-3** any other external configuration or expenditure (none is proposed anywhere in this specification) | That the owner has decided that act may proceed | It does not retroactively approve earlier work and is not implied by anything else |

**Rules (normative)**
- **AS-1** The acts are recorded in **separately identifiable records, never merged and never substituted for one another**: **OV** (one or more records, covering every gate item), **ER**, **IA-1** and **IA-2** (and IA-3 only if one is ever needed). Before any deployment there are therefore **at least four** records, each with author, date and scope. No record, approval or review stands in for another.
- **AS-2** **Passing a review does not authorise implementation.** A ChatGPT review that approves this specification, finds the evidence sufficient or reports no findings is an ER record. It is not IA-1, IA-2 or IA-3.
- **AS-3** OV complete does not open the gate. The gate opens only on OV for every item plus an ER record that the evidence is sufficient (FC-7).
- **AS-4** An open gate does not authorise anything (FC-10). IA-1 and IA-2 are needed even when the gate is open.
- **AS-5** An IA record must name the act, the specification version it applies to, the scope and the date. It cannot predate that version. The owner may withdraw it at any time. **An instruction to continue, resume, proceed or carry on with the specification work is not an IA record.**
- **AS-6** ER is not called "verification" anywhere in the handover, and OV is not called "independent".
- **AS-7** ChatGPT's approval of the Tier 1 core architecture (DEC-01) is an ER-type approval of a design. It authorises no act.
- **AS-8** Authority over implementation and every consequential external action stays with the owner. The author of this specification (Claude) holds none, and nothing here is a request to be given it.

---

## 2. Architecture and component boundaries

Phone B is a separate service in a separate repository and a separate Render service, connected to the second Claude account's single custom connector (U-04). It keeps only in-process state.

```
Claude (account B) --HTTPS:443 + B's bearer--> [Phone B on Render]
                                                 |  two independent coordinators
        GET <owner-approved Phone A host>/health   GET api.github.com/repos/{fixed}/branches/{fixed}
                                                 v                        v
                                         Phone A (Render)            api.github.com
```

**Proposed modules** (tentative; nothing created)

| Module | Responsibility | I/O |
|---|---|---|
| `src/main.ts` | Boot: validate config and targets, refuse to start on violation, listen, SIGTERM handling (CX-7) | process |
| `src/server.ts` | Node HTTP wrapper: Phone B `/health`, body cap, converts to web `Request`, surfaces client disconnect | inbound |
| `src/index.ts` | Handler: path, auth, Origin check, method gate, body parse, call `era.ts`, MCP transport | none |
| `src/auth.ts` | The only inbound credential comparison (§7.2) | none |
| `src/era.ts` | **New.** Pure function implementing the era decision table V1–V5 (§7.3) | none |
| `src/config.ts` | Validate environment (token, port, host only) | none |
| `src/limits.ts` | **New.** Frozen compiled-in numeric constants, each with an adjacent evidence label (§B.6, LM-01) | none |
| `src/approved-targets.ts` | The owner-approved Phone A host, repository owner, repository name, branch (§5). The only place these values exist | none |
| `src/destinations.ts` | Builds the two URLs from `approved-targets.ts`. Takes no argument | none |
| `src/classify.ts` | Pure functions: ordered classification rules (§4.6) | none |
| `src/coordinator.ts` | Two independent coordinators (§8.3): `HealthCoordinator`, `GithubCoordinator` | none |
| `src/probes.ts` | `probeHealth()`, `probeRepositoryHead()`; called only by the coordinators | outbound |
| `src/safe-fetch.ts` | The only outbound wrapper: GET, no redirect, no credentials, timeout, streamed cap | outbound |
| `src/tools.ts` | Three tools, strict empty input, output shaping | none |
| `src/log.ts` | One structured line per tool call, enums only | stdout |

**Boundary rules**
- Only `safe-fetch.ts` references `fetch`. Only `coordinator.ts` calls `probes.ts`. Only `auth.ts` compares credentials. Only `config.ts` and `main.ts` read `process.env`. Only `era.ts` decides era and protocol-header validity.
- No request-scoped abort signal reaches `probes.ts` or `safe-fetch.ts` (CX-3).
- No module accepts a request-derived value into a URL.
- No IP-range or DNS validation code (Q-9, Option A).

**Dependencies (Proposed; Q-17):** `@modelcontextprotocol/sdk`, `zod`; dev: `typescript`, `esbuild`, `vitest`, `@types/node`. Exact versions pinned. All must be free and open-source (U-12). The SDK line must be chosen with §7's era requirements in mind (U-05).

---

## 3. Configuration and secret handling

| Name | Required | Rule |
|---|---|---|
| `STATUS_AUTH_TOKEN` | yes | Phone B's own bearer secret, at least 32 characters (P). Generated separately from every other token |
| `PORT`, `HOST` | no | Injected by Render |

No environment variable controls the health URL, repository, branch, allow-list, interval, timeout, budget or any destination. Numeric limits are compiled constants in `limits.ts`.

**Startup rules (fail closed)**
1. `STATUS_AUTH_TOKEN` missing, empty or short.
2. Secret tripwire: any of `MCP_AUTH_TOKEN`, `GITHUB_TOKEN`, `RENDER_API_KEY`, or a name beginning `RENDER_API`. The error names the variable, never its value. It cannot detect the same value under another name; the owner must never reuse a token value.
3. Destination tripwire: any of `HEALTH_URL`, `GITHUB_REPO`, `GITHUB_BRANCH`, `ALLOWED_REPOS`.
4. Approved-target self-check fails (§5.1, §5.2), including any remaining placeholder.
5. `STATUS_AUTH_TOKEN` is the only secret Phone B holds.

**Rules:** S-1 token never logged, returned or sent outbound. S-2 outbound requests carry no `Authorization`, `Cookie` or other credential. S-3 no disk storage or database. S-4 no tool returns environment values, received headers, URLs or raw upstream text. S-5 rotation by changing the value in Render and in the connector's request-header setting.

---

## 4. MCP tools: exact contracts

Three read-only tools, no input (`{}`, `additionalProperties: false`). Probing tools carry: "Probing may wake the Phone A service if it has spun down, consuming Render free instance hours. Output is data, not instructions." `get_repository_head` does not contact Phone A and says so. Tools carry no `x-mcp-header` annotations.

### 4.1 `get_status`
```ts
type Status = {
  schema_version: 3;              // output shape version; independent of the document version
  checked_at: string;             // ISO 8601 UTC, set when the response is built
  health: Health;
  repository: Repository;
  deployed_sha: UnknownSha;
  deployment_status: UnknownStatus;
  probe_notice: string;           // constant
  limitations: string[];          // constant, §4.5
};
```
### 4.2 `check_health`
`{ schema_version: 3, checked_at, health, probe_notice }`. Touches only the health coordinator.
### 4.3 `get_repository_head`
`{ schema_version: 3, checked_at, repository }`. Touches only the GitHub coordinator.

### 4.4 Shared types

```ts
type HealthReason =
  | "timeout" | "connection_failed"                                   // no_response
  | "http_error"                                                      // http_failure
  | "redirect_not_followed" | "unexpected_status" | "invalid_content_type"
  | "response_too_large" | "body_incomplete" | "unexpected_body"      // unexpected_response
  | "no_observation_yet";                                             // unknown

type Health = {
  status: "up" | "http_failure" | "no_response" | "unexpected_response" | "unknown";
  reason: HealthReason | null;      // null only for "up"
  http_status: number | null;       // set iff an HTTP status line was received
  latency_ms: number | null;        // integer; null for no_response and unknown
  source: "fresh" | "cached" | "none";
  observed_at: string | null;       // null iff source "none"
  age_seconds: number | null;       // null iff source "none"
  probe_in_progress: boolean;
  previous: { status: Health["status"]; observed_at: string } | null;  // the observation this one replaced
};
```
State meanings (normative): `up`: a response met every rule in §4.6. `http_failure`: an HTTP 4xx/5xx was received. `no_response`: no HTTP status was received (timeout or connection failure); not proof that Phone A is down. `unexpected_response`: a status was received but the response is not the known healthy shape. `unknown`: **no observation exists in this process**; nothing else produces it. The other four are never reported without a real observation behind them.

For health, the latest settled observation is always returned, including a failure. The observation it replaced is reported in `previous`, so a valid earlier `up` is visible rather than silently dropped.

```ts
type RepoReason =
  | "rate_limited" | "rate_limit_reset_pending" | "local_budget_exhausted"
  | "not_found" | "timeout" | "network_error" | "upstream_error"
  | "invalid_response" | "response_too_large" | "redirect_not_followed";

type Repository = {
  status: "known" | "unknown";           // known = a validated SHA is held (possibly stale)
  repo: string;                          // derived from the approved constants
  branch: string;
  sha: string | null;                    // 40 lowercase hex (P rule); null iff status "unknown"
  source: "fresh" | "cached" | "none";   // fresh only if this call's own probe succeeded
  observed_at: string | null;            // when the held SHA was observed
  age_seconds: number | null;            // age of the held SHA, always shown
  latest_attempt: {
    outcome: "succeeded" | "failed" | "blocked" | "none";
    reason: RepoReason | null;           // null for succeeded and none
    attempted_at: string | null;
  };
  probe_in_progress: boolean;
  rate_limit_remaining: number | null;   // only a value that passed RL-1 (§8.5); never echoes raw header text
  rate_limit_reset_epoch: number | null; // only a reset that passed RL-1 and RL-3 (still in the future at receipt); otherwise null
};
type UnknownSha    = { status: "unknown"; sha: null; reason: "not_available_in_tier_1" };
type UnknownStatus = { status: "unknown"; reason: "not_available_in_tier_1" };
```

**Held-SHA rule:** a validated SHA, once observed, is retained for the life of the process and is replaced only by a newer validated SHA. A failed attempt (timeout, rate limit, 5xx, invalid body, API-version rejection) and a blocked attempt (budget, reset pending) never overwrite or remove it. In those cases the tool returns `status: "known"`, `source: "cached"`, the original `observed_at` and `age_seconds`, and `latest_attempt` explains why no refresh happened. If no SHA has ever been validated, `status` is `unknown`, `source` is `none`, `sha` is null. A SHA is never inferred, persisted across restarts, or obtained from any other source. A held SHA may be old; `age_seconds` and a limitation line say so.

**Errors:** upstream failures are data (`isError: false`). `isError: true` only for invalid input (any property supplied) or an internal exception ("Internal error", no detail).

### 4.5 Constant `limitations` (get_status)
1. "Deployed commit is not available in Tier 1."
2. "Deployment status is not available in Tier 1."
3. "A healthy /health response does not show which commit is running."
4. "Repository SHA is the head of the configured branch on GitHub as last observed, not what is deployed."
5. "Probing may wake the Phone A service and consume Render free instance hours."
6. "no_response means nothing answered in time. It does not prove the service is down."
7. "Results marked cached are earlier observations, not new probes. Check observed_at and age_seconds."

Invariant: `deployed_sha` and `deployment_status` are the constant unknown objects regardless of any upstream data.

### 4.6 Classification precedence

Rules are evaluated **in order; the first match decides**. `classify.ts` implements them as pure functions over `{statusLine?, contentType?, declaredLength?, bodyBytes?, bodyOutcome, transportError?}`. Response text and headers are discarded after classification.

**Health probe**
| # | Condition | Result |
|---|---|---|
| H1 | No HTTP status line received before the probe deadline | `no_response` / `timeout` |
| H2 | Transport error (DNS, TCP, TLS, reset) before a status line | `no_response` / `connection_failed` |
| H3 | Status 300–399 | `unexpected_response` / `redirect_not_followed` (body not read, `Location` ignored) |
| H4 | Status 400–599 | `http_failure` / `http_error` (body not read; content type and body are not examined) |
| H5 | Any status other than 200 (e.g. 201, 204, 206, 1xx) | `unexpected_response` / `unexpected_status` |
| H6 | Status 200, media type is not `application/json` (case-insensitive, parameters allowed) | `unexpected_response` / `invalid_content_type` (body not read) |
| H7 | Status 200, declared `Content-Length` above the cap | `unexpected_response` / `response_too_large` (body not read) |
| H8 | Status 200, streamed body exceeds the cap | `unexpected_response` / `response_too_large` (read cancelled) |
| H9 | Status 200, body read fails or the deadline passes before the body completes | `unexpected_response` / `body_incomplete` |
| H10 | Status 200, body is empty, invalid JSON, or valid JSON that is not exactly `{"ok":true}` | `unexpected_response` / `unexpected_body` |
| H11 | Otherwise | `up` |

`http_status` is set for H3–H11 and null for H1, H2. `latency_ms` is set for H3–H11, measured to the point of classification.

**Repository probe**
| # | Condition | Result |
|---|---|---|
| G1 | No status line before the deadline | `timeout` |
| G2 | Transport error before a status line | `network_error` |
| G3 | Status 300–399 | `redirect_not_followed` |
| G4 | Status `429`, **or any status `403`** (GitHub documents that a secondary-limit breach returns 403 or 429, D-02, and a 403 cannot be told apart from one) | `rate_limited`, meaning **"treated as rate limited"**, not proven. A block is set by §8.5 |
| G5 | Status 404 | `not_found` |
| G6 | Any other 400–599 (403 and 429 are G4), **and a rejection of the API-version header (not expected given D-19, but still handled defensively; U-13b)** | `upstream_error`. A `retry-after` header on any non-2xx response still sets a block (§8.5 RL-2b) |
| G7 | Any 2xx other than 200, or any other status | `invalid_response` |
| G8 | Status 200, content type not JSON | `invalid_response` |
| G9 | Status 200, declared length or streamed body above the cap | `response_too_large` |
| G10 | Status 200, body incomplete, not valid JSON, `commit.sha` missing, not a string, or not `^[0-9a-f]{40}$` (a Proposed validation rule; D-01 does not state the length) | `invalid_response` |
| G11 | Otherwise | success: SHA stored |

Rate-limit headers are parsed by the strict rules of §8.5 RL-1, independently of classification: a value that passes is reported, anything else is null and is **never** treated as permission to retry. They are parsed whenever a status line and headers were received, **even if the body is then unreadable, oversize or invalid** (G7–G10): a body failure never discards or reclassifies them (§8.5 RL-3a(3a)). Because every 403 is classed `rate_limited` (G4), a 403 that was a plain permission refusal is also blocked for at least one minute; this is an accepted conservative trade-off (A-07, Q-27).

---

## 5. Destinations and SSRF protection

**Principle:** destinations are compiled-in, owner-approved constants. No tool input, header, environment variable or upstream response influences any URL.

### 5.1 Health destination
- `approved-targets.ts` holds one value, `PHONE_A_HOST`, as a lowercase DNS hostname string with no scheme, port or path. **The owner supplies it in writing (Q-19).** This specification contains a placeholder only. **Supplied on 2026-11-29 (O-19); the value is deliberately not reproduced in this Public document (A-25).**
- The health URL is built as `https://` + `PHONE_A_HOST` + `/health`. Comparison with any other hostname is exact string equality; no wildcard, suffix, prefix or regex on `onrender.com`.
- Self-check at startup: host is non-empty, matches `^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$`, is not an IP literal, is not `localhost`, contains no placeholder marker, and the built URL parses with scheme `https`, no userinfo, no port, no query, no fragment, path `/health`.
- A different host needs a code change and a specification revision.

### 5.2 Repository identity
- `approved-targets.ts` holds three **separate** frozen values: `APPROVED_REPO_OWNER`, `APPROVED_REPO_NAME`, `APPROVED_BRANCH`. There is no combined `owner/repo` string parsed at runtime; the display string is derived by joining the two fields.
- **Owner approval is a precondition of the build, not of the specification.** The file carries a header comment naming the owner's approval message (date and identifier) and the build handover must quote it verbatim. Until the owner has approved all three values in writing, the values stay as placeholders (`__OWNER_APPROVAL_REQUIRED__`) and the startup self-check refuses to start.
- No candidate value is proposed. (Phone A's allow-listed repository is context only, O-02, and is not an approval to monitor it.)
- Each segment must match `^[A-Za-z0-9_.-]{1,100}$` and not be `.` or `..` (closes F-04); the branch must also not contain `..`, and is `encodeURIComponent`-encoded in the path. Method always `GET`. Path `/repos/{owner}/{repo}/branches/{branch}` on constant host `api.github.com`.
- Public accessibility of the approved repository is an **owner confirmation (Q-19)**; **the owner confirmed "public: yes" on 2026-11-29 (O-19; unverified by me)**. If it is not public, GitHub is expected to answer 404 to an unauthenticated request (Derived from D-01; behaviour for private repositories Unverified, U-11) and Tier 1 would report `not_found`. No token will be added to change that.

### 5.3 Outbound handling (`safe-fetch.ts`)
`redirect: "manual"` (a 3xx is classified, never followed or read). Method fixed `GET`, no body, no caller headers, no cookies, no `Authorization`. Streamed reader with a hard byte cap, cancelled on overflow. One `AbortSignal` timeout per call, created inside the probe, **never derived from an inbound request** (CX-3).

### 5.4 Residual hostname/DNS risk (Q-9: Option A, settled)
No DNS or IP validation is added in Tier 1. The residual risks are accepted and recorded:

| Risk | Effect | Handling |
|---|---|---|
| Approved hostname resolves to an internal or wrong address (misconfiguration, DNS compromise) | GET without credentials to an unintended address; only a classification and status code come back | Accepted. No response content is returned |
| Approved hostname later registered by someone else (freed `onrender.com` name; U-11) | Phone B could report `up` for an impostor returning `{"ok":true}`. Integrity risk, not confidentiality | Accepted. Owner practice: do not delete or rename Phone A without revising Phone B |
| TLS interception or CA compromise | Same | Accepted; platform trust store |
| Slow or oversized impostor response | Bounded by timeout and byte cap | Mitigated |

This decision is not reopened.

---

## 6. Outbound request profile

| Property | Health probe | GitHub probe |
|---|---|---|
| Method | `GET` | `GET` |
| Headers | `User-Agent: phone-b-status-readonly`, `Accept: application/json` | same UA, `Accept: application/vnd.github+json`, **`X-GitHub-Api-Version: 2026-03-10`** (DEC-06; support is a relayed documentation finding, D-19; U-13b open) |
| Credentials | none | none |
| Timeout | 70 s (P) | 10 s (P) |
| Body cap | 4 KiB (P) | 256 KiB (P) |
| Redirects / retries | none / none | none / none |

The health probe never sends the GitHub version header. Phone B never sends an authenticated MCP request to Phone A.

---

## 7. Inbound handling: authentication and MCP protocol

### 7.1 Request pipeline (order fixed)
1. Path other than `/mcp` → `404`. (Phone B's own `/health` is outside `/mcp`: open, returns only `{"ok":true}`, never contacts Phone A; Q-12.)
2. **Authentication (§7.2)** for every method and every JSON-RPC message type, before the body is read → `401`.
3. `Origin` header: absent → continue; present and not allowed → `403` (initial allow-list empty; Q-20). Authentication precedes this check.
4. Method other than `POST` → `405` with `Allow: POST`. (GET stream and DELETE sessions are not offered. D-09 permits `405` for both; D-10 requires it.)
4a. **Content-Type (R5-B).** The `Content-Type` header must be present exactly once and its media type, compared case-insensitively, must be `application/json`. Parameters are allowed, but a `charset` parameter, if present, must be `utf-8` (case-insensitive). Anything else (missing, empty, repeated header line, another media type such as `text/plain` or `application/jsonx`, another charset) → `415`, error body recorded by PC-09. The check runs **after** authentication, Origin and the method gate and **before** the body is read, so an unsupported type never reads the body. Strictness is Proposed (U-19).
5. Body over 64 KiB (P) → `413`, enforced on actual bytes (reached only after step 4a passes).
6. Parse the body as JSON once. Not valid JSON, or empty → `400` (error body per the SDK; the exact code is recorded by PC-06, not asserted).
7. **Era selection and protocol validation (§7.3):** `era.ts` returns either an error response or `(era, dispatch)`.
8. MCP transport in the selected era: stateless, JSON responses only, no `text/event-stream`, no `Mcp-Session-Id` minted, returned or required; an incoming `Mcp-Session-Id` or `Last-Event-ID` is ignored and not echoed. Whether the pinned SDK accepts a pre-parsed body is Unverified (U-05); if not, the body is re-supplied unchanged.

### 7.2 Authentication comparison
- `auth.ts` extracts the credential from the single `Authorization` header (R5-C). The **scheme** is the text before the first space; it is matched **case-insensitively** to `bearer`, because HTTP authentication scheme names are case-insensitive (RFC 9110). It must be followed by one or more spaces and then the candidate, taken **verbatim**: the token is case-sensitive and is never case-folded or trimmed beyond the HTTP field-value whitespace already removed by the server. A missing, empty or repeated header, another scheme (`Basic`, `Bearerx`), or no token after the scheme yields an empty candidate; the same comparison below still runs, so success and failure share one code path. The scheme match is a non-secret comparison on the scheme substring only and never touches the token or its digest.
- Both the candidate and the expected token are hashed with SHA-256, producing two 32-byte buffers of equal length, and compared with **`crypto.timingSafeEqual(candidateDigest, expectedDigest)`**. Hashing first removes the length difference that would otherwise make `timingSafeEqual` throw or leak length.
- The result is combined with the scheme-valid flag after the comparison; there is no early return before it.
- No `===`, `!==`, `==`, `startsWith`, `indexOf`, `localeCompare` or regex is used on the token or its digest. A source scan enforces this (AU-04).
- Header size is bounded by the Node HTTP server's header limit; the specification does not rely on token length for safety.
- **Limits of the guarantee:** this is the standard mechanism for constant-time comparison, but no proven timing property is claimed for the whole request path, the JS runtime or the network. No statistical timing test is proposed because such tests are unreliable. Proposed design, untested.
- `node:crypto` is not web-standard, so web-standard Cloudflare portability is dropped; Cloudflare is deferred anyway.

### 7.3 Era selection and protocol-header validation (RV-2)

Two eras are specified separately because D-11 says the era is a property of the server: a modern client does not work against a legacy-only server, while a dual-era client falls back. What Claude's client speaks is Unverified (U-01); O-01 shows only that it worked with Phone A on account A.

#### 7.3.1 The contradictions in v0.3 that this section resolves
1. **Missing header:** v0.3's modern text said a missing `MCP-Protocol-Version` is `400`/`-32020` (D-10: every POST MUST carry it), while test PM-08 said it "may be treated as `2025-03-26`" and attributed that to D-10. D-10's register entry records no such fallback; the fallback comes from the legacy rule in D-09. Resolved by V3c versus V5.
2. **Unsupported version:** legacy text said `400` with no code; modern text said `400`/`-32022`. Resolved: `-32022` with `data.supported` in both eras (V2, V3b, V4c). Using `-32022` for legacy-era requests is Proposed; legacy clients are not documented to depend on the body.
3. **Open-ended era rule:** v0.3 selected the modern era when the header named "`2026-07-28` or later", which sends unknown future versions to modern handling while the supported set is closed. Resolved: exact membership in a closed list (`LV`, `MV`).
4. **`_meta` without a header:** a request with body `_meta` and no header was modern by the era rule but "ambiguous, served as legacy" in PE-03. Resolved: any request carrying the modern version field is modern-shaped (V3); only a request with neither marker is ambiguous (V5).
5. **`initialize` carrying modern markers:** "`_meta` selects modern" and "`initialize` selects legacy" had no precedence. Resolved: `initialize` wins (V2), per D-11.

#### 7.3.2 Definitions (Proposed, from D-09..D-12)
- `LV` = {`2025-03-26`, `2025-06-18`, `2025-11-25`} (legacy). `MV` = {`2026-07-28`} (modern). `S` = `LV` if modern is not adopted, otherwise `LV ∪ MV`. Closed lists; any other string is unknown.
- `M` = the per-request version field in the request's `_meta` (`io.modelcontextprotocol/protocolVersion`). Its location is `params._meta` by MCP convention; **not confirmed for the dated 2026-07-28 revision (U-14)**.
- `H` = the `MCP-Protocol-Version` header. Header names are case-insensitive. Values are compared by exact, case-sensitive string equality after HTTP optional-whitespace trimming. A repeated header line, or a comma-joined value, is "multiple values" (Proposed).
- Error responses are HTTP `400` unless stated, with a JSON-RPC error body. The body `id` echoes the request's `id` when available, otherwise `null` (Proposed).
- A JSON array body is not inspected for `_meta`; its era follows V4/V5 and the outcome is recorded (PL-05).
- **Support commitment (Q-21, retained decision):** the legacy era is **required** (the only behaviour with direct evidence of working with Claude, O-01). The modern era is **conditional on both** (a) a **demonstrated need**, meaning evidence that Claude's client actually sends modern requests or requires them (U-01), and (b) a **pinned SDK line** that provides it without extra risk (D-14; U-05). Neither condition is met today. When modern is not adopted, `MV` handling is replaced by V3a/V4a below.

#### 7.3.3 Decision table (first match decides)

| # | Condition | Result |
|---|---|---|
| V1 | `H` has multiple values | `400` / `-32020` HeaderMismatch |
| V2 | Body method is `initialize` | **Legacy.** If `H` is present: `H ∈ LV` → proceed; `H ∈ MV` → `400` / `-32020`; any other value → `400` / `-32022` with `data.supported = S`. Any modern `_meta` marker in the body is ignored. Then legacy `initialize` handling |
| V3 | `M` present (modern-shaped request) | see V3a–V3g, evaluated in order |
| V3a | Modern not adopted | `400` / `-32022`, `data.supported = LV` |
| V3b | `M ∉ MV` | `400` / `-32022`, `data.supported = S` |
| V3c | `H` absent | `400` / `-32020` |
| V3d | `H ≠ M` | `400` / `-32020` |
| V3e | `Mcp-Method` absent or ≠ body `method` | `400` / `-32020` |
| V3f | Body `method` is `tools/call` and `Mcp-Name` is absent or ≠ `params.name` | `400` / `-32020` |
| V3g | Otherwise | **Modern dispatch.** Methods `server/discover`, `tools/list`, `tools/call`; any other method → `404` / `-32601` |
| V4 | `M` absent and `H` present | see V4a–V4c |
| V4a | `H ∈ MV` | modern adopted → `400` / `-32020` (a modern version header without the request metadata); not adopted → `400` / `-32022`, `data.supported = LV` |
| V4b | `H ∈ LV` | **Legacy dispatch** |
| V4c | Any other `H` | `400` / `-32022`, `data.supported = S` |
| V5 | `M` absent and `H` absent, method not `initialize` | **Legacy dispatch**, version assumed `2025-03-26` (D-09). This includes a bare `tools/list` as Phone A's tests send; the pinned SDK's actual outcome is recorded by PE-03 |

Notes: V1 runs before everything else so a duplicated header can never select an era. In `V3e`/`V3f`, a present `Mcp-Name` on a method other than `tools/call` is tolerated and ignored (the register does not say; Unverified, U-14). The table is **Proposed**; where the pinned SDK behaves differently, the test records the deviation and the specification is revised rather than the test weakened.

#### 7.3.4 Per-era behaviour after dispatch

**Legacy dispatch (D-09)**
- `initialize` (client versions in `LV`) → `200`, `application/json`, no `Mcp-Session-Id`.
- `notifications/initialized` and other notifications → `202`, empty body (SDK behaviour in stateless mode Unverified; PL-02 settles it). **Exception:** `notifications/cancelled` is intercepted by Phone B after authentication and JSON parse and before the SDK, classified unmatchable and ignored under §8.2 CX-5 (R71-3); the notification itself is always answered `202`.
- `tools/list`, `tools/call` → `200`, `application/json`.
- No requirement for `resultType`, `ttlMs`, `cacheScope`, `Mcp-Method` or `Mcp-Name`; their presence is tolerated.

**Modern dispatch (D-10, D-11, D-12, D-13), only if modern support is adopted**
- No `initialize` and no `notifications/initialized`. Each request stands alone.
- `server/discover` is implemented (MUST): returns `supportedVersions` (= `S`), `capabilities` (tools only), `_meta` `serverInfo` (SHOULD), `resultType: "complete"`, `ttlMs`, `cacheScope`. It requires authentication like everything else.
- Every result carries `resultType: "complete"`; `tools/list` also carries `ttlMs` and `cacheScope`; tools are listed in a fixed order (SHOULD).
- No sessions; `Mcp-Session-Id` ignored. No GET stream; `subscriptions/listen` is not offered and is answered as an unknown method. No server-to-client requests (no sampling, elicitation, roots); no `InputRequiredResult` is ever returned.
- Notifications → `202` (the core revision defines no client-to-server notifications over HTTP).
- **Client capabilities in `_meta` (R5-A).** Phone B is tools-only and needs **no** client capability: it never returns `input_required`, never asks for sampling, elicitation or roots, and therefore **never returns `-32021` (MissingRequiredClientCapability)**. Phone B itself does **not** validate the presence or shape of `io.modelcontextprotocol/clientCapabilities`, because the documentation read (D-17) states no such requirement and none is invented. `protocolVersion` is validated as in §7.3.3. `clientInfo` is optional; the SDK rejects a present but malformed value (D-18), and Phone B passes that through unchanged. The pinned SDK's behaviour on a missing or malformed `clientCapabilities` is recorded, not assumed (U-18; PM-13, PM-14).
- **Cancellation (modern):** Phone B does **not** claim that a client disconnect of a JSON response is MCP cancellation (§8.2; U-06, Q-33). A disconnection triggers handler cleanup only. No `notifications/cancelled` is expected over modern HTTP (D-16); one that arrives is answered `202` and has no effect.
- An `initialize` request on a modern-only deployment is answered with an error that names the supported versions (SHOULD, D-11).

**Both eras:** authentication, Origin, method gate, body cap and JSON parse (§7.1 steps 1–6) are era-independent.

---

## 8. Timeouts, disconnection and cancellation, coordinators and limits

### 8.1 Timeouts and the cold-start problem
Inputs: Render wake about 60 s (D-03). Claude's tool-call limit 240 s (D-07), 300 s (D-08, conflicting), possibly 60 s client-side (U-02). All unmeasured.

Proposed (P, untested): health probe 70 s; GitHub probe 10 s; `get_status` watchdog 75 s. 70 s exceeds the documented wake by about 10 s; 75 s lets the two probes finish together. Worst cases are in R-04: about 130 s (`check_health`) and about 135 s (`get_status`), below both documented client limits. If the 60 s client report (U-02) is true, the call would be dropped by the client; under §8.2 the stored result is available to the next call. A timeout is `no_response` (H1), never an HTTP failure. No automatic retries. Alternative: a 25 s health timeout (Q-1). Render's handling of a ~70 s held request is Unverified (U-07).

### 8.2 Disconnection, cleanup, MCP cancellation and probe execution (R6-1; R5-5; RF-5; RV-1; Q-22)

Four different things are kept apart. None is a synonym for another.

| Term | Meaning | Level |
|---|---|---|
| **Transport disconnection** | The response channel of an inbound request becomes unusable before the response is fully delivered, by any means (client closed it, network or proxy failure, reset). Phone B observes only that the channel is gone; by itself it carries no information about client intent | Transport fact |
| **Handler cleanup** | What Phone B itself does for a request that has been disconnected or cancelled: stop waiting on its behalf, write nothing further, release its references. Defined by observable effect, not by a runtime event | Phone B behaviour |
| **MCP cancellation** | The act the protocol defines to abandon a request. **Legacy (D-15):** the client sends `notifications/cancelled` naming the `requestId`; a disconnection is not cancellation (D-09). **Modern (D-16):** the documented signal is closing the **SSE response stream** of the request over Streamable HTTP. **Phone B never opens an SSE stream** (§7.1 step 8: JSON responses only), and neither D-16 nor D-18 says that disconnecting a **JSON** response is a cancellation signal. Modern JSON-response cancellation is therefore **unsupported and unresolved** (U-06, Q-33) | MCP |
| **Coordinator-owned probe execution** | The outbound health or GitHub request, its stored observation, its interval guard and its budget count, owned by a coordinator shared by all callers (Q-18, Q-24). Not request work | Phone B design |

**What this means in each era**
- **Legacy.** A disconnection is handler cleanup only. It is **not** MCP cancellation. An **authenticated** `notifications/cancelled` is **not acted on** (R71-3); an unauthenticated one is rejected by the normal authentication handling (`401`) and has no effect (CX-5, CA-04; R73-1). D-15 lets a receiver ignore a cancellation **only if** the request is unknown, already completed or cannot be cancelled. Phone B is stateless and cannot tell clients apart (CX-10): JSON-RPC ids are unique only per client connection, one shared bearer token serves every caller, the notification arrives as a separate POST, and no session identifier is used. A notification therefore **cannot be reliably tied to the request it names**, and a single process-wide id match is **not** proof that the request belongs to the client that sent the notification. Phone B therefore **classifies every authenticated legacy cancellation notification as unmatchable (uncancellable)** and ignores it (CX-5); the request continues and receives its normal response. That classification is **my reading** of D-15's "cannot be cancelled"; it is **not stated in the documentation**, it means D-15's SHOULD (stop processing, send no response) is not met, and it is flagged for the reviewer (Q-22, U-17, RK-17). Phone B does not claim to implement legacy cancellation.
- **Modern (JSON responses).** Phone B does **not** claim that a disconnection is MCP cancellation. D-16's rule (a client disconnect MUST be treated as cancellation) is written for the SSE response stream, which Phone B does not use, and D-18 (SDK) does not describe disconnect or cancellation handling in stateless or JSON-response mode. A disconnection of a modern JSON response is therefore **transport disconnection plus handler cleanup only**: request-scoped waiting and response work stops and nothing further is written, as in the legacy era, but this is **not asserted to implement or satisfy any MCP cancellation rule**. Whether a modern client treats closing a JSON response as cancellation, and whether D-16 then obliges the server, is **unresolved (U-06)**. No association is kept for modern requests (CX-5m). The specification does **not** change the transport to obtain a documented signal; modern responses over SSE would be a deliberate design change for the owner and reviewer (Q-33).
- **Both eras.** A **disconnection** ends the **request's** work (handler cleanup, CX-1); an authenticated legacy cancellation notification does not (CX-5); an unauthenticated one is rejected `401` with no effect. D-15 (and D-16, for the cancellation it defines) say that receivers SHOULD stop processing the cancelled request, free resources and send no response, and allow ignoring a cancellation for a request that cannot be cancelled (above). Wherever a request's work does stop, the shared probe is not that request's processing: aborting it would break callers who were told a probe is running (Q-18) and would discard a result others need. This reading is **mine, not stated in the documentation**; it rests on SHOULD (not MUST) wording and on the probe being shared (Q-22; unratified as an interpretation).
- **A started probe completes** and stores its observation (or held SHA) in both eras. That separation is permitted by the protocol wording above; if the reviewer reads D-15/D-16 as requiring the probe itself to stop, CX-3 and its tests change (§8.2 rejected alternative).

**Conceptual decision retained (Q-22).** A started probe is never aborted, shortened or discarded by any request-scoped event: a disconnection, an MCP cancellation notification, or both. The decision is unchanged from v0.5; its semantics are corrected above. **The request-ID association proposed in v0.5 to v0.7.1 is withdrawn in v0.7.2** (R71-3; CX-5, CX-10).

**Normative rules (Proposed)**

| ID | Rule |
|---|---|
| CX-1 | **Disconnection (both eras).** When the response channel becomes unusable before the response is fully delivered, the handler performs handler cleanup and logs `client_disconnected`. In **neither** era is a disconnection claimed to be MCP cancellation: in the legacy era it is not (D-09); in the modern era the documented signal is the closing of an SSE stream (D-16), which Phone B does not use, and JSON-response disconnect semantics are unresolved (U-06, Q-33). Handler cleanup is Phone B's own conservative behaviour and does not depend on that answer |
| CX-2 | **Scope.** CX-1 affects only request-scoped work (CX-5 and CX-5m affect no work at all): waiting for a probe the request initiated, composing the response, and the decision to start a probe |
| CX-3 | **Probe ownership.** A probe is owned by its coordinator. It is created with its own timeout (§6) and receives **no signal derived from any inbound request**: no disconnection signal, no abort signal, no cancellation notification. It runs to completion or to its own timeout, then stores its observation (or held SHA), starts that coordinator's interval guard, counts the GitHub budget where applicable, applies any §8.5 block, and clears its in-flight flag in a `finally` block |
| CX-4 | **Probe not yet started.** The handler checks, in the same synchronous step as the in-flight check and the guard checks (§8.3), whether its request has been disconnected (CX-1). If so, no probe starts, nothing is counted and no guard starts |
| CX-5 | **Legacy cancellation: unmatchable, ignored (R71-3).** Phone B has no reliable client identity (CX-10) and keeps **no** map from JSON-RPC ids to requests and **no** per-request abort handle for cancellation. An authenticated `notifications/cancelled` (any `params.requestId`, of any type, whether or not it equals the id of an in-flight request) is **classified unmatchable (uncancellable)** and **ignored** (D-15 MAY, read as in §8.2): the notification is answered `202`, `cancel_ignored_unmatchable` is logged, and **no request's waiting, response or probe is changed in any way**; the named request, if any, continues and receives its normal response. **A single process-wide id match is never treated as proof of client identity and never cancels anything.** A malformed notification, a non-string/number `requestId`, or one naming `initialize` (which MUST NOT be cancelled) is ignored the same way. Client identity is used **only if it can be reliably established**; Tier 1 has no mechanism that establishes it (stateless; one shared bearer token; no session identifier; separate POSTs; forwarded-address headers untrusted), so **none is used**. Adding one (for example a protocol session identifier) would be a design change needing a specification revision and the reviewer's approval, not an implementation choice. Log enum: `cancel_ignored_unmatchable` |
| CX-5m | **Modern JSON-response cancellation: unsupported and unresolved.** No association and no `notifications/cancelled` handling for modern requests; a stray one is answered `202` with no effect (D-16: servers are not expected to receive one). Phone B makes **no** claim to implement MCP cancellation for modern requests (U-06, Q-33) |
| CX-6 | **Waiting caller disconnects.** The initiating caller's probe is unaffected; the result is stored and readable by the next call as `cached`. Other callers' behaviour is unchanged (Q-18, Q-24) |
| CX-7 | **Process shutdown.** On SIGTERM, Phone B stops accepting connections, aborts in-flight probes, stores nothing from them, and exits. This is the only path that aborts a probe other than its own timeout |
| CX-8 | **No retry, no crash.** No automatic retry after a timeout, disconnection or cancellation. None of them produces an unhandled rejection or stops the server |
| CX-9 | **Races.** A cancellation notification that arrives at any time, including after the response was completed or after the probe finished but before the response was written, is handled gracefully (D-15): it is ignored (CX-5), nothing crashes, and no probe is affected |
| CX-10 | **Why no association (stated, not hidden).** JSON-RPC ids are unique only per client connection and Phone B cannot tell clients apart. Example: Client A's request `1` has completed and a delayed notification for `1` arrives while Client B has an active request `1`; a process-wide lookup would find exactly one match and cancel Client B's request, which that notification never referred to. That outcome is unsafe and is **not accepted as expected behaviour**; it is avoided by ignoring every authenticated legacy cancellation notification (CX-5). **Cost of ignoring, stated:** a client that cancels a legacy `tools/call` still waits for that request's normal response, bounded by the watchdog and timeouts (§8.1) and the probe's own timeout; the probe was never abortable by a request-scoped event (CX-3), so nothing else is lost. D-15's SHOULD is therefore **not** met for any cancelled request; this rests on the MAY for requests that cannot be cancelled, which is a reading and not a documented statement (Q-22, U-17, RK-17) |
| CX-11 | **No cross-client effect (R71-3).** No notification, request or disconnection from one caller may stop, shorten, suppress or alter the waiting, the response or the probe of another caller's request. Cross-client cancellation is not normal behaviour and is tested for absence (CA-24, CA-25) |

**SDK dependence.** Phone B intercepts `notifications/cancelled` after authentication and JSON parse and before the SDK, answers `202` itself and does not pass it on, so the SDK cannot act on it either (CA-20). Because nothing is cancelled, Phone B no longer depends on the SDK's ability to end a response without a JSON-RPC message (U-17(b) is moot). For the modern era D-18's silence means **no SDK behaviour is assumed**.

**Alternative considered and rejected (abort the probe when its initiating request is disconnected or cancelled).** Rejected for four reasons. (1) Under Q-18 other callers may hold `probe_in_progress: true` pointing at that probe. (2) The request to Phone A has already been sent, so aborting does not undo a wake. (3) Discarding the result invites an immediate repeat probe and a second wake cost. (4) The documentation requires only that the receiver SHOULD stop the *request's* processing.


### 8.3 Coordinators and separate interval guards (RV-4; Q-18; Q-24)

There are **two independent coordinators**, constructed once per process: `HealthCoordinator` for Phone A's `/health` and `GithubCoordinator` for the GitHub branch request. Constants come from `limits.ts` and may be injected through constructor parameters in tests only (never environment).

| State (memory only) | HealthCoordinator | GithubCoordinator |
|---|---|---|
| In-flight flag | own | own |
| Guard constant | `HEALTH_MIN_INTERVAL` = 10 s (P) | `GITHUB_MIN_INTERVAL` = 10 s (P) |
| Last settled time (monotonic clock) | own | own |
| Held result | `last`, `previous` | `held` SHA record, `lastAttempt` |
| Budget and rate-limit block | none | `callTimestamps` (30 per rolling hour (P)), `rateLimitBlockUntil` (monotonic deadline, §8.5), consecutive-event run count `n` (RL-3a), terminal-stop flag |

**Health `read()` steps 1–3 run synchronously, with no `await` between the checks and setting `inflight`, so two callers cannot both start a probe:**
| Step | Condition | Behaviour |
|---|---|---|
| H-1 | `inflight` set | Return immediately: `last` as `cached`, or `unknown` / `no_observation_yet` if none; `probe_in_progress: true`. No wait, no new probe (Q-18) |
| H-2 | Less than `HEALTH_MIN_INTERVAL` since the last settled attempt | Return `last` as `cached`, `probe_in_progress: false` |
| H-3 | Otherwise | If this request has been disconnected, stop (CX-4). Else set `inflight`, start the probe, **the initiating caller awaits it (Q-24)**, classify (§4.6), store, clear `inflight` in `finally`, return it as `fresh` |

**GitHub `read()` steps 1–4, synchronous in the same way:**
| Step | Condition | Behaviour |
|---|---|---|
| G-1 | `inflight` set | Return immediately: `held` as `cached` (status `known`) or `unknown` / `none`; `probe_in_progress: true`. No wait, no new probe |
| G-2 | Less than `GITHUB_MIN_INTERVAL` since the last settled GitHub attempt | Return `held` as `cached`, `probe_in_progress: false` |
| G-3 | 30 real calls in the rolling hour (P), **or a rate-limit block is in effect (§8.5: `rateLimitBlockUntil` is in the future) or terminal stop is in effect (§8.5 RL-12a)** | **Blocked.** Return `held` as `cached` if one exists, with `latest_attempt: {outcome:"blocked", reason:"local_budget_exhausted"` or `"rate_limit_reset_pending"}`; otherwise `unknown` with the same `latest_attempt`. No call is made, nothing is counted, **no guard starts**. The held SHA is never discarded. The caller does not wait for the block to end |
| G-4 | Otherwise | If this request has been disconnected, stop (CX-4). Else set `inflight`, count the call, start the probe, **the initiating caller awaits it (Q-24)**, classify, store per the held-SHA rule, clear `inflight` in `finally` |

**Guard semantics.** A guard starts when an attempt *settles*, whatever its outcome (a success, a failure, or a timeout). A blocked attempt does not start it. Time is measured with a monotonic clock, so wall-clock changes cannot shorten or extend a guard (GD-07). The guard never invents a status: it needs an existing settled attempt, so a guard hit with no previous result cannot occur.

**Cross-coupling rules (normative)**
- XC-1 No shared guard timestamp, in-flight flag, counter or constant between the two coordinators.
- XC-2 The health guard, health in-flight state and health outcomes never influence a GitHub decision, and the reverse.
- XC-3 `check_health` calls only `HealthCoordinator`; `get_repository_head` calls only `GithubCoordinator`; `get_status` calls both, each deciding independently, so one fact may be `fresh` while the other is `cached`.
- XC-4 Health probes never count against the GitHub budget; blocked GitHub attempts never touch the health guard.
- XC-5 Each guard lives inside its coordinator; no tool bypasses it.
- XC-6 Each interval is separately adjustable by a code change and specification revision, not by environment (Q-4).

**Initiating caller waits (Q-24, settled).** The caller whose request starts a probe waits for that probe, bounded by the probe's own timeout. A caller arriving during a probe, or inside a guard, never waits (Q-18). For `get_status`, both coordinators are consulted in the same synchronous turn and the probes it initiated run in parallel; the response is built when they settle or at the 75 s watchdog. If the watchdog fires first, each unfinished fact is returned in its Q-18 form (cached or unknown, `probe_in_progress: true`), the response is sent, and the probe **continues** to its own timeout (CX-3). This removes v0.3's §8.3 clarification labelled "C-1" (distinct from the cost risk C-1 in §9.3).

**GitHub budget: what it is and is not.** The 30-per-hour counter is process-local and resets on restart, so it can undercount real use. GitHub's unauthenticated limit is 60 per hour per originating IP (D-02), possibly shared with other Render tenants (U-10). The counter limits accidental repeats from this process only and **does not guarantee availability**. **No GitHub token will be added to overcome limits.** With a held SHA the user still gets that SHA with its age; without one, `unknown` with a reason.

**Properties:** at most one health probe and one GitHub call in flight process-wide; stored failures (including `no_response`) count as observations for the guard; a failure does not remove a held GitHub SHA; after a restart all state is empty and `unknown` is possible again. **On-demand only:** no timers, background tasks or self-initiated outbound calls.

### 8.4 Errors and logging
Only enums, status codes, integer latencies, ages and rate-limit numbers that passed §8.5 RL-1 leave the service. One structured stdout line per tool call (timestamp, tool, per-fact status/reason/source enums, latency, counter, and a delivery enum `delivered` or `client_disconnected`; a cancellation enum per CX-5; never "cancelled" for a mere disconnection in the legacy era). No tokens, headers, URLs, bodies or upstream text.

### 8.5 GitHub rate-limit handling: conservative and bounded, with stated limits (R6-3; R5-1; RF-1)

**Principle (what Phone B is required to do, case by case; RL-3 and the decision table govern).** Within one process lifetime Phone B makes **no GitHub request during a block** and has **no automatic retry** (§8.3). Whether a response blocks, and for how long, depends on the response:
1. **A wait GitHub states** (`retry-after`, or `x-ratelimit-reset` when remaining is `0`) is honoured **in full** and is never clamped, capped or doubled.
2. **A 403/429 with `retry-after` absent and a valid positive remaining count** (case C7) gets the documented minimum of one minute, doubling on consecutive events (RL-3a). `x-ratelimit-reset` is **not applicable** when remaining is positive: whether it is absent, invalid, expired or valid, it never triggers the fallback and never shortens, replaces or suppresses the one-minute minimum (the reset applies only when remaining is `0`).
3. **The conservative fallback (3,600 s, doubling) applies only in these cases** (RL-3: C2, C4, C6, C8): (i) remaining is valid `0` and the reset is not valid (absent, invalid or expired), with `retry-after` absent (C6; on a 2xx whatever `retry-after` says) or, on a non-2xx, valid (C2: max(`A`, fallback)); (ii) on a non-2xx, `retry-after` is present but invalid (C4); (iii) a 403/429 with `retry-after` absent and remaining absent or invalid (C8). Missing, malformed or expired information **outside these cases does not trigger it**; in particular a missing, invalid or expired reset beside a valid positive remaining count does not.
4. **A response that is not a rate-limit event** (RL-2: for example a plain `404` or `500` without `retry-after`, or a 2xx with remaining absent, invalid or positive) causes **no block**; only the 10 s interval guard and the 30-per-hour budget apply. A received non-event response also **breaks the run** of consecutive events (RL-3a), **even if its body is then unreadable** (RL-3a(3a)); a failure **before any response metadata arrives** (a transport failure) does not.
5. **After `RL_TERMINAL_EVENTS` (6) consecutive events** Phone B makes **no further GitHub request for the rest of the process lifetime** (RL-12a, terminal stop).

**This is bounded, conservative handling, not a guarantee** that GitHub is never contacted while a limit is in force: state is process-local and lost on restart or spin-down (RL-10, Q-31). "Retry" means any later request by `GithubCoordinator`, which can only arise from a later on-demand call. The local 30-per-hour budget and the interval guard still apply. Unchanged constraints: no GitHub token, no scheduler, no new outbound destination, no increase of the 30-per-hour budget.

**What GitHub documents (D-02).** A secondary-limit breach returns **403 or 429**. If `retry-after` is present, wait that many seconds. If `x-ratelimit-remaining` is `0`, wait until the `x-ratelimit-reset` epoch. **Otherwise wait at least one minute**, back off exponentially on repeated failures, and note that continuing while limited may get an integration banned.

**Inputs.** `x-ratelimit-remaining` (RL-rem), `x-ratelimit-reset` (UTC epoch seconds, RL-reset), `retry-after` (RL-after). All untrusted, all discarded after parsing.

**RL-1 Strict parsing.** Each header is **absent**, **valid** or **invalid**.
- A rate-limit integer is valid only if the header appears exactly once and its value (after HTTP optional-whitespace trimming) is 1–10 ASCII digits `0-9` and nothing else. A sign, decimal point, exponent, hexadecimal, internal space, non-ASCII digit, comma list, repeated header line or empty value is **invalid**.
- `retry-after` is accepted **only** as delta-seconds and must be **at least 1**; `0` and the HTTP-date form are **invalid** (a limit event cannot justify an immediate retry, and a date would depend on clock agreement).
- RL-reset is converted once, at receipt: `delta = reset_epoch − wall_clock_now`. `delta ≤ 0` is **expired** and counts as invalid.
- **No clamp.** A valid value is honoured in full, however large. (v0.5's 86,400 s clamp is removed because it could shorten a legitimate wait.) Ten digits bound the value to a finite number.

**RL-2 Rate-limit events.** A response is an event if:
- (a) status `403` or `429` (all of them: D-02);
- (b) **any** non-2xx status that carries a `retry-after` header (valid or invalid), including `404`;
- (c) a 2xx status with RL-rem valid and `0`.

**Not events:** a non-2xx status other than 403/429 **without** a `retry-after` header (for example a plain `404` or `500`); a 2xx with RL-rem absent, invalid or positive. A `retry-after` on a 2xx is ignored. (This replaces v0.5's inconsistent "404 is never an event" with the single rule: a 404 is an event only if it carries `retry-after`.)

**RL-3 Block duration (R71-1, R72-1).** Let `A` = the valid `retry-after` seconds; `T` = the valid reset delta, which exists **only when RL-rem is valid `0`** (when RL-rem is positive, absent or invalid, a reset header, valid or not, is **not applicable**: it never replaces, shortens, suppresses or triggers anything); `M_n` = `min(RL_MIN_BLOCK × 2^(n−1), RL_ESCALATION_CAP)` with `RL_MIN_BLOCK` = 60 s; `F_n` = `min(RL_FALLBACK_BLOCK × 2^(n−1), RL_ESCALATION_CAP)` with `RL_FALLBACK_BLOCK` = 3,600 s; and `n` = the run count of consecutive events including this one (RL-3a). **`retry-after` is considered only on a non-2xx response. On every 2xx response it is ignored (treated as absent, RL-2), whether it is absent, valid or invalid, so a 2xx response is never in C1..C4.** A response that is a rate-limit event (RL-2) falls into **exactly one** of these cases:

| Case | `retry-after` | RL-rem | Reset | Status | Duration |
|---|---|---|---|---|---|
| **C1** | valid | valid `0` | valid | **non-2xx only** (any status) | max(`A`, `T`) |
| **C2** | valid | valid `0` | absent, invalid or expired | **non-2xx only** (any status) | max(`A`, `F_n`) |
| **C3** | valid | positive, absent or invalid | not applicable | **non-2xx only** (any status) | `A` |
| **C4** | present but invalid | any | `T` counts only if RL-rem is valid `0` and the reset is valid | **non-2xx only** (any status) | max(`F_n`, `T` if it exists) |
| **C5** | absent on a 403/429; **or any value on a 2xx (ignored)** | valid `0` | valid | 403/429, **or any 2xx** | `T` |
| **C6** | absent on a 403/429; **or any value on a 2xx (ignored)** | valid `0` | absent, invalid or expired | 403/429, **or any 2xx** | `F_n` |
| **C7** | absent | valid positive | not applicable: absent, invalid, expired **or valid** | 403/429 only (non-2xx) | `M_n` |
| **C8** | absent | absent or invalid | not applicable | 403/429 only (non-2xx) | `F_n` |

**Applicability and exclusivity (R72-2 and R72-1).** The cases are separated first by response class. **C1..C4 apply only to a non-2xx response** that is an event under RL-2: a 403/429, or another non-2xx status carrying `retry-after`, whose `retry-after` is valid (C1..C3) or present but invalid (C4). **A 2xx response is an event only when remaining is valid `0` (RL-2(c)) and is then C5 (reset valid) or C6 (reset absent, invalid or expired), whether `retry-after` is absent, valid or invalid.** A 2xx with remaining positive, absent or invalid is not an event (`n = 0`). C7 and C8 apply only to a 403/429 with `retry-after` absent. A non-2xx status other than 403/429 without `retry-after` is not an event, whatever its remaining count. Within the response class, `retry-after` state, remaining and reset state select exactly one case; no response falls in two cases (test RL-29).

**When the one-minute minimum applies.** In **exactly one** case, C7: status 403/429, `retry-after` absent and remaining a valid positive count. The reset header does not change it and its absence, invalidity or expiry never moves the block to the fallback.

**When the fallback applies.** In **exactly four** cases (C2 and C4 on a non-2xx response only; C6 and C8 as stated): C2 (remaining `0`, reset not valid, valid `retry-after`: the documented reset wait cannot be established, so max(`A`, `F_n`)), C4 (`retry-after` present but invalid), C6 (remaining `0`, reset not valid, no `retry-after`) and C8 (403/429, no `retry-after`, remaining absent or invalid). In no other case.

**Stated waits** (`A`, `T`) are **never clamped, capped or doubled**; only `M_n` and `F_n` double. This table restates the v0.7.1 components 1–3 as mutually exclusive rows and **changes no duration**; where the v0.7.1 wording of Principle item 3, AC-30 or the §B.6 row was broader than this table, the table governs. v0.7.3 (R72-1) states the response class to which each case applies and changes no duration.

`RL_ESCALATION_CAP` (86,400 s) limits only Phone B's **own** components `M_n` and `F_n`; with `RL_TERMINAL_EVENTS` = 6 it is **unreachable** (the largest own block is 57,600 s) and is kept as a defensive bound. The deadline is `rateLimitBlockUntil = monotonic_now + duration`.

**RL-3a Consecutive-event counter `n` (R71-2; Proposed, Q-35).** `n` counts an **unbroken run of rate-limit events (RL-2)**, in the order of **responses received from GitHub**. It is not a count of events within a time window. Exactly:
1. *Increment.* A response that is a rate-limit event sets `n = n + 1` before its duration is computed. The first event of a run has `n = 1`.
2. *Reset to 0.* A response is **received** once its status line and headers have arrived, whatever then happens to its body. **Every received HTTP response that is not a rate-limit event breaks the run and sets `n = 0`**, including one whose body is later unreadable (item 3a): a 2xx that is not an event (remaining absent, invalid or positive), **and any non-2xx response that is not an event**, that is, a plain `404`, `500`, `502`, `503` or any status other than 403/429 that carries **no** `retry-after` header. A non-2xx **with** a `retry-after` header, valid or invalid, **is** an event (RL-2(b)) and increments `n`.
3. *Failure before any response metadata (transport failure; R72-2).* When **no status line and headers are received** (DNS failure, connection refused or reset before the status line, TLS error, or the probe deadline passing before the status line; G1, G2), **no HTTP response exists** and there is no rate-limit information. The outcome is **neither an event nor a response**: `n` is unchanged, no block starts, an existing block is neither shortened nor extended, the run is not broken and the held SHA is unaffected. The attempt counts toward the 30-per-hour budget (a request was made) and its settle time starts the 10 s interval guard (§8.3), as for any attempt. A transport failure carries no information about GitHub's rate-limit state, and treating it as a break would let a network fault shorten the escalation. This is Phone B's conservative choice, Proposed (Q-35).
3a. *Failure after response metadata (body failure; R72-2).* HTTP delivers the status line and headers before the body. When they **have been received** but the body cannot be read or parsed (read error or reset after the headers, incomplete body, probe deadline passing during the body, a body above the cap, invalid JSON, a wrong content type, a missing or invalid `commit.sha`; G7..G10), **a received HTTP response exists and its rate-limit information is not discarded**. Its status and headers are processed under RL-1..RL-3 exactly as for any response, using the status and headers only: if it is an event (for example a 2xx with remaining valid `0`: C5 or C6, whatever `retry-after` says), `n` is incremented and the block is set from the headers, **even though the body failed**; if it is not an event, it is a received non-event response and sets `n = 0` (item 2). The body failure changes only (i) the reported classification (`invalid_response` or `response_too_large`, G7..G10; a deadline during the body is `invalid_response`, not `timeout`), (ii) SHA storage: **no SHA is stored and the held SHA is retained** (§4.4), and (iii) nothing else: it never removes, shortens or suppresses a block. The call is counted and the guard starts as in item 3. A non-2xx response (G3..G6) has no body read at all, so it has no body-failure path: its headers are processed directly. A header that is itself malformed is invalid under RL-1; it is not a transport failure.
4. *No request, no change.* A call that makes no request (block in force, terminal stop, interval guard, budget, in-flight, RL-5) leaves `n` unchanged.
5. *Terminal stop.* After the 6th consecutive event `n` stays 6 and nothing resets it, because no further request is made (RL-12a); only a process restart clears it (RL-10(e)).
6. *Consequence, stated.* Two events separated by **any** received non-event response are **not** consecutive. A 403, then an ordinary 404 without `retry-after`, then a 403 give `n` = 1, 0, 1 and the second block is `M_1` or `F_1`, **not** the doubled value (test RL-26). Because a non-event response breaks the run, an alternation of events and non-event responses never reaches the terminal stop; each event still blocks, and the 10 s guard and the 30-per-hour budget still apply (RK-19, Q-35).

**Why 3,600 s, honestly.** A literally fail-closed design would block for ever. That would make Phone B useless and cannot be justified by any document. The fallback is a **Proposed, bounded, conservative choice**: sixty times the documented minimum, doubling on consecutive events, and ending in a terminal stop after 6 events (RL-12a). It is not documented as a safe wait (Q-27).

**RL-4 One-way.** A new event only extends: `rateLimitBlockUntil = max(existing, new)`.

**RL-5 While blocked.** §8.3 G-3: no request, nothing counted, no guard started, the held SHA returned with `latest_attempt` blocked / `rate_limit_reset_pending`. No waiting, sleeping, scheduling or polling.

**RL-6 Expiry is not evidence.** When the block ends, the next call may make **one ordinary attempt** under G-4. Expiry does not prove capacity and does not clear the 30-per-hour counter. A further event starts a new, escalated block or, at `RL_TERMINAL_EVENTS` consecutive events, terminal stop (RL-12a). Expiry never ends a terminal stop.

**RL-7 Output hygiene (no schema change).** Blocks are reported as `rate_limit_reset_pending`; the triggering attempt as `rate_limited`. `rate_limit_remaining` and `rate_limit_reset_epoch` carry only RL-1-valid values (the reset only if still in the future at receipt), else `null`. These values come from the headers of any received response, **including one whose body then failed** (RL-3a(3a)); a failure before any response metadata supplies none. Raw header text is never output or logged.

**RL-8 No circumvention.** No token, alternative endpoint or address, header trick or "check" request.

**RL-9 Clock.** The wall clock is read once, at receipt, to convert an epoch. Afterwards only the monotonic clock is used (GD-07). A wrong but plausible clock yields a wrong duration that cannot be detected (U-16).

**RL-10 Limits, stated plainly (process-local state).**
- (a) All block state (deadline, doubling count) is in memory. A restart, crash, redeploy or Render free-tier idle spin-down (§9, U-08) clears it **together with the held SHA**.
- (b) Phone B can therefore guarantee only that **within one process lifetime** it makes no request during a block. It cannot guarantee that GitHub is not contacted while a limit is in force.
- (c) Render's egress address is shared (U-10); limits may arise from other traffic, and Phone B learns of them only from a response.
- (d) After a cold start there is no held SHA, so the only way to answer is to make one request. A design that refused to would never serve a repository fact. Persisting the block would need storage that Tier 1 does not include.
- (e) The consecutive-event count and the terminal-stop flag (RL-12a) are process-local too; a restart clears them. **No cross-restart protection is claimed.**
- Whether this residual is acceptable is for the reviewer and owner (Q-31, which stays open).

**RL-11 Health unaffected.** A GitHub block never touches the health coordinator or its guard (XC-2, XC-4).

**RL-12 Classification vs block.** G3..G6 (§4.6) decide the reported reason; this section decides the block. A G3..G6 response (including a 404, G5, or a 3xx, G3) carrying `retry-after` is still blocked by RL-2(b); its classification does not change.

**RL-12a Terminal stop (R6-3).** D-02 says to stop with an error after a set number of attempts and warns that continuing while limited may get an integration banned. Phone B therefore has a terminal state. On the **6th consecutive** rate-limit event (`n` = `RL_TERMINAL_EVENTS`, Proposed; Q-27) no block duration is computed: `GithubCoordinator` enters **terminal stop** and makes **no further GitHub request for the remainder of the process lifetime**, whatever time passes and whatever the 24-hour cap would have said. Terminal stop is **not** cleared by time, by RL-6 expiry or by a later call; it is cleared only by process restart, which also clears all other state (RL-10). The block sequence before it is 3,600 / 7,200 / 14,400 / 28,800 / 57,600 s on the fallback path and 60 / 120 / 240 / 480 / 960 s on the one-minute path. The held SHA, if any, is still returned as `cached`. Reporting uses the existing reason `rate_limit_reset_pending` with `rate_limit_reset_epoch: null` and `latest_attempt.outcome: "blocked"`; the name is imprecise because no reset is expected, and whether to add a distinct reason value (a schema change) is open (Q-34). **Limits:** Render's idle spin-down normally restarts the process (U-08), so terminal stop bounds behaviour within one process lifetime only and gives **no cross-restart protection** (RL-10, Q-31). Whether the policy and its reporting are acceptable is for the owner and reviewer (Q-34).

**Decision summary (informative; RL-3 and RL-3a govern)**

| Response | Case | Classification | Block | Counter `n` |
|---|---|---|---|---|
| 429 or 403, `retry-after` valid, remaining not `0` (positive, absent or invalid) | C3 | `rate_limited` | `A` (a valid stated wait is honoured as stated: no one-minute floor, no doubling) | +1 |
| 429 or 403, `retry-after` valid, remaining valid `0`, reset valid | C1 | `rate_limited` | max(`A`, `T`) | +1 |
| 429 or 403, `retry-after` valid, remaining valid `0`, reset absent, invalid or expired | C2 | `rate_limited` | max(`A`, fallback), because the documented reset wait cannot be established | +1 |
| 429 or 403, no `retry-after`, remaining valid `0`, reset valid | C5 | `rate_limited` | `T` | +1 |
| 429 or 403, no `retry-after`, remaining valid `0`, reset absent, invalid or expired | C6 | `rate_limited` | Fallback (3,600 s, doubling) | +1 |
| 429 or 403, no `retry-after`, remaining valid positive, reset absent, invalid, expired **or valid** | C7 | `rate_limited` | One minute (60 s), doubling per consecutive event; **the reset is not applicable when remaining is positive and neither changes this nor triggers the fallback** (R7-1, R71-1) | +1 |
| 429 or 403, no `retry-after`, remaining absent or invalid | C8 | `rate_limited` | Fallback | +1 |
| 429 or 403, `retry-after` present but invalid | C4 | `rate_limited` | max(fallback, `T` if remaining is valid `0` and the reset is valid) | +1 |
| Other non-2xx (incl. 404) with valid `retry-after` | C1..C3 by remaining and reset | By status | As C1, C2 or C3 (`A`, or max with the reset or fallback when remaining is valid `0`) | +1 |
| Other non-2xx (incl. 404) with invalid `retry-after` | C4 | By status | Fallback (max with `T` if it exists) | +1 |
| Other non-2xx (incl. 404, 500) without `retry-after` | not an event | By status | None | **reset to 0** |
| 2xx (`retry-after` absent, valid or invalid: ignored), remaining valid `0`, reset valid | C5 | Success; SHA stored (if the body is valid, else G8..G10 below) | `T` | +1 |
| 2xx (`retry-after` absent, valid or invalid: ignored), remaining valid `0`, reset absent, invalid or expired | C6 | Success; SHA stored (if the body is valid, else G8..G10 below) | Fallback | +1 |
| 2xx (`retry-after` ignored), remaining absent, invalid or positive | not an event | Success | None | **reset to 0** |
| Failure **before any response metadata** (no status line and headers: G1, G2) | not an event, not a response | `timeout` or `network_error`; held SHA kept | None; an existing block is unchanged | **unchanged** (RL-3a(3)) |
| Status line and headers received, **then the body fails** (read error, incomplete, deadline during body, oversize, invalid JSON, wrong content type, bad `commit.sha`: G7..G10) | by RL-3 on the status and headers only: C5 or C6 if remaining is valid `0` (a 2xx; `retry-after` ignored), otherwise not an event | `invalid_response` or `response_too_large`; **no SHA stored, held SHA kept** | As C5 or C6 if it is an event; otherwise none | +1 if an event, else **reset to 0** (RL-3a(3a)) |
| Any rate-limit event that is the 6th consecutive | as above | As above | **Terminal stop** (RL-12a), no duration | stays 6 |

---


## 9. Hosting and cost under the $0.00 restriction (RV-3; RF-2, RF-3, RF-6)

I did not inspect or change any billing setting and I assume nothing about the owner's account. Statements below separate what Render documents from what only the owner can verify. A provider's advertised free tier is not treated as proof of zero cost.

### 9.1 What is documented (D-03, D-04, D-05; carried forward)
| Topic | Documented behaviour |
|---|---|
| Free-tier allowances | 750 Free instance hours per workspace per calendar month (resets monthly, no rollover); Hobby plan fee "Free", 500 build pipeline minutes/month and 5 GB outbound bandwidth included |
| Shared instance-hour consumption | The 750 hours are per **workspace**, so Phone A, Phone B and any other Free web service in the same workspace draw from one pool |
| Spin-down and wake | Spins down after 15 min without inbound traffic; spun-down services consume no hours; spins up on the next HTTP request in about a minute |
| Bandwidth | Free web services count against included outbound bandwidth; overage is $0.15/GB over the public internet |
| Build minutes | Free web services count against included build pipeline minutes |
| When allowances are exhausted | **Instance hours:** all Free web services in the workspace are suspended until next month (no charge described). **Bandwidth:** payment method present → Render bills a supplementary amount; none → Free services suspended (D-03) or spun down (D-05) for the rest of the month. **Build minutes:** payment method present and below spend limit → billed; none or at limit → new builds disabled, existing services continue |
| Payment method and supplementary charges | A payment method on the workspace is the documented condition under which bandwidth and build-minute overage is **billed**. Instance-hour exhaustion is documented as suspension |
| Suspension of free services | Beyond exhaustion, Render may suspend a Free service with uncommonly high public-internet traffic, may restart a Free service at any time, and says restoring a traffic-suspended service requires a paid plan |

### 9.2 What I cannot establish (Unverified)
- Which plan and workspace the owner's Phone A is in, and whether Phone B would share it (U-09).
- **Whether any payment method is registered** on the account or workspace. If one is, overage on bandwidth or build minutes could be billed under D-03/D-05, and the $0.00 limit would not be reliably guaranteed.
- Whether any spend limit exists, and whether it covers bandwidth (D-04/D-05 are silent).
- Current usage of hours, bandwidth and build minutes.
- Whether Render health checks or external traffic keep a service awake (U-08), how Render handles a ~70 s held request (U-07), and whether spin-up time counts as hours (U-15).
- Whether auto-deploy is on (each deploy consumes build minutes).
- The exact build-minute cost of Phone B's Docker image (not measured).

### 9.3 Risk register for $0.00
| ID | Risk | Direction | Mitigation in this specification | Residual |
|---|---|---|---|---|
| C-1 | Payment method on the workspace turns bandwidth or build overage into a charge | Cost | None possible in software. Gate items V-2, V-3, each needing EC-A evidence (§9.4.1, §9.4.2) | **Unresolved. Keeps the gate closed** |
| C-2 | Pooled hours exhausted (Phone A + Phone B), suspending all Free services including Phone A | Availability | On-demand only; no polling; no keep-alive; disclosure | Any caller using Phone A more often than every 15 minutes keeps it awake (R-03). The owner must watch usage (V-5) |
| C-3 | Phone B's own health check or other traffic keeps Phone B awake around the clock (U-08), using about 720–744 hours (R-01) | Availability | Owner decides whether to configure a Render health-check path (Q-7, Q-12) after verifying behaviour | Unverified |
| C-4 | Build minutes consumed by repeated deploys | Cost if a payment method exists; blocked builds otherwise | Owner decides auto-deploy (V-4); no CI added | Unverified |
| C-5 | Bandwidth | Cost if a payment method exists | Small outputs (R-05); shared 5 GB workspace pool | Unverified |
| C-6 | Free service suspended for abnormal traffic | Availability | Two small GETs per probe, interval-guarded | Low; unmeasured |
| C-7 | Paid dependency or tool | Cost | Only free open-source packages; licences verified at build (U-12, AC-21) | Open until build |
| C-8 | Second Claude account not Free, or connector not available on it | Cost/feasibility | None possible; gate item V-8 | **Unresolved** |
| C-9 | Any other billable Render resource attached (custom domain, disk, database, cron job) | Cost | None proposed or required by Tier 1; gate item V-9 | Unverified |
| C-10 | A configured spend limit is mistaken for a guarantee that no charge can occur (RF-3) | Cost | §9.4.2: a limit of any value is never proof; V-3 cannot pass without V-2; the control is recorded as "not relied upon" | Residual: provider semantics undocumented in the register (D-04, D-05) |
| C-11 | A passed gate is read as ongoing assurance (RF-6) | Cost | §9.4.3 and §9.4.4 state what a pass and the seven-day rule do and do not mean; documents must say "as of <capture or received time>" | Residual: nothing re-checks after the decision unless the owner decides (Q-28) |

### 9.4 Deployment and cost gate: fail closed (binding for this specification)

**The gate protects the $0.00 limit and controls deployment. Its default is CLOSED. Anything short of qualifying evidence keeps it closed. The gate is CLOSED now.** It does not control or imply authorisation to implement (§1.1).

#### 9.4.1 What counts as evidence (RF-2; R6-2)

Every source that could be offered for a gate item falls into exactly one class. Only some classes may satisfy an item.

| Class | Name | What it is | May it satisfy a gate item? |
|---|---|---|---|
| **EC-A** | Provider-state evidence | An owner-supplied capture (screenshot or provider-issued export) of the **provider's own account page** showing the actual current state, with the capture date and time **and** the account or workspace identity visible inside the capture. Supplied as a file, referenced in the confirmation record by file name and checksum | **Yes.** The only class that can satisfy an item that asserts a provider or account state (V-1, V-2, V-3, V-5, V-6(a), V-8, V-9, and the Phone A parts of V-4 and V-7) |
| **EC-B** | Inspectable artefact | A file in the build handover that can be inspected as a file: a lockfile with licence metadata, a source-scan output, a recorded test run, a README | **Yes, for what the file itself shows.** This covers software properties (V-10 inputs, CO-01..CO-03). It shows nothing about the platform bill. Licence metadata is the package authors' declaration, not a legal opinion |
| **EC-C** | Owner declaration | A written statement by the owner with no EC-A capture ("I checked", "none exists", "I will not") | **No, for any provider-state item, and never as proof that something actually happened (for example that an email was delivered; only EC-G can show receipt of a message).** An undertaking to configure or maintain something is not evidence that it was done or that its effect occurred. It is recorded and labelled "declaration". It may stand only for an **undertaking**: a statement of intent or of absence that no capture can show (V-4(ii), V-5 commitment, V-6(b), V-7(ii), V-7(iii)). An undertaking is recorded, is not proof, and does not establish zero cost |
| **EC-D** | Documentation | What a provider or protocol page says in general (D-03..D-08) | **Never.** Documentation states rules; it does not show the owner's account state |
| **EC-E** | Assumption, inference or default | Plan defaults, "it is a free tier", the absence of a warning email, "it should be free", a configured limit read as protection, anything inferred by me or by ChatGPT | **Never** |
| **EC-F** | Review statement | ChatGPT's written assessment (an ER record) | **Never as evidence of the underlying fact.** ER assesses whether EC-A and EC-B items are sufficient (§1.1); it does not stand in for them |
| **EC-G** | Received provider communication | An owner-supplied copy, as received, of a **provider-issued message the owner actually received** (for example a Render usage-limit email): the original message (preferably the raw `.eml` or message source with full headers) or a screenshot that shows sender, recipient address, date and time received, subject and body, supplied as a file referenced by file name and checksum. **It is a received message, not an account-page capture, and is never described as one** | **Yes, only for an item that asserts that a specific provider communication was actually received (V-6(c)).** It shows that a message bearing the provider's sender name reached the owner's mailbox. It does **not** show any account, billing or usage state; it does not prove the message is genuine (headers and screenshots can be forged and neither I nor ChatGPT can authenticate them, EG-08); and it does not show that future notices will arrive. Its age is measured from the received time shown in the message (§9.4.3). **No usage, bandwidth, build or limit event may be caused or provoked to obtain it** |

**Limits that cannot be removed.** EC-A is supplied by the owner. Neither I nor ChatGPT has access to the provider and neither can authenticate a capture. So "an item is satisfied" means *supported by an owner-supplied provider-state capture that passed review*, not *independently verified with the provider* (EG-08). Mocked tests, source scans and the dependency inventory (§10.8) show properties of the software only: that it holds no billing reference and that no dependency declares a paid licence. **They do not show that no platform charge can occur.**

#### 9.4.2 V-2 and V-3: exact pass conditions (RF-3)

**V-2 (payment method). Passes only if** EC-A shows, for the **account billing profile and for every workspace or team that would contain Phone A or Phone B**, that **no payment method of any kind** is registered, with each capture's time visible. **Fails** if any payment method is shown, if any relevant workspace or the billing profile is not captured, if the page cannot be seen, if the capture is not EC-A, or if absence cannot be excluded. Passing V-2 is **necessary, not sufficient**. The documented behaviour that Render suspends rather than bills when no payment method exists (D-03, D-05) is EC-D and is not relied on as proof.

**V-3 (spend limit). Passes only if all four hold:**
1. EC-A shows the **current spend-limit state** for each relevant workspace or account, or shows that the provider offers no such control there;
2. **no limit above $0.00 is configured** (a positive limit permits billing up to that amount and contradicts the $0.00 limit);
3. the owner records the **provider's own stated scope** of the control (which components it covers: instance hours, bandwidth, build minutes) quoted from the capture, or records "scope not stated"; **in both cases the control is recorded as "not relied upon"**;
4. **V-2 has passed.**

**V-3 can never rescue V-2.** If V-2 fails or is unknown, V-3 is FAILED whatever the limit says. **A configured spending limit, of any value, is never proof that no charge can occur,** for four reasons: its scope may exclude components (D-04 and D-05 are silent on bandwidth); its enforcement timing is not in the register; it can be changed after the capture; and what happens to usage beyond it (suspension or billing) is not established. The gate's zero-charge basis is V-2 together with the remaining items, never a limit.

**Table-driven expectation (test FG-07):**

| Payment method | Spend limit | Evidence | V-2 | V-3 |
|---|---|---|---|---|
| None, all relevant accounts captured | None or no control offered | EC-A | Pass | Pass |
| None, all captured | $0.00, scope stated or "not stated" | EC-A | Pass | Pass, control "not relied upon" |
| None, all captured | Above $0.00 | EC-A | Pass | **Fail** |
| Present | $0.00 or any value | EC-A | **Fail** | **Fail** |
| Unknown or not captured for one relevant workspace | Any | Any | **Fail** | **Fail** |
| Any | Any | Declaration (EC-C), documentation (EC-D) or assumption (EC-E) only | **Fail** | **Fail** |
| None | State not shown | EC-A without the limit page | Pass | **Fail** |

#### 9.4.3 What the seven-day evidence-age rule means (R6-5; RF-6; Q-26)

- **Evidence age** = decision time − the capture time shown **inside** the EC-A capture, or the received time shown inside an EC-G message (not the time it was sent to a reviewer).
- **Decision time** means each of: (i) the moment the gate is recorded OPEN (FC-7), and (ii) the moment of any IA-2 deployment authorisation. The age is evaluated at **each**.
- **The rule:** every EC-A or EC-G item must have age **at most 7 × 24 hours (168 h; Proposed, Q-26)** at each decision time. Exactly 168 h passes; 168 h plus one second fails. A capture with no readable capture time, or an EC-G message with no readable received time, has **unknown age and is FAILED** (FC-3).
- **Invalidation event, regardless of age:** a change of plan, workspace, payment method, billing setting, service count or auto-deploy; a provider usage or limit notice; or a **documentation or terms change that bears on a statement the gate relies on** (see "Documentation or terms changes" below). Each invalidates every affected item, and every item where the owner cannot tell whether it is affected (see "Three different things" below).

**Three different things (R5-6).** They are not the same and must not be merged:
1. **Evidence becoming older than seven days.** *Aging.* It changes **no recorded state** and triggers nothing. It makes the item **ineligible at the next decision point** at which it is evaluated, which then fails (FC-3) until the item is re-captured.
2. **Invalidation by a relevant change event.** The events listed above, once **known and recorded** (by the owner, or in an ER record), invalidate the affected items **at once, regardless of age**, and **return the gate to CLOSED** (FC-6, FC-8). Nothing detects such events automatically; there is no scheduler and no monitor (§16).
3. **Reassessment at a subsequent decision point.** At each decision point (the gate-open recording; any IA-2) age and invalidation are evaluated afresh on the evidence then held. An OPEN record whose evidence has aged past seven days is **not** treated as current at the next decision point: a new OV/ER cycle on re-captured evidence is needed before that decision can pass.

**Documentation or terms changes (R6-5; FC-8).** A documentation change is **not itself evidence** (EC-D) and cannot falsify an EC-A or EC-G capture of the owner's own state. It **is** a relevant change event when it bears on a statement the gate relies on: a D-entry used in §9.1 or §9.3, or a pass condition in §9.4.2 or §14 (for example, if Render changed what happens when an allowance is exhausted, so that suspension might become billing).
- *Recording:* whoever becomes aware (the owner, or ChatGPT in an ER record) writes a **change-event record**: date; source (the page and, if available, its version or retrieval date); what changed; the gate items and D-entries it may affect (all gate items if unclear).
- *Effect when recorded:* the affected items are invalidated and the gate returns to CLOSED (FC-6(2)); after deployment FC-8 applies (the owner suspends or removes the service).
- *Assessment at the next decision point:* the affected D-entries are re-read and updated in a specification revision; ChatGPT records in an ER whether the pass conditions are still sufficient; the owner re-captures any item that depends on the changed statement; only then can the gate reopen (FC-7).
- *Not detected by Phone B:* there is no monitor or scheduler (§16). A documentation change nobody has noticed or recorded invalidates nothing, so the gate gives **no assurance about documentation changes not yet noticed** (§9.4.4, Q-28, RK-18).

**What the rule is.** A filter on the inputs to a decision: it prevents a decision made on an old capture.

**What the rule is not.**
1. It is **not proof that the captured state held** during the up-to-seven days between capture and decision.
2. It is **not proof that the state holds after the decision.** Aging alone does not change the recorded gate state and nothing re-closes it on day 8; only a recorded invalidation event does (thing 2 above). A later decision point reassesses (thing 3). Whether to re-verify periodically is open (Q-28).
3. It is **not derived from any provider rule.** Seven days is an arbitrary Proposed number, unratified (Q-26).
4. It is **not monitoring, not ongoing compliance and not assurance that no charge will occur.**
5. It does **not authenticate** a capture (EG-08).

**Wording consequence.** The README, handover and any report must say "evidence captured <date and time>" and may not say "verified", "compliant" or "zero-cost confirmed" without that qualifier and without stating that no continuing assurance is given (test FG-09).

#### 9.4.4 What a passed gate means and does not mean

A gate that is OPEN means only that, at the decision time, every item was supported by evidence of the required class and recency, and that ChatGPT's review found that evidence sufficient. It does **not** mean that no charge can occur, that the provider's terms are unchanged, or that deployment is authorised (FC-10). The risks C-1..C-11 remain.

#### 9.4.5 Gate rules

| ID | Rule |
|---|---|
| FC-1 | **Default state is CLOSED**, at the start of the project, after any reset, and whenever a relevant change event is recorded (FC-6). Aging alone does not close an OPEN record; it fails the next decision point (§9.4.3) |
| FC-2 | The gate can open only when, **for every item V-1..V-10 in §14**, there is a confirmation record stating: the item ID; the state observed; the capture date and time; the **evidence class** (§9.4.1); and the artefact reference (file name and checksum) for EC-A, EC-B or EC-G. Items that are undertakings are recorded as such. **Under Q-32(B) (v0.7.8) V-6(c) is a post-deployment operational check and is not required for the gate to open; every other item, and V-6(a) and (b), are** |
| FC-3 | **Unknown counts as failed.** An item that is unverified, unverifiable, not yet checked, ambiguous, conflicting, of unknown age, older than the window, **supported only by a class below the one required**, or answered "I don't know" is FAILED. EC-D, EC-E and EC-F never count, whatever else is supplied |
| FC-4 | **One failed item closes the gate** for the whole deployment, however many others pass |
| FC-5 | **Mandatory failures:** a payment method that is registered or cannot be excluded; a spend limit offered **in place of** V-2; a spend limit above $0.00; a spend-limit state or scope that is not recorded; a workspace pool or Phone A usage that is not established; a second-account plan or connector availability that is not established (D-06/D-07 versus D-08 is not settled by documentation); any billable resource other than one Free web service for Phone B |
| FC-6 | **Age, invalidation and reassessment (§9.4.3).** (1) **Age:** at each decision point every EC-A or EC-G item must be at most 7 days (P; Q-26) old; an older item is FAILED **for that decision** and changes no recorded state. (2) **Invalidation:** a recorded change event (§9.4.3: a change of plan, workspace, payment method, billing setting, service count or auto-deploy; a provider usage or limit notice; or a documentation or terms change bearing on a statement the gate relies on) invalidates the affected items regardless of age and returns the gate to CLOSED; an item that is unclear whether affected is treated as affected. (3) **Reassessment:** each later decision point re-evaluates (1) and (2) on the evidence then held. This is a recency filter on decision inputs, **not** continuing assurance, and introduces no scheduler |
| FC-7 | **Who opens it.** The gate is OPEN only when **both** (a) OV is complete for every item with qualifying evidence **and** (b) an ER record by ChatGPT states that the supplied evidence is sufficient. Neither alone opens it. Neither is an authorisation (§1.1). That ChatGPT must record before the gate opens is retained from v0.4 and is a dependency on ChatGPT (Q-29) |
| FC-8 | **Continued operation is conditional.** If, after deployment, any evidence arises that zero cost can no longer be established (a provider usage or limit notice, a plan or billing change, or a **documentation or terms change bearing on a statement the gate relies on**), it is a recorded change event (§9.4.3) and the gate returns to CLOSED; the owner suspends or removes the service. A documentation change is recorded and assessed as described in §9.4.3 ("Documentation or terms changes"); the service is not restored until a later decision point reopens the gate (FC-7). The owner takes the action; this specification proposes no automated step, monitor or scheduled check |
| FC-9 | **What software cannot do.** Phone B cannot measure cost, detect a payment method, or stop a platform charge. Software controls are limited to: refusing to start unconfigured (§3), on-demand-only probing, no keep-alive, small outputs, and README/handover text stating this gate. This specification proposes **no paid option, workaround, plan change, payment-method change or spend limit** |
| FC-10 | **An open gate is not an authorisation and not a guarantee.** It does not substitute for IA-1 or IA-2 (§1.1, AS-4) and does not establish that no charge can occur (§9.4.4) |

If a payment method cannot be excluded, or the second account's connector access is not confirmed, Phone B stays unbuilt and undeployed. Whether the owner changes any account setting is outside this specification.


### 9.5 Other hosting facts
- Docker image following Phone A's two-stage pattern, non-root, or native Node (Q-5, Q-17). Ephemeral filesystem fits the stateless design (D-03).
- Outbound HTTPS on 443 is allowed; ports 25, 465, 587 are not (D-03).
- Cloudflare: deferred; no claim made.

### 9.6 Claude connector evidence
- Documented (D-06): Free users can add one custom connector; request-header credentials are supported; HTTPS must use port 443.
- Conflict kept visible: D-08 says Free plans have no connector access, and timeouts differ between D-07 and D-08. I am not choosing between them.
- Observed (O-01) covers account A only.
- **Unverified until independently established** (a Team B environment matter): that the second account is on Free (or any plan) and can add a connector (U-04), which MCP era the client speaks (U-01), the real tool timeout (U-02), and that bearer headers work as described for the second account's connector.

---

## 10. Test plan (mocked only; specified, not written; no result claimed)

No test contacts a live service. Unless stated, tests use loopback requests to Phone B with the global outbound call stubbed. **Test IDs not listed here are not claimed to exist.** T-16..T-30 from v0.3 are retired and re-specified in §10.8 (IN-1, Q-25); T-14 is replaced by GD and GB; T-41 stays withdrawn. v0.5 added RL-01..RL-18, FG-05..FG-09 and CA-01..CA-13. v0.6 revises RL-01..RL-18 and adds RL-19..RL-21 (§10.5A), rewrites and extends CA-01..CA-22 (§10.7), adds PC-09..PC-11, AU-07..AU-08, PM-13..PM-14 and FG-10..FG-11, and revises FG-02..FG-08. v0.7 revises RL-09, RL-19, CL-07, CA-02, CA-13, CA-21, FG-02, FG-03 and FG-11, and adds RL-22..RL-24, CA-23 and FG-12. The post-review corrections R7-1 and R7-2 revise RL-09 (cross-reference), FG-03, FG-09 and AC-22 and add RL-25. v0.7.1 revises FG-01 (EC-G artefact reference). v0.7.2 revises RL-09, RL-19, RL-23, CA-03..CA-06, CA-11, CA-12, CA-15, CA-16, CA-18, CA-19, CA-21, CA-22 and FG-11, and adds RL-26, RL-27, CA-24 and CA-25. v0.7.3 splits RL-26 into RL-26, RL-26T and RL-26B (R72-2) and adds RL-28 and RL-29 (R72-1). The FG tests are checks on **handover documents**; they are specified, not written, and no result is claimed.

### 10.1 Unit and configuration
| ID | Subject |
|---|---|
| T-01 | Missing, empty or short `STATUS_AUTH_TOKEN` refuses to start |
| T-02 | Secret tripwire names refuse to start; error holds no value |
| T-03 | Exact-host enforcement: near-miss table (`onrender.com`, `x.onrender.com`, `<approved>.evil.com`, `<approved>.onrender.com.evil.com`, prefix/suffix variants, uppercase, trailing dot, Unicode lookalikes, punycode, `@`/`#` tricks) never accepted and never contacted; self-check rejects http, userinfo, port, query, fragment, wrong path, IP literals, `localhost`, placeholders |
| T-06 | `destinations.ts` exports exactly two builders with no parameters |
| T-07 | SHA validation: 40 lowercase hex only (the Proposed rule) |
| T-10 | Rate-limit header parsing at unit level: missing, non-numeric, extreme. The full table is RL-01 |
| T-11 | Streamed cap: exact, +1 byte, chunked, lying `Content-Length` |
| T-12 | Tool inputs reject any property, including `url`, `path`, `ref`, `host`, `owner`, `repo`, `branch` |
| T-15 | Logger writes only allowed fields |
| T-55 | Source scan: no DNS lookup, IP parsing or IP-range code in `src/` (confirms Option A) |
| LM-01 | Static check: every numeric constant in `limits.ts` carries an adjacent label (Documented with D-ID, Derived with R-ID, or Proposed) matching §B.6; no limit is read from the environment |

### 10.2 Classification precedence, table-driven
| ID | Subject |
|---|---|
| CL-01 | Every health rule H1–H11 with a minimal input yields exactly its stated result |
| CL-02 | **Overlap cases:** 500 with a valid `{"ok":true}` body → `http_failure`; 404 with non-JSON body → `http_failure`; 301 with JSON body → `redirect_not_followed`; 200 with wrong content type and a valid body → `invalid_content_type`; 200 with declared length over cap and malformed body → `response_too_large`; 204 → `unexpected_status`; 200 with `{"ok":true,"x":1}` → `unexpected_body`; 200 body stalls to deadline → `body_incomplete`; no status line at deadline → `timeout` |
| CL-03 | A probe never yields `unknown`; `http_status` set iff a status line was received; `latency_ms` null for `no_response` |
| CL-04 | Every repository rule G1–G11, including **every 403 → `rate_limited`** (remaining valid `0`, valid positive, absent or invalid); 429; 404 without `retry-after` → G5 with no block; 200 with a SHA of 39/41 characters or uppercase → `invalid_response` |
| CL-05 | Rule order is total: a randomised combination test confirms exactly one rule fires and results are identical across repeated runs |
| CL-06 | No upstream text, header value or `Location` appears in any classification output |
| CL-07 | A mocked `400` rejecting `X-GitHub-Api-Version` → `upstream_error`; a previously held SHA is retained as `cached`. Defensive test only: D-19 records that GitHub supports the version, so a rejection is not expected; U-13b (response shape unchanged) remains open |

### 10.3 Authentication
| ID | Subject |
|---|---|
| AU-01 | Correct token → success; wrong, truncated, longer, empty, non-Bearer scheme, Unicode → `401`. (The v0.5 "wrong-case scheme → `401`" case is **removed**: scheme case is covered by AU-07) |
| AU-02 | `crypto.timingSafeEqual` is called exactly once per authenticated-path request, for success and failure alike, with two equal-length buffers (spy) |
| AU-03 | Missing header and malformed header take the same code path (spy call count) and produce identical `401` bodies |
| AU-04 | Source scan: no `===`, `!==`, `==`, `startsWith`, `indexOf`, `localeCompare` or regex applied to the token or digest |
| AU-05 | Authentication runs before body reading for every method and message type, including notifications and malformed bodies |
| AU-06 | The token never appears in logs, errors, outputs or outbound requests |
| AU-07 | **Scheme case (R5-C):** with the correct token, `Bearer`, `bearer`, `BEARER` and `bEaReR` → success; two spaces between scheme and token → success; with a wrong token each → `401`; `Basic`, `Bearerx`, `Bearer` with no token, a tab separator, and a repeated `Authorization` header → `401`; a correct token with changed letter case (`TOKEN` for `token`) → `401` (the token is case-sensitive) |
| AU-08 | The scheme match never touches the token: `timingSafeEqual` is still called exactly once per authenticated-path request with equal-length digests for every AU-07 case (AU-02); AU-04 scan still finds no forbidden comparison on the token or digest; the case-insensitive match is applied to the scheme substring only |

### 10.4 Repository identity and constants
| ID | Subject |
|---|---|
| RC-01 | Startup refuses any placeholder value in `approved-targets.ts` |
| RC-02 | The three constants are separate frozen values; no runtime `owner/repo` parsing |
| RC-03 | Segment and branch shape checks: `.`/`..`, slashes, spaces, control characters, `..` in branch rejected; branch is encoded |
| RC-04 | Every GitHub URL in all scenarios equals the constant-derived URL; tool inputs `owner`/`repo`/`branch`/`ref` are rejected |
| RC-05 | Environment variables `HEALTH_URL`, `GITHUB_REPO`, `GITHUB_BRANCH`, `ALLOWED_REPOS` each stop startup |
| RC-06 | Source scan: no code path takes a repo, branch or host from a request, tool input or upstream response |
| RC-07 | Handover must quote the owner's written approval of host, repository and branch (AC-18); a missing quote fails the handover |

### 10.5 Coordinators, separate guards, observations and budget
| ID | Subject |
|---|---|
| T-36 | **No-observation state:** first call while a slow probe is in flight and nothing is held returns `unknown`/`no_observation_yet`, `source: "none"`, never `down`, `up` or `no_response` |
| T-37 | Source scan: `probeHealth` and `probeRepositoryHead` referenced only from `coordinator.ts` |
| T-38 | **Concurrent calls:** 10 simultaneous `get_status` and `check_health` calls against a slow mock produce exactly 1 health probe and 1 GitHub call; calls that did not start a probe return immediately |
| T-39 | Health steps H-1..H-3 and GitHub steps G-1..G-4 each exercised, including in-flight-with-held and in-flight-without-held |
| T-42 | `source` is `fresh` only for the call that probed; others `cached` with the original `observed_at`; `age_seconds` correct under fake timers |
| T-43 | After restart no observation, held SHA, guard or budget survives |
| T-44 | Cold-start semantics (mock silent 65 s then answers → `up` within 70 s; silent 71 s → `no_response`/`timeout`; 503 after 5 s → `http_failure`) |
| T-46 | No retry: after a timeout the mock sees exactly one request until a later call after the guard |
| T-47 | Both upstreams slow: `get_status` returns by the 75 s watchdog with each unfinished fact in its Q-18 form, and both probes continue to their own timeouts |
| QW-01 | **Q-24:** the caller that starts a probe receives that probe's `fresh` result (it waited); the mock sees one request |
| QW-02 | **Q-18:** a caller arriving during the probe returns within a few milliseconds of fake time, with `probe_in_progress: true` and no second request |
| GD-01 | Static: two distinct guard constants exist; `HEALTH_MIN_INTERVAL` is referenced only by `HealthCoordinator` and `GITHUB_MIN_INTERVAL` only by `GithubCoordinator` |
| GD-02 | A health probe at t=0 does not delay a GitHub call at t=1 s, and a GitHub call at t=0 does not delay a health probe at t=1 s |
| GD-03 | `get_status` at t=5 s after both settled at t=0 makes zero probes; at t=11 s it makes exactly one health and one GitHub probe. With constructor-injected intervals of 10 s and 20 s, at t=15 s it probes health only |
| GD-04 | An in-flight health probe does not block a GitHub probe start, and the reverse |
| GD-05 | A GitHub budget block or rate-limit block neither starts nor extends the health guard; health failures never change the GitHub counter |
| GD-06 | A guard starts at settle time for success, failure and timeout; a blocked GitHub attempt starts none |
| GD-07 | A fake wall-clock jump (forward and back) does not shorten or extend either guard (monotonic clock) |
| GD-08 | Spies: `check_health` never calls `GithubCoordinator`; `get_repository_head` never calls `HealthCoordinator` |
| GB-01 | **Held SHA survives failure:** after one successful GitHub observation, a timeout, 5xx, 403 rate limit, API-version rejection and invalid body each return `known`, `source: "cached"`, the original `observed_at`, and `latest_attempt` failed with the right reason |
| GB-02 | **Budget exhaustion with a held SHA:** the 31st call in an hour is not made; the response returns the held SHA as cached with `latest_attempt: blocked/local_budget_exhausted` |
| GB-03 | Budget exhaustion with no held SHA: `unknown`/`none` with `latest_attempt: blocked` |
| GB-04 | After `rate_limited`, no call is made until the §8.5 block ends (RL-03: the maximum of every applicable component); the held SHA is still returned; **one ordinary attempt** is then allowed (RL-06) |
| GB-05 | A blocked result is not counted as a call and does not start the guard |
| GB-06 | Health: a new `no_response` replaces the prior `up` but the prior is reported in `previous`; nothing is silently dropped |
| GB-07 | The budget never reads or sends a token; it resets on restart (documented in README) |

### 10.5A Rate-limit handling: conservative and bounded (R6-3; R5-1; RF-1; §8.5)

All use a mocked GitHub upstream, a fake monotonic clock and a fake wall clock.

| ID | Subject |
|---|---|
| RL-01 | **Strict parsing table** for `x-ratelimit-remaining`, `x-ratelimit-reset` and `retry-after`. Valid: `"0"`, `"120"`, `" 12 "` (optional whitespace trimmed), 10 digits. Invalid: empty, `"-1"`, `"+5"`, `"1.5"`, `"0x10"`, `"1e3"`, `"12 13"`, `"12, 13"`, 11 digits, non-ASCII digits, `"Infinity"`, `"NaN"`, a repeated header line, and a `retry-after` in HTTP-date form |
| RL-02 | `429` with **no rate-limit headers** → `rate_limited`; block of exactly 3,600 s; no request is made at 3,599 s; one ordinary attempt is allowed at 3,600 s |
| RL-03 | `403`, remaining valid `0`, reset valid with delta 120 s → block 120 s; blocked calls return the held SHA as `cached` with `blocked` / `rate_limit_reset_pending`; no upstream call before 120 s |
| RL-04 | `403`, remaining `0`, **reset in the past** (expired) or equal to now → treated as invalid; block is the fallback (3,600 s), **not** zero and not "retry now" |
| RL-05 | **No clamp:** `retry-after` 100,000 → block 100,000 s; reset delta 200,000 → block 200,000 s; a 10-digit value is honoured; an 11-digit value is invalid → fallback; `retry-after` `0` is invalid → fallback (RL-1, RL-3) |
| RL-06 | `403` with `retry-after` 30 and a valid reset delta 300 s → block 300 s (the maximum). With `retry-after` 600 and delta 300 → 600 s |
| RL-07 | `403` with `retry-after` as an HTTP-date, or with garbage → fallback 3,600 s even if the reset is valid and shorter (widened, never narrowed) |
| RL-08 | `403`, remaining **absent**, no `retry-after` → `rate_limited`, fallback block. `403`, remaining invalid → same |
| RL-09 | `403` or `429` with remaining valid `5` and **no `retry-after`** → `rate_limited`, block **60 s**; a second consecutive event → 120 s; then 240, 480, 960 s; the 6th consecutive event starts terminal stop (RL-22); any received non-event response resets the count (RL-3a, RL-26) | See RL-25 for the same case with a valid reset (R7-1).
| RL-10 | **404 and `retry-after`:** `404` with valid `retry-after` 45 → classified by G5, block 45 s; `404` with invalid `retry-after` → fallback; `404` without `retry-after` → no block. Same for `500`/`503` |
| RL-11 | `200` with remaining `0` and valid reset → SHA stored (success) **and** block until the reset. `200` with remaining `0` and reset absent or invalid → block is the fallback. `200` with remaining `7`, absent or invalid → no block. `retry-after` on a `200` is ignored |
| RL-12 | **One-way:** a second event with a shorter duration does not shorten an existing block; a longer one extends it |
| RL-13 | **Expiry is not evidence:** at expiry exactly one ordinary attempt is allowed (still subject to guard and budget); if it is a rate-limit event, a new block starts; expiry never clears or reduces the 30-per-hour counter |
| RL-14 | A wall-clock jump (forward and back) **after receipt** does not change an existing block (monotonic). A jump **before** receipt changes only the duration derived at receipt (U-16 residual, recorded) |
| RL-15 | During a block every caller returns immediately; no sleep, timer or wait occurs; `probe_in_progress` is `false`; a source scan (T-32) finds no scheduler or retry loop |
| RL-16 | **Output hygiene:** `rate_limit_remaining` and `rate_limit_reset_epoch` hold only RL-1-valid values (reset only if still in the future at receipt), otherwise `null`; raw header text never appears in output or logs; `schema_version` stays 3 and no new enum value appears |
| RL-17 | A restart or simulated spin-down clears the block, the doubling count and the held SHA (RL-10); the README states that block state is process-local, that it is lost on restart or spin-down, that GitHub may be contacted while still limiting, and that the egress address is shared |
| RL-18 | A GitHub block never touches the health coordinator, its guard or its in-flight flag (XC-2, XC-4) |
| RL-19 | **Escalation:** consecutive fallback-path events block 3,600, 7,200, 14,400, 28,800 and 57,600 s; consecutive one-minute-path events block 60, 120, 240, 480 and 960 s; the **6th** consecutive event starts terminal stop (RL-22) and no 86,400 s block is computed; any received non-event response resets `n` (RL-3a, RL-26); a second event during an existing block is impossible (no request is made) |
| RL-20 | **Stated waits are never altered:** `retry-after` 30 with a valid positive remaining → block 30 s (no one-minute floor and no doubling); `retry-after` 200,000 beside a doubled own component of 86,400 → block 200,000 s |
| RL-21 | **Claims scan:** no README, handover or log text describes rate-limit handling as guaranteed or as "fail-closed" without the §8.5 RL-10 limits; the text lists restart/spin-down loss, shared egress and clock accuracy |
| RL-22 | **Terminal stop (RL-12a):** after 6 consecutive rate-limit events no GitHub request is made for the rest of the process lifetime, however much fake time passes (including more than 86,400 s and more than 10 days); RL-6 expiry does not end it; the held SHA is returned as `cached`; the response reports `rate_limit_reset_pending`, `rate_limit_reset_epoch: null` and `blocked`; `n` is not reset (no request is made); only a simulated restart clears it |
| RL-23 | **Principle/table consistency (R6-3):** a table-driven test covers every case C1..C8 of RL-3, every row of the §8.5 decision summary (including the three `retry-after`-valid rows) and every item of the Principle list; each yields exactly the stated classification and block; `retry-after` valid with remaining `0` and an invalid reset → max(`A`, 3,600 s); no behaviour is described by a rule broader than the table |
| RL-24 | **README and claims (R6-3):** the README and handover describe terminal stop as process-lifetime only, state that a restart or spin-down clears it, claim no cross-restart protection, and state the Q-34 position on its reason value |
| RL-25 | **Positive remaining with a valid reset (R7-1):** `403`, `x-ratelimit-remaining: 5`, a valid **future** `x-ratelimit-reset` and **no `retry-after`** → `rate_limited` with a **60-second** block; no GitHub request at 59 s, one ordinary attempt at 60 s. Variants, each also 60 s: reset 5 s ahead; reset 7,200 s ahead; status `429`. A second consecutive event with the same headers → 120 s. The reported `rate_limit_reset_epoch` follows RL-7 and does not alter the block |
| RL-26 | **Consecutive-event run (R71-2, RL-3a):** (1) `403`, `x-ratelimit-remaining: 5`, no `retry-after` → `n` = 1, block 60 s; at expiry one ordinary attempt returns `404` **without** `retry-after` → not an event, **`n` = 0**, no block; the next attempt returns the same `403` → `n` = 1 and block **60 s, not 120 s**; (2) the same sequence with `500`, with `503` and with a `200` (remaining 7) in place of the `404` gives the same result; (3) a `404` **with** valid `retry-after` 45 **is** an event: `403` → `404` (+`retry-after`) → `403` gives `n` = 1, 2, 3; (4) failures with no response metadata and failures after it are separate tests, **RL-26T** and **RL-26B** (a body-read error is **not** a transport failure); (5) calls that make no request (block in force, interval guard, budget, in-flight) leave `n` unchanged; (6) six events with no intervening non-event response reach terminal stop (RL-22); five events, one non-event response, then five more events do **not**; (7) a simulated restart clears `n` (RL-10(e)) |
| RL-26T | **Failure before any response metadata (R72-2, RL-3a(3)):** DNS failure, connection refused, reset or TLS error before the status line, and the probe deadline passing before the status line (G1 `timeout`, G2 `network_error`). Sequence `403` (remaining 5, no `retry-after`; `n` = 1, block 60 s) → at expiry the next attempt fails this way → a later attempt returns the same `403`: the failure leaves `n` unchanged and starts **no block**; the later `403` gives `n` = 2 and a **120 s** block. With no prior event `n` stays 0. An existing block is neither shortened nor extended by the failure. The failed attempt counts toward the 30-per-hour budget and starts the 10 s guard. The held SHA is returned as `cached`; the failed attempt supplies no `rate_limit_remaining` or `rate_limit_reset_epoch` value |
| RL-26B | **Failure after response metadata (R72-2, RL-3a(3a)):** (a) `200`, remaining `0`, valid reset delta 120 s, body truncated or connection reset mid-body → `invalid_response`, block **120 s** from the headers (C5), `n` +1, no SHA stored, held SHA returned as `cached`, `rate_limit_reset_epoch` reported per RL-7; (b) `200`, remaining `0`, reset absent or invalid, declared length or streamed body above the cap → `response_too_large`, block **3,600 s** (C6); (c) the same as (a) and (b) with `retry-after` absent, valid and invalid on the `200` → identical results (ignored on a 2xx); (d) `200`, remaining `7` (also absent, invalid), invalid JSON, wrong content type, missing, short or uppercase `commit.sha` → `invalid_response`, **no block**, `n` = **0** (a received non-event response); (e) the probe deadline passes while the body is being read after the headers → `invalid_response` (not `timeout`) and the headers are still processed; (f) `403`, `429`, `404`, `500`: no body is read, headers are processed directly (RL-2, RL-3), no body-failure path exists; (g) sequence `403` (remaining 5; `n` = 1, 60 s) → attempt returns `200` remaining 5 with a truncated body (`n` = **0**) → `403` gives `n` = 1 and **60 s, not 120 s**, whereas the same sequence with a transport failure in the middle (RL-26T) gives 120 s; (h) a valid held SHA is never replaced or removed by any case above (GB-01) |
| RL-27 | **Case-table coverage (R71-1):** a table-driven test covers every case C1..C8 of RL-3: (a) status `403`, remaining valid `5`, **no `retry-after`**, reset **absent**, **invalid**, **expired** and **valid** → each exactly **60 s** (never 3,600 s), and 120 s on a second consecutive event; the same with `429`; (b) remaining valid `5` with `retry-after` **present but invalid** → fallback 3,600 s (C4), a different case from (a); (c) remaining valid `0`, no `retry-after`, reset absent, invalid or expired → 3,600 s (C6); with valid `retry-after` 30 → max(30, 3,600) = 3,600 s (C2); with a valid reset delta 300 s and valid `retry-after` 30 → 300 s (C1); (d) remaining absent or invalid, no `retry-after` → 3,600 s (C8); (e) no response yields a duration other than the case table's; (f) a scan of the §8.5 Principle, AC-30, §B.6 and §16 text finds no statement that triggers the fallback on a missing, invalid or expired reset beside a valid positive remaining count |
| RL-28 | **2xx and `retry-after` (R72-1):** every `200` with remaining valid `0` and a valid reset delta 120 s gives block **120 s** (C5), and with reset absent, invalid or expired gives **3,600 s** (C6), for each of `retry-after` absent, `retry-after: 30` (valid), `retry-after: 100000`, `retry-after: 0`, `retry-after` as an HTTP-date and `retry-after: abc` (invalid): the result is identical in every case (ignored on a 2xx), never C1..C4, never `max(A, …)`; `200` with remaining `5`, absent or invalid and any `retry-after` → no block, `n` = 0; `204`, `206` with remaining `0` follow the same C5/C6 rule; a `403` or `429` with each of the same `retry-after` values follows C1..C4 as RL-3 states (contrast) |
| RL-29 | **Mutual exclusivity (R72-1):** a table-driven test enumerates every combination of response class (2xx, 3xx, 403/429, other non-2xx), `retry-after` state (absent, valid, present but invalid), remaining (valid `0`, valid positive, absent, invalid) and reset (valid, absent, invalid, expired). Each combination yields either **not an event** or **exactly one** of C1..C8 and one duration; C1..C4 are never selected for a 2xx; a 2xx with remaining valid `0` is always C5 or C6; C5 and C6 are never selected for a non-2xx carrying `retry-after`; C7 and C8 are selected only for a 403/429 with `retry-after` absent; the Principle, the case table and the decision summary agree for every combination (no combination is described by a broader rule) |


### 10.6 MCP protocol compatibility, by era
Where an SDK-dependent outcome differs from the Documented behaviour or the §7.3.3 table, it is recorded as a finding and the specification revised; the test is not weakened.

**PC — common to both eras**
| ID | Subject |
|---|---|
| PC-01 | `401` without or with a wrong token for every method and message type; `404` for other paths |
| PC-02 | `GET` and `DELETE` with valid token → `405` + `Allow: POST`; without token → `401` |
| PC-03 | `Origin` present → `403` (empty allow-list); absent → proceeds; auth failure takes precedence |
| PC-04 | Every `200` response to a request is `application/json`, never `text/event-stream`, for any `Accept` variant (both, JSON only, missing, `*/*`; behaviour recorded) |
| PC-05 | `Mcp-Session-Id` and `Last-Event-ID` request headers are ignored and not echoed; no response ever carries `Mcp-Session-Id` |
| PC-06 | Body cap `413`; malformed JSON → `400`; empty body → `400`; neither crashes the server; the SDK's error code is recorded |
| PC-07 | Concurrent requests are independent; no state shared between requests |
| PC-08 | `tools/list` returns exactly three tools, with the disclosure text on the probing tools; deterministic order |
| PC-09 | **Content-Type table (R5-B):** `application/json`, `Application/JSON`, `application/json; charset=utf-8`, `application/json;charset=UTF-8` → proceed. Missing, empty, `text/plain`, `application/x-www-form-urlencoded`, `application/jsonx`, `application/json; charset=latin1`, and two `Content-Type` lines → `415`. The error body shape and the pinned SDK's own behaviour for the same inputs are recorded (U-19) |
| PC-10 | **Ordering with Content-Type:** bad token + bad Content-Type → `401`; bad Origin + bad Content-Type → `403`; `GET` with bad Content-Type → `405`; valid Content-Type + oversize body → `413`; bad Content-Type + oversize body → `415` and the body is **not read** (byte-read spy); valid Content-Type + malformed JSON → `400` (PC-06) |
| PC-11 | Notifications and requests are treated alike by step 4a; a `415` never reaches the SDK, the coordinators or any probe; no token or header text appears in the `415` response or logs |

**PL — legacy era**
| ID | Subject |
|---|---|
| PL-01 | `initialize` with client versions `2025-03-26`, `2025-06-18`, `2025-11-25` → `200`, valid `InitializeResult` |
| PL-02 | `notifications/initialized` with valid auth → `202`, empty body (SDK stateless behaviour Unverified) |
| PL-03 | `tools/call` for each tool → JSON result whose `content[0].text` parses to the schema |
| PL-04 | `MCP-Protocol-Version` absent on a non-`initialize` request without `_meta` → treated as `2025-03-26` (V5); present and unknown → `400` / `-32022` (V4c) |
| PL-05 | Batch (array) body: behaviour recorded |
| PL-06 | Responses tolerate absence of `resultType`, `ttlMs`, `cacheScope` |

**PM — modern era (conditional on Q-21; if unsupported, record "not supported" per request and run EV-24 instead)**
| ID | Subject |
|---|---|
| PM-01 | `server/discover` → `200`, `resultType: "complete"`, `supportedVersions` equals `S`, `capabilities.tools`, `_meta` `serverInfo`, `ttlMs`, `cacheScope`; requires auth |
| PM-02 | `tools/list` result carries `resultType`, `ttlMs`, `cacheScope`; fixed tool order |
| PM-03 | `tools/call` with valid modern headers → `200` JSON with `resultType: "complete"` |
| PM-08 | **Replaced.** A modern-shaped request without `MCP-Protocol-Version` → `400` / `-32020` (V3c). No fallback to `2025-03-26` applies to a modern-shaped request |
| PM-09 | Unknown method with valid modern headers → `404` / `-32601` |
| PM-10 | `initialize` on a modern-only deployment → error naming supported versions; on dual-era → legacy semantics (V2) |
| PM-11 | No `subscriptions/listen`, no server-to-client request, no `InputRequiredResult` ever returned |
| PM-12 | Notifications → `202` |
| PM-13 | **Client capabilities (R5-A):** a modern `tools/call` with `clientCapabilities` `{}`, with extra capability keys, and with unknown extensions → served; Phone B never returns `-32021`; Phone B performs no validation of `clientCapabilities` itself (static check) |
| PM-14 | A modern request with `clientCapabilities` **missing**, and one with it malformed (wrong type): the pinned SDK's outcome is **recorded** (U-18) and listed in the handover as a deviation if it differs from "served"; no requirement is invented. A present but malformed `clientInfo` → rejected by the SDK as documented (D-18) |

(PM-04..PM-07 from v0.3 are subsumed by EV-07..EV-13.)

**PE — era selection**
| ID | Subject |
|---|---|
| PE-01 | Modern-shaped request is served modern; `initialize` is served legacy, on the same endpoint |
| PE-02 | Era is chosen per request; one request's era never changes another's |
| PE-03 | Request with neither marker and method `tools/list` (as in Phone A's tests): outcome recorded; expected V5 legacy |

**EV — era decision table (table-driven; `era.ts` is called with parsed inputs, then end-to-end)**
| ID | Input (body method; `M`; `H`; `Mcp-Method`; `Mcp-Name`) | Expected |
|---|---|---|
| EV-01 | `initialize`; none; none | Legacy `initialize` (V2) |
| EV-02 | `initialize`; none; `2025-06-18` | Legacy `initialize` |
| EV-03 | `initialize`; none; `2026-07-28` | `400` / `-32020` |
| EV-04 | `initialize`; none; `1900-01-01` | `400` / `-32022`, `data.supported = S` |
| EV-05 | `initialize`; `2026-07-28`; none | Legacy; `M` ignored |
| EV-06 | `tools/list`; `2026-07-28`; `2026-07-28`; `tools/list`; none | Modern dispatch if adopted; otherwise `400` / `-32022`, `data.supported = LV` |
| EV-07 | as EV-06 but `H` absent | `400` / `-32020` (V3c) |
| EV-08 | `M = 2026-07-28`, `H = 2025-11-25` | `400` / `-32020` (V3d) |
| EV-09 | `M = 1900-01-01` | `400` / `-32022` (V3b) |
| EV-10 | `Mcp-Method` absent | `400` / `-32020` |
| EV-11 | `Mcp-Method = tools/list` but body `tools/call` | `400` / `-32020` |
| EV-12 | `tools/call`, `Mcp-Name` absent | `400` / `-32020` |
| EV-13 | `tools/call`, `Mcp-Name` ≠ `params.name` | `400` / `-32020` |
| EV-14 | Unknown method with all valid modern headers | `404` / `-32601` |
| EV-15 | `M` absent; `H = 2026-07-28` | Adopted: `400` / `-32020`; not adopted: `400` / `-32022` |
| EV-16 | `tools/list`; `M` absent; `H = 2025-11-25` | Legacy dispatch (V4b) |
| EV-17 | `M` absent; `H = 1900-01-01` | `400` / `-32022` (V4c) |
| EV-18 | `tools/list`; no `M`; no `H` | Legacy, version assumed `2025-03-26` (V5) |
| EV-19 | Duplicate `MCP-Protocol-Version` header lines, any method including `initialize` | `400` / `-32020` (V1) |
| EV-20 | Comma-joined `H` (`2025-06-18, 2025-03-26`) | `400` / `-32020` (V1) |
| EV-21 | Header name in any letter case; value with surrounding spaces | Accepted after trimming |
| EV-22 | Every error row | HTTP `400` (or `404` for `-32601`); body `id` echoes the request `id`, else `null`; no upstream or token text |
| EV-23 | Randomised combinations | Exactly one rule fires; result identical on repeat; no combination yields a modern-dispatch result for a mismatching header |
| EV-24 | Modern-not-adopted configuration | No request reaches modern dispatch; every modern marker yields `-32022` with `LV` |
| EV-25 | Modern-shaped request with a bad token | `401`, never `400` (authentication first) |
| EV-26 | Static check, no input | `era.ts` performs no I/O and imports no network or file module |

### 10.7 Disconnection, cleanup, MCP cancellation and probe execution (R6-1; R5-5; RF-5; RV-1)

Terms are those of §8.2. "Disconnect" is a transport disconnection; "cancel" is MCP cancellation.

| ID | Subject |
|---|---|
| CA-01 | **Legacy** request whose channel closes 5 s into a slow probe it started: handler cleanup, nothing further written, **not** logged or treated as cancellation; the probe completes and its observation is stored; the next call returns it as `cached` (CX-1, CX-3, CX-6) |
| CA-02 | **Modern** request whose channel closes (only if modern is adopted): handler cleanup only; logged `client_disconnected`; **no MCP cancellation is claimed, logged or acted on**; no further message; the probe is not aborted; the observation is stored. Whether the pinned SDK exposes the disconnect to handlers is recorded (U-17); the result is not used to claim documented cancellation behaviour (U-06, Q-33) |
| CA-03 | Request disconnected **before** the coordinator's start step: no probe starts, nothing counted, no guard starts; a legacy cancellation notification naming it does **not** prevent the probe (CX-4, CX-5) |
| CA-04 | **Legacy `notifications/cancelled` naming an in-flight `tools/call` id, even when exactly one in-flight request has that id, authenticated:** classified unmatchable and **ignored**: the notification gets `202` and `cancel_ignored_unmatchable` is logged; the named request is **not** stopped, continues, and returns its **normal response**; **the probe is not aborted** and its result is stored and returned as `cached` to the next call; unauthenticated → `401` and no effect (CX-5) |
| CA-05 | Caller B receives `probe_in_progress: true`; caller A (the initiator) is disconnected **or** is the subject of an (ignored) legacy cancellation notification: the probe is not aborted; B's outcome is unchanged; a later call returns the result as `cached` (Q-18, Q-24, CX-6) |
| CA-06 | Static and dynamic: no signal derived from an inbound request (disconnect, abort, cancellation notification) reaches `probes.ts` or `safe-fetch.ts`; closing the inbound channel or receiving a cancellation notification leaves the outbound mock request running to completion (CX-3) |
| CA-07 | A disconnected or cancelled request leaves no unhandled rejection, the server keeps serving, and `inflight` is cleared by the probe's own completion (CX-8) |
| CA-08 | SIGTERM aborts in-flight probes, stores nothing, and the process exits without hanging (CX-7) |
| CA-09 | No retry is issued after a disconnection, cancellation or timeout (CX-8) |
| CA-10 | Watchdog expiry in `get_status`: the response is sent with `probe_in_progress: true` for the unfinished fact; the probe completes later and the next call returns it as `cached` |
| CA-11 | **Legacy disconnect is not cancellation:** no code path treats a legacy disconnection as `notifications/cancelled`, and no state records the request as cancelled |
| CA-12 | A started probe is never aborted by a disconnection, by an ignored cancellation notification, or by both together (CX-3, CX-5) |
| CA-13 | **Terminology scan** of source, tests, logs and README: "cancel" appears only for legacy MCP-defined cancellation (`notifications/cancelled`), quoted documentation, the unresolved-status statements of §8.2 and CX-5m, or the CX-5 cancellation enums; **no text describes a disconnection of a modern JSON response as cancellation**; a disconnection is logged as `client_disconnected`, never as "cancelled" |
| CA-14 | **Unknown or completed id** → ignored, `202`, no effect; a cancel naming `initialize`, a non-`tools/call` id, a non-string/number `requestId`, or a malformed notification → ignored, `202` (CX-5; D-15 MAY) |
| CA-15 | **Ambiguous:** two in-flight `tools/call` requests with the same id → nothing cancelled, `202`, `cancel_ignored_unmatchable` logged (CX-5, CX-10) |
| CA-16 | **Id type is irrelevant:** a cancel naming number `1` or string `"1"` cancels nothing, whichever type the in-flight request used; `202`, `cancel_ignored_unmatchable` (CX-5) |
| CA-17 | **Races:** a cancel arriving after the response completed, and one arriving after the probe finished but before the response was written: no crash, no effect on any probe; either outcome acceptable (CX-9) |
| CA-18 | A request that is the subject of an ignored cancellation notification is **waiting** on a probe it started; two other callers hold `probe_in_progress: true`: their results are unaffected, the request still returns its normal response and the next call returns the stored result (CX-5, CX-6) |
| CA-19 | **No association state (R71-3):** a source scan finds no map from JSON-RPC ids to requests and no per-request abort handle created for cancellation; after 1,000 mixed requests and cancellation notifications no cancellation-related state exists (CX-5, CX-10) |
| CA-20 | **SDK characterisation (U-17):** in stateless legacy mode, a `notifications/cancelled` reaches Phone B's interception first; the pinned SDK's own handling of the same message is recorded and shown to have no second effect |
| CA-21 | **Modern:** a stray `notifications/cancelled` over HTTP → `202`, no effect on any probe or request (CX-5m); no cancellation state is kept for modern requests |
| CA-22 | **No response suppression (R71-3):** a request named by an ignored legacy cancellation still receives its normal JSON-RPC response (success or error) with the usual HTTP status; the handover lists no response-suppression deviation because none exists (CX-5; U-17) |
| CA-23 | **No-claim test (R6-1):** with modern adopted, closing a JSON response produces handler cleanup and `client_disconnected` only; a scan of source, logs, README and handover finds no statement that modern JSON-response disconnect is MCP cancellation, implemented, supported or compliant; the status "unsupported and unresolved" (U-06, Q-33) appears in the README and handover |
| CA-24 | **Cross-client cancellation cannot occur (R71-3):** Client A sends `tools/call` with id `1` and it completes. Client B (same bearer token) sends a slow `tools/call` with id `1`; it is the **only** in-flight request with that id. A **delayed** `notifications/cancelled` with `requestId` `1`, as sent by Client A, then arrives. Client B's request is **not** cancelled, stopped or suppressed and returns its normal response; its probe is not aborted; the notification gets `202` and `cancel_ignored_unmatchable`. Variants: string `"1"` against number `1`; the delayed notification arriving before B's request is in flight; two delayed notifications; B disconnecting independently still behaves as CA-01. The test **fails** if the single-match case cancels anything (CX-5, CX-10, CX-11) |
| CA-25 | **Absence scan (R71-3):** no code path stops, shortens, suppresses or alters a request's waiting, response or probe because of a `notifications/cancelled`; no README, handover, log or test text describes cross-client cancellation as expected behaviour or describes a request-ID association as implemented (CX-11) |


### 10.8 Outbound, policy, cost and gate tests
**Re-specified from v0.3's retired T-16..T-30 (IN-1).** v0.3's wording gave twelve behaviours for thirteen IDs, so the old mapping cannot be trusted; the behaviours are defined afresh.
| ID | Subject |
|---|---|
| SB-01 | Authentication ordering: auth before Origin, method, body read, and era validation |
| SB-02 | `tools/list` content: exactly three tools, strict empty input schemas, disclosure text on probing tools |
| SB-03 | Happy path: all three tools return schema-valid output when both upstream mocks are healthy |
| SB-04 | Independent facts: a failing health mock never alters the repository fact, and the reverse |
| SB-05 | `deployed_sha` and `deployment_status` are the constant unknown objects in every scenario |
| SB-06 | Outbound header audit: only the fixed headers in §6 are sent; no `Authorization`, `Cookie` or caller-derived header |
| SB-07 | Redirects: a 3xx is never followed, its `Location` never logged or returned |
| SB-08 | Oversize upstream bodies stop at the cap and classify per H7/H8/G9 |
| SB-09 | Log scan: no token, header, URL, body or upstream text in logs |
| SB-10 | Inbound body cap: 64 KiB (P) accepted, +1 byte → `413` |
| SB-11 | Malformed inbound JSON never crashes the server |
| SB-12 | Internal exceptions return only "Internal error" with `isError: true` |

| ID | Subject |
|---|---|
| T-31 | Outbound API referenced only in `safe-fetch.ts` |
| T-32 | No `setInterval`, scheduler library, keep-alive or self-initiated outbound call |
| T-33 | No Render API host, `RENDER_API*`, `GITHUB_TOKEN` or `MCP_AUTH_TOKEN` use in `src/` outside the tripwire list |
| T-34 | Every tool is read-only and issues only `GET` |
| T-35 | Docker context excludes `.env`, tests, markdown; image runs non-root |
| T-48 | Collected outbound host set across all scenarios equals the approved Phone A host and `api.github.com` |
| T-49 | A 3xx to another host, a `Location` with userinfo, and a body full of URLs: none followed, logged or returned |
| OB-01 | Every GitHub request carries exactly `X-GitHub-Api-Version: 2026-03-10`; no health request carries it (DEC-06) |
| CO-01 | Source scan: no billing, payment, plan or Render-account API reference anywhere |
| CO-02 | README text check: states the $0.00 limit, the fail-closed gate FC-1..FC-10, the evidence classes (§9.4.1), what the seven-day rule does and does not mean (§9.4.3), that review and an open gate are not authorisation (§1.1), the pooled-hours and 15-minute keep-awake risk, and that no paid option is supported |
| CO-03 | Dependency inventory: every direct and transitive production dependency listed with licence; none requires payment (static review of the lockfile at build; no installation in this specification phase) |
| CO-04 | **Scope note.** CO-01..CO-03 and every mocked test show properties of the software only (§9.4.1). The handover states that they are not evidence that no platform charge can occur, and cites EC-A records for that |
| FG-01 | The handover holds a confirmation record for every gate item V-1..V-10 with item ID, state observed, capture date and time, **evidence class** (§9.4.1), and artefact reference (file name and checksum; required for EC-A, EC-B and EC-G) (FC-2) |
| FG-02 | The handover holds no gate item whose status is anything other than "satisfied with evidence of the required class". "Unknown", "pending", "not checked", **declaration only (EC-C), documentation (EC-D), assumption (EC-E) or review statement (EC-F) for a provider-state item** all fail (FC-3). **An undertaking is never recorded as proof of an outcome, and V-6(c) "received" is accepted only with an EC-G message that was actually received (never an account-page capture, a settings page, a declaration or an undertaking); V-6(c) is not a gate item under Q-32(B)** |
| FG-03 | **Age, invalidation and reassessment (§9.4.3):** age is computed at each decision point from the capture time inside an EC-A capture **and from the actual received timestamp inside an EC-G message** (gate-open recording and any IA-2). Exactly 168 h passes; 168 h plus one second fails **that decision** (for EC-A and for EC-G alike); a missing or unreadable capture time, **or an EC-G message with no readable received timestamp**, fails; aging alone **changes no recorded state**; a recorded change event (including a documentation or terms change bearing on a relied-on statement, R6-5) invalidates the affected items (all items when the affected set is unclear) regardless of age and returns the gate to CLOSED; a later decision point re-evaluates on the evidence then held (FC-6) |
| FG-04 | The handover carries **OV records** from the owner covering every item, separate from any ER or IA record (§1.1, AS-1, AS-3) |
| FG-05 | The handover carries an **ER record** from ChatGPT stating which evidence it reviewed and that it cannot verify provider state; the record contains no authorisation language and is not described as "verification" (AS-2, AS-6) |
| FG-06 | **IA-1 and IA-2 are two separate records** naming the act, the specification version, the scope and the date; none predates the version it names; none is inferred from an OV or ER record, an open gate, approval of the specification, or an instruction to continue (AS-5) |
| FG-07 | **V-2/V-3 table-driven:** every row of the §9.4.2 table yields its stated V-2 and V-3 result, including: limit above $0.00 fails V-3; payment method present fails both whatever the limit; one relevant workspace not captured fails both; declaration-only fails both; V-3 never passes while V-2 fails |
| FG-08 | **Gate state machine:** the gate opens only on OV for all items **and** an ER record that the evidence is sufficient; neither alone opens it; an open gate never creates IA-1 or IA-2; an IA record never changes the gate. **Aging** (an item older than 7 days) fails the decision at which it is evaluated and changes no recorded state; a **recorded invalidation event** returns the gate to CLOSED; a **later decision point** reassesses (FC-1, FC-6, FC-7, FC-10; §9.4.3). No test requires a clock-driven or scheduled state change |
| FG-09 | **Wording scan** of the README and handover: every verification or cost statement carries "as of <capture or received time>"; none says "compliant" or "zero-cost confirmed" without that qualifier; the seven-day rule is described as a recency filter on decision inputs, with the §9.4.3 limits and no claim of continuing assurance; no sentence equates a review, an approval or an open gate with authorisation |
| FG-10 | **Record inventory (AC-11):** OV, ER, IA-1 and IA-2 are each identifiable as separate records (at least four before deployment); none is a section of another; none substitutes for another |
| FG-11 | **V-6 record:** configuration (a), undertaking (b) and receipt (c) are separate entries; (c) is classified **EC-G** and reads "not evidenced" until an actually received provider-issued message exists as an EC-G file; an account-page capture, a settings page, a declaration or an undertaking is never accepted for (c); no document says receipt was confirmed on that basis; **no record or procedure triggers or provokes a usage event to obtain a notice**; the record states the owner's Q-32 decision (**(B)**, v0.7.8): (c) is a post-deployment operational check that is not a gate precondition, and EG-18 is recorded as resolved by that decision |
| FG-12 | **Documentation-change event (R6-5):** a change-event record for a documentation or terms change contains date, source, what changed and the affected items (all items if unclear); recording it returns the gate to CLOSED (and, after deployment, triggers FC-8); an unrecorded documentation change has no effect on the recorded state; the gate reopens only after the affected D-entries are re-read in a specification revision, an ER record states that the pass conditions remain sufficient, the affected items are re-captured, and FC-7 is met; a documentation change is never accepted as evidence of an account state (EC-D) |

### 10.9 Not testable by mocks (owner's later checks, after approval and the §9.4 gate)
Real cold-start timing; whether Render holds a ~70 s request; real GitHub limits, the real headers that accompany them and egress-IP sharing (U-10); the accuracy of the host's wall clock (U-16); GitHub's acceptance of `2026-03-10` (a relayed documentation finding, D-19) and the unchanged `commit.sha` shape (U-13b, readable in documentation beforehand); neither is a live test; Render health-check behaviour; Claude's real tool timeout; which MCP era and headers Claude's client uses and whether it sends `Origin`; whether the second account accepts the connector; actual Render usage and billing settings; **the authenticity of any EC-A capture (EG-08)**. None may be reported as passed without direct evidence.

---

## 11. Acceptance criteria

Implementation could be considered complete only when all hold, with evidence:

- AC-1 All tests in §10 pass in a recorded run (commands and full output supplied). Any skipped or failing test is listed. Modern-era tests PM-* are either passing or recorded as "not supported" per the Q-21 decision, with EV-24 run instead.
- AC-2 Typecheck and production build succeed (recorded).
- AC-3 `deployed_sha` and `deployment_status` are constant unknown in every scenario (SB-05).
- AC-4 No outbound request carries a credential; no secret appears in any output or log.
- AC-5 Phone B refuses to start with Phone A or Render secrets, destination variables, or placeholder targets present (T-02, RC-01, RC-05).
- AC-6 No code path reaches any host other than the owner-approved Phone A host and `api.github.com` (T-03, T-48, T-49).
- AC-7 No Render API host, key name or deployment endpoint in source (T-33, CO-01).
- AC-8 No self-initiated probing (T-32); wake and instance-hours disclosure present in descriptions, output and README.
- AC-9 No file of Phone A or `github-mcp` is modified.
- AC-10 Handover includes: baseline commit, files created or modified, test commands with actual results, known failures, limitations, reproduction instructions, deliverable inventory.
- AC-11 **Four separately identifiable records** exist before any deployment: OV (covering every gate item), ER (ChatGPT's independent evidence review), **IA-1** (owner authorisation to build) and **IA-2** (owner authorisation to deploy). None is inferred from, merged into or substituted for another, from a passed review, or from an open gate (§1.1; FG-04..FG-06, FG-08, FG-10).
- AC-12 A health result with no observation is `unknown` and never another status (T-36, T-42).
- AC-13 `no_response` only for no status line; `http_failure` only for 4xx/5xx; classification follows §4.6 exactly (CL-01..CL-07).
- AC-14 Every health and repository fact states `source` and observation time (T-42).
- AC-15 Concurrent calls create at most one health probe and one GitHub call and cannot bypass either guard; callers that did not start a probe never wait; the caller that did waits (T-37..T-39, QW-01, QW-02).
- AC-16 Disconnection, cleanup, cancellation and probe execution follow §8.2 and CX-1..CX-11: in both eras a disconnection is handler cleanup only and is **not claimed to be MCP cancellation**; modern JSON-response cancellation/disconnect handling is recorded as **unsupported and unresolved** (U-06, Q-33) and is claimed nowhere; an authenticated legacy `notifications/cancelled` is **classified unmatchable and ignored** (answered `202`, `cancel_ignored_unmatchable`) and an unauthenticated one is rejected `401` with no effect: no single process-wide id match is treated as proof of client identity, no request's waiting or response is stopped by it, and one client's delayed cancellation cannot cancel another client's request (CX-5, CX-10, CX-11; CA-04, CA-24, CA-25); a started probe is **never** aborted by any request-scoped event and its result is stored; no signal derived from an inbound request reaches a probe (CA-01..CA-25). Q-22's conceptual decision is retained; the unmatchable classification is Proposed and unratified; D-15's SHOULD is not met and rests on its "cannot be cancelled" allowance (U-17, RK-05, RK-17).
- AC-17 The approved hostname is matched exactly (T-03, T-48).
- AC-18 Host, repository and branch are owner-approved in writing, quoted verbatim in the handover, compiled in as separate frozen constants, and cannot be changed by input or environment (RC-01..RC-07).
- AC-19 Legacy-era tests PL-*, common tests PC-* and PE-* pass; every deviation from D-09..D-13 is listed in the handover.
- AC-20 README and handover state that the GitHub budget is process-local, resets on restart, does not guarantee availability, and that no token is used.
- AC-21 Zero cost (software properties only): CO-01..CO-04 pass; every direct and transitive dependency is free to use by its declared licence; no payment method, plan change, spend limit or paid service is referenced. This criterion does **not** show that no platform charge can occur (§9.4.1).
- AC-22 Deployment gate: a confirmation record for every item V-1..V-10 with evidence of the required class (§9.4.1) is attached; V-2 and V-3 meet §9.4.2; V-6 meets (a) and (b); **V-6(c) is a post-deployment operational check, not a gate precondition (Q-32 = (B), v0.7.8, O-14)**; each EC-A item (aged from the capture time shown inside the capture) **and each EC-G item, if one exists (aged from the actual received timestamp shown in the message)** is at most 7 days old **at each decision point** (§9.4.3); and FG-01..FG-12 pass, before any deployment.
- AC-23 A held valid GitHub SHA is never discarded by a failure (including a body failure after response headers, RL-26B) or a block (GB-01..GB-05); a replaced health observation appears in `previous` (GB-06).
- AC-24 Authentication uses `crypto.timingSafeEqual` over equal-length digests and no other comparison (AU-01..AU-08).
- AC-25 The two interval guards are separate and do not interact (XC-1..XC-6; GD-01..GD-08).
- AC-26 Era selection and header validation follow the §7.3.3 table exactly, and each deviation of the pinned SDK is recorded (EV-01..EV-26). Client capabilities in `_meta` are not validated by Phone B and no capability is required (PM-13, PM-14).
- AC-27 The gate is fail closed: unknown, **aged at a decision point**, conflicting or under-classed evidence is treated as failed for that decision; a recorded change event returns the gate to CLOSED; documentation, assumptions, declarations, undertakings and review statements never satisfy a provider-state item or prove an outcome (FC-1..FC-10; FG-01..FG-12).
- AC-28 Every GitHub request carries `X-GitHub-Api-Version: 2026-03-10` and no other version (OB-01). Support for that version is recorded as a **documentation finding** (relayed, D-19; not a live API test). U-13b (`commit.sha` and endpoint unchanged under it) is settled from documentation before any build.
- AC-29 Every numeric constant is compiled in `limits.ts` with a correct evidence label (LM-01).
- AC-30 GitHub rate-limit handling follows §8.5 and the RL-3 case table (C1..C8) exactly, with the cases mutually exclusive and each tied to its response class: **C1..C4 apply only to a non-2xx event response; a 2xx ignores `retry-after` (absent, valid or invalid) and, when remaining is valid `0`, follows C5 or C6 only** (RL-28, RL-29). A stated wait (`retry-after`, or the reset when remaining is `0`) is honoured in full and never clamped, capped or doubled; **the one-minute minimum (doubling on consecutive events) applies only to a 403/429 with `retry-after` absent and a valid positive remaining count (C7), whether the reset header is absent, invalid, expired or valid** (the reset applies only when remaining is `0`); **the 3,600 s fallback (doubling) applies only in C2, C4, C6 and C8** (remaining valid `0` with no valid reset, with `retry-after` valid on a non-2xx giving max(`A`, fallback) or absent / ignored on a 2xx; `retry-after` present but invalid on a non-2xx; a 403/429 with `retry-after` absent and remaining absent or invalid) **and never merely because the reset header is missing, invalid or expired when remaining is a valid positive count**. The consecutive-event counter follows RL-3a: an unbroken run; **every received response (status line and headers arrived) that is not an event resets it, including a plain 404 or 5xx without `retry-after` and a 2xx whose body then fails**; **a failure before any response metadata (transport failure) neither increments nor resets it, starts no block and leaves the held SHA**; **a failure after the status and headers arrived (body unreadable, oversize, incomplete or invalid) processes those headers under RL-1..RL-3 exactly as for any response, never discards or reclassifies them, stores no SHA and retains the held SHA** (RL-26, RL-26T, RL-26B); calls that make no request leave it unchanged. A response that is not a rate-limit event, including a 404 or 5xx without `retry-after`, causes no block; no request is made during a block; expiry permits one ordinary attempt only; after 6 consecutive events a terminal stop applies for the rest of the process lifetime; the README states the RL-10 limits and the process-lifetime scope of terminal stop and makes no guarantee and no cross-restart claim (RL-01..RL-29; CL-04; GB-04). No token, scheduler, new destination or budget increase is introduced.
- AC-31 Authority separation: OV, ER and IA are separate records; passing a review or opening the gate authorises nothing (§1.1; FG-04..FG-06, FG-08, FG-09).
- AC-32 The seven-day rule is implemented and described exactly as §9.4.3: a maximum evidence age at each decision point; aging changes no recorded state; invalidation by a recorded event (including a documentation or terms change bearing on a relied-on statement, recorded and assessed per §9.4.3) closes the gate; later decision points reassess; no scheduler; no claim of continuing assurance, including none about documentation changes not yet noticed (FG-03, FG-08, FG-09, FG-12).
- AC-33 Inbound `Content-Type` follows §7.1 step 4a: strict `application/json` (charset `utf-8` only) → otherwise `415` before the body is read, after authentication, Origin and method, with the body cap intact (PC-09..PC-11).
- AC-34 `Bearer` scheme matching is case-insensitive, the token is case-sensitive and compared only by `crypto.timingSafeEqual` over equal-length digests (AU-01..AU-08).

---

## 12. Proposed deliverables (nothing created now)
**Repository destination (owner's answer, 2026-12-01; O-20).** The implementation files below are to live in the **existing Phone B repository `spectraja6-byte/phone-b-tier1`** (Q-6), the same repository that holds this specification and that Q-19 names as the monitored repository. No separate implementation repository is proposed. Nothing is created, uploaded or changed by this statement, and it is not an authorisation (IA-1, §1.1). Because a package that replaces the whole branch state would delete any file it omits, any future package must contain the **complete** intended repository tree, including the specification file(s) kept there.

The following files are proposed for that repository: `src/{main,server,index,auth,era,config,limits,approved-targets,destinations,classify,coordinator,probes,safe-fetch,tools,log}.ts`, `test/*.test.ts`, `Dockerfile`, `.dockerignore`, `.gitignore`, `package.json`, `package-lock.json`, `tsconfig.json`, `README.md` (deployment steps, wake and hours disclosure, the $0.00 fail-closed gate, secret rules, budget statement). No `CHECKPOINT.md` is created by this work.

---

## 13. Complete unresolved-question register

Status key: **SETTLED / RETAINED** = decided and retained, not reopened; **UNRATIFIED** = proposed and explicitly not ratified; **OWNER** = only the owner can decide or verify; **REVIEWER** = awaiting ChatGPT; **PROPOSED** = v0.5 contains a proposal awaiting approval; **UNVERIFIED** = needs later evidence. Nothing here is decided by me.

| ID | Question | Status | Notes |
|---|---|---|---|
| Q-1 | Health timeout | **UNRATIFIED** (REVIEWER / OWNER) | 70 s with 75 s watchdog (P); alternative 25 s. Depends on U-02, U-03, U-07. Not ratified |
| Q-2 | Acknowledgement parameter on probing tools | PROPOSED | No (adds friction without protection) |
| Q-3 | Token variable name and minimum length | OWNER | `STATUS_AUTH_TOKEN`, 32 characters (P) |
| Q-4 | Values of the two separate guard intervals and the GitHub budget | **UNRATIFIED** (REVIEWER) | 10 s and 10 s and 30 per hour (P), all untested; neither stops R-03. The rate-limit numbers added in v0.5 are separate (Q-27) |
| Q-5 | Render runtime: Docker or native Node | OWNER | Interacts with Q-17 |
| Q-6 | Phone B repository name and visibility | OWNER | **Answered by the owner (v0.7.6, O-12); the implementation files are also to live here (v0.7.14, O-20):** `spectraja6-byte/phone-b-tier1`, Public as shown in the owner's screenshot. Not independently verified; the owner may change visibility |
| Q-7 | Do Render health checks keep Phone B awake | UNVERIFIED | Feeds C-3; V-7 |
| Q-8 | Is 60/hour per IP enough on Render's shared egress | UNVERIFIED | Possible normal outcome is `known` (cached) or `unknown` with `rate_limited` |
| Q-9 | Extra DNS/IP validation | **SETTLED: Option A** | Residual risk in §5.4 |
| Q-10 | GitHub API version header | **SETTLED: `2026-03-10`** | Support recorded as a documentation finding (relayed, D-19; not a live test). `commit.sha`/endpoint unchanged under it still open (U-13b). Not reopened |
| Q-11 | Branch endpoint vs commit endpoint with `application/vnd.github.sha` | **RETAINED: branch endpoint** | Preserved per the 25 Nov instruction (O-04). v0.4 labelled it PROPOSED; no separate ratification record was supplied |
| Q-12 | Keep Phone B's own `/health` open | OWNER | Unauthenticated surface; reveals only `{"ok":true}`; interacts with C-3 |
| Q-13 | Hostname pattern | RESOLVED in proposal | Exact owner-approved host; value is Q-19 |
| Q-14 | Stability of Phone A's `/health` contract | **CONFIRMED by the owner (2026-12-01, O-20)** | The owner confirmed that the contract is stable (wording not supplied to me). An owner statement, not evidence (EC-C); unverified by me. It authorises no probing of Phone A and no change to Phone A. A change would still make Tier 1 report `unexpected_response` |
| Q-15 | Second account is Free and accepts the connector | OWNER / UNVERIFIED | D-06 vs D-08 conflict stands (U-03, U-04) |
| Q-16 | How `CHECKPOINT.md` records Tier 1 output | OWNER | Never a deployed commit; only branch head SHA with its observation time |
| Q-17 | Dependency set, SDK line and base-image pinning | OWNER / REVIEWER | Must support §7 era choice (U-05); only free software (U-12) |
| Q-18 | Busy semantics | **SETTLED: immediate return** | Cached observation if held, else `unknown` + `probe_in_progress`; no duplicate probes |
| Q-19 | Exact Phone A hostname; monitored repository and branch; confirmation the repository is public | OWNER | **Supplied by the owner on 2026-11-29 (O-19); unverified by me.** (a) the Phone A hostname was supplied in the owner's message; **its value is deliberately not reproduced in this document, which sits in a Public repository** (A-25); it is held in the owner's message and notes and is compiled in only under a separate IA-1; (b) repository `spectraja6-byte/phone-b-tier1`, branch `main`; (c) public: yes (the owner's confirmation; I saw the Public badge in the owner's screenshot only). Nothing is compiled in or built (no IA-1) |
| Q-20 | `Origin` policy | **UNRATIFIED** (REVIEWER / UNVERIFIED) | Empty allow-list proposed; client behaviour unknown (U-01) |
| Q-21 | Era support | **RETAINED: legacy required; modern conditional on demonstrated need and a pinned SDK** | §7.3.2; depends on U-01, U-05 |
| Q-22 | Cancellation interpretation | **RETAINED (concept); semantics corrected; request-ID association WITHDRAWN in v0.7.2; unmatchable classification PROPOSED (REVIEWER)** | A started probe is coordinator-owned and never aborted by a request-scoped event. Legacy `notifications/cancelled` is **ignored as unmatchable** (CX-5), because client identity cannot be reliably established and a single process-wide id match could cancel another client's request (CX-10). **A modern JSON-response disconnect is not claimed to be MCP cancellation (unresolved, Q-33).** Open: reading D-15's "cannot be cancelled" as covering an unmatchable cancellation, and D-15's SHOULD (stop processing, send no response) not being met (U-17, RK-05, RK-17). Ratification not seen, none asserted |
| Q-23 | Render billing safeguards and account configuration and the §9.4 gate | OWNER | Items V-1..V-10 with the evidence class each needs (§9.4.1); gate CLOSED |
| Q-24 | Does "do not make callers wait" apply to the initiating caller | **SETTLED: the initiating caller waits** | Callers that did not start the probe never wait |
| Q-25 | Retirement of v0.3's T-16..T-30 and acceptance of SB-01..SB-12 as their re-specification | **RETAINED** | Preserved per O-04. v0.2 text was not available; v0.3 gave 12 behaviours for 13 IDs |
| Q-26 | The age limit for gate evidence at each decision time | **UNRATIFIED** (REVIEWER / OWNER) | 7 days (P). Its meaning is specified in §9.4.3; the number is not ratified and is not derived from any provider rule |
| Q-27 | **New (revised in v0.6).** Rate-limit values and choices (§8.5): `RL_MIN_BLOCK` 60 s (documented minimum) with doubling; `RL_FALLBACK_BLOCK` 3,600 s; `RL_ESCALATION_CAP` 86,400 s (own components only; unreachable at `RL_TERMINAL_EVENTS` 6); `RL_TERMINAL_EVENTS` 6; digits-only `retry-after` ≥ 1 with HTTP-date invalid; **every** 403/429 treated as a rate-limit event | PROPOSED (REVIEWER) | Trade-offs: a non-rate-limit 403 blocks for at least a minute; the fallback is not documented as a safe wait. Values untested and unratified |
| Q-28 | **New.** Whether the owner wants a post-deployment re-verification cadence for gate evidence | OWNER / REVIEWER | Absent one, the specification gives no continuing assurance (§9.4.3) |
| Q-29 | **New.** Whether FC-7's requirement that both OV and an ER record exist before the gate opens is the intended governance, given that it makes ChatGPT's availability a dependency | OWNER / REVIEWER | Retained from v0.4; confirmation requested |
| Q-30 | **New.** Whether EC-A (an owner-supplied provider-state capture with capture time and account identity visible) is an acceptable evidence form, given it cannot be authenticated by me or by ChatGPT, or whether another form is required | REVIEWER / OWNER | §9.4.1; EG-08 |
| Q-31 | **New.** Whether the reviewer and owner accept the §8.5 RL-10 residual: block state, doubling count and held SHA are process-local and lost on restart or spin-down, so GitHub may be contacted while still limiting | PROPOSED (REVIEWER / OWNER) | Persisting state would need storage Tier 1 does not include |
| Q-32 | **New (restated in v0.7); decided in v0.7.8.** Policy choice for the owner: is **actual receipt of a provider-issued usage notice (V-6(c), EC-G)** **(A) mandatory before deployment** (the gate cannot open until a real notice has been received and evidenced; a notice may not exist before deployment, and none may be provoked to obtain one), or **(B) verified during later operations** (V-6(c) becomes an operational check with its own record after deployment, and the gate opens on V-6(a) and (b) alone; this relaxes a fail-closed condition) | **OWNER** (reviewer may comment) | **DECIDED: (B), by the owner, 2026-11-29 (O-14); adopted in v0.7.8; independent inspection pending.** The decision relaxes a fail-closed condition and is recorded as such. **Conditions:** (1) V-2, V-3 and V-5 stay fail-closed gate preconditions and FC-5 is unchanged; (2) V-6(a) (EC-A) and V-6(b) (undertaking) stay gate preconditions; (3) V-6(c) is a recorded post-deployment check; the owner sets a review date in the IA-2 record (no value is proposed here; Q-28 stays open); until a real notice is received it reads "not evidenced" and receipt is claimed nowhere; (4) a provider usage or limit notice received after deployment is recorded as the EC-G evidence for (c) if (c) is not yet evidenced and is, independently, an invalidation event (FC-6(2), FC-8): the gate returns to CLOSED for any further decision, nothing is stopped automatically (Tier 1 has no mechanism) and the owner acts by hand; (5) no usage, bandwidth, build or limit event may be provoked to obtain a notice; (6) Q-28 (re-verification after deployment) remains the owner's open decision. **EG-18 is resolved:** because (c) no longer gates anything, the evidence for (c) can no longer close the gate that it was meant to open. The "best practice" reasoning behind (B) is mine and was not checked against documentation (A-20); the gate stays CLOSED for the other reasons in §15.3 |
| Q-33 | **New.** Modern-era cancellation over JSON responses: **(A)** keep JSON-only responses and record modern JSON-response cancellation/disconnect handling as **unsupported and unresolved** (the v0.7 position), or **(B)** deliberately change modern responses to a documented SSE transport so that the D-16 signal applies (a design change affecting §7.1 step 8, PC-04, PC-05 and the SDK choice). Moot unless modern support is adopted (Q-21) | REVIEWER / OWNER | Undecided. (A) is the current text only because it claims nothing the documentation does not establish; it is not a ratified decision |
| Q-34 | **New.** Terminal-stop policy (§8.5 RL-12a): **(a)** is a process-lifetime terminal stop after 6 consecutive rate-limit events acceptable, given that a restart clears it and gives no cross-restart protection; **(b)** is reusing `rate_limit_reset_pending` for it acceptable, or should a distinct reason value be added (a schema change) | OWNER / REVIEWER | Undecided. Terminal stop is specified as the defensible position (D-02: stop after a number of retries); acceptance of its limits is requested, not assumed. Q-31 stays open |
| Q-35 | **New (v0.7.2; extended in v0.7.3).** Consecutive-event counter policy (§8.5 RL-3a): **(a)** every received response (status line and headers arrived) that is not an event (a non-event 2xx, or a non-2xx without `retry-after`) resets `n`, so an alternation of events and non-event responses never reaches terminal stop; **(b)** a failure before any response metadata (transport failure) neither increments nor resets `n` and starts no block; **(c)** (R72-2) a failure after the status and headers arrived (body unreadable, oversize, incomplete or invalid) is a received response: its headers are processed under RL-1..RL-3, it increments `n` and blocks if it is an event and otherwise resets `n`, no SHA is stored and the held SHA is kept | REVIEWER (owner may comment) | **Proposed, unratified.** (a) follows the finding that two events separated by a non-event response are not consecutive; (b) is Phone B's conservative choice; (c) follows from not discarding rate-limit information already received. Each event still blocks; the 10 s guard and 30-per-hour budget still apply. Q-31 and Q-34 stay open |
| Q-36 | **New (v0.7.9, R78-3); decided in v0.7.12.** Alert-delivery residual (RK-20): does the owner accept that under Q-32(B) the first deployment may go ahead without evidence that an actual provider usage notice has reached the owner's mailbox | **OWNER** | **DECIDED: ACCEPTED by the owner, 2026-11-29 (O-18); recorded in v0.7.12; independent inspection pending.** The acceptance is limited to that residual: V-6(c) is not a preventative cost control, protection rests on V-2, V-3, V-5 and the owner's manual response, and nothing stops Phone B automatically. It is an owner decision, not inferred from Q-32(B), which is unchanged. **It does not open the gate or authorise anything;** the gate stays CLOSED for the reasons in §15.3 |

---

## 14. Decisions and verifications requiring the project owner's confirmation

**Owner decisions (nothing assumed)**
1. **Q-19 (a):** the exact hostname of Phone A to compile in. **Supplied by the owner (2026-11-29, O-19); value not reproduced here (A-25); unverified by me.**
2. **Q-19 (b):** the monitored repository (owner and name) and branch. **Supplied (O-19): `spectraja6-byte/phone-b-tier1`, branch `main`;** this is the Phone B specification repository (A-26); unverified by me.
3. **Q-19 (c):** confirmation that the monitored repository is publicly accessible. **Supplied (O-19): yes;** I saw the Public badge in the owner's screenshot only; unverified by me.
4. **Q-6:** Phone B repository name and public/private visibility. **Answered (v0.7.6, O-12):** `spectraja6-byte/phone-b-tier1`, Public as shown; unverified by me.
5. **Q-15:** whether the second Claude account exists on a plan that permits one custom connector, and that it adds a connector with a bearer-token header (U-04). This is a Team B environment fact.
6. **Q-3, Q-5, Q-12, Q-16, Q-17** as listed in §13 (**Q-14 was confirmed by the owner on 2026-12-01, O-20**), and the owner parts of Q-28, Q-29, Q-30 and Q-31. **Q-32 is decided (B, v0.7.8, O-14).**
7. **Q-36 (alert-delivery residual, RK-20):** **DECIDED: the owner accepts** (2026-11-29, O-18; v0.7.12) that under Q-32(B) the first deployment may go ahead without evidence that an actual provider usage notice has reached the owner's mailbox. The acceptance was an explicit owner decision, not inferred from choosing Q-32(B). It opens nothing and authorises nothing.
8. **IA-1** (build), **IA-2** (deployment) and any **IA-3**: separate written authorisations (§1.1). Not requested here, and not implied by this document, by any review of it, or by an open gate.

**Gate items (FC-2). The owner supplies OV for each; I cannot and did not inspect any of these.** Each item names the evidence class it needs (§9.4.1). Anything not shown as "Pass" fails (FC-3). Evidence age is checked at each decision time (§9.4.3).
| ID | Verification | Class required | Pass only if | Otherwise |
|---|---|---|---|---|
| V-1 | Which Render workspace and plan hosts Phone A, and whether Phone B would be in the same workspace (shared 750 hours, 5 GB, 500 build minutes) | EC-A: workspace and plan pages for Phone A's workspace and for the workspace intended for Phone B | Both workspaces and plan names recorded as shown, and whether they are the same workspace | Fail |
| V-2 | Whether any payment method is registered | EC-A | **Exactly as §9.4.2:** no payment method on the account billing profile or any relevant workspace, each captured with its time. Necessary, not sufficient | Fail if one exists, cannot be seen, cannot be excluded, a relevant workspace is not captured, or evidence is below EC-A |
| V-3 | Whether any spend limit exists and what it covers | EC-A | **Exactly as §9.4.2:** state shown; no limit above $0.00; provider-stated scope recorded or "scope not stated"; control recorded as **not relied upon**; **V-2 passed**. A configured limit of any value is never proof that no charge can occur | Fail if any condition is unmet, including whenever V-2 fails |
| V-4 | Auto-deploy setting (each deploy uses build minutes). (i) Phone A's current setting. (ii) Phone B's intended setting. **Owner's stated intention (2026-12-01, O-20):** upload the package to the `main` branch of the Phone B repository through Zip2Git, followed by Render automatic deployment. This is an EC-C undertaking only; it is not evidence that Render is configured for it and not an authorisation to change any Render setting | (i) EC-A. (ii) EC-C **undertaking** (the Phone B service does not exist yet), re-captured as EC-A at first deployment under IA-2 | (i) captured; (ii) the owner's decision recorded and labelled an undertaking | Fail if (i) is missing or (ii) is unrecorded |
| V-5 | Current usage of instance hours, outbound bandwidth and build minutes; a commitment to monitor | EC-A for the usage; EC-C **undertaking** for the commitment | Captures with values and times; the commitment recorded and labelled an undertaking. The commitment is not assurance | Fail if usage is not captured |
| V-6 | Usage-limit notices. **(a) Configuration:** the address and settings that receive usage notices. **(b) Undertaking:** to keep it configured and to read the notices. **(c) Actual receipt (post-deployment operational check, Q-32(B), v0.7.8):** a provider-issued usage notice was really received by the owner | (a) EC-A (the account's notification settings page); (b) EC-C **undertaking**; (c) **EC-G** (a received provider-issued message, **not** an account-page capture) | **Gate (Q-32(B), O-14):** V-6 passes at the gate on **(a) and (b) alone**. **(c) is not a gate precondition**; it is a recorded operational check after deployment. **(c) is never satisfied by a declaration, an undertaking, an account-page capture or a settings page.** Until an actual notice exists, (c) is recorded "**not evidenced**" and receipt is **not claimed anywhere**. The first real notice received after deployment is recorded as the EC-G evidence for (c) **and**, independently, is an invalidation event (FC-6(2)); no distinction between the two roles is needed because (c) no longer gates anything. **No usage limit, bandwidth, build or other event may be triggered or provoked to cause a notice** | Fail if (a) is not captured or (b) is not recorded. (c) never fails the gate. The owner sets a review date for the (c) check in the IA-2 record (interacts with Q-28); a missed date is recorded, not hidden. The remaining gap is EG-14 (post-deployment); EG-18 is resolved by Q-32(B) |
| V-7 | (i) Phone A's health-check setting. (ii) No external monitor or scheduled caller targets Phone A or Phone B. (iii) No Render health-check path is configured for Phone B | (i) EC-A. (ii), (iii) EC-C **undertakings** (absence cannot be captured; Phone B does not yet exist) | (i) captured; (ii) and (iii) recorded and labelled undertakings. Wanting a health-check path is a specification change (Q-12). The R-03 residual stays | Fail if (i) is missing or (ii) or (iii) is unrecorded |
| V-8 | The second Claude account is not on a paid plan, offers the custom connector, and no paid connector feature is needed | EC-A: plan page and connector settings page of that account. No connector is added to obtain evidence (that would be an external configuration change) | Plan shown as not paid; custom connector offered; no paid feature needed | Fail if unconfirmed |
| V-9 | No other billable Render resource (custom domain, disk, database, cron job, second service) is attached | EC-A: the resource list of each relevant workspace. Phone B's own future resources: EC-C undertaking | Nothing billable beyond the intended services | Fail if unconfirmed |
| V-10 | Dependency licences and cost status at build (CO-03) | EC-B: lockfile with declared licence metadata and the licence list. This exists only after a build, so the gate cannot open before then | Every dependency listed with its declared licence; none requires payment. Declared metadata, not a legal opinion | Fail if incomplete |


**Reviewer items for ChatGPT (not owner items):** the unratified Q-1, Q-4 values, Q-20 and Q-26; the new or revised proposals Q-27, Q-29, Q-30, Q-31 and Q-35; and the Q-22 unmatchable classification. **Q-32 is decided (B, v0.7.8, O-14) and is not a reviewer position; any reviewer comment on it is an inspection comment, not an open item.** Retained decisions (Q-9, Q-10, Q-11, Q-18, Q-21, Q-22 concept, Q-24, Q-25) are not reopened. Ratification records for Q-11, Q-21, Q-22 and Q-25, if any exist, were not supplied.

---

## 15. Dependencies, risks and deployment blockers

### 15.1 Outstanding dependencies
| ID | Dependency | Owner of the dependency |
|---|---|---|
| DEP-1 | Full text of ChatGPT's v0.4 review (and the v0.3, v0.2 and v0.1 reviews) and of Governance Protocol v1.0, to confirm that no finding beyond RF-1..RF-6 exists and that the required report format is met | Owner |
| DEP-2 | Owner decisions in §14 (Q-15, Q-3, Q-5, Q-12, Q-16, Q-17). **Q-14 is confirmed** (v0.7.14, O-20; unverified by me) and is listed here only for traceability. **Q-19 is supplied** (v0.7.13, O-19; unverified by me) and is listed here only for traceability. **Q-6 is answered** (v0.7.6, O-12; unverified by me; no longer undecided) and is listed here only for traceability | Owner |
| DEP-3 | Reviewer positions on the unratified Q-1, Q-4 values, Q-20, Q-26 and the proposals Q-27, Q-29, Q-30, Q-31, Q-35 and the Q-22 unmatchable classification (Q-32 is decided (B) and is not listed); ratification records, if any exist, for Q-11, Q-21, Q-22, Q-25 | ChatGPT |
| DEP-4 | Read-only documentation checks still open: **U-13b**, U-06 (modern JSON-response cancellation), U-14, U-15, and the real headers behind U-10. Done in v0.6: D-02, D-15..D-18 (read), D-19 (relayed). No live call, no spending | Reviewer/owner decide whether a later specification-only step does the rest |
| DEP-5 | Team B environment confirmations: second account plan and connector availability, which MCP era its client speaks (U-01, U-04, V-8) | Owner (Team B) |
| DEP-6 | SDK line choice and stability evidence (U-05, D-14) | Owner / ChatGPT |
| DEP-7 | **Separate explicit written authorisations IA-1 (build) and IA-2 (deployment)** (§1.1; DEC-09). Not requested here and not implied | Owner |
| DEP-8 | Owner-supplied EC-A captures for V-1..V-9 (§9.4.1, §14), (an EC-G message for V-6(c) is **not** required for the gate under Q-32(B), v0.7.8; it is a post-deployment check) | Owner |
| DEP-10 | Owner decision on the alert-delivery residual (Q-36, RK-20): **decided, accepted by the owner (v0.7.12, O-18)**; kept for traceability, no longer an open dependency | Owner |
| DEP-9 | An ER record from ChatGPT on the supplied gate evidence (§1.1) | ChatGPT |

### 15.2 Risks
| ID | Risk | Effect | Status / handling |
|---|---|---|---|
| RK-01 | Zero cost cannot be established (payment method, shared pool, billing unknowns) | Charge or suspension | Gate CLOSED (FC-1..FC-10); C-1..C-11 |
| RK-02 | Claude's client speaks an MCP era Phone B does not serve | Connector fails | Q-21; U-01; EV rows; legacy required |
| RK-03 | The SDK line for modern support is alpha or unstable | Instability or churn | D-14; U-05; modern conditional |
| RK-04 | The §7.3.3 table differs from the dated 2026-07-28 text (location of the version field, header rules) | Wrong validation outcomes | U-14; table Proposed; tests record deviations |
| RK-05 | The disconnection/cancellation interpretation is ratified differently (probe aborted by request-scoped events, or cancellations required to be matched through a reliable client identity instead of ignored) | Rework of CX-3, CX-5 and the CA tests | Q-22; rejected alternative documented (§8.2) |
| RK-06 | GitHub changes the response shape of the branches endpoint under `2026-03-10` (the version itself is documented as supported, D-19), or rejects the header | Repository fact permanently `upstream_error`/`invalid_response` | U-13b; CL-07 and GB-01 keep a held SHA; verify by documentation before build |
| RK-07 | GitHub's per-IP limit is exhausted on Render's shared egress | `rate_limited`; stale or unknown SHA | Q-8; held-SHA rule; no token will be added |
| RK-08 | Pooled instance hours exhausted by Phone A usage plus Phone B | Free services suspended, including Phone A | C-2, C-3; V-5, V-7; R-03 |
| RK-09 | Approved Phone A hostname later registered by another party | Phone B reports `up` for an impostor | Accepted (Q-9); owner practice (§5.4) |
| RK-10 | A further review finding exists that the six restated areas omit | v0.5 incomplete | **Unknown**; DEP-1; EG-01 |
| RK-11 | v0.3's references to v0.2 content cannot be checked | Lost test coverage | IN-1, Q-25 |
| RK-12 | Second account unavailable or not Free | Phone B cannot be connected | U-04; V-8; DB-4 |
| RK-13 | The v0.3 documentation conflicts (D-05 wording, D-08) are never reconciled | Wrong assumptions on suspension or Free access | Kept visible; gate treats as fail (FC-5) |
| RK-14 | EC-A captures are owner-supplied and cannot be authenticated | A false or mistaken capture could open the gate | Stated limit (§9.4.1); ER reviews sufficiency only; Q-30; EG-08 |
| RK-15 | The seven-day rule or an open gate is read as continuing assurance | False confidence that no charge can occur | §9.4.3, §9.4.4; FG-09 wording scan; Q-28 |
| RK-16 | Rate-limit state is lost on restart or spin-down, the egress address is shared, or the host wall clock is wrong (U-16) | GitHub may be contacted while still limiting, with a ban risk (D-02); a wrong block duration | §8.5 RL-9, RL-10; stated limits, not a guarantee; Q-31 |
| RK-17 | Legacy cancellations are ignored as unmatchable (CX-5), so a client that cancels still waits for its request's normal response and D-15's SHOULD is not met | The client's wait is not shortened by cancelling; a reviewer may read D-15 as requiring cancellation | CX-5, CX-10, CX-11: nothing is cancelled, so no request can be wrongly cancelled; waits are bounded by the §8.1 timeouts; tests CA-04, CA-14..CA-16, CA-24, CA-25 |
| RK-18 | A documentation or terms change that bears on a relied-on statement is never noticed or recorded | The gate rests on an outdated statement | §9.4.3 and FC-8 (recording and assessment); Phone B cannot detect it; Q-28 |
| RK-19 | An alternation of rate-limit events and received non-event responses keeps resetting the run, so terminal stop is never reached (RL-3a) | GitHub is contacted repeatedly | Each event still blocks (at least 60 s, doubling within a run); the 10 s interval guard and the 30-per-hour budget apply; state is process-local; Q-35, Q-34 |
| RK-20 | **Alert-delivery residual (v0.7.9, R78-3).** Q-32(B) allows the first deployment without evidence that an actual provider usage notice has reached the owner's mailbox (V-6(c) is not evidenced before deployment). Alerts can be delayed, missed or unauthenticated (§9.4.1, EG-08), and nothing stops Phone B automatically on a notice | A usage or limit condition could go unnoticed or be noticed late; the cost protection before and after deployment rests on V-2, V-3, V-5 and the owner's manual response, not on V-6(c) | **ACCEPTED by the owner on 2026-11-29 (Q-36, v0.7.12, O-18), as an explicit decision and not inferred from the choice of Q-32(B).** The acceptance does not open the gate. V-6(c) is not a preventative cost control. Q-28 and the IA-2 review date (V-6) apply; EG-14 |

### 15.3 Deployment blockers (all must clear; none authorises implementation)
| ID | Blocker |
|---|---|
| DB-1 | The $0.00 gate is CLOSED; V-1..V-10 not confirmed (FC-1) |
| DB-2 | Implementation not authorised: no IA-1 exists (DEC-09, §1.1). The specification is not approved: v0.6, v0.7, v0.7.1, v0.7.2, v0.7.3 and v0.7.4 were reviewed and returned findings (R7-1 and R7-2; R71-1..R71-4; R72-1..R72-3; R73-1; R74-1..R74-4; the v0.7.4 inspection was by Gemini (referred to by the owner as "Gemini 4 Hydrogen")), v0.7.5 passed that inspection (an ER-type record, not IA-1), v0.7.6 was inspected by Gemini and returned three record-keeping items (R76-1..R76-3), v0.7.7 passed Gemini's inspection, v0.7.8 returned three findings (R78-1..R78-3), v0.7.9 returned one non-blocking finding (R79-1), v0.7.10 was inspected by Gemini with one non-blocking note (R710-1), v0.7.11 passed Gemini's inspection, v0.7.12 passed Gemini's inspection, v0.7.13 returned three record-keeping items in ChatGPT's planning review (R713-1..R713-3), and v0.7.14 awaits independent review. Approval would not itself be IA-1 |
| DB-3 | Q-19 values: supplied by the owner on 2026-11-29 (O-19) and unverified by me: hostname (value not reproduced, A-25), repository `spectraja6-byte/phone-b-tier1`, branch `main`, public yes. Nothing is compiled in or implemented; the gate stays CLOSED |
| DB-4 | Second-account connector availability unverified (U-04, V-8) |
| DB-5 | Client MCP era unknown (U-01) and Q-21 undecided |
| DB-6 | GitHub support for `2026-03-10` is recorded as a documentation finding (relayed, D-19); that `commit.sha` and the branches endpoint are unchanged under it is **not yet confirmed (U-13b)** |
| DB-7 | SDK line unselected or unstable (U-05, Q-17) |
| DB-8 | Phone B repository name and visibility: **answered by the owner (v0.7.6, Q-6, O-12)**, unverified by me; no longer a blocker |
| DB-9 | Documentation conflicts D-05 and D-08 unresolved (U-03) |
| DB-10 | Dependency licence and cost check not done (U-12, V-10) |
| DB-11 | No ER record on the gate evidence and no separate IA-2 for deployment (§1.1, FC-7) |
| DB-12 | No EC-A evidence has been supplied for V-1..V-9 (§9.4.1), no EC-G message exists for V-6(c) (not required for the gate under Q-32(B), v0.7.8), and Q-32 is decided (B) pending inspection |

---

## 16. Explicit exclusions
- No Render API, deployment endpoints, keys, logs or dashboard automation; no inference of deployment state from any signal.
- No change to Phone A or `github-mcp`, including `/health`; no authenticated calls to Phone A.
- No GitHub token, ever, including to overcome rate limits. No write operations, restart, redeploy, configuration change or secret retrieval.
- No user- or environment-supplied URL, host, path, repo, ref, interval, timeout or budget. No multi-repo support.
- No DNS/IP-range validation in Tier 1 (Q-9).
- No shared interval guard, in-flight flag or counter between the two coordinators (XC-1..XC-6).
- No request-scoped abort signal reaches a probe (CX-3).
- No polling, scheduling, keep-alive, background tasks or notifications. No automatic retries.
- No persistence across restarts, no database.
- No paid service, subscription, upgrade, dependency, usage purchase, payment-method registration or change, spend limit or billing configuration, and no paid alternative as a workaround.
- No Cloudflare work.
- No logs or telemetry with upstream text, URLs or credentials.
- No claim of "healthy deployment"; only the separately qualified facts in §4.
- No GitHub request during a rate-limit block, no automatic retry, and the block durations of §8.5 RL-3 (including the fallback in the cases C2, C4, C6 and C8 only, where rate-limit information is missing, malformed or expired as RL-3 states; C2 and C4 apply to a non-2xx response only, and a 2xx with remaining `0` follows C5 or C6); no claim that this is a guarantee (§8.5 RL-10).
- No reliance on a spend limit, documentation, a default, an assumption, a declaration or a review statement as proof of zero cost (§9.4).
- No claim that a passed review, an approved specification or an open gate authorises any act (§1.1).
- No claim that a transport disconnection, in either era, is MCP cancellation (modern JSON-response cancellation is unsupported and unresolved, U-06, Q-33); no abort of a started probe by any request-scoped event; **no cross-client cancellation: every authenticated legacy `notifications/cancelled` is classified unmatchable, ignored, answered `202` and logged (`cancel_ignored_unmatchable`); an unauthenticated one is rejected through the normal authentication handling with `401` and has no effect; no request-ID association exists, and none cancels any request (§8.2 CX-5, CX-10, CX-11; CA-04; R72-3, R73-1)**.
- No scheduler or monitor to close the gate or detect change events automatically (§9.4.3).
- No action that triggers or provokes a usage limit, bandwidth, build or other billable or notice-producing event in order to obtain evidence (V-6(c), EC-G).

---

## 17. Statement of status

This is a draft for independent review (v0.7.14: a narrow record-keeping revision of v0.7.13 recording three owner inputs and ChatGPT's planning-review items R713-1..R713-3, §A.000000000000000). It is **not approved**. v0.7.13 recorded the owner-supplied Q-19 values (§A.00000000000000). v0.7.12 recorded the owner's Q-36 decision (accepted, §A.0000000000000) and passed Gemini's inspection. v0.7.11 was an ID correction of v0.7.10 addressing note R710-1 (§A.000000000000) and passed Gemini's inspection. v0.7.10 was a record-keeping correction of v0.7.9 addressing finding R79-1 (§A.00000000000). v0.7.9 was a narrow correction of v0.7.8 addressing findings R78-1..R78-3 (§A.0000000000). v0.7.8 adopted the owner's Q-32 decision (B) (§A.000000000; it relaxes a fail-closed condition and is stated as such). v0.7.7 (a record-keeping revision, §A.00000000) passed Gemini's inspection. v0.7.6 recorded the owner's Q-6 answer and tidied three cosmetic items (§A.0000000); v0.7.5 addressed items R74-1..R74-4 of the inspection of v0.7.4 by Gemini (referred to by the owner as "Gemini 4 Hydrogen"), the owner-assigned replacement inspection reviewer (§A.000000); v0.7.4 addressed the single finding R73-1 of ChatGPT's review of v0.7.3 (§A.00000); v0.7.3 addressed the three findings of the review of v0.7.2 (R72-1..R72-3, §A.0000); v0.7.2 addressed the four findings of the review of v0.7.1 (R71-1..R71-4, §A.000), and v0.7.1 and v0.7 addressed earlier findings; all are retained except where a later matrix supersedes them. v0.7 was a narrow correction of v0.6 that addresses ChatGPT's review findings on v0.6 as relayed in the owner's instruction (R6-1..R6-5, §A.00); the v0.6 corrections of the v0.5 findings (R5-1..R5-6, R5-A..R5-D, §A.0) are retained except where §A.00 supersedes them; v0.5's corrections of the v0.4 findings (RF-1..RF-6) are retained except where §A.0 supersedes them; it cannot confirm that those six are the whole review (DEP-1, RK-10, EG-01) and cannot certify conformance to Governance Protocol v1.0 beyond the principles stated (§0.2). No earlier v0.5 draft could be recovered; this version was reconstructed from v0.4 (§0.1). No decision was reversed; the retained decisions and the unratified items are listed in §A.2 and §13. Its numbers outside the Documented, Derived and Decided rows are untested proposals (§B.6). Several documentation sources conflict or were not fetched (D-05, D-08, U-06, U-13b, U-14, U-17, U-18). The $0.00 outcome is **not** established, so the deployment and cost gate is **CLOSED** (§9.4). Owner decisions (§14) and reviewer positions (DEP-3) are open, **except Q-32, which the owner decided in v0.7.8 (B), and Q-36, which the owner decided in v0.7.12 (accepted)**; the alert-delivery residual (RK-20) is an accepted residual risk (§18.5). **A passed review of this document is an ER record, not an authorisation:** Phone B implementation remains NOT AUTHORISED until the owner records a separate IA-1, and deployment, spending and every other external action need their own explicit owner authorisation (§1.1). Spending remains $0.00. I stop here and wait for independent review.

---

## 18. Outstanding items, consolidated

This section lists what is not settled. Nothing in it is approved. The registers it draws on are §13 (questions), §B (evidence and unknowns), §15 (dependencies, risks, blockers).

### 18.1 Questions
| Group | IDs | Status |
|---|---|---|
| Unratified (proposed, not ratified) | **Q-1**, **Q-4 values**, **Q-20**, **Q-26** | Awaiting reviewer / owner |
| New proposals in v0.5 | Q-27 (rate-limit values and choices, revised), Q-28 (re-verification cadence), Q-29 (dual requirement before the gate opens), Q-30 (acceptable form of provider-state evidence), **Q-31** (restart/spin-down residual), **Q-32** (decided (B) in v0.7.8, O-14: actual receipt of a provider usage notice is verified during later operations; not awaiting a decision), **Q-33** (modern JSON-response cancellation: unsupported/unresolved, or a documented SSE transport), **Q-34** (terminal-stop acceptance and reporting), **Q-35** (consecutive-event counter: a received non-event response, including one whose body then fails, resets the run; a failure before any response metadata leaves it unchanged; headers of a response whose body fails are processed). Q-22 unmatchable classification awaits the reviewer | Awaiting reviewer / owner, except Q-32, which is decided |
| New in v0.7.9 | **Q-36** (owner decision: does the owner accept the alert-delivery residual RK-20, i.e. that under Q-32(B) the first deployment may go ahead without evidence that an actual provider usage notice has reached the owner's mailbox; §13, §14 item 7, §18.5, DEP-10) | **Decided in v0.7.12: ACCEPTED by the owner (O-18).** Not inferred from Q-32(B), which is decided and unchanged; the gate stays CLOSED |
| Owner decisions | Q-3, Q-5, Q-12, Q-15, Q-16, Q-17, Q-23 (gate items V-1..V-10). **Q-14 is confirmed** (v0.7.14, O-20; unverified by me). **Q-19 is supplied** (v0.7.13, O-19; hostname, repository, branch, public status; unverified by me). **Q-6 is answered** (v0.7.6, O-12; unverified by me; no longer undecided) | Owner |
| Feeds on later evidence | Q-7, Q-8 | Unverified |
| Proposed earlier | Q-2 | Awaiting reviewer |
| Retained, not reopened | Q-9, Q-10, Q-11, Q-18, Q-21, Q-22, Q-24, Q-25 | Ratification records for Q-11, Q-21, Q-22, Q-25 not seen |

### 18.2 Assumptions
| ID | Assumption |
|---|---|
| A-01 | The recovery instruction restates the six review areas and the decisions to preserve accurately. I did not see the review |
| A-02 | The D-entries are accurate as recorded in v0.3. They were not re-fetched |
| A-03 | The v0.4 text supplied is the version that was reviewed |
| A-04 | The Proposed numbers are placeholders and untested: 70 s, 10 s, 75 s, 10 s, 10 s, 30 per hour, 4/256/64 KiB, 32 characters, 40-hex, 7 days, 3,600 s, 86,400 s, 6 terminal events, 1–10 digits |
| A-05 | The owner can produce EC-A captures from the Render and Claude account pages. Not established |
| A-06 | ChatGPT is available to produce the ER record that FC-7 requires (Q-29) |
| A-07 | Treating every 403 as a rate-limit event is an acceptable trade-off: a 403 that was a plain permission refusal also blocks for at least one minute (Q-27) |
| A-08 | The host wall clock is accurate enough to convert a reset epoch (U-16) |
| A-09 | The modern MCP era is not adopted unless a need is demonstrated (Q-21) |
| A-10 | The v0.5 review findings and the GitHub API-version finding are as relayed in the owner's instruction (O-05, D-19); I saw neither the review nor ChatGPT's documentation check |
| A-11 | Phone B's own dispatch layer can intercept `notifications/cancelled` before the SDK and answer `202` itself, independent of the SDK (U-17). Not verified |
| A-12 | The v0.6 review findings are as relayed in the owner's v0.7 instruction (O-06); I did not see the review |
| A-13 | The v0.7 review findings (R7-1, R7-2) are as relayed by the owner (O-07); I did not see the review |
| A-14 | The v0.7.1 review findings (R71-1..R71-4) are as relayed in the owner's v0.7.2 instruction (O-08); I did not see the review |
| A-15 | The v0.7.2 review findings (R72-1..R72-3) are as relayed in the owner's v0.7.3 instruction (O-09); I did not see the review |
| A-16 | The v0.7.3 review finding (R73-1) is as relayed in the owner's v0.7.4 instruction (O-10); I did not see the review |
| A-17 | The inspection of v0.7.4 was performed by Gemini (referred to by the owner as "Gemini 4 Hydrogen") as owner-assigned replacement for ChatGPT; its statement that it inspected the full v0.7.4 text is as reported (O-11). It was not given v0.7.3. The owner's acceptance of Gemini as an equal reviewer is recorded as an owner statement; no governance text (the Governance Protocol v1.0 full text was never supplied) was changed |
| A-18 | The repository `spectraja6-byte/phone-b-tier1` exists, is Public and holds the v0.7.5 file only as shown in the owner's screenshots; I did not open or verify it. The creation authorisation covered an empty repository only; it was not IA-1 |
| A-19 | The v0.7.6 inspection was performed by Gemini on the full text supplied by the owner; the repository was not accessed by the inspector or by me (O-13). Its statements are as reported |
| A-20 | The best-practice reasoning behind Q-32(B) (least privilege, layered cost controls, no gate condition that its own evidence can close, alerts as an operating control) is my reasoning and was not checked against any documentation or search; the owner delegated the choice and confirmed it. It is Proposed for independent inspection |
| A-21 | The v0.7.8 review findings (R78-1..R78-3) are as relayed in the owner's v0.7.9 instruction (O-15); I did not see the review. The alert-delivery residual (RK-20, Q-36) was recorded as unaccepted because the owner had not decided it (**superseded in v0.7.12: the owner accepted it, O-18**) |
| A-22 | The v0.7.9 review finding (R79-1) is as relayed in the owner's v0.7.10 instruction (O-16); I did not see the review |
| A-23 | The inspection of v0.7.10 was performed by Gemini on text supplied by the owner (O-17); its statements are as reported, except the duplicate-ID note, which I verified against the document |
| A-24 | The owner's words were "Q-36: accept". The scope of the acceptance recorded here (V-6(c) not a preventative control; protection rests on V-2, V-3, V-5 and the owner's manual response; no automatic stop; no gate opened) restates the question as I put it to the owner and is not a longer statement by the owner. The owner should confirm that wording at inspection |
| A-25 | I deliberately did not reproduce the Phone A hostname value in this document because it lives in a Public repository and the value would publish Phone A's address. The owner may direct that it be added; until IA-1 the architecture text keeps a placeholder |
| A-26 | The owner chose option A for Q-19(b): Phone B monitors the head of `spectraja6-byte/phone-b-tier1` (the Phone B specification repository), not a deployed service's code repository. I told the owner that each specification upload then changes what Phone B reports. I did not verify the repository, branch or visibility beyond the owner's screenshots |

### 18.3 Blockers (all of §15.3 apply; none authorises anything)
DB-1 gate CLOSED, V-1..V-10 unconfirmed · DB-2 no IA-1, specification not approved (v0.6, v0.7, v0.7.1, v0.7.2, v0.7.3 and v0.7.4 reviewed with findings; v0.7.5 passed Gemini's inspection; v0.7.6 inspected with three record-keeping items; v0.7.7 passed Gemini's inspection; v0.7.8 returned findings R78-1..R78-3; v0.7.9 returned finding R79-1; v0.7.10 inspected with note R710-1; v0.7.11 passed Gemini's inspection; v0.7.12 passed Gemini's inspection; v0.7.13 returned items R713-1..R713-3; v0.7.14 awaiting review) · DB-3 Q-19 values supplied by the owner (O-19), unverified; hostname not reproduced · DB-4 second-account connector availability unverified · DB-5 client MCP era unknown, Q-21 modern condition unmet · DB-6 `2026-03-10` support documented (relayed) but `commit.sha`/endpoint unchanged under it unconfirmed (U-13b) · DB-7 SDK line unselected or unstable · DB-8 Phone B repository name and visibility answered by the owner (v0.7.6, Q-6, O-12), unverified by me; no longer a blocker (§15.3) · DB-9 documentation conflicts D-05 and D-08 unresolved · DB-10 dependency licence and cost check not done · DB-11 no ER record on gate evidence and no IA-2 · DB-12 no EC-A evidence supplied for V-1..V-9.

### 18.4 Evidence gaps
| ID | Gap |
|---|---|
| EG-01 | The full independent review text on v0.4, and the v0.3, v0.2 and v0.1 reviews, were not seen. Any further finding is unknown |
| EG-02 | Governance Protocol v1.0 full text was not seen. Conformance to any prescribed reporting format cannot be certified |
| EG-03 | D-01..D-14 were not re-fetched in v0.4 or v0.5; D-05 and D-08 conflict and are unreconciled |
| EG-04 | GitHub: `commit.sha` and the branches endpoint unchanged under `2026-03-10` (U-13b); the real headers behind secondary limits on Render's shared egress (U-10). Version support itself is a relayed documentation finding (D-19), not read by me and not a live test |
| EG-05 | MCP: whether the pinned SDK exposes a client disconnect to handlers and would act on a legacy cancellation that reached it (U-17); SDK behaviour on missing/malformed `clientCapabilities` (U-18); dated 2026-07-28 pages versus the draft path (U-14); the client's era (U-01); the SDK line (U-05) |
| EG-06 | Render: held-request behaviour (U-07), keep-awake behaviour (U-08), plan, workspace, payment method and spend-limit state (U-09), whether spin-up counts as hours (U-15). No account state was inspected |
| EG-07 | **No gate item V-1..V-10 has evidence.** All are open. The gate is CLOSED |
| EG-08 | EC-A captures are owner-supplied and cannot be authenticated by me or by ChatGPT |
| EG-09 | No test has been written or run. Every test is specified only |
| EG-10 | Team B environment: the second account's plan and connector, and the client's behaviour (U-04, V-8) |
| EG-11 | Earlier v0.5 work, if any existed, was not recovered (§0.1). Ratification records for Q-11, Q-21, Q-22 and Q-25 were not seen |
| EG-12 | Dependency licences and cost status for the exact versions (U-12) |
| EG-13 | Host wall-clock accuracy (U-16) |
| EG-14 | **V-6(c):** no EC-G evidence that a provider-issued usage notice was ever actually received by the owner; it cannot exist until a real notice arrives, and none may be provoked (Q-32). No declaration, undertaking or account-page capture fills this gap. **Under Q-32(B) (v0.7.8) this is a post-deployment gap, not a gate blocker:** it stays "not evidenced" until a real notice is received |
| EG-15 | Earlier-revision cancellation pages (2025-03-26, 2025-06-18) were not read; D-15 is the 2025-11-25 page |
| EG-16 | Whether any client sends a `Content-Type` other than `application/json` (U-19) |
| EG-17 | **Modern JSON-response cancellation:** no documentation or SDK evidence that disconnecting a JSON response is a cancellation signal, or how a server must then respond (U-06, Q-33). The pinned SDK's exposure of a disconnect to handlers is unknown (U-17) |
| EG-18 | **Resolved (v0.7.8, Q-32 = (B), O-14).** V-6(c) is a post-deployment operational check and is not a gate precondition, so the evidence for it can no longer close the gate it was meant to open. A provider usage or limit notice received after deployment is both the EC-G evidence for V-6(c) (if not yet evidenced) and, independently, an invalidation event (§9.4.3, FC-6(2), FC-8); the two roles need not be distinguished. No usage, bandwidth, build or limit event may be caused or provoked to obtain evidence (§9.4.1 EC-G, FG-11, §16). The remaining post-deployment gap is EG-14; the alert-delivery residual (RK-20) was accepted by the owner under Q-36 (v0.7.12, O-18). The history of the original contradiction is in §A.000 (R71-4), §A.0000000 and §A.000000000 (R77-1) and in the v0.7.2 and v0.7.8 revision-history rows (§0.4) |

### 18.5 Status labels, accepted residual risks and owner decisions (open, plus Q-32 shown as decided)

**How to read the labels.** *Documented* = quoted from a source recorded in §B (D-nn); *Proposed* = a value or design choice of this specification, untested (§B.6, Q-nn); *Unverified* = depends on evidence not yet obtained (U-nn, EG-nn); *Accepted residual risk* = a risk someone with authority has explicitly accepted.

**Accepted residual risks.** Two exist: (1) the Q-9 Option A residual (no DNS/IP validation, §5.4), settled earlier; and (2) **the alert-delivery residual under Q-32(B) (RK-20, Q-36), accepted by the owner on 2026-11-29 (v0.7.12, O-18)** as an explicit decision: the first deployment may go ahead without evidence that an actual provider usage notice has reached the owner's mailbox, with protection resting on V-2, V-3, V-5 and the owner's manual response. This acceptance opens no gate and authorises nothing. **No other residual risk has been accepted.** In particular, RL-10 (process-local rate-limit state lost on restart or spin-down), the terminal-stop policy and its reporting, the unresolved modern JSON-response cancellation status, the unmatchable-cancellation consequence (RK-17), the consecutive-event alternation residual (RK-19), the unauthenticatable EC-A/EC-G evidence (EG-08) and the absence of automatic detection of change events (RK-18) are **stated limitations awaiting the decisions below, not accepted risks**. v0.7.2 settles none of them.

| ID | Owner decision (unresolved and not settled by this document, **except Q-32, which is marked DECIDED**) | Effect while undecided |
|---|---|---|
| Q-28 | Whether gate evidence is re-verified after deployment, and how often | No continuing assurance is given or claimed (§9.4.3) |
| Q-31 | Whether the process-local loss of rate-limit state on restart or spin-down (RL-10) is accepted | Stated as a limitation; no cross-restart protection claimed |
| Q-32 | **DECIDED (B) by the owner, v0.7.8 (O-14):** actual receipt of a provider usage notice (V-6(c), EC-G) is verified in later operations, not before deployment (see EG-18, resolved) | V-6 gate = (a) and (b); (c) is a post-deployment check recorded "not evidenced" until a real notice arrives; the gate stays CLOSED for the other reasons in §15.3; independent inspection pending |
| Q-33 | Modern JSON-response cancellation: unsupported/unresolved, or a documented SSE transport (moot unless modern is adopted, Q-21) | Nothing is claimed about modern JSON-response cancellation |
| Q-34 | Whether the process-lifetime terminal stop is acceptable and whether its reason value stays `rate_limit_reset_pending` | Terminal stop is specified; its acceptance is not assumed |
| Q-35 | Whether a received non-event response (including one whose body then fails) resets the run of consecutive rate-limit events, a failure before any response metadata leaves it unchanged, and the headers of a response whose body fails are processed (RL-3a) | Specified as Proposed; acceptance is not assumed |
| Q-36 | **DECIDED: ACCEPTED by the owner (v0.7.12, O-18).** Whether the owner accepts the alert-delivery residual (RK-20): under Q-32(B) the first deployment may go ahead without evidence that an actual provider usage notice has reached the owner's mailbox | Accepted as an explicit owner decision (not inferred from Q-32(B)); V-6(c) is not claimed as a preventative control; the gate stays CLOSED for the reasons in §15.3; independent inspection pending |

Further owner-only items are listed in §14. The $0.00 limit and the CLOSED gate are unchanged. Implementation is **NOT AUTHORISED**; a passed review, an approved specification or an open gate would not authorise it (§1.1).
