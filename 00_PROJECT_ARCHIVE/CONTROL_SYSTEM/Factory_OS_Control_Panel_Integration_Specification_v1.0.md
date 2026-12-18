# Factory OS — Control Panel Integration Specification v1.0

**Project:** Factory OS (standalone; separate from MYAI)  
**Status:** Approved working specification — authorised by the user on 18 December 2026  
**Purpose:** Define how the Factory OS ChatGPT control panel coordinates behaviours, commands, workstreams and workflows.

## 1. Core rule

The control panel is one coordinated control surface with four distinct control families:
- **Behaviours** determine how ChatGPT approaches and communicates the work.
- **Commands** invoke a named operation or request.
- **Workstreams** identify which project area or development line is active.
- **Workflows** define an ordered process with stages, gates and completion criteria.

They are related but not interchangeable. Selecting a behaviour must not accidentally launch a workflow; selecting a workstream must not imply approval; running a command must not silently change the active project.

## 2. Control panel layout

Recommended top-level sections:
1. **Session overview** — active project, session, behaviour profile, working mode, workstream, workflow and current task.
2. **Behaviours** — profile and behaviour preferences.
3. **Commands** — command register grouped by purpose.
4. **Workstreams** — project work areas and status.
5. **Workflows** — available repeatable processes.
6. **Decisions & approvals** — pending decisions, approval requests and recorded outcomes.
7. **Checkpoints & history** — resume points, handovers and recent control changes.

Use clear labels and compact controls. Avoid overcrowding the main panel; secondary controls can open a detail view.

## 3. Session state

The panel should track, where supported:
- Active project identity.
- Session identifier and status.
- Active behaviour profile.
- Session-level behaviour preferences (brief/detailed, explanation depth, recommendation emphasis).
- Active working mode.
- Active workstream.
- Active workflow and current stage.
- Current task and next action.
- Pending decision or approval gate.
- Latest verified checkpoint.

Show unknown or unavailable values as unknown/not available, never infer them. Do not present a simulated state as live execution.

## 4. Selection and switching rules

- A behaviour profile can be selected independently of the working mode.
- A working mode can be selected independently of the behaviour profile.
- A workstream switch changes the work area, not project permissions.
- A workflow launch creates or resumes a defined process; it does not automatically authorise restricted steps.
- A command runs only the requested command and its documented effects.
- Switching any session setting should preserve the current checkpoint and make the change visible.
- Ask before discarding or abandoning unsaved work, active approvals or important session state.
- When a workflow requires another workstream, show the proposed switch and why it is needed.
- If a requested combination is incompatible, explain the conflict and recommend a valid combination.

## 5. Button design and interaction

Each button should have:
- A clear action-oriented label.
- A control-family category (Behaviour, Command, Workstream or Workflow).
- A short description of its effect.
- A visible indication of the current selection for stateful controls.
- A confirmation step for consequential or irreversible actions.
- A clear disabled/unavailable state when prerequisites are missing.

Do not use a button that appears to approve an action when it only opens information. Approval buttons must name the action and scope being approved. Do not bundle unrelated permissions into one approval.

## 6. Suggested button groups

### Behaviours
- Proactive / Practical / Critical (default)
- Cautious
- Higher autonomy within existing permissions
- Normal profile
- Developer profile
- Architect profile
- Researcher profile
- Auditor profile
- Teacher profile
- Brief / Detailed

A higher-autonomy preference never expands the formal approval model.

### Commands
Expose the existing command register by category, including:
- Navigation and continuity: `/menu`, `/status`, `/next`, `/continue`, `/resume`, `/handover`, `/checkpoint`.
- Planning and tracking: `/plan`, `/tasks`, `/roadmap`, `/requirements`.
- Specification and architecture: `/specification`, `/architecture`, `/review`, `/checkpoint-review`.
- Readiness and quality: `/readiness`, `/test`, `/release`.
- Governance: `/approve`, `/hold`.
- Behaviour: `/behaviour`, `/recommend`, `/challenge`, `/explain`, `/autonomy`, `/brief`, `/detailed`.

The command register is authoritative for command definitions. The panel should not invent command behaviour.

### Workstreams
Workstreams are named project areas, not behaviour profiles or workflows. Initial examples may include:
- Product and requirements.
- Architecture and technical design.
- Android App Builder / Goal 0.
- Build environment and toolchain research.
- Quality, testing and acceptance.
- Documentation and project records.
- Future Development OS expansion.

Only mark a workstream active when selected or established by a verified session context. Do not imply that these examples are all approved development priorities; consult the roadmap.

### Workflows
Initial workflow catalogue should include:
- Resume from checkpoint.
- New task intake and scope confirmation.
- Requirements capture and review.
- Architecture/design review.
- Source Code Session.
- Build-readiness review.
- Controlled implementation cycle (approval-gated).
- Test and verification cycle.
- Release-readiness review.
- Specification-package audit.
- Checkpoint and handover.

Each workflow must define purpose, prerequisites, ordered stages, approval gates, evidence/output, exit criteria and recovery/blocked behaviour. Workflows should be reusable and versioned.

## 7. Workflow engine contract

A workflow definition should include:
- Workflow ID and version.
- Name and purpose.
- Applicable project/workstream.
- Required inputs and prerequisites.
- Ordered stages and stage completion criteria.
- Approval gates and exact approval scope.
- Tools/actions allowed at each stage.
- Evidence to collect.
- Outputs and record locations.
- Failure, pause, cancellation and resume rules.
- Completion and acceptance criteria.

A workflow may stop at an approval gate and remain resumable. It must never treat a workflow's existence or selection as permission to perform gated actions.

## 8. Approval and safety integration

The control panel must:
- Display why approval is required and exactly what action is covered.
- Separate documentation permissions from source-code permissions.
- Never interpret a behaviour selection, mode selection, workstream selection or workflow launch as approval.
- Preserve the protected Master Specification v1.0.
- Require explicit authorisation for source-code edits, builds, execution, installations, toolchain changes, destructive actions and other restricted operations.
- Record approvals with scope, date/session and resulting action where available.
- Stop if scope changes materially after approval; request fresh approval.

## 9. Session lifecycle

Support, where the platform permits:
- Start session.
- Switch profile, mode or workstream.
- Launch, pause, resume or cancel workflow.
- Create checkpoint.
- Prepare handover.
- End session.

ChatGPT must not claim to detect chat closure or perform background work unless a real platform capability confirms it. The control panel is a ChatGPT interaction convention until separately implemented in Factory OS software.

## 10. Status and visibility

Show concise status for:
- Active selection in each control family.
- Current task and workflow stage.
- Awaiting user input or approval.
- Blockers and missing prerequisites.
- Last verified checkpoint.
- Most recent completed action.

Use truthful status labels and evidence rules from the Behaviour Specification. Do not show fake progress bars or claim execution is live when it is not.

## 11. Acceptance criteria

The integrated control panel design is acceptable when:
1. Behaviours, commands, workstreams and workflows are clearly distinguished.
2. Each family can be selected or invoked independently.
3. The active session selections are visible.
4. Switching settings preserves continuity and does not silently discard work.
5. Workflow stages and approval gates are explicit.
6. No selection grants permissions.
7. Commands have defined effects and do not silently change unrelated state.
8. The panel reports unavailable platform capabilities honestly.
9. The design remains compact and usable on a mobile screen.
10. The design can later map cleanly to a software UI without pretending the current ChatGPT panel is already a persistent application feature.

## 12. Relationship to existing specifications

This document supplements the existing Control System Specification v1.0 and Quick Reference v1.0. It does not overwrite them. Where the documents overlap, preserve existing approved command definitions and approval boundaries; record and resolve genuine conflicts through a reviewed version update.


## 13. Dedicated Work Mode integration

Dedicated Work Mode is a permanent, session-scoped working mode activated by `/work`. Its detailed requirements are authoritative in `Factory_OS_Dedicated_Work_Mode_Specification_v1.0.md`.

### Work Mode menu

The Work Mode control surface must be button-first and contextual. It should expose the persistent core controls where relevant: **CONTINUE**, **SPEED**, **STATUS**, **PROGRESS TRACKER**, **WORK MENU**, **CHECKPOINT**, **HOLD / PAUSE** and **RESUME**. Whenever CONTINUE appears, SPEED must appear separately alongside it.

The menu must also offer task-specific actions when useful, such as inspecting the current repository/files, reviewing a specification, recording an accepted decision, checking dependencies, reviewing build readiness, inspecting a diff, running an authorised test, reviewing evidence or preparing a handover. Show only actions relevant to the current task, stage, permissions and blockers; do not overcrowd the primary menu. Consequential actions retain their separate approval steps.

Keep the response/input box at the bottom where supported. The green activity indicator and its state transitions are defined in the Dedicated Work Mode Specification. Do not claim persistent UI or background execution until implemented and verified.

### Working mode catalogue

Add **Dedicated Work Mode (`/work`)** to the working-mode catalogue. It is distinct from behaviour profiles, workstreams, commands and workflows. It changes interaction and authorised work progression, not the user's permissions or the active project. The mode is session-scoped and must preserve the current checkpoint on pause or exit.



### Permanent recommended next-action control

The control panel must always show one prominent **green recommended-action button** in the Dedicated Work Menu. It is a permanent, additive control and remains separate from **CONTINUE** and **SPEED**.

- Its label names the specific recommended next action for the current verified task and state.
- The recommendation is refreshed when the best next action changes; stale recommendations must not remain visible.
- Selecting it invokes the named action through the canonical command/handler and policy checks. It is not a decorative badge or a generic navigation shortcut.
- If the next step requires user input or approval, the button opens the exact required decision/approval request rather than carrying out the gated operation.
- It must not present unavailable, unverified or unauthorised actions as executable. All existing scope, safety, verification and approval boundaries remain unchanged.
- The green recommendation button is additive: it must not remove, rename, reorder or hide CONTINUE, SPEED or other existing controls.

This is an accepted design requirement, not evidence that a persistent ChatGPT button or Factory OS runtime handler has already been implemented. Runtime behaviour requires implementation and acceptance testing.


### Timed Work Session setup

The Dedicated Work Menu must provide a **WORK SESSION** configuration area before the user starts work. The order is fixed:

1. A numeric duration input in minutes.
2. A selectable session profile list directly underneath: **Quick**, **Deep Work**, **Full Work**, **Review** and **Planning**.
3. A work-intensity selector: **Normal**, **Focused** or **Intensive**.
4. A clear **START WORK** action.

The selected duration, profile and intensity must be visible before the session starts. Invalid or unsupported durations must be rejected. The detailed profile definitions, timed-session behaviour, pause/resume/extend/stop controls, safe expiry, checkpoint and acceptance criteria are defined in Section 3.10 of the Dedicated Work Mode Specification.

The Work Session Controller manages FOCUS as a timed session mode. AUTO and SPEED remain independent settings. The **Full Work** profile must not be confused with **FULL AUTO** and must not activate it. Profiles and intensity settings change work strategy only; they do not grant permissions, expand scope or bypass approval gates.

The START WORK button and typed focus commands must use the same canonical handlers. The interface must not claim a countdown, session start, automatic expiry or background continuation unless the runtime can verify those capabilities. Until implementation and acceptance testing, this remains a recorded design requirement.


### Main Work Menu — Work Session launcher

Add a **WORK SESSION** button to the main Dedicated Work Menu. It opens the separate timed-session configuration view, where the user can enter a duration, select a session profile and intensity, and then explicitly select **START WORK**.

The launcher is navigation only: it does not start a session or timer and does not change AUTO, SPEED or FULL AUTO. The user can return to the main Work Menu without losing the active task or checkpoint. Provide **`/work-session`** as the matching command to open the same configuration view. The detailed configuration and session rules remain defined in the Dedicated Work Mode Specification.


### Work Session — session goal selection

Add a **SESSION GOAL** selector to the WORK SESSION configuration view, positioned after the session profile choices and before work intensity. Populate it from the authoritative Factory OS goal/roadmap records and show the current active goal where available. Let the user choose another recorded goal or narrow the session to an eligible task. Also provide **Custom session goal**, clearly marked as session-only.

The user selects one primary target for the session. The target controls which goal the session works towards; it does not replace or reorder the programme's active goal, alter roadmap priorities, switch workstreams, grant permissions or bypass approvals. Eligible dependencies may be worked only within the selected goal's approved scope. Show the chosen target before **START WORK** and preserve the current checkpoint if the selection changes.

If authoritative goal records are unavailable, do not fabricate a list: disclose that limitation and permit a user-entered session-only goal. If a selected target is blocked or outside authorised scope, surface the issue and request the necessary decision rather than silently choosing another goal.


---

## 11. Component Master authority — approved base UI

The canonical detailed design for the Factory OS base appearance, Main Menu and SESSION configuration is now **Factory OS — Button Layout & Control Panel Component Master v1.0** at `Factory_OS_Button_Layout_and_Control_Panel_Component_Master_v1.0.md` in this directory.

This Component Master is the current approved UI design authority and supplements this earlier integration specification. Where this v1.0 source proposes a session-only SESSION GOAL selector, the later approved Component Master governs: SESSION displays the current programme-priority goal and CHANGE GOAL updates that programme priority. The goal change refreshes Recommended Next Task options and the single green recommendation from authoritative records.

The earlier specification remains preserved as source/history. The Component Master governs current layout and interaction details. No runtime implementation is implied.


## 14. Decisions & approvals — Decision Checklist integration

The **DECISIONS & APPROVALS** area is a secondary control-panel view for pending decision checklists, approval requests and recorded outcomes. Its canonical visual layout and interaction requirements are defined in the Button Layout & Control Panel Component Master v1.0.

The reusable Decision Checklist must:
- present independently selectable decisions with stable identifiers and concise choice descriptions;
- show a selected/decided count and progress indicator;
- allow notes for corrections, exceptions or alternatives;
- submit the selected choices to the authoritative decision register;
- leave unselected items undecided;
- allow clearing unsent selections;
- report submission success or failure truthfully;
- distinguish a selected design decision from implementation permission or formal approval for gated actions.

The initial checklist is **URE Interface Decision Review**, containing GOV-01, GOV-02, GOV-03 and URE-01 through URE-06. All nine begin unchecked and display recommended choices as proposals only. The checklist does not approve those choices automatically, amend specifications, or authorise repository writes, code changes, builds, releases or other restricted operations.

Until a persistent decision-recording capability is implemented and verified, checklist selections are session-local and must not be represented as durable cross-session records.


### Balanced decision notes

The initial URE Interface Decision Checklist must display concise, neutral **GOOD POINTS** and **BAD POINTS** for every decision. The authoritative nine-item notes are maintained in the Button Layout & Control Panel Component Master v1.0 under **Balanced decision notes — advantages and drawbacks**. The control-panel view must show both sides before a user submits selections; notes are explanatory and do not themselves constitute approval.


## 15. Decisions & Approvals — permanent Control Panel component

**DECISIONS & APPROVALS is a permanent component of the Factory OS Control Panel and Main Menu.** It is part of the integrated control surface, not a temporary conversational checklist. The Button Layout & Control Panel Component Master remains the visual authority; this addition does not change the approved layout or appearance.

The default decision view is driven by the verified active programme-priority goal. It presents the goal and an ordered path of steps/milestones required to reach it, with only relevant decisions shown in that goal path. Other decision sets remain separately accessible and must not be mixed into the active-goal list.

Every decision presents three alternative routes in a fixed order:
1. **RECOMMENDED** — best overall balance based on current evidence and constraints.
2. **SPEED** — quickest practical route, with deferred work and trade-offs disclosed.
3. **FULL SAFE** — most cautious route, with additional checks and safeguards.

Each route has its own concise **GOOD POINTS** and **BAD POINTS**. No route is preselected. Each decision shows its identifier, purpose, affected milestone, dependencies, blockers and any separate approval gate. The goal path distinguishes verified completion, current work, upcoming work, blocked work and pending user decisions.

Selecting a route records a design choice only after the authoritative decision-recording operation confirms success. It does not grant implementation or other restricted permissions. Completion of a step requires its work and evidence to meet defined exit criteria. After a confirmed decision update, refresh the path while preserving prior decisions and evidence. If active goal data or durable storage is unavailable, disclose the limitation and do not fabricate state or claim persistence.

The existing visual design, layout, control positions and colour semantics remain unchanged. The three routes and their trade-off notes are content within the existing decision items. Runtime implementation and acceptance remain unverified.


## 12. Superseding Work Mode primary action area — user-confirmed

The Dedicated Work Menu's primary action area uses three vertically stacked controls in this order:

1. **NEXT STEP** — green outline, black centre; execute the current authorised next action.
2. **RECOMMENDATIONS** — blue outline, black centre; directly below NEXT STEP; open grounded recommendations to improve the current plan or route.
3. **REALIGN ROADMAP** — standard subtle-orange outline, black centre; inspect and realign **MILESTONES → GOALS → TASKS**, identifying overlap, duplication, unnecessary work, priority errors and dependency problems.

The operating cycle is **ORGANISE (REALIGN ROADMAP) → IMPROVE (RECOMMENDATIONS) → EXECUTE (NEXT STEP)**. Preserve the visual order above.

These controls supplement rather than replace the existing Work Menu and hidden startup integrity checks. They route through shared canonical operations and the existing policy/approval gateway. REALIGN ROADMAP may inspect and prepare changes; authoritative roadmap updates remain subject to existing change control. The RECOMMENDATIONS action button is blue and is distinct from the green recommended-task item inside SESSION.

AUTO SPEED and FULL AUTO remain the two independent automation ON/OFF controls. Neither is silently enabled by /work. Other hidden checks and supporting features retain their existing behaviour.

**Implementation status:** Approved integration requirement; executable menu, handlers, persistence and interaction tests are not present in the inspected repository.


## 5.4 Work Mode startup sequence — approved clarification

The Dedicated Work Menu startup order is CONTINUE (with SPEED alongside it) → SPEED (non-toggle route-selection action) → STATUS → PROGRESS TRACKER. After these steps, display AUTO SPEED and FULL AUTO as the only independent automation ON/OFF controls, showing their actual authoritative states. Do not perform a separate AUTO activation step or silently enable either toggle. SPEED is not an ON/OFF control; AUTO SPEED is. If state is unavailable, show NOT VERIFIED/UNAVAILABLE. This does not remove or reorder other Work Menu items or hidden checks. The executable runtime and handlers remain unimplemented/unverified.


## 13. Dedicated Work Mode SPEED presentation — user-approved clarification, 18 December 2026

Within Dedicated Work Mode, SPEED is an always-applied operating rule, not a separate visible button or startup action. Select the fastest practical route that maintains quality, safety, accuracy, verification and approval requirements. CONTINUE progresses eligible work under that rule until essential input, approval or a genuine blocker is required.

The Work Mode startup order is **CONTINUE → STATUS → PROGRESS TRACKER**; then display AUTO SPEED and FULL AUTO as independent ON/OFF controls with truthful authoritative states. Neither is silently enabled. The existing three primary action buttons and other supporting controls are unchanged.

This is a mode-specific exception only. The global CONTINUE/SPEED paired-button rule and other menu layouts remain unchanged outside Dedicated Work Mode. Runtime implementation and repeatable interaction tests remain unverified.



## 14. Superseding Work Mode control styling and startup alignment — EEPC-04

**Status:** USER-APPROVED clarification, recorded for EEPC-04. This section supersedes conflicting earlier wording in Sections 12 and 5.4; Section 13 remains authoritative for the current Work Mode startup rule.

The three vertically stacked primary action controls remain in this exact order:
1. **NEXT STEP** — unchanged; green outline, black centre, established button geometry and position.
2. **RECOMMENDATIONS** — directly below NEXT STEP; use the established **green recommended-action outline/style**, not the earlier blue outline treatment.
3. **REALIGN ROADMAP** — third; standard subtle-orange outline, black centre and white/silver lettering.

Preserve the existing button labels, positions, sizes/geometry, meanings and canonical routing. The styling clarification changes only RECOMMENDATIONS from the earlier blue mock-up/specification to the approved green recommendation treatment. It does not change NEXT STEP or REALIGN ROADMAP.

The Dedicated Work Mode startup sequence is **CONTINUE → STATUS → PROGRESS TRACKER**. SPEED is an always-applied fastest-practical-safe-route rule in this mode, not a separate startup action or button. After startup, display the actual authoritative states of AUTO SPEED and FULL AUTO as independent controls; do not silently enable either. Section 13 governs this mode-specific rule. The older startup sequence in Section 5.4 is retained as historical wording only and must not be treated as current.

The silent internal Factory OS context application through /work remains in force. It does not create a separate /factory-os activation, change project context, grant permission or enable automation settings.

**Implementation status:** Documentation/design alignment only. Persistent UI, executable handlers, stored toggle states and repeatable native interaction tests remain unimplemented/unverified.
