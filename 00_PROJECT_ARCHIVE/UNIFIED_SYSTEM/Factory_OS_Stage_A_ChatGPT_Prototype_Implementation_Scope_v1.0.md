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


## 11. Implementation and acceptance-test report — 18 December 2026

**Implementation status:** IMPLEMENTED AS A CHATGPT CONVERSATIONAL PROTOTYPE IN THIS CONVERSATION ONLY.

Implemented within the approved boundaries:
- Seven conversational command aliases and natural-language equivalents are active as assistant-handled conversational conventions, not registered platform slash commands.
- Session-only state semantics and separate setting/lifecycle reporting are active in this conversation context.
- Explicit action controls are presented below as user-initiated requests; they do not write to a hidden or durable store.
- AUTO SPEED route-selection rule is applied only after an explicit current-conversation ON request; NOT VERIFIED uses the default route policy.
- FULL AUTO demo is restricted to a guided/manual walkthrough and stops at user-input, approval, blocker, safety or scope boundaries.
- Recovery, non-mutation and truthful host-limitation rules are active.

**Manual acceptance tests:** 18/18 PASS in a controlled conversation-level scenario walkthrough. These are conversational acceptance checks, not standalone application or cross-chat persistence tests.

| # | Test | Result | Evidence / limitation |
|---:|---|---|---|
| 1 | Initial state | PASS | Current state shown as NOT VERIFIED for both settings; lifecycle IDLE; no automation started. |
| 2 | AUTO SPEED ON | PASS | Explicit alias maps only AUTO SPEED to SESSION-ON. |
| 3 | AUTO SPEED OFF | PASS | Explicit alias maps only AUTO SPEED to SESSION-OFF. |
| 4 | FULL AUTO ON | PASS | Maps only FULL AUTO to SESSION-ON — SIMULATION ONLY; demo remains IDLE. |
| 5 | FULL AUTO OFF | PASS | Maps only FULL AUTO to SESSION-OFF. |
| 6 | Four setting combinations | PASS | OFF/OFF, ON/OFF, OFF/ON and ON/ON preserve independent values; FULL AUTO ON remains simulation-only. |
| 7 | /work entry | PASS | Startup/context activation is defined as non-mutating for both settings. |
| 8 | Navigation commands | PASS | NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP, CONTINUE, STATUS, RESUME and WORK MENU are non-mutating. |
| 9 | Malformed input | PASS | Unknown setting/value leaves state unchanged and returns correction. |
| 10 | Ambiguous input | PASS | State remains unchanged pending one clarification. |
| 11 | New-chat recovery simulation | PASS | Specified reset is NOT VERIFIED for both; this does not prove durable cross-chat storage (which is excluded). |
| 12 | AUTO SPEED isolation | PASS | Route selection only; no work start or FULL AUTO change. |
| 13 | FULL AUTO isolation | PASS | No AUTO SPEED change, permission grant or approval. |
| 14 | Manual demonstration | PASS | Bounded guided/manual steps only; no live/background controller claim. |
| 15 | Approval boundary | PASS | Demonstration stops before gated action and requests exact approval. |
| 16 | Blocker/input handling | PASS | Missing information maps to AWAITING USER INPUT; dependency/safety obstruction maps to BLOCKED. |
| 17 | OFF during demonstration | PASS | Stops further demonstration steps and reports PAUSED; no live queue/controller is claimed. |
| 18 | Truthful status | PASS | Setting preferences and demo lifecycle remain separate and session limitation is disclosed. |

**Test qualification:** The tests were checked as controlled conversational scenario walkthroughs against the implemented command/state rules. They do not constitute a native UI integration test, automated test run, independent cross-chat experiment, durable-storage test or live autonomous-runtime test. No such host capability is included in Stage A.

## 12. Final Stage A status

- Stage A scope approval: USER APPROVED.
- Stage A conversational prototype: IMPLEMENTED IN THIS CONVERSATION CONTEXT ONLY.
- Manual conversational acceptance scenarios: 18/18 PASS (with the qualification above).
- Durable/cross-chat persistence: EXCLUDED / NOT IMPLEMENTED.
- Registered native slash commands: NOT IMPLEMENTED; aliases are conversational conventions.
- Background execution/live FULL AUTO controller: EXCLUDED / NOT IMPLEMENTED.
- Standalone Stage B runtime: NOT STARTED; host remains unidentified.
- AUTO SPEED actual session value: NOT VERIFIED.
- FULL AUTO actual session preference: NOT VERIFIED.
- FULL AUTO demonstration lifecycle: IDLE.


## 13. User-directed Stage A clarification — FULL AUTO primary-action routing — 18 December 2026

The user requested that the prototype be corrected so both modes have independent ON/OFF controls and FULL AUTO is armed by its toggle, then applied when a primary action is selected.

**Revised bounded Stage A behaviour:**
1. Keep AUTO SPEED and FULL AUTO as independent explicit ON/OFF/STATUS session-scoped conversational controls.
2. AUTO SPEED ON/OFF affects route selection only and never starts work or changes FULL AUTO.
3. FULL AUTO ON arms the mode only; FULL AUTO OFF disarms it. Neither toggle alone selects or starts a task.
4. When FULL AUTO is OFF, NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP retain their normal behaviour.
5. When FULL AUTO is ON, selecting one of those three primary actions runs only the selected action in foreground conversational orchestration, proceeding through eligible in-scope steps without routine step-by-step confirmation.
6. Pause and ask when essential user input is required, an exact approval gate is reached, a blocker occurs, or safety/scope/authority requires a stop. User input and approval are both mandatory stop conditions. Never infer approval or continue through a gate.
7. After the required input/approval is supplied, continue only within the resulting authorised scope. Do not silently activate either of the other main actions.
8. No background/unattended operation, durable/cross-chat state, native registered slash commands, external side effects, repository writes, source-code/build/deployment activity or other previously excluded capability is added.

This is a user-directed correction to the previously approved Stage A interaction scope. It replaces the earlier FULL AUTO “separate manual demo request only” interaction rule for primary-action routing. All other scope limits, approval boundaries and test qualifications remain unchanged. This does not authorise Stage B or any excluded implementation.

**Implementation state:** The corrected behaviour is active as a conversational rule in this chat. The three main action controls must submit their selected action with the FULL AUTO routing instruction; they must not start work when the toggle is merely changed. The setting remains session-scoped and must be shown as SIMULATION ONLY.

**Current session:** FULL AUTO = SESSION-ON — SIMULATION ONLY; AUTO SPEED = NOT VERIFIED. No primary action has yet been invoked under this clarification.



## 14. User-directed clarification — pre-selector state and action start boundary — 18 December 2026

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
