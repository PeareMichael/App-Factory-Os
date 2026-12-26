# FACTORY OS — Toggle Runtime Host Capability & Integration Map v1.0

**Project:** Factory OS only; independent from MYAI  
**Date:** 18 December 2026  
**Status:** USER-APPROVED RUNTIME DIRECTION — HOST CAPABILITY MAPPING / PLANNING ONLY  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign

## 1. Purpose and governing decision

The user approved a two-stage approach: a ChatGPT-first session-scoped prototype, followed later by a durable standalone Factory OS runtime.

1. **Stage A — ChatGPT-first session-scoped prototype.** Demonstrate the approved Work Menu controls, explicit user-requested state changes, visible state labels, interaction flow and safety/approval boundaries within the ChatGPT conversation. Treat state as conversational/session-scoped only. Do not claim durable persistence, cross-chat continuity, a permanent native menu, autonomous background operation or a live controller.
2. **Stage B — Standalone Factory OS runtime.** Later implement durable settings, native controls, canonical command routing and the real FULL AUTO controller using an actual selected application host and its verified storage/security interfaces. The standalone platform, framework and storage provider remain unselected until a real application foundation is identified.

These are sequential capability levels, not two competing systems. Stage A must preserve the same semantics and authority boundaries intended for Stage B, while explicitly marking unsupported capabilities unavailable.

## 2. Scope and protected requirements

Only two independent controls are in scope:

- **AUTO SPEED:** ON selects the shortest practical route that preserves quality, safety, accuracy, verification and approval requirements. OFF uses the default route-selection policy. It is a route-selection preference, not a work-start command.
- **FULL AUTO:** requests use of the end-to-end work orchestration controller. It does not grant permissions, bypass approval, or guarantee that work can run. The controller must report BLOCKED/UNAVAILABLE when required services or eligible work are absent.

Preserve the approved Work Menu hierarchy, button labels, ordering, geometry, /work startup sequence, existing commands, hidden integrity checks and all existing approval boundaries. Do not add a third AUTO or SPEED toggle. Do not silently enable either setting.

## 3. Stage A — ChatGPT host capability assessment

### 3.1 Available interaction capabilities

The current ChatGPT response surface can:
- Render conversational controls and supported buttons in a response.
- Submit a selected action as a new conversational instruction.
- Accept typed user commands and corrections.
- Display a reported state, limitation, pending approval or blocker in the response.
- Use the conversation as context for a session-scoped demonstration and manual test sequence.
- Refer to authoritative project specifications and repository records.

These capabilities are sufficient for a manual interaction prototype and for exercising the intended decision flow with the user.

### 3.2 Verified limitations and unavailable guarantees

The ChatGPT conversation surface does not provide Factory OS with a guaranteed:
- Permanent custom slash-command registry.
- Persistent native Work Menu or application-level control panel.
- Authoritative custom key/value settings store with transactional writes and read-after-write confirmation.
- Cross-chat state continuity or automatic reload of a Factory OS toggle record.
- Background worker, persistent scheduler or autonomous controller between user turns or after a chat ends.
- Native application lifecycle, secure local storage API or standalone permission service owned by Factory OS.
- Runtime test harness or repeatable integration-test environment for a custom application.

Conversation history and repository documentation are useful records, but they are not substitutes for a transactional settings store or a live controller database.

### 3.3 Stage A state model and truthful presentation

For Stage A, the prototype may demonstrate requested state and the user's explicit decision within the current conversational session. It must distinguish:
- **SESSION-ON / SESSION-OFF:** a value explicitly selected and confirmed in the current prototype context.
- **NOT VERIFIED:** no reliable current-session confirmation exists.
- **UNAVAILABLE:** the requested capability cannot be represented or maintained by the current host.
- **AWAITING USER INPUT / AWAITING APPROVAL / BLOCKED:** controller or workflow lifecycle states; never confuse these with a toggle's ON/OFF preference.

A session-scoped value is not a durable setting. On a new chat, lost context, uncertain recovery or contradictory evidence, do not infer the previous value. Return to NOT VERIFIED and ask for an explicit setting decision if needed.

Buttons in Stage A are conversational action requests, not native switches backed by a durable store. A button selection or typed command is not approval for any separate gated action.

### 3.4 Stage A FULL AUTO boundary

Stage A may demonstrate the controller's intended orchestration logic as a guided/manual simulation: identify eligible tasks, explain the proposed next action, detect approval gates and blockers, and stop at the correct boundary.

It must not claim to run a persistent autonomous controller, execute unattended work, continue after the conversation ends, schedule work in the background, or bypass the user's explicit approvals. Any actual consequential operation remains subject to its own specific approval.

## 4. Stage B — Standalone host capability requirements

The standalone host is a future target, not an existing repository capability. The platform must be selected and inspected before implementation planning can be finalised.

### 4.1 Required host capabilities

The selected host must expose or support:
1. An application lifecycle and a real UI renderer for the approved Work Menu.
2. A canonical command/action gateway shared by buttons, typed commands and workflows.
3. One authoritative settings store with durable read/write operations.
4. Atomic updates, revision or concurrency protection, read-after-write confirmation and restart recovery.
5. A policy/permission service and scoped approval manager.
6. A task orchestrator capable of scheduling only eligible, authorised work.
7. Progress, checkpoint and recovery services.
8. Audit/event logging for setting changes and material controller actions.
9. A secure identity/profile/project scope for each settings record.
10. A test harness capable of unit, persistence, UI, integration, security and end-to-end acceptance tests.

No particular programming language, UI framework, database, cloud provider, device platform or storage technology is selected by this document.

### 4.2 Required durable settings contract

The future store must hold exactly two independent booleans per confirmed Factory OS profile/project scope, plus the minimum metadata needed for safe updates:
- Schema/version identifier.
- Stable scope identifier (not a display name).
- AUTO SPEED value.
- FULL AUTO value.
- Monotonic revision or equivalent concurrency token.
- Updated-at metadata and actor/source attribution.
- Optional audit/event reference.

Do not store credentials or secrets in the settings record. Exact identifiers, storage location, encryption and access controls depend on the selected host and must be specified after inspection.

### 4.3 Required operations

The runtime must provide one authoritative read operation and explicit set operations. A set request must name the desired value (ON or OFF), setting ID, caller authority and expected revision; it must not blindly invert the current value.

A successful write must be atomic and return the confirmed complete settings record and new revision. Failed or unavailable storage must return a clear error and must not be represented as a successful state change. Repeated identical set requests must be idempotent. Stale updates must be rejected safely.

The UI must show ON/OFF only after an authoritative confirmed read or write. It must never optimistically display a value as saved.

## 5. Shared logical integration map

The following logical interfaces are required across both stages. Stage A can demonstrate only the conversational portions; Stage B must implement and verify the real services.

| Component / interface | Responsibility | Stage A | Stage B |
|---|---|---|---|
| Work Menu renderer | Display approved controls and truthful state | Conversational rendering | Native application UI |
| Command/action gateway | One canonical route for button and typed actions | ChatGPT instruction routing convention | Executable shared gateway |
| Mode State Manager | Read and explicitly set two independent values | Session-scoped demonstration only | Authoritative durable service |
| Persistence adapter | Store and recover confirmed settings | Not available as Factory OS durable store | Required, host-selected |
| Policy/permission service | Decide whether an operation is permitted | Existing conversational approval boundaries | Executable central policy service |
| Approval manager | Record and enforce exact scoped approvals | Explicit user confirmation in conversation; not a durable approval database | Durable approval service |
| AUTO SPEED consumer | Apply route-selection preference only | Demonstrate route choice | Read confirmed setting in planner/router |
| FULL AUTO controller | Orchestrate eligible work with gates | Guided/manual simulation only | Real controller using existing orchestrator |
| Task orchestrator | Select and progress eligible tasks | Manual conversational sequencing | Host service; must be identified or implemented separately with approval |
| Progress/checkpoint service | Track progress and safe recovery | Conversation/repository records; no live service claim | Existing verified services or separately approved implementation |
| Audit/event service | Record state changes and controller actions | Conversational decision record only | Durable structured audit/event interface |
| Test harness | Repeatable verification | Manual scenario checklist | Automated and manual acceptance suite |

## 6. Work Menu state and interaction contract

1. Preserve the three approved primary actions and all supporting-control positions.
2. Display AUTO SPEED and FULL AUTO as independent controls.
3. Load/read both values from the authoritative source available to the current stage.
4. Stage A: label values SESSION-ON / SESSION-OFF only when explicitly confirmed in the current session; otherwise NOT VERIFIED.
5. Stage B: label ON/OFF only after a confirmed read from the authoritative durable store.
6. A failed write leaves the previous confirmed state visible and reports the failure.
7. Opening /work, refreshing, resuming or recovering never enables either setting.
8. Changing one setting never changes the other.
9. FULL AUTO lifecycle status is shown separately from the stored preference.
10. A navigation action, recommendation, toggle selection or session launcher is never treated as approval for a gated operation.

## 7. Dependency and discovery register

### Stage A — available now
- ChatGPT conversation response surface: available.
- Supported response controls and conversational action routing: available within platform limits.
- User-directed manual demonstration and scenario review: available.
- Durable Factory OS toggle store: unavailable.
- Guaranteed cross-chat state: unavailable.
- Persistent native menu: unavailable.
- Background FULL AUTO controller: unavailable.
- Standalone runtime integration tests: unavailable.

### Stage B — unresolved until an application host is selected
- Actual target platform and application entry point.
- Existing executable source tree and build system.
- UI renderer and component framework.
- Command gateway and command registry.
- Identity/profile/project scope provider.
- Secure durable settings store and transaction/concurrency semantics.
- Policy and permission service.
- Approval record store and approval lifecycle.
- Task orchestration service and scheduler lifecycle.
- Progress/checkpoint/recovery service.
- Audit/event storage.
- Test framework, CI/build pipeline and supported deployment target.

The current inspected branch contains Markdown specifications only. Therefore none of the Stage B services above may be treated as present or integrated until source/runtime inspection proves it.

## 8. Stage B implementation mapping sequence

After the actual standalone host is identified, perform read-only inspection and produce a precise file-level map:
1. Identify application entry point, source layout, build tooling and supported deployment target.
2. Locate the actual Work Menu renderer and map the approved controls to its component files.
3. Locate the canonical command registry/gateway and identify the safe registration path for read/set operations.
4. Locate identity and profile/project scope resolution.
5. Locate existing persistence interfaces and verify atomic writes, durable restart behaviour, concurrency handling and security.
6. Locate policy and approval services; map exact FULL AUTO stop/approval boundaries.
7. Locate task orchestrator, progress tracker, checkpoint/recovery and audit services.
8. Identify missing services and dependencies; do not create replacements until their necessity and scope are separately reviewed.
9. Produce exact file paths, interfaces, data flow, migration/default strategy, security implications, tests and rollback plan.
10. Present the exact implementation scope for separate user approval before any code, build, execution, installation, deployment, dependency change or implementation commit.

## 9. Acceptance and verification gates

### Stage A acceptance
- Approved Work Menu hierarchy and two independent controls are represented accurately.
- The two controls cannot be confused with each other or with a separate AUTO/SPEED toggle.
- Explicit user requests are required for state changes.
- Session-scoped values are visibly distinguished from durable ON/OFF settings.
- Unknown or lost state becomes NOT VERIFIED rather than guessed.
- AUTO SPEED affects route selection only in the demonstration.
- FULL AUTO is clearly a guided/manual simulation and cannot claim background execution.
- All existing permission and approval boundaries remain intact.

### Stage B acceptance
In addition to all relevant Stage A semantic requirements:
- Both settings read from one authoritative durable store and survive supported application restart.
- All four independent combinations are representable and preserved.
- Setting one value never changes the other.
- Repeated identical requests are idempotent; stale revisions fail safely.
- UI state reflects only confirmed store results.
- Opening, refreshing, resuming or recovering never silently enables either mode.
- AUTO SPEED changes route selection only and never starts work.
- FULL AUTO reports BLOCKED/UNAVAILABLE when required goal/controller dependencies are absent.
- FULL AUTO schedules only eligible policy-approved work and pauses at exact approval/input/blocker boundaries.
- FULL AUTO OFF stops new scheduling safely at an operation boundary.
- Audit records capture setting changes and material controller actions without secrets.
- Unit, persistence, UI, integration, security/approval and end-to-end tests pass with evidence.

## 10. Authority, exclusions and current status

This approval establishes the two-stage runtime direction and authorises continued architecture mapping and planning documentation only.

It does not authorise source-code changes, builds, arbitrary code execution, shell/terminal operations, downloads, installations, dependency/toolchain changes, implementation commits, deployment, activation of either toggle, or unattended controller operation. Those actions require a separate exact implementation-scope proposal and explicit approval.

**Current status:**
- Two-stage runtime direction: USER APPROVED.
- Stage A capability map: DOCUMENTED; prototype not yet implemented or tested.
- Stage B application host: NOT IDENTIFIED.
- Stage B source/runtime services: NOT VERIFIED.
- Durable toggle persistence: NOT IMPLEMENTED / NOT VERIFIED.
- AUTO SPEED actual state: NOT VERIFIED.
- FULL AUTO actual state: NOT VERIFIED.
- Implementation scope: AWAITING host identification, file-level map and separate approval.

## 11. Related authoritative records

- Factory_OS_Toggle_Runtime_Minimum_Implementation_Plan_v1.0.md
- Factory_OS_Full_Auto_Controller_Specification_v1.0.md
- Factory_OS_Master_Technical_Architecture_v1.1.md
- Factory_OS_Integrated_Operating_Architecture_v2.0.md
- Factory_OS_Dedicated_Work_Mode_Specification_v1.0.md
- Factory_OS_Button_Layout_and_Control_Panel_Component_Master_v1.0.md


## 12. Current-branch correction and Stage 8 host feasibility — 26 December 2026

The Stage A/Stage B capability distinction and approval boundaries above remain valid, but the earlier repository snapshot stating that the active branch contains Markdown specifications only is historical and no longer describes the current branch. The current `integrated-operating-system-redesign` tree contains a separate browser prototype under `work-menu-runtime/` (HTML/CSS/JavaScript, sessionStorage, local browser event dispatch and an optional same-page handler). This does not establish a standalone Factory OS application host or a ChatGPT integration bridge.

The current read-only feasibility review is recorded in `Factory_OS_Stage_8_Host_Integration_Feasibility_and_Exact_Scope_Plan_v1.0.md`. It finds that ChatGPT response surface and repository browser prototype are separate hosts with no evidenced bridge. Stage A conversational operation remains feasible; persistent host integration is not ready for implementation approval until an actual standalone host is selected and inspected. No framework, database, backend or platform is inferred. No source/test changes, test execution, installation, build, deployment, connector change or permission change is authorised by this review.

**Corrected current status:** Stage A ChatGPT conversational host: AVAILABLE WITH DOCUMENTED LIMITS. Repository browser prototype: IMPLEMENTED AS A SEPARATE LOCAL DEMONSTRATION. Standalone Stage B host: NOT SELECTED. Live ChatGPT bridge / durable task and approval services: NOT IMPLEMENTED / NOT VERIFIED.
