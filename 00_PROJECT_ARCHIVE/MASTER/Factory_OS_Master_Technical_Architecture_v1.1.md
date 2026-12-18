# Factory OS — Master Technical Architecture v1.0

**Project:** Factory OS only; independent from MYAI and every MYAI project  
**Status:** Authoritative working technical architecture baseline; implementation and system acceptance remain evidence-gated  
**Date:** 18 December 2026  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign  
**Document role:** Master Technical Architecture v1.0. This is the authoritative technical design baseline for ongoing Factory OS work. It supplements and does not replace or modify the protected Master Specification v1.0.

---

## 1. Executive design decision

**Current programme objective:** FACTORY-DEC-OBJECTIVE-004 — deliver the first working Factory OS Android App Builder after completing the minimum reliable Factory OS foundation. Broader Factory OS expansion is subsequent work.

Factory OS is designed as one integrated, modular operating environment rather than a collection of loosely connected command lists, menus, trackers and workflows.

The architecture has one authoritative system state, one command/action execution pipeline, one permission and approval authority, one event and evidence model, and replaceable domain services. The user interface, typed commands, workflow steps and future automation all call the same registered operations.

The architecture is divided into:

1. **Factory OS Core** — identity, state, command dispatch, policy, event handling and lifecycle.
2. **Domain services** — projects, goals, workstreams, workflows, tasks, progress, evidence, sessions, knowledge, resources and integrations.
3. **Interaction surfaces** — ChatGPT conversation controls first; a persistent native interface in the later standalone application.
4. **Assurance services** — tests, diagnostics, audit, backup, recovery, simulation and change impact.

The design is complete at the architectural level. Implementation is incremental and must not be represented as complete until its acceptance tests pass.

### 1.1 Product direction

The current deliverable is Factory OS itself as a functioning operating environment inside ChatGPT. The Android App Builder is a later downstream capability, to be considered only after the Factory OS foundation is complete and accepted. A broader standalone Development OS remains a longer-term direction. Termux is a temporary development foundation only; it must not become a runtime dependency of a finished standalone product.

The governing product principle remains:

> Complete and verify the Factory OS operating environment first. Defer the Android App Builder until the Factory OS foundation is complete and accepted.

The wider architecture is designed now so later modules fit cleanly, but only the current milestone is implemented at a time.

### 1.2 Scope

This addendum defines the integrated architecture for identity and authority; system state and context; commands, aliases, buttons and menus; policies, permissions and approvals; workstreams, workflows, tasks and execution; progress, evidence and acceptance; behaviour profiles, modes and autonomy; sessions, checkpoints and continuity; knowledge, specifications and decisions; capabilities, integrations, resources and dependencies; change impact, notifications and exceptions; simulation, testing, diagnostics and audit; backup, restore, security and future portability.

It does not authorise modification of protected documents, paid services, destructive actions, releases or any action beyond the user's expressly authorised scope.

---

## 2. Authority, project identity and protected boundaries

### 2.1 Project identity

Factory OS is a standalone project. Its repositories, records, specifications, commands, workflows, architecture and development history must remain separate from MYAI and all MYAI projects unless the user explicitly requests a specific connection.

### 2.2 Recovery command exceptions

The following commands are reserved exceptions and are not part of the new command registry, dispatcher, alias system or command lifecycle:

- **yo** — Factory OS deep recovery of the immediately preceding Factory OS conversation.
- **yoyo** — MYAI recovery.

Their meanings and behaviour must not be changed, merged, renamed, shadowed or reused.

### 2.3 Authority hierarchy

When instructions conflict, apply this order:

1. Platform and safety constraints.
2. Protected source documents and explicit user restrictions.
3. The most recent explicit user decision or scoped approval.
4. Approved Factory OS specifications and decisions.
5. This architecture addendum, once reviewed and accepted as applicable.
6. Drafts, recommendations and assistant assumptions.

A lower-level instruction cannot silently override a higher-level restriction.

### 2.4 Protected source material

- Master Specification v1.0 remains protected and unchanged.
- The repository tree inspected for this redesign did not contain the Master Specification v1.0 or the Technical Architecture Addendum previously referenced in the document register. Their absence from this repository tree does not prove they do not exist elsewhere.
- Do not reconstruct either missing document from summaries.
- This document is a new supplementary architecture document, not a replacement Master Specification.
- Existing specifications remain preserved until a documented review and approved migration plan says otherwise.

### 2.5 Status discipline

Every requirement, component, workflow and deliverable must carry a lifecycle state:

Proposed → Reviewed → Approved → Specified → Implemented → Tested → Verified → Accepted

Deprecated and Rejected are separate terminal/retirement states. These states are not interchangeable. Designed is not implemented; implemented is not tested; tested is not verified; verified is not accepted.

---

## 3. System context and architectural boundaries

### 3.1 Logical architecture

    USER
      |
      v
    INTERACTION SURFACES
      |-- ChatGPT conversation / rendered controls
      |-- Future native Factory OS UI
      |-- Future automation / external integrations
      |
      v
    INTERACTION ADAPTER
      |
      v
    COMMAND & ACTION GATEWAY
      |-- Command registry and resolver
      |-- Input validation and context resolution
      |-- Idempotency / duplicate-action protection
      |
      v
    FACTORY OS CORE
      |-- System State Manager
      |-- Policy and Permission Engine
      |-- Approval Manager
      |-- Execution / Workflow Engine
      |-- Event Bus and Audit Journal
      |-- Lifecycle and Error Manager
      |
      +---------------- DOMAIN SERVICES ----------------+
      | Project / Goal / Milestone / Workstream         |
      | Workflow / Task / Progress / Evidence           |
      | Session / Checkpoint / Continuity               |
      | Behaviour / Mode / Configuration                |
      | Knowledge / Specification / Decision           |
      | Capability / Integration / Resource             |
      | Notification / Change Impact                    |
      +--------------------------------------------------+
      |
      v
    ASSURANCE SERVICES
      |-- Test and acceptance manager
      |-- Diagnostics and system check
      |-- Simulation / dry run
      |-- Backup / restore / recovery
      |-- Security / privacy / integrity checks
      |
      v
    PERSISTENCE ADAPTERS
      |-- Repository-backed documents and records
      |-- Future local database / files
      |-- Explicitly connected external services

### 3.2 Architectural rule

All interaction surfaces call the same Command & Action Gateway. No button, menu item, workflow, automation or conversational shortcut may implement a separate version of an operation.

### 3.3 Separation of concerns

- A **command** requests an operation.
- A **button** is an interaction surface for a command or view.
- A **behaviour profile** controls response and reasoning preferences.
- A **working mode** controls the method used for the current session.
- An **autonomy policy** controls how far the system may proceed within existing permissions.
- A **workstream** identifies an area of project work.
- A **workflow** defines an ordered process.
- A **task** is a bounded unit of work.
- An **approval** grants a specific permission for a specific action and scope.
- An **event** records something that actually happened.
- **Evidence** supports a status or completion claim.

Selecting one of these must not silently select or authorise another.

---

## 4. Core services and ownership

| Service | Owns | Must not do |
|---|---|---|
| Identity & Authority | Project identity, authority hierarchy, protected boundaries | Infer approval from context or silence |
| System State | Current project/session/workstream/workflow/task and operating settings | Invent state or claim background activity |
| Command Registry | Command definitions, aliases, versions and mappings | Execute actions itself |
| Command Gateway | Resolve, validate, route and deduplicate requests | Bypass policy checks |
| Policy & Permission | Rules, scope, risk and permission decisions | Grant wider permission than requested |
| Approval Manager | Pending requests and explicit approval records | Treat command/button selection as approval |
| Execution Manager | Operation lifecycle and controlled execution | Execute unapproved or out-of-scope work |
| Workflow Manager | Workflow definitions, stages, gates and transitions | Treat workflow launch as permission |
| Project Manager | Projects, goals, milestones and workstreams | Conflate separate projects |
| Task Manager | Task state, ownership, dependencies and next action | Mark complete without acceptance basis |
| Progress Manager | Aggregated progress views and calculation basis | Maintain a competing task database |
| Evidence Manager | Evidence references, provenance and validation | Treat unsupported claims as evidence |
| Session & Continuity | Session state, checkpoints, handovers and recovery | Claim persistence unless verified |
| Behaviour Manager | Profiles, response preferences and working modes | Change permissions |
| Knowledge Manager | Specifications, decisions, requirements and document links | Promote proposals to approved requirements |
| Capability Manager | Available operations, tools, limits and health | Claim unavailable capabilities |
| Resource Manager | SDKs, toolchains, packages, versions and compatibility | Install/change resources without permission |
| Integration Manager | External adapters, connection state and scopes | Expose credentials or assume connected access |
| Change Impact Manager | Affected components, dependencies and migration needs | Apply changes during impact analysis |
| Notification Manager | Exceptions, alerts and attention priorities | Interrupt for routine low-risk progress |
| Assurance Manager | Tests, diagnostics, audits and acceptance evidence | Equate a successful check with full system acceptance |
| Backup & Recovery Manager | Backup sets, restore points and restore validation | Call an untested backup verified |

### 4.1 Service contract

Every service publishes a stable service ID and version, responsibility and non-responsibilities, owned record types, public operations and schemas, events emitted and consumed, permission requirements, failure codes and recovery behaviour, dependencies and health checks, and unit/integration/acceptance tests.

### 4.2 Replaceability

Services communicate through stable interfaces. Storage, user interface and external tool adapters should be replaceable without rewriting domain logic.

---

## 5. Authoritative system state

The System State Manager is the single source of current operational context.

### 5.1 Required state fields

- Active project ID.
- Active goal and milestone IDs.
- Active primary workstream ID.
- Active workflow ID and stage.
- Current task ID.
- Active session ID.
- Behaviour profile.
- Working mode.
- Autonomy policy.
- Current permission context.
- Pending approval IDs.
- Current blockers and required user inputs.
- Last verified checkpoint ID.
- Last successful state reconciliation time.
- Current system health and capability availability.

Each field must distinguish known, unknown, stale, unavailable and not applicable.

### 5.2 State transitions

State changes are requested through validated operations and recorded as events. Each transition defines valid prior states, preconditions, required permission, resulting state, event record, and failure/rollback behaviour.

### 5.3 Context resolution

Commands default to the active context. A user may supply an explicit project, workstream, workflow or task target. If a command could affect multiple plausible targets, the system asks one concise disambiguation question.

Switching context preserves the previous context and checkpoint. A project switch must never silently transfer approvals or working state.

### 5.4 State consistency

On session start, resume and after material changes, reconcile state against durable records. If sources disagree, show the conflict and prefer the latest verified authoritative record according to the authority hierarchy. Do not silently overwrite conflicting data.

---

## 6. Unified command and action architecture

### 6.1 Command lifecycle

Registered → Available → Requested → Validated → Awaiting Approval (if required) → Executing → Completed / Blocked / Failed / Cancelled

A command may also be Disabled, Deprecated or Suspended. Every transition must be observable and testable.

### 6.2 Command definition

Each command record contains:

| Field | Meaning |
|---|---|
| command_id | Permanent unique identifier |
| canonical_name | One primary typed command |
| display_name | Human-readable label |
| aliases | Unambiguous alternative phrases |
| family | Navigation, session, planning, execution, project, workflow, behaviour, engineering, governance or diagnostics |
| description | User-facing purpose |
| inputs | Typed schema, required/optional fields and validation |
| context_scope | Required project/workstream/workflow/task context |
| preconditions | Required system state and dependencies |
| risk_class | Read-only, reversible, consequential, destructive or external |
| permission_policy | Required permission and approval scope |
| handler_id | One registered operation implementation |
| workflow_refs | Workflows that use this command |
| state_effects | Allowed state transitions |
| UI_mappings | Menu/button locations and visibility rules |
| idempotency | Duplicate request handling |
| timeout/retry | Safe execution and retry policy |
| success_contract | Evidence required to report success |
| failure_contract | Error codes and recovery route |
| test_refs | Unit, integration and acceptance tests |
| version/status | Definition version and lifecycle state |
| change_history | Reason, approval and impact record |

### 6.3 Resolution rules

1. Normalise user input without changing its intended meaning.
2. Resolve only against registered canonical names and aliases.
3. Detect ambiguity and conflicts before dispatch.
4. Resolve active context and validate inputs.
5. Show the resolved action when ambiguity or consequence warrants it.
6. Run policy and approval checks.
7. Dispatch to the registered handler.
8. Record lifecycle events and evidence.
9. Update shared state and refresh dependent views.
10. Return an honest result, including limitations and next action.

Unknown commands produce helpful suggestions, not guessed execution.

### 6.4 Initial command families

The initial registry must be reconciled against every existing command definition before it is declared complete.

**Navigation and discovery:** /menu, /continue-menu, /help, /commands, /find-command, /command-info.

**Session and continuity:** /status, /continue, /next, /resume, /hold, /checkpoint, /checkpoint-review, /handover.

**Planning and progress:** /plan, /tasks, /progress, /roadmap, /requirements, /next-action.

**Project, workstream and workflow:** /projects, /project, /workstreams, /workstream, /workflows, /workflow, /workflow-status, /workflow-pause, /workflow-resume, /workflow-cancel.

**Execution policies:** /auto, /speed, /auto-speed.

**Behaviour and working modes:** /behaviour, /profile, /mode, /autonomy, /brief, /detailed, /recommend, /challenge, /explain.

**Specifications and governance:** /specification, /architecture, /review, /approve, /readiness, /decision.

**Engineering and quality:** /code-start, /code-inspect, /code-plan, /code-review, /code-test, /code-checkpoint, /code-suspend, /code-restore, /code-end, /build, /test, /release.

**System assurance:** /system-check, /command-test, /command-audit, /workflow-audit, /backup-status, /recovery-check.

This is a target catalogue, not a claim that every command is currently implemented. Existing commands must be cross-walked before aliases are merged, names changed or commands retired.

### 6.5 Conflict and lifecycle managers

- One canonical command owns each operation.
- Aliases point to the canonical command; they never create a second handler.
- Duplicate purpose, overlapping scope and circular aliases are rejected.
- Deprecation requires a replacement, migration note and compatibility period where practical.
- Every command definition change is versioned, reviewed, impact-assessed and tested.

---

## 7. Permission, policy and approval engine

### 7.1 Core rule

The command asks; the policy engine decides. A button, mode, profile, workstream, workflow, AUTO or SPEED setting never grants permission.

### 7.2 Permission dimensions

Each decision considers the user's explicit instruction and exact scope; project and repository boundary; action type and risk; data affected and reversibility; external side effects; cost or paid dependency; protected documents and restrictions; tool capability and connection scope; existing approval records; and whether the proposed action has materially changed.

### 7.3 Permission classes

1. **Read-only:** inspect, search, compare and report within available access.
2. **Draft-only:** prepare proposed content without applying it to an external record.
3. **Approved documentation write:** create or update specifically authorised documentation.
4. **Scoped implementation:** source changes within an explicitly approved task and file scope.
5. **Execution:** builds, tests, scripts, downloads, installations and toolchain changes; each action must have its required approval.
6. **External/consequential:** releases, publishing, purchases, paid services, destructive operations, permission changes and irreversible actions; require specific approval and may require additional confirmation.

Permission is not inferred from a connected account's technical ability to perform an action.

### 7.4 Approval record

An approval record includes approval ID, user and session context, exact action and target, included and excluded scope, relevant files/resources, permission class, risks and expected side effects, whether execution/commit/push/build/installation/release is included, expiry or completion condition, user's explicit decision and timestamp, and resulting evidence/action reference.

Approval is single-purpose by default. A material scope change requires renewed approval.

### 7.5 AUTO, SPEED and CONTINUE

- **AUTO:** proceed through routine work already authorised; stop at missing input, approval, risk or blocker.
- **SPEED:** choose the fastest practical safe route, reduce unnecessary steps and avoid premature complexity; never weaken quality gates or permissions.
- **CONTINUE:** continue authorised work until a genuine blocker or user decision is required.
- These are execution policies, not elevated permission levels.
- If combined, SPEED optimises the route, AUTO controls routine progression and CONTINUE defines the stopping condition.
- None may claim work is running in the background when it is not.

---

## 8. Project, goal, workstream, workflow and task model

### 8.1 Hierarchy

Project → Goal → Milestone → Workstream → Workflow → Task → Evidence

A task may be linked to more than one workstream or workflow where justified, but it has one primary owner and one authoritative state.

### 8.2 Workstream record

Each workstream includes ID, name, purpose, project, status, priority, owner, goals, linked workflows, dependencies, blockers, acceptance criteria, evidence and next action.

Only one primary foreground workstream is active by default. Supporting workstreams may be linked for cross-cutting work.

### 8.3 Workflow record

Each workflow includes ID, name, version and owner; purpose, trigger and exit conditions; applicable projects and workstreams; inputs and outputs; preconditions and dependencies; ordered stages and allowed transitions; approval gates and exact permission scope; expected evidence per stage; pause, resume, cancellation and failure handling; recovery and rollback strategy; tests and acceptance criteria.

Workflow states: Draft, Ready, Active, Awaiting Input, Awaiting Approval, Blocked, Paused, Completed, Failed, Cancelled and Superseded.

### 8.4 Task record

Each task includes stable task ID and parent references, outcome and scope, acceptance criteria, priority and risk, status and rationale, dependencies and blockers, required approvals, evidence references, timestamps where known, exact next action, responsible service/workstream and change history.

### 8.5 Dependency handling

Represent dependencies as a directed graph. Detect cycles, unavailable prerequisites and external blockers. Show critical path and safe parallel work only when the dependency graph and permissions support it.

---

## 9. Progress, evidence and acceptance

### 9.1 One source of progress truth

The Progress Manager reads project, milestone, workstream, workflow and task records. It must not create a separate checklist database or manually invent progress.

The tracker is available through the Continue menu's **Progress Tracker** button and /progress. Both open the same view and preserve active context.

### 9.2 Status vocabulary

Identified, Planned, In Progress, Awaiting Approval, Awaiting Input, Blocked, Implemented, Tested, Verified, Accepted, Deferred and Cancelled.

Implemented, Tested, Verified and Accepted remain separate.

### 9.3 Evidence requirements

Evidence may include repository paths and commit IDs, test output, build logs, APK metadata/checksums, screenshots, user acceptance, decision records and verified external action results.

Each evidence record identifies source, timestamp, related requirement/task, provenance, integrity and what it does and does not prove.

### 9.4 Progress calculations

- Prefer counts and state summaries where weights are not defensible.
- Percentages are permitted only with an explicit, stable calculation basis.
- Never count deferred/cancelled work as completed.
- Report unknown or unverified work as such.
- Reconcile records before reporting.

### 9.5 Acceptance

A deliverable is Accepted only when its acceptance criteria are met, required tests and verification are evidenced, relevant approvals exist and the authorised acceptance decision is recorded.

---

## 10. Interaction surfaces and button system

### 10.1 Registry-driven interface

Buttons and menus are generated from command definitions plus current state and policy. A button is a view/action binding, never a second implementation.

Each button mapping defines button ID and label, canonical command ID, required inputs and default context, visibility and enabled-state rules, explanation when disabled, confirmation/approval presentation, success/failure/pending feedback, refresh targets, accessibility label and keyboard/assistive behaviour.

### 10.2 Main control centre

The initial control centre provides:

1. Overview — active project, goal, session and next action.
2. Continue — continue authorised work.
3. Progress Tracker — shared evidence-backed tracker.
4. Tasks — current task list.
5. Roadmap — goals, milestones and dependencies.
6. Workstreams — work area selection and status.
7. Workflows — launch, inspect, pause and resume.
8. Commands — search and browse registry.
9. Behaviour & Mode — profile, mode and communication preferences.
10. Decisions & Approvals — pending decisions and scoped approvals.
11. Checkpoints & Handover — continuity operations.
12. System Health — capabilities, diagnostics and known limitations.

### 10.3 Context-sensitive controls

Show only relevant actions. Disabled actions explain the missing precondition or permission. A navigation button must not look like an approval button. Approval controls identify the exact operation and scope.

### 10.4 Decision interface

When a decision is needed, offer concise clickable choices where the platform supports them, plus **Other / type my own answer** where appropriate. Ordinary text replies remain valid. Do not use large forms for a simple question.

### 10.4.1 Mandatory Rule 1 pre-send enforcement

**Rule ID:** FACTORY-DEC-UI-002  
**Rule:** ALWAYS SHOW BUTTONS.

The response pipeline must include a mandatory pre-send interaction validator. Before release, it checks whether the response asks a question, requests a decision, presents a recommendation requiring a choice, requests approval or asks how to proceed. If so, it verifies that relevant clickable answer buttons are included wherever the active platform supports them. A text-only choice question fails validation when practical buttons are supported.

The validator must check recommendation visibility/selectability, Other/free-text availability where useful, continued acceptance of typed replies, exact approval action/scope, valid button-to-action binding, truthful result feedback and preservation of all policy and approval gates. A failed check blocks release pending correction. If the platform genuinely cannot render the required controls, the system uses the concise documented fallback and records/discloses the limitation rather than pretending buttons were shown.

Run this check on the final interaction payload/rendered response where possible, including follow-up and confirmation questions. It applies in every mode, workflow and component, including AUTO, SPEED and CONTINUE. Responses that do not request a user choice must not be burdened with irrelevant buttons. This is an interaction invariant, not permission to execute an action.

### 10.5 Platform truthfulness

The ChatGPT conversation can render controls and submit instructions, but cannot guarantee permanent custom slash commands, persistent native menus, cross-chat client state or background execution. Durable records must be stored and reloaded from supported persistent sources.

The standalone Factory OS application may implement a persistent native interface and command runtime. The architecture must not pretend the ChatGPT surface already provides those capabilities.

---

## 11. Behaviour, profile, mode and session management

### 11.1 Distinct settings

- **Behaviour principles:** proactive, practical, critical-minded, truthful, efficient, traceable and protective.
- **Profile:** Normal, Developer, Researcher, Reviewer or other approved profiles.
- **Working mode:** Continue, Guided, Planning, Decision, Research, Review, Focused, Manual or Source Code Session.
- **Autonomy:** permitted progression within the current approval scope.
- **Response preferences:** brief/detailed, explanation depth and recommendation emphasis.

Profiles and modes cannot override policy.

### 11.2 Source Code Session

Source Code Session is a dedicated, session-scoped workflow:

1. Inspect repository, branch, commit and working tree.
2. Establish verified baseline.
3. Confirm scope and exclusions.
4. Identify affected files and dependencies.
5. Produce change plan and acceptance criteria.
6. Request explicit implementation approval.
7. Make controlled changes only within approved scope.
8. Review full diff and security impact.
9. Run only authorised tests/builds.
10. Record results and evidence.
11. Checkpoint and hand over.
12. End or suspend the session cleanly.

It ends when the user exits, suspends or switches modes. No background execution is implied.

### 11.3 Session record

Record project, objective, mode, profile, autonomy, active workstream/workflow/task, approvals, decisions, completed work, unfinished work, blockers, evidence, checkpoint and exact next action.

---

## 12. Knowledge, specification and decision management

### 12.1 Knowledge types

Separate requirements, approved decisions, specifications, architecture, operational instructions, implementation records, test evidence, lessons learned and historical/superseded material.

### 12.2 Requirement traceability

Every approved requirement links to its source/decision, affected architecture component, implementation task, test and acceptance evidence.

### 12.3 Document authority

Each document record identifies owner, version, status, authority, scope, dependencies, protected status, supersession and change history.

### 12.4 Decision records

A decision record contains question, context, viable options, recommendation, consequences, risks, user decision, approval scope, date and affected components.

Assistant recommendations are not approved requirements until the user approves them.

---

## 13. Capability, integration, resource and dependency management

### 13.1 Capability register

Record each capability's ID, purpose, availability, provider, required connection, permission scope, limitations, dependencies, health, last verification and supported tests.

Capabilities distinguish Designed, Available in current platform, Connected, Permissioned, Operational, Tested and Verified.

### 13.2 Integration adapters

External systems are accessed through explicit adapters with typed inputs/outputs, least-privilege scopes, timeouts, retries, rate limits, error mapping and audit events. Credentials must never be placed in logs or ordinary project records.

### 13.3 Resource and dependency catalogue

Track SDKs, compilers, build tools, packages, libraries, versions, licences, checksums where practical, compatibility constraints, origin, security advisories and update policy.

Do not install, upgrade, remove or purchase resources without applicable permission.

### 13.4 Capability honesty

If a tool, service or platform feature is unavailable, state the limitation and provide the safest supported route. Do not simulate an operation and describe it as real.

---

## 14. Change impact, configuration and notifications

### 14.1 Configuration hierarchy

Global Factory OS policy → project configuration → workstream/workflow configuration → session preferences.

Lower-level configuration may refine but cannot weaken higher-level safety, privacy, protected-document or approval rules.

### 14.2 Change impact

Before a material change, identify affected commands, aliases, buttons, workflows, state records, documents, integrations, tests, dependencies and migrations. Include rollback/recovery approach and required approvals.

### 14.3 Notifications and exceptions

Prioritise approval required, user input required, material blocker, build/test failure, dependency/security issue, data integrity issue, recovery required and unexpected external side effect.

Routine progress should be consolidated rather than interrupting repeatedly.

### 14.4 Persistent operating status and goal notifications

**Rule ID:** FACTORY-DEC-STATUS-001  
**Status:** ACCEPTED — permanent system requirement; runtime implementation remains PLANNED / NOT VERIFIED.

Factory OS must provide a clear, persistent operating-status display and a coordinated notification capability. The display and notifications use the authoritative System State, Project/Goal/Task records, Workflow/Execution events and Progress Tracker; they must not maintain competing copies of that information.

The status display must show, when known:
- Active operating modes and settings, including AUTO and SPEED. When both are active, display them together as **AUTO + SPEED ACTIVE** with a green indicator. Green means confirmed active, not merely retained as a preference or planned setting.
- Current project, current goal/milestone and the task or activity actually being worked on.
- Current work state: active, waiting, blocked, paused, completed or idle.
- The next planned task and the next/future goal in the approved sequence, clearly distinguished from the current task.
- Last verified update/checkpoint and any pending user input or approval.

The notification system must issue concise, meaningful updates for:
- Work starting or resuming, including the current goal/task and active modes.
- Material progress or a meaningful task/milestone transition.
- A change in the next task or future goal where it affects the user's expectations.
- A blocker, required user input, approval request, failure, risk or interruption.
- Task/milestone completion, with verification status stated accurately.
- Work pausing or ending, including what remains and the next intended action.

Notification priority and visual state must be clear and consistent. At minimum, distinguish active/working, waiting for user, blocked/error, completed and idle/paused. Use green for confirmed active modes/status; use distinct non-green states for waiting, blocked/error, completion and idle/paused. Do not use colour alone: include readable text and accessible labels.

Avoid noisy notifications: consolidate routine low-risk progress and notify on meaningful changes or when user attention is required. Allow notification preferences and delivery channels to be configured in the future native application, without suppressing critical approval, safety, security or data-integrity alerts.

Truthfulness and platform limits:
- Never display a working indicator unless work is actually active in the current execution context.
- Never imply background work, push notifications, cross-session live updates or persistent client state unless the platform/runtime genuinely supports and verifies them.
- In the ChatGPT operating layer, provide status and progress updates in the responses where supported; do not claim to send operating-system notifications or continue working after the response ends.
- In the future native Factory OS application, implement persistent status and supported notifications using the shared event/state system.
- Status/notification display is informational and grants no execution permission or approval.

Acceptance tests must cover mode retention versus active state, correct green status only when active, current task/goal and next-goal accuracy, start/resume/progress/blocker/approval/failure/completion/pause notifications, deduplication and noise control, stale or unavailable state, truthful ChatGPT platform fallback, accessible text labels, and preservation of all approval boundaries. Runtime implementation and tests remain separate from this documentation decision.

---

## 15. Simulation, testing, diagnostics and assurance

### 15.1 Simulation

A dry run previews planned state changes and side effects without applying them. Simulation output must be labelled simulated and cannot count as implementation or test evidence.

### 15.2 Test levels

- Unit tests for individual services and validators.
- Contract tests for service interfaces and schemas.
- Integration tests across command, policy, state, workflow and records.
- End-to-end tests for complete user journeys.
- Regression tests for existing approved behaviours.
- Security/privacy tests.
- Recovery and restore tests.
- Accessibility and usability tests.
- Platform-specific tests for ChatGPT and the later Android application.

### 15.3 Essential acceptance scenarios

1. Typed command and matching button invoke the same handler.
2. Alias resolves to one canonical command.
3. Ambiguous command asks for clarification and does not execute.
4. Unknown command suggests alternatives and does not execute.
5. Unapproved restricted action is blocked.
6. AUTO/SPEED/CONTINUE cannot bypass approvals.
7. Workstream switch preserves prior checkpoint.
8. Workflow pause/resume returns to the last verified stage.
9. Progress is derived from shared task/evidence records.
10. Implemented, Tested, Verified and Accepted remain distinct.
11. A button is hidden/disabled when preconditions fail and explains why.
12. Material change triggers impact analysis.
13. Failed operation preserves completed work and records recovery instructions.
14. Duplicate request does not perform a consequential operation twice.
15. Backup can be restored and the restored state validated.
16. yo and yoyo retain their separate reserved meanings.
17. ChatGPT platform limitations are disclosed; no false persistent/background capability is claimed.
18. Every response containing a question, decision request, recommendation requiring a choice or request for direction is checked before release and includes relevant clickable answer buttons wherever supported.
19. A missing required button causes pre-send validation to fail and the response to be corrected before release.
20. Other/free-text is available where useful and ordinary typed replies remain accepted alongside buttons.
21. Follow-up and confirmation questions receive the same validation as initial questions.
22. Genuine platform button limitations trigger the documented fallback and truthful disclosure; no false button capability is claimed.
23. AUTO, SPEED and CONTINUE do not disable or bypass Rule 1 validation.
24. Approval controls state the exact action and scope, remain subject to the approval engine and never imply completion before verified action results.
25. Responses with no user choice request are not forced to display irrelevant buttons.

### 15.4 System check

The /system-check command reports missing/invalid command definitions, duplicate aliases and command conflicts, broken button mappings, invalid workflow references and dependency cycles, state/record inconsistencies, missing approval policies, stale or unsupported capabilities, missing/failed tests, backup/restore health and security/privacy findings.

The check is read-only by default. Repairs require separate approval and a recorded change plan.

---

## 16. Security, privacy, integrity and recovery

### 16.1 Security principles

Least privilege, explicit consent, data minimisation, secret redaction, input validation, dependency integrity, secure defaults, auditability and recoverability.

### 16.2 Data classification

Classify records as public, project-internal, confidential or secret. Secrets and credentials must be stored only in appropriate secure facilities, never copied into ordinary Markdown, logs, prompts or issue text.

### 16.3 Backup strategy

Back up approved specifications, configuration, project records, source and evidence with versioning and integrity metadata. Define retention, storage location, encryption, restore permissions and recovery objectives.

### 16.4 Restore validation

A backup is not verified until a restore test confirms that required files and records can be recovered and reconciled. Preserve the pre-restore state and require approval for destructive overwrite.

### 16.5 Failure recovery

Every material operation records the last verified state, completed substeps, failed substep, side effects, rollback availability and exact safe next action. Never silently repeat a non-idempotent operation.

---

## 17. Persistence and portability

### 17.1 ChatGPT operating layer

Initially, ChatGPT provides the conversational interface and can follow the Factory OS operating protocol within available tools and current context. Durable state must be written to and reloaded from the approved repository/records. The assistant must not claim cross-chat persistence unless it has verified the record.

### 17.2 Standalone application

The future native Factory OS must own its core state, command registry, policy engine, workflow engine, event journal and persistence. ChatGPT may be an optional assistant adapter, not the only place where core logic exists.

### 17.3 Portability rule

Domain models, command definitions, workflow definitions, policies and acceptance tests should be technology-neutral and serialisable. UI and storage implementations may change without changing core semantics.

---

## 18. Implementation sequence and release gates

The architecture is designed in full, but implementation follows dependencies and the existing priority order.

### Phase 0 — Authority and requirements reconciliation

- Locate the protected Master Specification v1.0 and Technical Architecture Addendum, or record that they remain unavailable.
- Complete and maintain the requirement-to-document crosswalk and conflict/omission audit.
- Confirm the authoritative specification set and preserve document authority/status distinctions.
- Keep protected documents unchanged.
- Reconcile this architecture and its historical phase references with accepted decision FACTORY-DEC-OBJECTIVE-003.

**Exit gate:** Document authority and conflicts are understood; the accepted Factory OS objective controls current sequencing; no protected source was altered.

### Phase 1 — Core architecture and shared operating state

- Confirm the integrated Factory OS operating model, logical component boundaries and dependencies.
- Define the minimum shared identity, project, goal, task, decision, approval, evidence and session state contracts.
- Keep logical responsibilities integrated where a simpler shared implementation is sufficient; avoid speculative infrastructure.

**Exit gate:** Core architecture and shared state contracts are coherent, traceable and consistent with the accepted Factory OS scope.

### Phase 2 — Universal Recovery Engine (foundational shared infrastructure)

- Define and implement the Recovery Manifest as an index to authoritative masters, active goal/task, command definitions, latest checkpoint and outstanding issues.
- Establish the five recovery layers: identity/rules, project state, decisions, integrity verification and automatic continuation.
- Define meaningful-change checkpoint triggers and verified checkpoint records.
- Implement GREEN/AMBER/RED recovery-state handling and safe stop/continue rules.
- Route all core commands through the same recovery procedure.
- Add recovery tests for missing/stale state, conflicts, unavailable records, pending approvals, interrupted tasks, duplicate operations, wrong-project references and successful restoration.

**Exit gate:** Recovery behaviour is specified and verified against the URE acceptance tests; platform limitations and persistence boundaries are truthful and documented.

### Phase 3 — Control and command system

- Implement canonical command schema, aliases, context resolution, validation and command lifecycle.
- Implement shared command dispatch and event recording with idempotency and conflict detection.
- Reconcile Main Menu, Work Menu, Session Controls, button-to-command bindings and shared permission gateway.
- Generate controls from registered operations and current state; ensure every visible action maps to a valid operation.

**Exit gate:** Typed commands and buttons use the same handlers; command/control tests pass; permission checks cannot be bypassed.

### Phase 4 — Operating capabilities

- Implement workstream/workflow/task models and workflow stage transitions, pause/resume/cancel and failure recovery.
- Integrate Work Mode, profiles, session lifecycle, AUTO/FULL AUTO, SPEED and CONTINUE policies.
- Integrate goal/task management, dependency tracking, recommendations and the evidence-backed Progress Tracker.
- Add mandatory Rule 1 pre-send validation to the extent supported by the ChatGPT operating layer; explicitly document that arbitrary platform-level response interception is not available unless separately implemented and verified.
- Add repeatable tests for buttons, typed replies, approvals, action binding, mode boundaries and user-input stopping behaviour.

**Exit gate:** Operating capabilities share the same verified state and permission model; tests pass without false claims of background activity or platform enforcement.

### Phase 5 — Records and System Master

- Identify and consolidate the authoritative System Master and Component Master map without duplicating authoritative requirements.
- Reconcile accepted decisions, specifications, registers and evidence references.
- Complete Goal 3's proportionate data-collection workflows: approved sources, permissions/privacy, validation/provenance, normalisation, storage/access/retention, refresh, exceptions and audit.
- Preserve project separation and protected-document boundaries.

**Exit gate:** System Master and component references are traceable; Goal 3 acceptance criteria are met; records and collection workflows are permission-aware and auditable.

### Phase 6 — Verification and acceptance

- Run proportionate available checks across recovery, commands, controls, operating capabilities, records and permission boundaries.
- Verify recovery and continuation behaviour, including GREEN/AMBER/RED cases.
- Record evidence, defects, limitations, unresolved decisions and acceptance status.
- Do not claim persistent runtime behaviour, background work or implementation where only a specification exists.

**Exit gate:** Factory OS is assessed against explicit evidence-based acceptance criteria; remaining platform limitations and deferred capabilities are clearly recorded.

### Downstream phase — Goal 0 Android App Builder

Only after Factory OS itself is complete and accepted may the downstream App Builder workstream be considered for activation. Retain the existing Goal 0 acceptance criteria: a genuine, retrievable, installable and functionally tested APK, with reproducible source and evidence. Do not let this downstream work displace the current Factory OS objective or bypass separate implementation approvals.
---

## 19. Acceptance definition for the integrated system

Factory OS is not considered operational merely because its specifications or menus exist.

The integrated system is accepted only when:

- Every required service has a working implementation or is explicitly identified as a platform limitation.
- Shared state is authoritative, durable and reconciled.
- Every command has one valid handler and complete configuration.
- Every button maps to the same handler as its typed command.
- Permissions and approvals are enforced at the execution boundary.
- Workflows are resumable and evidence-backed.
- Progress reports match durable records.
- Errors, blockers and recovery are truthful and actionable.
- Security, privacy, backup and restore controls pass their tests.
- User acceptance criteria are met and recorded.

A component may be accepted independently, but the whole system must not be labelled complete until the system-level acceptance suite passes.

---

## 20. Open issues and implementation constraints

1. The protected Master Specification v1.0 was not present in the inspected repository tree. It must be located before the full specification audit can be closed.
2. The Technical Architecture Addendum referenced by the existing document register was not present in the inspected repository tree. This document is a new supplementary architecture artifact, not a reconstruction of that missing file.
3. The current repository tree inspected for this redesign contains specification Markdown files only; no application source code, build scripts, test project or executable Factory OS runtime was present.
4. Therefore, repository documentation can be implemented now, but a software runtime cannot be truthfully described as implemented from this repository baseline. A source-code project must be created under an approved implementation plan.
5. ChatGPT does not provide guaranteed permanent custom slash commands, persistent native UI state or background execution. The ChatGPT operating layer must use explicit records and supported interaction capabilities.
6. The final command crosswalk must inspect all existing command definitions and aliases before any are removed, renamed or merged.
7. The detailed architecture must be reconciled against the missing protected Master Specification and any existing Technical Architecture Addendum before being promoted to the authoritative technical baseline.

---

## 21. Master baseline and change control

Any change to this architecture must include a change ID and author, reason and evidence, affected services/records/commands/buttons/workflows, security/privacy and compatibility impact, migration and rollback plan, required approvals, tests and results, and version history.

The protected Master Specification v1.0 remains unchanged. This Master Technical Architecture is versioned independently. Approved changes must be made through controlled revisions to this master, with prior versions retained in repository history. No recommendation becomes an approved requirement without explicit user approval.


---

## 22. Master architecture rule — modular extensibility

**Rule ID:** FACTORY-DEC-EXT-001  
**Status:** ACCEPTED by the user on 2026-12-18  
**Category:** SYSTEM RULE  
**Authority:** Permanent master architecture rule  
**Applies to:** Factory OS architecture, source-code structure, module design and future capability integration.

### 22.1 Core principle

Factory OS must be modular and extensible by design. Future capabilities must be addable as independent modules through defined, documented and versioned interfaces or extension points, without requiring avoidable changes to the core.

### 22.2 Lean first-release constraint

- For the current programme, build or operate only the minimum capabilities required to complete and verify Factory OS inside ChatGPT. The Android App Builder's core services and feature modules belong to the downstream Goal 0 stage after Factory OS acceptance.
- Do not create speculative empty source-code folders, placeholder classes, dormant services or pretend-functional modules merely to reserve future possibilities.
- Define only the minimum module boundaries and contracts needed by current requirements. Do not build a generic plugin framework, module marketplace, dynamic loader or elaborate extension runtime unless a demonstrated requirement makes it necessary.
- Extensibility must not delay completion and acceptance of the current Factory OS operating environment. When the downstream App Builder stage is authorised, extensibility must not weaken its quality, security, verification or approval gates.

### 22.3 Module design requirements

When a capability is implemented as a module:
- Give it a clear responsibility and cohesive boundary.
- Define its public contract, inputs, outputs, errors and lifecycle expectations.
- Keep dependencies explicit and minimise coupling to other modules and core internals.
- Define permission requirements and enforce least privilege at the execution boundary.
- Validate module inputs and outputs; handle failures without corrupting shared state.
- Make meaningful module behaviour independently testable.
- Document ownership, version, dependencies, compatibility and relevant evidence.

### 22.4 Extension mechanisms — introduced when justified

- Provide stable extension points where a real current boundary requires them.
- Introduce module registration/discovery, lifecycle management, feature flags, dependency resolution, hot-loading or similar infrastructure only when an actual use case requires it.
- Prefer simple explicit wiring over speculative abstraction.
- Keep optional capabilities disabled or unavailable until implemented, permissioned and tested; never present placeholders as operational features.
- New modules must be integrated through their documented contracts rather than by scattering feature-specific conditionals throughout the core.

### 22.5 Compatibility, security and change control

- Version public module contracts and define how incompatible changes are handled.
- Review dependency, data, permission, security, privacy, accessibility and failure impacts before adding or changing a module.
- Preserve project separation and existing approval boundaries.
- Add focused contract, integration and regression checks when a module is introduced or its connections change.
- Record accepted module architecture changes in the roadmap and relevant specification; implementation status must remain distinct from decision approval.

### 22.6 Delivery priority

The shortest safe path to completing and verifying Factory OS inside ChatGPT takes precedence over downstream App Builder delivery and speculative extensibility work. Build or operate only the minimum coherent Factory OS foundation required by the accepted rebuild sequence, then consider the smallest complete App Builder after Factory OS acceptance. This priority rule is not permission to implement source code, create modules, run builds or execute tools; existing explicit approval gates continue to apply.



---

## 17. Approved base UI component architecture — Button Layout & Control Panel Master

**Authority:** `00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Button_Layout_and_Control_Panel_Component_Master_v1.0.md`.  
**Status:** Approved design baseline, 18 December 2026; runtime implementation remains unverified.

The Button Layout & Control Panel is a permanent Factory OS component and the approved base user-interface design for the ChatGPT operating layer and future native application. Its detailed visual, navigation, SESSION and interaction contracts are defined in its Component Master; this architecture section records the system-level integration requirements.

### 17.1 Shared state and service ownership

- Current Goal is the active programme-priority goal owned by the authoritative Goal/Project state services, not a separate text-only UI value.
- Applying CHANGE GOAL must call the canonical goal-update operation and then refresh the goal-linked task recommendations from authoritative task, dependency, blocker and approval records.
- Recommended Next Task options and the single green recommendation are derived views of shared goal/task state; they must not create a competing task database.
- ACCEPT RECOMMENDATION sets the recommended task as the active next task through the canonical task/session operation. It does not bypass permission checks or start execution unless separately authorised.
- Session type, intensity, duration, work behaviour and additional instructions belong to session configuration state. AUTO and SPEED remain independent operating settings.
- Main Menu and SESSION controls are interaction surfaces only; all operations use the Command & Action Gateway and existing policy/approval services.

### 17.2 Refresh and consistency contract

A successful programme-priority goal change invalidates dependent recommendation views. The system must re-read the new goal's outstanding tasks, dependencies, blockers and permission requirements; regenerate relevant options; produce one recommendation; and reset the selected next task to that recommendation. Stale recommendations from the prior goal must not remain displayed as current.

If the authoritative goal update or refresh fails, preserve truthful prior state, report the failure and do not display a false success. If records are unavailable or ambiguous, request the missing information rather than inventing data.

### 17.3 UI state and action semantics

The permanent appearance profile uses black backgrounds/centres, square controls, subtle orange standard outlines, white/silver foreground content and green recommended/selected outlines. Colour is accompanied by text/state indicators and does not itself confer authority.

The SESSION view places Current Goal first, followed by session type, intensity, duration and Session Behaviour. The latter contains Recommended Next Task, Work Behaviour and Additional Behaviour Instructions. Confirm Session preserves AUTO/SPEED and does not claim a timer or background process without runtime evidence.

### 17.4 Lifecycle boundary

The design is approved and documented. It must not be marked Implemented, Tested, Verified or Accepted as a runtime component until the corresponding software, repeatable tests and evidence exist. This architecture update does not authorise source-code implementation or execution.
