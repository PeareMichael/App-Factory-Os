# FACTORY OS — Stage A ChatGPT Prototype Implementation Scope v1.0

**Project:** Factory OS (not MYAI)  
**Date:** 18 December 2026  
**Status:** FINAL SCOPE PROPOSAL — AWAITING SEPARATE EXPLICIT IMPLEMENTATION APPROVAL  
**Design baseline:** Stage A ChatGPT Prototype Interaction & State Contract v1.0 (user-reviewed and accepted)  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign

## 1. Purpose

This document defines the exact bounded work proposed to implement the approved Stage A interaction and state contract as a ChatGPT-first, session-scoped conversational prototype.

It is submitted for separate implementation approval. No implementation, activation, or testing is authorised by this proposal alone.

Stage A is a conversational prototype, not a custom persistent ChatGPT application, native switch system, durable settings service or autonomous controller. Its purpose is to demonstrate explicit setting requests, truthful session-state reporting, route-selection semantics, and a guided/manual FULL AUTO workflow while preserving all Factory OS approval boundaries.

## 2. Accepted design baseline

The user accepted all five review decisions without amendment:

1. Separate AUTO SPEED and FULL AUTO state models.
2. Both settings begin/recover as NOT VERIFIED.
3. FULL AUTO ON must be labelled SESSION-ON — SIMULATION ONLY.
4. The seven proposed conversational aliases are accepted.
5. All 18 manual acceptance tests are accepted.

The accepted contract is:
00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Stage_A_ChatGPT_Prototype_Interaction_and_State_Contract_v1.0.md

No design amendment is currently required.

## 3. Exact implementation deliverables

If approved, Stage A implementation will be limited to these deliverables:

### A. Conversational command handling

Recognise and handle these seven aliases:
- /auto-speed on
- /auto-speed off
- /auto-speed status
- /full-auto on
- /full-auto off
- /full-auto status
- /full-auto demo

Accept equivalent natural-language requests. All routes must use the same semantics and state rules. These are conversational conventions handled by the assistant, not claims of a platform-registered slash-command extension.

Malformed, unknown or ambiguous requests leave state unchanged and return a concise correction or one clarification.

### B. Session-scoped state ledger in conversation context

Maintain and report only the following logical state for the current conversation when supported by reliable visible context:
- AUTO SPEED: NOT VERIFIED / SESSION-OFF / SESSION-ON / UNAVAILABLE.
- FULL AUTO preference: NOT VERIFIED / SESSION-OFF / SESSION-ON — SIMULATION ONLY / UNAVAILABLE.
- FULL AUTO demonstration lifecycle: IDLE / SIMULATION READY / AWAITING USER INPUT / AWAITING APPROVAL / BLOCKED / PAUSED / COMPLETED / UNAVAILABLE.

The assistant will use explicit setting requests and their confirmations in the current conversation as evidence. It will not claim a transactional write or durable setting. If the current state cannot be established confidently, show NOT VERIFIED. Do not infer state from older chats, saved memories, screenshots or repository documents.

### C. Work Menu presentation

When presenting the Stage A Work Menu:
- Preserve the approved primary actions, their order, styling and existing meaning: NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP.
- Preserve USER INPUT directly beneath those actions without defining new behaviour for it.
- Place the two independent setting controls in the approved supporting-control area.
- Display both current states truthfully, plus a concise session-only limitation.
- Provide explicit conversational action choices for ON, OFF and STATUS. These are action requests, not persistent/native toggle switches.
- Provide a FULL AUTO DEMO action only as an explicit request for a guided/manual walkthrough.
- Keep FULL AUTO preference separate from its demonstration lifecycle.
- Do not claim a control is functional when it is only decorative. A control action must submit the corresponding explicit command/request.

### D. AUTO SPEED behaviour

When AUTO SPEED is explicitly SESSION-ON and its state remains reliable in the current conversation, apply shortest-practical-route selection while preserving quality, accuracy, safety, verification, approvals and scope boundaries.

When SESSION-OFF, use the default route policy. When NOT VERIFIED, do not assume ON; use the default route policy.

AUTO SPEED must not start work, grant permission, change FULL AUTO or bypass verification.

### E. FULL AUTO guided/manual demonstration

When the user explicitly requests /full-auto demo or equivalent, provide a bounded manual walkthrough of:
1. Goal/task and scope identification.
2. Eligible next task assessment.
3. Proposed route/next action.
4. Dependency and policy checks.
5. User input and approval gates.
6. Stop/continue decision at each boundary.
7. Verification and a conversational checkpoint/summary.

This is explanation and user-guided sequencing only. No unattended execution, background work, external side effect or live controller is included. Stop at any approval, input, scope, dependency or safety boundary. FULL AUTO ON alone does not start the demonstration.

### F. Recovery and interruption handling

- /work, navigation, CONTINUE, NEXT STEP, STATUS, RESUME, recommendations and checkpoint reporting do not change settings.
- A new chat or uncertain context starts both settings at NOT VERIFIED.
- If evidence conflicts or is incomplete, show NOT VERIFIED.
- FULL AUTO OFF during a demonstration stops selection of further demonstration steps and reports a safe conversational pause; it does not claim to stop a live queue or process.
- /rec retains its established Factory OS recovery meaning; yoyo remains MYAI-only.

### G. Status reporting

A status response must display the two settings independently, FULL AUTO demonstration lifecycle separately, session-only limitation, and any input/approval/blocker. Never report a background controller as active.

## 4. Proposed response-control behaviour

If supported in the ChatGPT response surface, display explicit action controls that submit these commands as user-initiated conversational requests:
- AUTO SPEED: ON / OFF / STATUS.
- FULL AUTO: ON / OFF / STATUS / DEMO.

The action controls must not behave as optimistic switches or write to a hidden store. Their effect is equivalent to the user explicitly sending the matching command. The assistant must confirm the resulting session state in its reply and disclose the session-only limitation.

If a control cannot be reliably wired to the matching conversational action, omit it and present the exact text command instead. Never show an inert control as operational.

## 5. Explicitly excluded from Stage A

The following are out of scope and must not be implemented or claimed:
- Durable or cross-chat toggle persistence.
- Guaranteed restoration of toggle state in a new chat.
- A custom native ChatGPT application, permanent menu, extension or registered slash-command system.
- Background workers, timers, scheduling, unattended continuation or cross-chat autonomous execution.
- A live FULL AUTO controller or real task queue.
- External application actions, repository mutations, shell commands, code execution, builds, downloads, installation, deployment or dependency changes as part of the toggle prototype.
- A standalone Factory OS runtime, platform/framework selection, database, secure storage provider or native settings UI.
- Changes to existing command definitions, approval boundaries, Work Menu primary action hierarchy, USER INPUT behaviour or unrelated Factory OS modules.
- Any additional AUTO/SPEED toggle.
- Automatic activation of either setting on entry, startup, recovery or recommendation.

Any later request to add an excluded capability requires a separate scope proposal and approval.

## 6. Files and records in scope

Stage A implementation is primarily a ChatGPT conversational behaviour and response-presentation prototype. It does not require or imply creation of an executable source tree in the current documentation-only repository.

The following documentation records may be updated only to record implementation status and test evidence after the work is approved and performed:
- Factory_OS_Stage_A_ChatGPT_Prototype_Interaction_and_State_Contract_v1.0.md
- Factory_OS_Stage_A_ChatGPT_Prototype_Implementation_Scope_v1.0.md
- Factory_OS_Toggle_Runtime_Minimum_Implementation_Plan_v1.0.md

No other repository files are authorised for implementation changes under this scope. If a necessary change outside these records is discovered, stop and submit a revised scope.

## 7. Verification plan and completion criteria

After separate approval and implementation, execute the 18 manual acceptance tests in §11 of the accepted Stage A contract. Record each as PASS, FAIL, BLOCKED or NOT RUN, with a concise evidence note.

Minimum completion criteria:
- All 18 tests have a recorded result.
- Initial and uncertain-recovery state is NOT VERIFIED.
- Both setting values remain independent across all four combinations.
- Explicit ON/OFF requests affect only their named setting.
- FULL AUTO ON is always labelled SIMULATION ONLY.
- No demonstration begins merely because FULL AUTO was set ON.
- AUTO SPEED only changes route selection.
- /work and navigation commands do not change either setting.
- Malformed and ambiguous commands do not change state.
- No background, persistent or autonomous capability is falsely claimed.
- All approval and safety boundaries are preserved.
- Any failed or blocked test is reported honestly; do not claim full acceptance until resolved.

Tests will be manual conversational tests. No automated application test harness exists in the inspected repository, and none will be created under this scope.

## 8. Execution sequence after approval

Only after the user explicitly approves this exact scope:
1. Confirm the approved scope is still current.
2. Activate the Stage A conversational prototype rules for the current conversation only.
3. Present the Work Menu with explicit session-setting actions and truthful initial NOT VERIFIED states.
4. Execute the accepted 18 manual tests, stopping if an issue requires user input or approval.
5. Record outcomes and limitations in the designated documentation records.
6. Fetch back any repository updates and verify their content.
7. Report implemented, tested, failed, blocked and unavailable items separately.

If implementation reveals that the ChatGPT response surface cannot safely support a proposed control, omit that control and use the textual command route; do not invent an unsupported mechanism.

## 9. Approval request

The user is asked to approve or reject this exact bounded scope:

**Approval would authorise:** implementation of the Stage A conversational command handling, session-scoped state reporting, Work Menu action presentation, AUTO SPEED route-selection behaviour, guided/manual FULL AUTO demonstration, recovery rules and 18 manual acceptance tests described in §§3–8.

**Approval would not authorise:** durable storage, cross-chat state, a live/background controller, standalone runtime development, external actions, source-code/build/deployment work, changes outside the listed documentation records, or any bypass of existing approvals.

A clear explicit approval is required before starting. Requests for changes require a revised scope and renewed approval.

## 10. Current status

- Stage A design contract: USER REVIEWED AND ACCEPTED — NO AMENDMENTS.
- Implementation scope: FINAL PROPOSAL PRESENTED — AWAITING SEPARATE EXPLICIT APPROVAL.
- Stage A implementation: NOT STARTED.
- Stage A acceptance tests: NOT RUN.
- AUTO SPEED actual state: NOT VERIFIED.
- FULL AUTO actual state: NOT VERIFIED.
- Stage B standalone host: NOT IDENTIFIED.
- Durable toggle persistence and live FULL AUTO controller: NOT IMPLEMENTED / NOT VERIFIED.
