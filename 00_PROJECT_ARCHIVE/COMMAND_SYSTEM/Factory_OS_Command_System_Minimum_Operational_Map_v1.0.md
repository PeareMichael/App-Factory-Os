# Factory OS Command System — Minimum Operational Map v1.0

**Date:** 2026-12-18  
**Category:** RECOMMENDATION / INVESTIGATION RESULT  
**Status:** Investigation completed; proposed design awaiting user acceptance.  
**Implementation status:** DOCUMENTED ONLY — no command runtime or source-code implementation is claimed.  
**Project:** Factory OS (independent of MYAI)  
**Branch reviewed:** `integrated-operating-system-redesign`

## 1. Executive finding

Factory OS already has a substantial command architecture in the Master Technical Architecture v1.1, Section 6. The correct direction is to reconcile and operationalise that design, not create a second command framework.

The minimum useful system is one canonical command registry and one dispatcher. Typed commands and control-panel buttons must resolve to the same command definition and operation. Each command must use shared project/session/task state and pass through the same permission and approval checks.

The first version should be deliberately small. It should not implement every command listed in the target architecture catalogue or introduce plugins, a scripting language, distributed services, arbitrary command chaining or a general-purpose automation framework.

## 2. Existing specification map

| Source | What it defines | Finding |
|---|---|---|
| `MASTER/Factory_OS_Master_Technical_Architecture_v1.1.md`, Section 6 | Command lifecycle, definition schema, resolution, families, conflict/lifecycle management | Strongest technical design; use as the architectural basis |
| Same file, Section 7 | Permission and approval engine | Commands must consult a common policy gate; command selection is never approval |
| `CONTROL_SYSTEM/Factory_OS_Control_System_Specification_v1.0.md`, Section 5 | Initial core, engineering and Source Code Session command register | Useful user-facing command definitions; marked as an initial proposed register |
| `CONTROL_SYSTEM/Factory_OS_Control_Panel_Integration_Specification_v1.0.md`, Sections 6–8 | Command categories, panel relationship, workflow contract and approval integration | Panel must expose the register, not invent command behaviour |
| `UNIFIED_SYSTEM/Factory_OS_Unified_Operating_System_Specification_v1.1.md`, Section 17 | Accepted `/reorder/` command | Must be included in the canonical command crosswalk |
| Roadmap, Sections 24–26 | `yo`, `/yo`, and separation from MYAI `yoyo` | Recovery semantics and project separation must be preserved |
| Progress Tracker Specification v1.0 | Shared evidence-backed project/task/progress records | Commands should read and update these records, not maintain a competing task store |

## 3. Gaps and conflicts to resolve

1. **No single reconciled register:** the Control System calls its list an initial proposed register; the architecture contains a much larger target catalogue; the Control Panel lists only a subset.
2. **Missing crosswalk:** accepted commands such as `yo`, `/yo` and `/reorder/` need to be reconciled with the core register. Existing user command conventions such as SPEED/AUTO also need an explicit classification.
3. **Command versus policy ambiguity:** CONTINUE, SPEED and AUTO are operating behaviours/policies as well as visible controls. They should not become duplicate task handlers. Their state and effect must be defined separately from the command that requests an operation.
4. **Command versus workflow ambiguity:** a command may launch or control a workflow, but the workflow owns its ordered stages and resumable state. A command must not duplicate workflow logic.
5. **Panel binding is not runtime dispatch:** button-to-command mappings are specified, but no executable command registry, dispatcher or persistent state runtime exists in the inspected repository.
6. **Approval cannot be inferred:** command names, buttons, AUTO, SPEED, CONTINUE, modes and workflow selection must never grant permission.
7. **Implementation scope is too broad if the full target catalogue is attempted first:** most engineering, assurance, backup and recovery commands are not needed to establish the first useful operational command layer.

## 4. Recommended minimum operational system

### 4.1 Minimum components

1. **Canonical command registry** — one definition per operation, with stable ID, canonical name, description, family, inputs, context, preconditions, risk, permission policy, handler reference, allowed state effects, UI mappings, success/failure contract and lifecycle status.
2. **Input resolver** — accepts typed command text or a button action; normalises safely; resolves only registered names/aliases; identifies missing arguments and ambiguity; never guesses a consequential action.
3. **Context resolver** — obtains the active Factory OS project, session, goal, workstream, workflow and task from the authoritative state. If essential context is unavailable, it asks rather than inventing it.
4. **Validator and policy gate** — checks input schema, preconditions, project boundaries, permissions, protected resources and exact approval scope before dispatch.
5. **Single dispatcher and handlers** — sends the validated request to the one registered handler for that operation. Button and typed routes use the same handler.
6. **Shared state and event record** — records request, resolved command, context, lifecycle state, result, evidence, blocker and next action. It must use the Progress Tracker/project records rather than a parallel task database.
7. **Result/help surface** — returns a truthful outcome, errors, required input/approval and next action; supports command discovery and concise help.

### 4.2 Minimal lifecycle

`Requested → Resolved → Validated → Awaiting Approval (if required) → Executing → Completed / Blocked / Failed / Cancelled`

Disabled, deprecated and suspended definitions are not executable. Each transition must be observable. A request that fails validation or approval does not reach its handler.

### 4.3 Minimum command set

The first operational registry should contain only the commands needed to navigate, understand state, resume work and govern safe progress:

| Command | Minimum responsibility | Class |
|---|---|---|
| `/menu` | Show the current Factory OS control surface | Navigation |
| `/help` or `/commands` | Explain available commands and usage | Discovery |
| `/status` | Report verified current state, blockers and next action | Read-only |
| `/tasks` | Show active/outstanding tasks from shared records | Read-only |
| `/progress` | Open the evidence-backed Progress Tracker view | Read/navigation |
| `/next` | Select the next eligible task within approved scope | Planning/control |
| `/continue` | Continue authorised routine work until input, approval or blocker | Workflow control |
| `/hold` | Pause and preserve the current position | State control |
| `/checkpoint` | Record a verified checkpoint | Record update |
| `/resume` | Restore the latest verified checkpoint | Session control |
| `/review` | Review without assuming permission to edit | Read/review |
| `/approve` | Present and record a specific pending approval decision | Governance |
| `yo` and `/yo` | Identical Factory OS deep conversation-and-work recovery; `/yo` is an alias only and never activates AUTO SPEED or FULL AUTO | Recovery |
| `/reorder/` | Reorganise roadmap/tasks around the current goal without changing progress or approvals | Planning |

The exact final aliases and canonical names must be reconciled before implementation. This list is a proposed minimum, not a claim that the commands are implemented. The MYAI command `yoyo` is outside this registry.

**Accepted alias correction — 18 December 2026:** The earlier proposed `/yo` side effect of activating SPEED + AUTO is superseded and must not be implemented. `yo` is the canonical Factory OS deep-recovery command; `/yo` invokes exactly the same procedure. Neither changes AUTO SPEED or FULL AUTO state. `yoyo` remains MYAI-only. The former separate `/yo` startup workflow is retired; only the alias spelling is restored.


### 4.4 Operating policies, not duplicate handlers

- **CONTINUE** is a work-progression policy and visible control. It must stop for essential input, approval or a material blocker.
- **SPEED** selects the shortest practical safe route; it cannot weaken verification or permissions.
- **AUTO** permits only routine, reversible work already within approved scope.
- **STATUS** is a report operation; its view must be derived from shared records.
- A mode/profile changes how work is approached, not what is authorised.
- Workflow selection starts or resumes a defined workflow; it does not grant approval.

The command registry may expose commands that change these policy settings, but the settings themselves are not separate task handlers.

### 4.5 CONTINUE coordination contract — EEPC-03

**Status:** Proposed operational clarification for milestone EEPC-03; it does not approve the wider command architecture or claim runtime implementation.

Before selecting work, CONTINUE reconciles the active session, current goal and milestone, canonical Progress Tracker state, latest verified checkpoint, linked logical workstreams, pending approvals and known blockers.

CONTINUE then:
1. Identifies eligible tasks across linked logical workstreams, respecting task scope, priority, critical-path order, prerequisites and approval gates. A dependent task is not eligible until its prerequisites are evidenced as satisfied.
2. Coordinates genuinely independent and authorised tasks in parallel by default where safe and practical. This means coordination within the active foreground session; it does not imply additional foreground sessions, background agents, or simultaneous execution beyond actual platform capability.
3. Keeps dependent, tightly coupled or order-sensitive tasks sequential. Writes to the same file or shared mutable record are serialised. Before each write, the latest version is checked; after each write, the result is read back and verified.
4. If a workstream is blocked, records its blocked/waiting state, reason and recovery condition. Other independent work may continue only where doing so does not bypass the blocker, dependency, scope boundary or approval gate.
5. After each meaningful change, updates the relevant task/workstream status, evidence, checkpoint and next action in the existing authoritative records. A task is not complete without its required evidence.

**Stop and pause conditions:** CONTINUE pauses the affected work when essential user input or approval is required, authority or scope conflicts arise, a material safety/security risk is identified, shared-resource ownership cannot be reconciled, or a genuine technical blocker prevents safe progress. It stops the whole session only when the issue affects all eligible work, no independent authorised task remains, or the user directs it to stop. Otherwise, it may finish independent eligible work before presenting the precise unresolved issue.

CONTINUE does not grant approval, create additional sessions, enable AUTO/FULL AUTO, or authorise work outside the approved scope.

### 4.6 RESUME recovery contract — EEPC-03

**Status:** Proposed operational clarification for milestone EEPC-03; it does not approve the wider command architecture or claim runtime implementation.

RESUME restores work from the latest trustworthy, verified checkpoint; it does not infer progress from conversational claims alone or grant new authority.

Recovery sequence:
1. Locate the latest checkpoint and verify its referenced authoritative records, files, branches and commits where applicable.
2. Reconcile checkpoint state with the active session, linked logical workstreams, task records and evidence. Preserve conflicting information; do not silently overwrite or choose between material disagreements.
3. Restore task/workstream states from verified evidence, then recheck prerequisites, pending approvals, scope boundaries and shared-resource ownership before continuing.
4. Before repeating an interrupted or potentially non-idempotent action, verify whether its effects already occurred. Do not replay an action merely because the prior session was interrupted.
5. Identify the exact next eligible action for each workstream. A checkpoint or successful RESUME does not itself approve a pending action or expand permissions.
6. Record the recovery outcome and establish a new verified checkpoint after any material recovery change.

**Stop and pause conditions:** RESUME pauses affected work if no trustworthy checkpoint can be established, authoritative records materially disagree, a required file or commit cannot be verified, a required approval is missing, or replay could duplicate an action with uncertain effects. It requests user input where the conflict or missing information cannot be resolved safely from authoritative evidence.

RESUME must report what was restored, what remains uncertain or blocked, and the next eligible action. It must not claim successful recovery until the relevant state and evidence have been checked.

## 5. Command definition and execution contract

Every first-version command must define at least:

- Stable command ID and one canonical name.
- Display label, purpose and family.
- Aliases, with no alias collisions.
- Input schema, required/optional arguments and validation.
- Required active context and preconditions.
- Risk class and exact permission/approval policy.
- One handler reference and allowed state effects.
- Button/menu mappings, if exposed.
- Success evidence and truthful completion conditions.
- Failure/blocked behaviour and recovery route.
- Idempotency or duplicate-request behaviour where state can change.
- Version, status and change history.

Execution sequence:

1. Receive typed input or button request.
2. Resolve the canonical command and arguments.
3. Resolve authoritative Factory OS context.
4. Validate inputs, preconditions and project boundary.
5. Evaluate risk, permissions and any required explicit approval.
6. Dispatch once to the registered handler.
7. Record the actual result and evidence.
8. Update shared state and refresh dependent views.
9. Return result, limitation and next action.

Unknown, ambiguous, malformed, out-of-context or unauthorised requests must not be dispatched.

## 6. Staged delivery recommendation

**Stage 0 — Reconciliation (documentation):** create one command crosswalk from all existing specifications; settle canonical names, aliases, command/policy/workflow classification and authority. Resolve conflicts without silently removing accepted user commands.

**Stage 1 — Minimum operational contract:** finalise the small registry schema, lifecycle, input/context validation, policy gate, handler contract, event/result record and help behaviour. Keep the Progress Tracker as the authoritative task/progress store.

**Stage 2 — First runtime slice:** implement and test a small vertical slice for read-only commands first (`/help`, `/status`, `/tasks`, `/progress`), then safe state/navigation operations (`/hold`, `/checkpoint`, `/resume`). Typed and button requests must share handlers.

**Stage 3 — Controlled progression:** add `/next` and `/continue`, then approval-mediated `/approve` and the remaining accepted planning/recovery commands. Keep source-code/build handlers outside the first slice until their dedicated workflows and exact approvals exist.

**Stage 4 — Extend only from demonstrated need:** add engineering, workflow administration and system-assurance commands as the App Builder and later Factory OS capabilities require them.

## 7. Relationship to delivery roadmap

The command system belongs to Phase A only to the extent that it is necessary for a usable minimum control foundation. It should be developed as a thin layer around the shared Progress Tracker and approval model, not as a separate large platform. The roadmap's stated first working Android App Builder remains the delivery priority.

The existing architecture document currently places Progress Tracker implementation before the core command registry/dispatcher. Preserve that dependency unless a reviewed design change demonstrates that a smaller command slice is required to make the tracker usable. Do not build a complete command platform before the first App Builder.

## 8. Acceptance criteria for a future implementation

- One canonical registry exists; no duplicate handlers or conflicting aliases.
- Typed commands and buttons resolve to the same definitions and handlers.
- Context and input validation reject ambiguity and missing prerequisites safely.
- Every operation passes the same policy/approval gate.
- AUTO, SPEED, CONTINUE, modes and workflow selection cannot bypass approval.
- Commands use shared authoritative project/task/progress/checkpoint records.
- Lifecycle, errors, blocked states and actual results are observable and recorded.
- Success is reported only when the command's evidence contract is satisfied.
- Unknown or unauthorised commands never execute.
- Core command tests cover normal, invalid, ambiguous, duplicate, blocked and approval-required paths.
- No Factory OS command can operate on MYAI records unless a separately approved integration explicitly permits it.
- No background, persistence or runtime capability is claimed until built and tested.

## 9. Authority and limitations

This document records an investigation and recommendation only. It does not approve the proposed architecture as a final requirement, create a runtime, authorise source-code changes, builds, execution, toolchain changes, installation, merges or expansion of implementation scope. User acceptance is required before treating the proposed design as approved. Any later implementation requires separate explicit approval for its exact scope.

## 10. Sources reviewed

- `00_PROJECT_ARCHIVE/MASTER/Factory_OS_Master_Technical_Architecture_v1.1.md`, Sections 6–7 and implementation sequence.
- `00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Control_System_Specification_v1.0.md`, Sections 5–6 and 10–14.
- `00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Control_Panel_Integration_Specification_v1.0.md`, Sections 6–11.
- `00_PROJECT_ARCHIVE/BEHAVIOUR_SYSTEM/Factory_OS_ChatGPT_Behaviour_Specification_v1.0.md`, autonomy and approval rules.
- `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Unified_Operating_System_Specification_v1.1.md`, Section 17.
- `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Progress_Tracker_Specification_v1.0.md`.
- `00_PROJECT_ARCHIVE/ROADMAP/Factory_OS_Roadmap_and_Open_Work_Register_v1.0.md`, Sections 1–8 and 23–27.


## 11. Accepted command addition — Dedicated Work Mode activation

**Decision ID:** FACTORY-DEC-WORK-001  
**Status:** ACCEPTED for the activation requirement only; this does not mean the wider proposed command architecture has been accepted.

Add `/work` as the user-facing activation command for the session-scoped Dedicated Work Mode. It resolves to the Work Mode activation operation and presents/restores the contextual Work Menu and current Factory OS work context.

The mode's recommended startup sequence is CONTINUE → SPEED → STATUS → PROGRESS TRACKER → AUTO, followed by its continuous authorised work loop. The mode and its controls must use the canonical command/action pipeline once implemented; no duplicate handlers should be created.

`/work`, AUTO, SPEED, CONTINUE and menu selection do not grant approval or expand permissions. The full command-system architecture proposal and remaining canonical command reconciliation remain subject to their existing decision status. Runtime registration and tests are not yet implemented or verified.


## 12. Accepted operating policy — FULL AUTO

FULL AUTO is a distinct controller mode, not a duplicate task handler or an alias for AUTO/CONTINUE. It coordinates the goal-to-completion work cycle: planning, ordinary decisions, next-task selection, authorised execution coordination, monitoring, safe recovery, verification and completion reporting.

Canonical command requests:
- `/full-auto on` — request activation for the active goal/session.
- `/full-auto off` — request safe deactivation.
- `/full-auto status` — report the authoritative controller state and current work position.

The Dedicated Work Menu must expose a separate FULL AUTO ON/OFF control. Button and text paths resolve to the same canonical operation through the Command Gateway. The authoritative state must come from the Session/State Manager; a menu refresh must never imply that a toggle succeeded before confirmation.

FULL AUTO remains subordinate to the Policy/Permission Engine and Approval Manager. It can independently plan, prioritise, choose routine methods and execute tasks already within approved scope. It must stop before any action requiring explicit approval, missing information, scope expansion, destructive/irreversible operation, security/permission change, cost, build/execution, installation, release or other gated action. ON is not approval and cannot grant new permissions.

**FULL AUTO** and **AUTO SPEED** are the two independent automation ON/OFF controls; changing one must not silently change the other. **SPEED** is a non-toggle route-selection action where applicable, and within Dedicated Work Mode it is the always-applied fastest-practical-safe-route policy rather than a separate button or setting. **CONTINUE** is a work-progression command, not an automation toggle. None of these controls or commands grants approval or changes permission boundaries. Detailed FULL AUTO controller architecture, state model, recovery, audit and acceptance criteria are authoritative in `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Full_Auto_Controller_Specification_v1.0.md`.

The current repository is documentation-only; command registration, persistent state, menu runtime and autonomous execution are not yet implemented or tested.


## 13. `/work` silent operating-environment context

**Status:** USER-APPROVED ADDITIVE REQUIREMENT. The existing `/work` command name and activation operation are retained.

The `/work` activation operation silently applies the established Factory OS operating environment as internal context: architecture, shared infrastructure, commands, terminology, approved decisions, operating rules and authority/approval boundaries relevant to the active task. It must not display a separate `/factory-os` activation message or create a second system/command.

This is additive to the existing `/work` startup behaviour and hidden integrity checks. It does not change the active project, grant permissions, approve actions or enable AUTO SPEED or FULL AUTO. Missing/inaccessible context must be reported truthfully. This requirement does not establish an executable dispatcher or persistent cross-chat runtime.


## 14. User-approved /work startup sequence

The current startup arrangement supersedes the older sequence that included a final AUTO activation step:

1. CONTINUE — establish/resume the current authorised task, with SPEED available alongside it.
2. SPEED — non-toggle action to choose the fastest practical safe route; it is not an ON/OFF setting.
3. STATUS — establish the evidence-backed current state.
4. PROGRESS TRACKER — open/use the shared evidence-backed tracker.

Then display the independent AUTO SPEED and FULL AUTO ON/OFF controls with their actual authoritative states. Reading/displaying states does not change them. /work never silently enables either. Do not perform a separate AUTO activation step. If state is unavailable, report NOT VERIFIED/UNAVAILABLE.

**Terminology:** SPEED is a non-toggle route-selection action; AUTO SPEED is the independent ON/OFF efficiency preference. They are distinct. No separate SPEED toggle or AUTO toggle is exposed.


## 15. User-approved SPEED rule in Dedicated Work Mode — 18 December 2026

In Dedicated Work Mode, SPEED is an always-applied operating rule rather than a separate visible button or startup action: select the fastest practical route that maintains quality, safety, accuracy, verification and approval requirements. CONTINUE progresses eligible work under that rule until essential input, approval or a genuine blocker is required.

The /work startup sequence is **CONTINUE → STATUS → PROGRESS TRACKER**, followed by display of the independent **AUTO SPEED** and **FULL AUTO** states. Neither toggle is silently enabled. AUTO SPEED and FULL AUTO remain independent ON/OFF controls; SPEED itself is not a toggle.

This is a narrow Work Mode exception to the global CONTINUE/SPEED paired-button rule. Other Factory OS menus and global layouts retain their separately approved SPEED control unless explicitly changed. The change does not alter command authority, permission gates or runtime implementation status.
## 11.1 Permanent `/work` menu binding — accepted clarification

**Status:** USER-CONFIRMED — 18 December 2026.

The accepted `/work` command has one mandatory startup outcome: activate Dedicated Work Mode and automatically present/restore its contextual Dedicated Work Menu in the same response. The user must not need to issue `/menu` separately.

“Silent Factory OS context activation” means only that the internal operating context is applied without a separate activation message or second command. It does not mean silent Work Mode activation and does not suppress the visible Work Menu. The hidden startup integrity/recovery checks run first; the Work Menu is then displayed with the active milestone checklist and the required primary Work Mode actions, following the Dedicated Work Mode Specification §§3.23–3.25.

The Work Menu remains available while Work Mode is active. This command-to-menu binding is part of the `/work` command definition and must be preserved by any future command registry, dispatcher, menu redesign or runtime implementation. A response that only announces activation or status without presenting the menu is non-compliant.

No runtime implementation or persistent native menu is claimed by this documentation clarification.


## 16. User-approved /workauto command addition — 19 December 2026

**Status:** USER-APPROVED; runtime implementation added, verification pending.

Add `/workauto` as a Dedicated Work Mode progression command:
- `/workauto` and `/workauto on` enable session-scoped automatic NEXT STEP progression.
- `/workauto off` disables it.
- `/workauto status` reports the current session state.

The command reuses the existing NEXT_STEP Work Action handler. It repeats only when the handler explicitly confirms another eligible step with `continueEligible: true`. Approval/input requirements, blockers, completion, errors or missing eligibility stop the loop. This command does not alter FULL AUTO or AUTO SPEED, grant approval, expand scope, create background execution or claim literal self-clicking of a ChatGPT response button. See `Factory_OS_WorkAuto_Command_Specification_v1.0.md` for the detailed contract.
