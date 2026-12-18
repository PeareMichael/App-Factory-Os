# FACTORY OS — Stage A ChatGPT Prototype Interaction & State Contract v1.0

**Project:** Factory OS (not MYAI)  
**Date:** 18 December 2026  
**Status:** PROPOSED FOR USER REVIEW — NOT APPROVED FOR IMPLEMENTATION  
**Runtime stage:** Stage A — ChatGPT-first, session-scoped prototype  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign

## 1. Purpose and status

This proposal defines the user-facing interaction and session-scoped state contract for a future Stage A prototype of the AUTO SPEED and FULL AUTO controls inside ChatGPT.

It is a design artifact for review only. It is not a functioning toggle system, does not activate either setting and does not authorise implementation. No persistent native control, durable setting, background process or live controller is claimed.

Stage A demonstrates the approved interaction semantics and manual decision flow while accurately exposing ChatGPT host limitations. Stage B remains the future standalone runtime with durable state and real controller services.

## 2. Scope and invariants

Exactly two independent automation controls are represented:

1. **AUTO SPEED** — route-selection preference. When explicitly SESSION-ON, choose the shortest practical route that preserves quality, accuracy, safety, verification and approval requirements. When SESSION-OFF, use the default route-selection policy. It never starts work or enables FULL AUTO.
2. **FULL AUTO** — request for end-to-end goal orchestration. In Stage A, this can only be represented as a session-scoped preference and guided/manual simulation request. It is not an operational autonomous controller. It never grants permission or approval and never enables AUTO SPEED.

Mandatory invariants:
- No third AUTO or SPEED toggle.
- SPEED remains a route-selection policy/action, not an independent toggle.
- No silent enabling, inferred ON state or implicit approval.
- Setting one control never changes the other.
- Opening /work, startup recovery, menu navigation, recommendations, CONTINUE, RESUME, STATUS or checkpoint restoration never changes either setting.
- A setting request is not approval for any gated operation.
- Existing Work Menu hierarchy, approved button order, layout, labels, /work startup sequence and command authority boundaries remain unchanged.
- USER INPUT field behaviour remains reserved/undefined; this contract does not assign it new behaviour.

## 3. Host truth model

Stage A has no Factory OS-owned durable toggle database, transactional settings API, guaranteed cross-chat continuity or background controller.

Accordingly:
- A value may be called session-scoped only after an explicit user selection is received and confirmed in the current conversational prototype context.
- A previous conversation, memory summary, repository document, old screenshot or unverified recollection is not proof of the current Stage A value.
- If the current session has no reliable confirmation, the state is NOT VERIFIED.
- If the user requests a capability Stage A cannot provide, report UNAVAILABLE or SIMULATION ONLY; never imitate a successful persistent write.
- If context is lost, a new chat begins, or state evidence conflicts, reset the displayed session state to NOT VERIFIED. Ask for an explicit setting decision if it is necessary to proceed.
- Never claim work continued in the background between turns or chats.

## 4. Exact state model

### 4.1 AUTO SPEED setting state

The Stage A setting value is one of:
- NOT VERIFIED — no explicit confirmed setting exists in the current prototype context.
- SESSION-OFF — user explicitly selected OFF and the prototype acknowledged it in the current context.
- SESSION-ON — user explicitly selected ON and the prototype acknowledged it in the current context.
- UNAVAILABLE — the current host cannot reliably represent even the session-scoped interaction.

AUTO SPEED has no separate controller lifecycle. It is a preference consumed only when selecting a route for eligible work.

### 4.2 FULL AUTO setting request state

The Stage A session preference is one of:
- NOT VERIFIED
- SESSION-OFF
- SESSION-ON — SIMULATION ONLY
- UNAVAILABLE

The SESSION-ON — SIMULATION ONLY label is mandatory: it means the user requested the FULL AUTO preference for this session, not that an autonomous controller is running.

### 4.3 FULL AUTO demonstration lifecycle

Keep the demonstration lifecycle separate from the FULL AUTO session preference. It may report:
- IDLE — no simulation is being demonstrated.
- SIMULATION READY — a manual demonstration can be described or stepped through.
- AWAITING USER INPUT — essential information is missing.
- AWAITING APPROVAL — a specific action requires explicit approval.
- BLOCKED — a dependency, scope or safety blocker prevents continuation.
- PAUSED — user asked to pause the demonstration.
- COMPLETED — the bounded manual demonstration reached its stated endpoint.
- UNAVAILABLE — requested demonstration cannot be supported.

These are demonstration/workflow lifecycle states, not values of the FULL AUTO setting. Stage A must never display CONTROLLER RUNNING, BACKGROUND ACTIVE or equivalent live-runtime claims.

### 4.4 Default and recovery state

At first entry, after uncertain recovery, and at the start of a new chat:
- AUTO SPEED = NOT VERIFIED.
- FULL AUTO preference = NOT VERIFIED.
- FULL AUTO demonstration lifecycle = IDLE or UNAVAILABLE, depending on what can actually be offered.

Until AUTO SPEED is explicitly set, use the default route policy; do not assume it is ON. Until FULL AUTO is explicitly set, do not initiate a simulation or controller-like loop.

## 5. Work Menu presentation contract

Preserve the existing approved Work Mode hierarchy and exact primary action order:

1. NEXT STEP — unchanged, green outline.
2. RECOMMENDATIONS — directly underneath NEXT STEP, green recommended-action outline.
3. REALIGN ROADMAP — directly underneath RECOMMENDATIONS, standard subtle orange outline.
4. USER INPUT — directly beneath the three primary actions; its behaviour remains reserved and is not changed by this proposal.
5. Supporting controls — below USER INPUT or in a separate supporting view.

AUTO SPEED and FULL AUTO remain two independent supporting controls in the approved supporting-control area. Do not move them into the primary action group or alter the primary button geometry.

For each control show its name, current truthful session state, one concise explanation of its effect, and a clear indication that Stage A state is session-scoped and not saved as a durable Factory OS setting.

If the host cannot provide an actual persistent switch, represent the setting as an explicit action/request in the conversation. Do not style a decorative, inert control as though it were functional.

## 6. User interaction and action contract

### 6.1 AUTO SPEED

Permitted user requests:
- “Set AUTO SPEED ON for this session.”
- “Set AUTO SPEED OFF for this session.”
- “Show AUTO SPEED status.”

On an explicit ON/OFF request:
1. Identify the setting as AUTO SPEED.
2. Confirm the requested value is exactly ON or OFF.
3. Update only the current session-scoped preference.
4. Report SESSION-ON or SESSION-OFF and state that this is not durable storage.
5. Apply the preference to subsequent route selection only while the session state remains reliable.
6. Do not start, resume or autonomously continue work as a side effect.

If the request is ambiguous, do not change the value; ask one concise clarification. If the state cannot be reliably maintained in context, report NOT VERIFIED.

### 6.2 FULL AUTO

Permitted user requests:
- “Set FULL AUTO ON for this session.”
- “Set FULL AUTO OFF for this session.”
- “Show FULL AUTO status.”
- “Demonstrate the FULL AUTO workflow manually.”

On an explicit ON request:
1. Confirm the requested setting is FULL AUTO.
2. Record only the session-scoped preference SESSION-ON — SIMULATION ONLY.
3. Explain that no autonomous controller or background execution is available in Stage A.
4. Do not begin a simulation unless the user separately asks to demonstrate it.
5. Do not execute any gated action or treat the setting request as approval.

On an explicit OFF request:
1. Set the session preference to SESSION-OFF.
2. If a manual demonstration is in progress, stop selecting new demonstration steps and report a safe pause/checkpoint in the conversation.
3. Do not claim a persistent task queue was stopped or a live controller was shut down.
4. Preserve completed work and report the next safe step.

A manual demonstration request may walk through task assessment, route proposal, eligibility, policy/approval gate, execution boundary, verification and next-step selection as an explanation or user-guided sequence. It must not pretend to have executed an unavailable operation.

### 6.3 Status request

A status response must show both controls independently and include:
- AUTO SPEED session state.
- FULL AUTO session preference.
- FULL AUTO demonstration lifecycle.
- Whether the values are session-scoped or not verified.
- Current host limitation where relevant.
- Any pending input, approval or blocker.

Do not collapse FULL AUTO preference and controller lifecycle into one label.

## 7. Commands and routing proposal

The following are proposed Stage A conversational aliases for review, not claims of a registered executable command system:
- /auto-speed on
- /auto-speed off
- /auto-speed status
- /full-auto on
- /full-auto off
- /full-auto status
- /full-auto demo

If approved, these aliases must map to the same semantic operations as their natural-language equivalents. They must not create separate state stores or bypass normal authority checks. Unknown values, malformed commands and ambiguous requests must leave state unchanged and return a concise correction.

Established Factory OS commands remain unchanged:
- /work performs its established context/startup behaviour but does not change either setting.
- CONTINUE continues only the current authorised work within its existing boundaries.
- NEXT STEP recommends/continues the next eligible task according to its existing contract.
- STATUS reports verified state.
- RESUME restores from verified context and never infers toggle values when no current authoritative state exists.
- /rec remains Factory OS deep recovery; yoyo remains MYAI recovery only.

## 8. State transition rules

### AUTO SPEED
- NOT VERIFIED + explicit ON → SESSION-ON.
- NOT VERIFIED + explicit OFF → SESSION-OFF.
- SESSION-ON + explicit OFF → SESSION-OFF.
- SESSION-OFF + explicit ON → SESSION-ON.
- Any state + menu open/navigation/status → no change.
- Any state + uncertain context/new chat → NOT VERIFIED.
- Any unsupported write/state request → UNAVAILABLE or remain NOT VERIFIED; never falsely confirm.

### FULL AUTO preference
- NOT VERIFIED + explicit ON → SESSION-ON — SIMULATION ONLY.
- NOT VERIFIED + explicit OFF → SESSION-OFF.
- SESSION-ON — SIMULATION ONLY + explicit OFF → SESSION-OFF; any demonstration stops at a safe conversational boundary.
- SESSION-OFF + explicit ON → SESSION-ON — SIMULATION ONLY; no simulation starts automatically.
- Any state + /work, navigation, CONTINUE, STATUS or recommendation → no change.
- Any state + uncertain context/new chat → NOT VERIFIED.

### FULL AUTO demonstration lifecycle
- IDLE + explicit demo request and sufficient context → SIMULATION READY.
- SIMULATION READY + user permits proceeding with the manual walkthrough → step through only the described/manual sequence.
- Missing essential input → AWAITING USER INPUT.
- Gated operation encountered → AWAITING APPROVAL; describe the exact approval needed and stop before the action.
- Unresolved dependency or safety blocker → BLOCKED.
- User pause or FULL AUTO session preference OFF → PAUSED.
- Bounded walkthrough reaches its endpoint → COMPLETED.
- Unsupported host capability → UNAVAILABLE.

A setting transition never automatically grants a lifecycle transition that would imply execution.

## 9. Approval, safety and authority boundaries

The following remain mandatory:
- FULL AUTO ON is not approval.
- AUTO SPEED ON is not approval.
- Silence, CONTINUE, RESUME, NEXT STEP, general goal descriptions and recommendation selection are not approval for a gated operation.
- Stage A demonstration cannot bypass source-code, build, execution, installation, download, dependency, destructive, financial, release or other established approval gates.
- A request to demonstrate a workflow is not approval to perform the real workflow.
- Approval must identify the exact action and scope and must be obtained at the applicable gate.
- Current project scope and existing higher-priority rules remain controlling.
- If the next action is not supported by the ChatGPT host, report the limitation rather than simulate a successful execution.

## 10. Error, uncertainty and interruption handling

| Condition | Required response |
|---|---|
| User request unclear | Ask one concise clarification; do not change state. |
| No current-session confirmation | Show NOT VERIFIED. |
| New chat or uncertain recovery | Reset both session values to NOT VERIFIED; do not infer. |
| Conflicting state evidence | Stop relying on the disputed value; show NOT VERIFIED and request explicit setting choice if needed. |
| Unsupported persistent switch requested | Explain Stage A limitation; offer session-scoped request only if the user wants it. |
| User asks for background operation | State that Stage A cannot provide it. |
| FULL AUTO demo hits approval gate | Stop and request exact approval; no execution. |
| FULL AUTO demo hits blocker | Show BLOCKED and identify the missing dependency/input. |
| User sets FULL AUTO OFF during demo | Stop new demonstration steps and report a safe conversational pause. |
| Context interruption | Resume only from verified conversation context; otherwise mark uncertain state NOT VERIFIED. |

## 11. Manual acceptance test plan

These tests are for review and future manual execution after separate implementation approval. They are not being run as part of this document.

1. Initial state: both settings show NOT VERIFIED; no automation begins.
2. AUTO SPEED ON: explicit request changes only AUTO SPEED to SESSION-ON; FULL AUTO remains NOT VERIFIED.
3. AUTO SPEED OFF: explicit request changes only AUTO SPEED to SESSION-OFF.
4. FULL AUTO ON: explicit request changes only FULL AUTO to SESSION-ON — SIMULATION ONLY; no demonstration starts and no work executes.
5. FULL AUTO OFF: explicit request changes only FULL AUTO to SESSION-OFF.
6. Independence: test all four explicit combinations: OFF/OFF, ON/OFF, OFF/ON, ON/ON (FULL AUTO ON always labelled simulation-only).
7. Menu entry: /work does not change either setting.
8. Navigation: NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP, CONTINUE, STATUS, RESUME and WORK MENU do not change settings.
9. Malformed input: unknown setting/value leaves both values unchanged.
10. Ambiguous input: asks clarification and leaves both values unchanged.
11. New-chat simulation: state is NOT VERIFIED, not silently restored as ON/OFF.
12. AUTO SPEED isolation: ON affects route selection only and cannot start work or enable FULL AUTO.
13. FULL AUTO isolation: ON cannot enable AUTO SPEED or grant permission.
14. Manual demonstration: no live controller/background claim; only bounded guided/manual steps.
15. Approval boundary: a simulated gated operation stops before execution and requests exact approval.
16. Blocker handling: missing service, goal or required input is reported as BLOCKED/AWAITING USER INPUT.
17. OFF during demonstration: stops new demonstration steps and reports a safe conversational pause.
18. Truthful status: setting preference and demonstration lifecycle are displayed separately.

## 12. Explicit exclusions

This contract does not define or authorise:
- A persistent ChatGPT-native toggle, permanent custom menu or cross-chat storage.
- Background execution, scheduling, timers, autonomous operation between turns or a live FULL AUTO controller.
- Standalone application code, framework, database, secure storage provider or deployment platform.
- A new command registry, task orchestrator, policy engine, approval database or recovery engine.
- Changes to existing Work Menu geometry, primary action order, startup sequence, USER INPUT behaviour or unrelated Factory OS modules.
- Actual setting activation during specification review.

## 13. User review outcome — accepted 18 December 2026

The user reviewed and accepted all five design choices without amendment:

1. Separate AUTO SPEED and FULL AUTO state models: ACCEPTED.
2. NOT VERIFIED as the initial/recovery state for both settings: ACCEPTED.
3. SESSION-ON — SIMULATION ONLY as the Stage A FULL AUTO ON label: ACCEPTED.
4. The seven proposed conversational command aliases: ACCEPTED.
5. The 18 manual acceptance tests: ACCEPTED.

No amendments or comments were requested.

The final bounded implementation proposal is recorded in:
00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Stage_A_ChatGPT_Prototype_Implementation_Scope_v1.0.md

## 14. Current status

- Two-stage runtime direction: USER APPROVED.
- Stage A interaction/state contract: USER REVIEWED AND ACCEPTED — NO AMENDMENTS.
- Stage A implementation scope: FINAL PROPOSAL PRESENTED — AWAITING SEPARATE EXPLICIT APPROVAL.
- Stage A implementation: NOT STARTED.
- Stage A tests: NOT RUN.
- Stage B host and runtime dependencies: NOT IDENTIFIED / NOT VERIFIED.
- AUTO SPEED actual state: NOT VERIFIED.
- FULL AUTO actual state: NOT VERIFIED.

Acceptance of this design contract does not authorise implementation, activation or testing. Only a separate explicit approval of the exact implementation scope can do so.


## 15. Stage A implementation and test outcome — 18 December 2026

The exact Stage A implementation scope was explicitly approved by the user. The conversational prototype rules have been applied in this conversation context only.

- Conversational command aliases: ACTIVE as assistant-handled conventions; not platform-registered slash commands.
- Session-scoped state semantics: ACTIVE in current conversation context only.
- Work Menu setting action controls: provided as explicit user-initiated conversational requests; no hidden/durable setting write.
- AUTO SPEED route selection: active only after explicit current-session ON confirmation; NOT VERIFIED defaults to standard route policy.
- FULL AUTO: guided/manual demonstration only; no autonomous/background execution.
- Recovery and approval boundaries: active.

**Manual acceptance outcome:** 18/18 PASS in controlled conversation-level scenario walkthroughs, with no failures or blocked scenarios. This validates the assistant's conversational rule paths only; it does not validate native ChatGPT UI integration, cross-chat persistence, durable storage or a standalone controller.

The detailed per-test evidence and qualifications are recorded in:
00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Stage_A_ChatGPT_Prototype_Implementation_Scope_v1.0.md

## 16. Current runtime state and limitations

- Stage A implementation: IMPLEMENTED IN THIS CONVERSATION CONTEXT ONLY.
- Stage A manual conversational acceptance scenarios: 18/18 PASS (scenario walkthrough; not native/runtime integration testing).
- AUTO SPEED actual session value: NOT VERIFIED.
- FULL AUTO actual session preference: NOT VERIFIED.
- FULL AUTO demonstration lifecycle: IDLE.
- Durable or cross-chat setting persistence: NOT IMPLEMENTED / EXCLUDED.
- Native registered slash commands or permanent custom menu: NOT IMPLEMENTED / EXCLUDED.
- Background execution and live FULL AUTO controller: NOT IMPLEMENTED / EXCLUDED.
- Stage B standalone runtime: NOT STARTED; host not identified.

A new chat or uncertain context must display both setting values as NOT VERIFIED. Do not claim that this conversation's state is saved or will be restored elsewhere.


## 18. User-directed clarification — FULL AUTO toggle and primary-action routing — 18 December 2026

The user directed that the Work Mode controls be corrected so both AUTO SPEED and FULL AUTO are independent ON/OFF toggles, and FULL AUTO is applied only when one of the three primary actions is selected.

**Canonical behaviour:**
- AUTO SPEED ON/OFF changes only route-selection policy. ON chooses the shortest practical route that preserves quality, accuracy, safety, verification and approvals; OFF uses the standard route.
- FULL AUTO ON arms the mode only; toggling it does not start work. FULL AUTO OFF disarms it.
- With FULL AUTO OFF, NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP retain their normal existing behaviour.
- With FULL AUTO ON, selecting any one of those three actions invokes that selected action in guided foreground conversational mode. It continues through eligible, in-scope steps without asking for routine step-by-step confirmation, until essential user input, an explicit approval gate, a blocker, a safety issue or a scope/authority boundary is reached.
- Both essential user input and explicit approval are mandatory stop conditions. Ask for input or exact approval and pause. Never infer or bypass approval. After the gate is satisfied, continue only within the user's instruction and existing authority boundaries.
- Selecting one primary action does not silently select either of the other two actions. FULL AUTO ON does not grant permissions, authorise external side effects, enable background work or create a live controller.
- This is foreground conversational orchestration across available turns only; it is not unattended/background execution. If the ChatGPT host cannot continue a step, report the limitation truthfully.

This user-directed clarification supersedes the earlier Stage A rule that FULL AUTO ON only permitted a separately requested manual demonstration. It does not alter the two independent toggle state models, session-only limitation, protected primary-button order/design, USER INPUT reservation, or any approval/safety exclusions.

**Current session:** FULL AUTO = SESSION-ON — SIMULATION ONLY, explicitly selected by the user in this conversation. AUTO SPEED = NOT VERIFIED. No main action has yet been selected under the corrected routing rule.



## 19. User-directed clarification — mode pre-selector versus action activation — 18 December 2026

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
