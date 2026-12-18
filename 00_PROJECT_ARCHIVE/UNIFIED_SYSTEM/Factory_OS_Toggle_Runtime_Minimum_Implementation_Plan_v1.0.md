# FACTORY OS — AUTO SPEED / FULL AUTO Toggle Runtime Minimum Implementation Plan v1.0

**Project:** Factory OS only; independent from MYAI  
**Date:** 18 December 2026  
**Status:** USER-AUTHORISED PLANNING — IMPLEMENTATION SCOPE AWAITING SEPARATE APPROVAL  
**Repository:** `PeareMichael/App-Factory-Os`  
**Branch:** `integrated-operating-system-redesign`

## 1. Authority and scope

The user authorised reactivation of deferred Factory OS toggle runtime work and requested this minimum implementation plan. This authorises repository inspection, architecture planning and documentation only. It does **not** authorise source-code changes, builds, code execution, installation, deployment, dependency/toolchain changes, implementation commits, or activation of either mode.

The only controls in scope are the two user-confirmed independent Work Mode ON/OFF controls:
1. **AUTO SPEED** — an efficiency preference. ON selects the shortest practical safe route; OFF uses the default route-selection policy. It does not start or autonomously continue work.
2. **FULL AUTO** — the separate end-to-end work-orchestration mode, subject to its controller specification and all existing authority/approval gates.

Do not add separate AUTO or SPEED toggles. Do not change the approved Work Menu layout, `/work` startup sequence, three primary action buttons, hidden startup checks, command names, or other menu features.

## 2. Repository/runtime discovery

The inspected target branch contains 30 repository files, all Markdown documentation; no executable source files, application host, UI runtime, command dispatcher, persistent state store or test harness were found. The Full AUTO Controller Specification §11 records the same documentation-only limitation.

**Consequence:** the target runtime host and its existing integration interfaces are not yet identifiable. The first implementation decision must establish which supported Factory OS application/runtime will host the controls. Do not invent a framework, database, storage provider, or execution environment. The runtime choice and its access/security model must be included in the exact implementation-scope approval.

## 3. Minimum target architecture

Keep the implementation to four cooperating parts, reusing existing services if they are actually present in the selected runtime:
1. **Mode State Store** — the single durable source of truth for both independent settings.
2. **Mode State Manager / Command Gateway operations** — validates and persists explicit ON/OFF requests, returns confirmed state, and exposes a single read path to the UI and controller.
3. **Work Menu controls** — render the two settings from confirmed store state and send explicit set-state requests through the Gateway. No optimistic success display.
4. **FULL AUTO Controller** — consumes the authoritative FULL AUTO state and dispatches only eligible work through the existing orchestrator, policy engine and approval manager. If those dependencies do not exist in the selected host, stop and report the missing dependency rather than creating a parallel permission system.

AUTO SPEED is a policy value consumed by the route/task planner; it is not a second autonomous controller.

## 4. Minimum persistent data model

Persist one record per Factory OS profile/project scope, using the selected runtime's secure supported storage. The exact scope key must be confirmed during host discovery; do not use a display name as a unique key.

Required fields:
- stable Factory OS profile/project key;
- `auto_speed_enabled` boolean;
- `full_auto_enabled` boolean;
- monotonically increasing revision/version for concurrency control;
- updated-at timestamp;
- last-change actor/source (user or approved system operation).

Keep the FULL AUTO controller lifecycle separate from the toggle boolean. At minimum, report controller lifecycle states distinctly: OFF, ON/READY, PAUSING, AWAITING_APPROVAL, BLOCKED, ERROR and UNAVAILABLE. A controller being blocked or awaiting approval must not rewrite the user's FULL AUTO preference to OFF.

Storage requirements: atomic writes; read-after-write confirmation; durable recovery after supported application restart; concurrency/stale-write protection; clear unavailable/error result; and no secret/credential values in the settings record. Cross-device synchronisation and unattended background execution are out of this minimum scope unless the selected host requires and separately approves them.

## 5. Canonical operations and interaction

Provide one canonical read operation and one canonical explicit set operation for each mode, routed through the Command Gateway. Suggested logical contract (names are illustrative until matched to the chosen host):
- `getAutomationSettings(profileKey)`
- `setAutomationSetting(profileKey, setting, requestedBoolean, expectedRevision)`

Use explicit requested values, not blind toggle/invert operations, so repeated taps, retries and stale UI state cannot accidentally reverse a setting twice. The operation must validate the setting name, caller authority and expected revision; persist atomically; then return the complete confirmed settings record and new revision.

The UI must load both values from the authoritative store on Work Mode entry and refresh; show ON/OFF only after confirmed read; show NOT VERIFIED / UNAVAILABLE when the store cannot be read; submit the requested value through the Gateway; display the returned confirmed value or retain the previous confirmed value and show an error; never enable either mode during startup or merely by opening the menu; and preserve the approved button design and exact two-control arrangement.

## 6. Behaviour and approval boundaries

### AUTO SPEED
- ON changes route selection to the shortest practical safe route while preserving quality, accuracy, safety, verification and approvals.
- OFF restores the default route-selection policy.
- It does not activate FULL AUTO, initiate work, change scope or grant permission.
- Its state is independent of FULL AUTO.

### FULL AUTO
- ON permits the controller to manage planning, ordinary in-scope decisions, eligible task sequencing, authorised execution coordination, monitoring, safe recovery and verification.
- OFF stops scheduling new autonomous work and reaches a safe operation boundary; it must not discard completed work or interrupt an unsafe in-flight operation.
- It requires an active goal and valid controller dependencies. Without them, report BLOCKED/UNAVAILABLE and the reason; do not simulate a working controller.
- Every proposed operation must pass through the canonical Command Gateway, Policy/Permission Engine and Approval Manager.
- Stop before source edits, builds, arbitrary code execution, shell/terminal actions, downloads, installations, dependency/toolchain changes, repository writes/commits/pushes/merges, destructive actions, access/security changes, paid actions, publication/deployment, protected-document changes or material scope expansion unless that exact action is separately approved.
- FULL AUTO ON is never an approval. Silence, CONTINUE, AUTO SPEED ON, FULL AUTO ON or a general goal statement never grants approval.
- A pending approval, essential input, unsafe condition, material scope choice or unresolved blocker suspends the controller. Resume only when the required gate is explicitly satisfied and FULL AUTO remains ON.

## 7. Minimum implementation sequence

**Stage 0 — Host and dependency confirmation (planning gate).** Identify the actual application/runtime host and supported persistence mechanism; inventory the real Work Menu renderer, command gateway, policy/permission service, approval manager, task orchestrator, progress tracker and audit/logging interfaces; confirm persistence scope; produce a file-level implementation map and list missing dependencies. No code until exact scope approval.

**Stage 1 — Durable mode-state foundation.** Add the minimal versioned settings schema and store adapter. Implement validated read and explicit set operations with atomic persistence, revision checks and audit metadata. Test defaults, read/write, restart persistence, unavailable storage and stale concurrent updates.

**Stage 2 — Work Menu integration.** Wire exactly the two existing controls to the canonical operations. Read authoritative state on startup/refresh; no optimistic state changes or silent enabling. Test independent combinations (OFF/OFF, ON/OFF, OFF/ON, ON/ON), repeated requests, error/unavailable display and no layout/command regressions.

**Stage 3 — AUTO SPEED consumer.** Connect the stored preference to route selection only. Test ON/OFF route behaviour and verify it cannot activate FULL AUTO or execute work by itself.

**Stage 4 — Minimum FULL AUTO controller integration.** Connect the stored FULL AUTO preference to the existing task orchestrator and policy/approval services. Implement safe start/stop boundaries, controller lifecycle reporting, blocker/approval pauses, bounded recovery and audit/checkpoint integration only to the extent those services exist. Do not create a duplicate policy engine, approval store, task queue or progress database.

**Stage 5 — Verification and acceptance.** Run the approved unit, persistence, UI, integration, security/approval and end-to-end tests. Inspect actual results and fetch back changed files/commit evidence. Report implemented, tested, verified and accepted as separate states. Do not mark complete until agreed criteria pass and the user accepts the outcome.

## 8. Minimum acceptance tests

1. Both settings read from one authoritative store and survive the supported application restart.
2. All four combinations of the two independent booleans are representable and preserved.
3. Setting one control never changes the other.
4. Repeated identical set requests are idempotent; stale revisions are rejected safely.
5. UI displays only confirmed state; unavailable storage never appears as OFF or ON by guess.
6. Opening `/work`, refreshing, recovering or restarting never silently enables either mode.
7. AUTO SPEED ON/OFF affects route selection only and never starts work.
8. FULL AUTO ON with no active goal or missing controller dependency reports BLOCKED/UNAVAILABLE.
9. FULL AUTO schedules only policy-approved eligible work.
10. A gated action is stopped before execution and requests exact scoped approval.
11. Approval for one action cannot authorise another action.
12. FULL AUTO OFF stops new scheduling and safely reaches an operation boundary without losing completed work.
13. Controller lifecycle states (awaiting approval, blocked, error, unavailable) are distinguishable from the user's stored ON/OFF preference.
14. Audit records identify each setting change and material controller action without recording secrets.
15. No separate AUTO or SPEED toggles, menu redesign, startup-sequence change or unrelated feature change is introduced.
16. No unsupported background execution, cross-device sync or persistence capability is claimed.

## 9. Explicit exclusions

This plan does not authorise or include: native URE implementation; a general background job service; cross-chat automation inside ChatGPT without a real supported runtime; a new universal task orchestrator; a replacement policy/approval engine; a new development platform; Android App Builder; first-website capability work; MYAI; or unrelated Factory OS modules.

## 10. Approved runtime direction and next gate

On 18 December 2026, the user approved the two-stage runtime direction:

1. **Stage A — ChatGPT-first session-scoped prototype:** demonstrate the Work Menu interaction, explicit setting requests, session-scoped state labels and approval boundaries. Do not claim durable storage, cross-chat persistence, native permanent controls or background FULL AUTO execution.
2. **Stage B — durable standalone Factory OS runtime:** implement authoritative settings storage, native controls and the real controller only after an actual application host and its interfaces are identified.

The detailed host capability and integration map is recorded in:
`00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Toggle_Runtime_Host_Capability_and_Integration_Map_v1.0.md`.

- **Planning/reactivation:** USER AUTHORISED.
- **Two-stage runtime direction:** USER APPROVED.
- **Host capability/integration map:** DOCUMENTED; fetch-back verification pending.
- **Stage A prototype:** NOT IMPLEMENTED / NOT TESTED.
- **Stage B application host and integration dependencies:** NOT IDENTIFIED.
- **Source-code changes/builds/execution/install/deployment:** NOT AUTHORISED.
- **Exact Stage A prototype scope:** to be prepared for separate approval before implementation.
- **Exact Stage B implementation scope:** AWAITING actual host identification, file-level map and separate approval.
- **Actual AUTO SPEED state:** NOT VERIFIED.
- **Actual FULL AUTO state:** NOT VERIFIED.

The Stage A interaction and state contract was reviewed and accepted by the user on 18 December 2026, with all five review decisions accepted and no amendments. The accepted review outcome is recorded in:
00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Stage_A_ChatGPT_Prototype_Interaction_and_State_Contract_v1.0.md

The final bounded implementation proposal is recorded in:
00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Stage_A_ChatGPT_Prototype_Implementation_Scope_v1.0.md

- **Stage A design contract:** USER REVIEWED AND ACCEPTED — NO AMENDMENTS.
- **Stage A implementation scope:** FINAL PROPOSAL PRESENTED — AWAITING SEPARATE EXPLICIT APPROVAL.
- **Stage A implementation:** NOT STARTED.
- **Stage A acceptance tests:** NOT RUN.
- **Stage B standalone host:** NOT IDENTIFIED.
- **Actual AUTO SPEED state:** NOT VERIFIED.
- **Actual FULL AUTO state:** NOT VERIFIED.

No implementation, activation or testing is authorised until the user separately approves the exact Stage A implementation scope. Stage B remains a later, separately scoped standalone-runtime phase.


## Stage A execution outcome — 18 December 2026

- Exact Stage A implementation scope: USER APPROVED.
- Stage A ChatGPT conversational prototype: IMPLEMENTED IN CURRENT CONVERSATION CONTEXT ONLY.
- Manual conversational acceptance scenarios: 18/18 PASS as controlled scenario walkthroughs; not native UI, cross-chat persistence or standalone runtime tests.
- AUTO SPEED and FULL AUTO session values: NOT VERIFIED (no explicit setting activation was requested by implementation approval).
- FULL AUTO demonstration lifecycle: IDLE.
- Durable state, background execution and live controller: EXCLUDED / NOT IMPLEMENTED.
- Stage B: NOT STARTED; application host remains unidentified.

Detailed implementation boundaries and test-by-test evidence are recorded in:
00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Stage_A_ChatGPT_Prototype_Implementation_Scope_v1.0.md


## 11. User-directed Stage A behaviour clarification — 18 December 2026

The user requested the following Stage A interaction correction, without changing the two-stage runtime direction or expanding the previously excluded capabilities:

- Both AUTO SPEED and FULL AUTO have independent ON/OFF controls.
- AUTO SPEED affects route selection only.
- FULL AUTO ON only arms the mode; it does not itself initiate work. FULL AUTO OFF disarms it.
- With FULL AUTO OFF, the three primary actions behave normally.
- With FULL AUTO ON, selection of NEXT STEP, RECOMMENDATIONS or REALIGN ROADMAP invokes only the selected action and applies foreground conversational orchestration to its eligible in-scope work.
- The action proceeds without routine step-by-step confirmation until essential user input, explicit approval, a blocker, safety issue or scope/authority boundary is reached. Both user-input and approval requirements are stop conditions; never bypass either.
- After the required input or approval, continuation remains bounded by the user's instruction and existing authority checks.
- This does not provide background/unattended execution, durable or cross-chat state, a native controller, or permission to perform excluded external/repository/source-code/build/deployment actions.

This clarification supersedes the prior Stage A manual-demo-only description for primary-action routing. Stage B remains separate and not started. FULL AUTO remains session-only and explicitly labelled SIMULATION ONLY.

**Current conversation setting confirmation:** FULL AUTO SESSION-ON — SIMULATION ONLY; AUTO SPEED NOT VERIFIED. No primary action has yet been selected under this clarified behaviour.



## 12. User-directed clarification — mode pre-selection only — 18 December 2026

The user clarified that the ON/OFF control is a **pre-selector for the next primary action**, not an activation/start button. The interface and conversational status must keep mode selection and work execution visibly separate.

**Required interaction:**
1. Pressing FULL AUTO ON/OFF only sets the selected mode. It must not launch, queue, simulate, or begin any task.
2. After FULL AUTO ON is selected, show the mode as **PRESELECTED / READY — WAITING FOR PRIMARY ACTION** (or equivalent wording). Do not label it ACTIVE, RUNNING, EXECUTING, or WORKING before a primary action is selected.
3. Only when the user subsequently presses NEXT STEP, RECOMMENDATIONS, or REALIGN ROADMAP does that specific selected action start. It then uses the preselected FULL AUTO mode, subject to all existing input, approval, safety, scope, authority and host limits.
4. The selected action is the activation event. The toggle is never the activation event. Do not automatically select a default primary action.
5. If FULL AUTO is OFF, the next primary action runs in normal/manual mode.
6. AUTO SPEED ON/OFF is likewise only a route-policy pre-selector. Its state must not be described as work being active or started, and it must not activate FULL AUTO.
7. Keep mode selection, action selection, and execution lifecycle as separate status fields. Before a primary action is pressed, execution lifecycle remains **IDLE / NO ACTION STARTED**, even when FULL AUTO is ON and preselected.

This clarification tightens the presentation and event boundary; it does not change the approved foreground-only orchestration, session-only setting limitation, or any approval/safety/external-action exclusions. No background execution or additional permission is introduced.

**Acceptance checks added (not yet executed):** (a) FULL AUTO ON changes only the pre-selector state and leaves lifecycle IDLE; (b) no primary action is auto-selected; (c) pressing one primary action starts only that action in the preselected mode; (d) FULL AUTO OFF makes the next primary action manual; (e) AUTO SPEED toggle changes route preference only and never starts work.
