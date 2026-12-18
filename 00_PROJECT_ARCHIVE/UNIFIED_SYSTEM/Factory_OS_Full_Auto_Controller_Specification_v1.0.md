# FACTORY OS — FULL AUTO CONTROLLER SPECIFICATION v1.0

**Project:** Factory OS only; independent from MYAI.  
**Date:** 18 December 2026  
**Status:** User-authorised design and documentation implementation; executable runtime not present in the inspected repository.  
**Repository:** `PeareMichael/App-Factory-Os`  
**Target branch:** `integrated-operating-system-redesign`  
**Document role:** Authoritative component specification for Full AUTO behaviour, controller responsibilities, menu integration, state, governance and acceptance.

---

## 1. Purpose

Full AUTO is Factory OS's highest work-orchestration mode. The user sets the goal. Factory OS takes responsibility for planning and carrying out the work to the requested outcome, choosing ordinary methods, managing dependencies, monitoring progress, recovering from safe failures and verifying results.

Full AUTO is not merely a preference for fewer questions or a faster CONTINUE command. It is a controller that continuously manages the authorised work loop.

**Core rule: Full AUTO owns the route to the goal, but it never owns or expands the user's authority.**

This specification defines the component and its integration contract. It does not claim that a running controller, persistent toggle or autonomous background process exists.

## 2. Definitions and mode relationship

- **CONTINUE**: continue the current authorised work until user input, approval or a material blocker is required.
- **AUTO**: permit routine automatic handling within the current task and existing authority.
- **SPEED**: select the working pace/effort strategy; it does not alter scope or permissions.
- **FULL AUTO**: delegate end-to-end planning, sequencing, ordinary decisions, authorised execution, monitoring, safe recovery and verification to the Full AUTO Controller.
- **Goal**: the outcome explicitly set or accepted by the user.
- **Authorised scope**: the exact work and actions permitted by current user instructions, approvals and higher-priority rules.
- **Approval gate**: a point where an action cannot proceed until the required explicit approval is obtained.

These controls are independent. FULL AUTO does not silently switch AUTO or SPEED, and none of them grants additional permissions.

## 3. User-facing control and menu contract

### 3.1 Dedicated Work Menu entry

Full AUTO must appear as a distinct control in the Dedicated Work Menu, separate from CONTINUE, AUTO and SPEED.

The menu entry must show:
- Label: **FULL AUTO**.
- Actual state: **OFF**, **ON**, or **UNAVAILABLE**.
- A clear ON/OFF control when the runtime supports stateful controls.
- A concise explanation that Full AUTO manages the route to the goal within existing authority.
- A visible indication when work is awaiting approval, user input or blocked.

The menu is a control surface, not the authority source. Every selection must pass through the canonical Command Gateway and policy/approval checks.

### 3.2 Toggle behaviour

- Selecting ON requests activation for the active Factory OS session and goal.
- Selecting OFF requests deactivation; the controller stops scheduling new work and safely reaches a pause/checkpoint boundary for any in-flight operation.
- OFF must not discard work, erase records or cancel an external operation in a way that risks data loss.
- Repeated selection of the current state is idempotent.
- The UI must display the state returned by the authoritative Session/Mode Manager, never an optimistic assumed state.
- If persistent storage is not available, state must be labelled session-only or unavailable. Never imply persistence across chats or application restarts without verified storage.
- An ON selection is not approval for any gated action.

### 3.3 Text command equivalents

The command system should expose:
- `/full-auto on` — request activation.
- `/full-auto off` — request deactivation.
- `/full-auto status` — show actual state, active goal, current task, current controller phase, blockers and next action.

Commands and buttons must resolve to the same canonical operations. Unknown arguments must be rejected safely.

## 4. Controller responsibilities

When ON and an active goal exists, the controller is responsible for:

1. **Goal interpretation:** translate the user's requested outcome into a measurable goal statement; preserve explicit constraints and exclusions.
2. **Planning:** create milestones, tasks, dependencies, acceptance criteria and a practical sequence.
3. **Decision-making:** choose ordinary methods, tools, ordering and reversible low-risk alternatives within scope.
4. **Execution coordination:** dispatch eligible tasks to approved Factory OS work services and supported execution environments.
5. **Monitoring:** track task state, dependencies, progress evidence, errors, elapsed/stalled work and approval state.
6. **Recovery:** diagnose failures, retry safe transient failures, choose safe alternatives and restore from verified checkpoints where supported.
7. **Verification:** compare actual results with acceptance criteria; identify defects and correct them within authorised scope.
8. **Workload management:** select the next eligible task, prioritise blockers and avoid duplicate or conflicting work.
9. **Continuity:** record checkpoints and exact next actions; resume from verified state when the platform/runtime supports it.
10. **Completion:** determine whether the goal's acceptance criteria are satisfied and provide an evidence-backed completion report.

The controller must not merely produce a plan and wait for the user to direct every routine step. It should proceed through all eligible work without routine confirmation.

## 5. Autonomy and approval policy

### 5.1 Actions Full AUTO may decide independently

Within the active authorised scope, the controller may independently:
- Break down and reorder tasks.
- Select ordinary implementation/design approaches already within the approved task.
- Research and compare options.
- Inspect accessible project material and diagnostics.
- Draft and revise documentation where documentation work is authorised.
- Choose routine tools and methods that do not introduce new security, cost or permission implications.
- Make reversible low-risk corrections.
- Retry safe transient failures within defined limits.
- Update task status and checkpoints from verified evidence.
- Select the next authorised task.

### 5.2 Actions that remain gated

Full AUTO must stop before:
- Source-code changes unless that exact source-change scope has been explicitly authorised.
- Builds, arbitrary code execution, shell/terminal commands or tests that require execution approval.
- Downloads, installations, dependency/toolchain changes or device changes.
- Repository writes outside the explicitly authorised documentation/source scope; commits, pushes, merges and branch changes unless specifically authorised.
- Destructive, irreversible or data-loss-risk operations.
- Changes to permissions, credentials, security settings or access controls.
- Paid services, purchases, subscriptions or cost-incurring actions.
- Publication, release, distribution or deployment.
- Changes to protected documents.
- Material expansion of the goal, deliverables, target environment or approved scope.
- Any action prohibited by platform, safety or security requirements.

When a gate is reached, the controller must:
1. Stop before performing the gated operation.
2. Preserve all safe completed work.
3. Explain the exact action, target, scope, reason, risks and recovery approach.
4. State what will and will not happen if approved.
5. Ask for explicit approval using a clear, scoped choice.
6. Resume automatically after approval only if Full AUTO remains ON and the approval covers the exact action.

Silence, CONTINUE, AUTO, SPEED, FULL AUTO ON, a menu selection or a general goal statement is never approval for a gated operation.

### 5.3 Scope changes

If the goal cannot be achieved within the authorised scope, the controller must not silently broaden it. It should present the smallest necessary scope change and wait for the user's decision.

## 6. Architecture and component boundaries

Full AUTO is a controller above the work orchestrator; it is not a replacement for existing governance or execution services.

### 6.1 Full AUTO Controller

Owns:
- Goal-to-plan coordination.
- Autonomous next-task selection.
- Ordinary decision-making.
- Work-cycle scheduling.
- Monitoring and safe recovery policy.
- Completion assessment.
- Controller state and status reporting.

Does not own:
- User identity or authority.
- Permission grants.
- Approval decisions.
- Direct unrestricted access to execution environments.
- Independent menu rendering.
- Bypassing canonical commands or audit records.

### 6.2 Required cooperating components

| Component | Responsibility |
|---|---|
| Command Gateway | Resolve and validate button/text commands; deduplicate and dispatch canonical operations. |
| Work Orchestrator | Tasks, dependencies, queues, workflow stages and execution coordination. |
| Policy / Permission Engine | Decide whether a proposed action is within current authority. |
| Approval Manager | Request, record and validate explicit scoped approvals. |
| Execution Manager | Dispatch permitted operations to supported environments. |
| Progress Tracker | Evidence-backed task, milestone, blocker and completion state. |
| Verification Engine | Check results against acceptance criteria and record evidence. |
| Session / State Manager | Persist controller state, goal, checkpoints and session lifecycle where storage exists. |
| Audit / Records Manager | Record material decisions, actions, approvals, outcomes and provenance. |
| Button System | Present the Dedicated Work Menu and report authoritative state; no independent action execution. |

### 6.3 Execution environments

The controller may coordinate supported environments such as ChatGPT tools, GitHub integrations and, in a future standalone Factory OS, local development services. Each environment must expose explicit capabilities, permissions, result status and error information. Unsupported or inaccessible environments must be reported as such, not simulated.

## 7. Autonomous work cycle

The controller repeats this cycle while FULL AUTO is ON, the goal remains active and eligible work exists:

1. **ASSESS** — load the latest verified goal, session, task, dependency, approval and checkpoint state.
2. **DECIDE** — identify the highest-value eligible next action.
3. **PLAN** — prepare the smallest actionable step and its expected result.
4. **AUTHORISE** — pass the proposed operation through the Policy Engine and Approval Manager.
5. **EXECUTE** — dispatch only if permitted and all required approvals exist.
6. **VERIFY** — inspect actual output and compare it with the expected result.
7. **RECOVER** — diagnose and safely handle failure; do not repeat unsafe or destructive actions.
8. **RECORD** — update evidence, task state, audit history and checkpoint.
9. **CONTINUE** — select the next eligible task, or stop at a genuine gate/blocker/completion.

A planning decision is not an execution result. A tool response is not automatically proof of success. Verification must be based on the actual returned result or independently inspectable evidence.

## 8. Failure detection and recovery

The controller must classify failures before acting:

- **Transient:** retry may be safe, such as a temporary service failure. Use bounded retries and backoff.
- **Recoverable:** a known safe alternative or rollback/checkpoint exists.
- **Dependency blocked:** another task, service or user input is required.
- **Authority blocked:** explicit approval or permission is missing.
- **Data integrity/security risk:** stop immediately and preserve evidence.
- **Unknown/ambiguous:** do not guess; isolate the issue and ask for help if it cannot be resolved safely.

Recovery rules:
- Never retry an operation if doing so may duplicate a payment, publish twice, overwrite data or cause another irreversible effect.
- Use idempotency keys or equivalent deduplication where supported.
- Preserve logs and the last known-good checkpoint.
- Do not hide failed attempts or silently mark a failed task complete.
- After bounded safe recovery attempts, stop and report the blocker with a recommended next action.

## 9. State model and persistence

The Full AUTO state record should contain:

- Controller state: OFF, ON, PAUSING, PAUSED, AWAITING_APPROVAL, BLOCKED, COMPLETED, ERROR or UNAVAILABLE.
- State scope: session, project or durable account/application scope.
- Active project and goal identifiers.
- Goal statement, constraints and acceptance criteria.
- Current milestone and task.
- Planned task queue and dependency graph.
- Current controller cycle/phase.
- Pending approval request and exact scope, if any.
- Last action, actual result and verification status.
- Retry/recovery history.
- Latest verified checkpoint and timestamp.
- Exact next action and reason for stopping.

State transitions must be validated by the Session/State Manager. The controller must not claim a transition until the authoritative store confirms it.

For the ChatGPT-only phase, conversational context and repository documents are not equivalent to a live persistent controller database. If no durable state service is connected, the implementation must explicitly identify the mode as session-scoped and require a verified checkpoint for continuity. No background execution between turns or chats may be claimed unless a real runtime provides it.

## 10. Stop, pause and completion conditions

The controller pauses or stops when:
- The user turns Full AUTO OFF.
- A required approval is pending.
- Essential information is missing.
- A material scope decision is required.
- A dependency cannot be resolved safely.
- An unsafe, destructive or integrity-threatening condition is detected.
- The goal is achieved and acceptance evidence is verified.
- The runtime or execution environment becomes unavailable.

On stop, report:
- Actual controller state.
- Goal and current task.
- Work completed with evidence.
- Work not completed.
- Exact blocker or approval needed.
- Safe next action.

On completion, provide an evidence-backed summary and leave Full AUTO state according to the explicit session policy; do not silently activate it for another goal.

## 11. Integration with existing Factory OS controls

- **Dedicated Work Menu:** hosts the distinct Full AUTO ON/OFF control and actual state.
- **CONTINUE:** remains a direct instruction to continue authorised work; it does not itself activate Full AUTO.
- **AUTO:** remains an independent routine-operation preference.
- **SPEED:** remains an independent pace/effort setting.
- **STATUS:** reports verified controller and work state.
- **Progress Tracker:** remains the evidence-backed source for tasks, milestones, dependencies and progress.
- **Command Centre:** may expose the Full AUTO commands but must route them through the same Command Gateway.
- **Button System:** remains the sole owner of menu presentation and button interactions.
- **Policy and Approval Managers:** remain mandatory for every action.

No component may create a parallel Full AUTO toggle or maintain a competing state value.

## 12. Security, audit and user control

- Least privilege applies to every execution environment.
- The controller receives only the capabilities needed for the current authorised task.
- Credentials and secrets must not be copied into plans, logs or user-facing reports.
- Every material action records actor/controller, timestamp, target, scope, authority basis, approval reference where applicable, result and verification evidence.
- User OFF/pause requests take precedence over the controller's task queue.
- The user can inspect current state, pending approvals, plan, task queue and action history.
- The controller must not conceal its uncertainty, failed attempts or limitations.

## 13. Acceptance criteria

Full AUTO is not accepted as implemented until all applicable criteria pass:

1. A distinct Full AUTO control appears in the Dedicated Work Menu.
2. ON and OFF change authoritative state and the UI reflects confirmed state only.
3. Repeated ON/OFF commands are safe and idempotent.
4. CONTINUE, AUTO, SPEED and FULL AUTO remain independent.
5. A user-defined goal is converted into a traceable plan with dependencies and acceptance criteria.
6. The controller selects and performs the next eligible authorised task without routine user prompting.
7. Every proposed operation passes through the Command Gateway and Policy Engine.
8. Gated operations stop before execution and request exact scoped approval.
9. Approval for one action cannot authorise unrelated actions.
10. The controller monitors outcomes and uses bounded, safe recovery.
11. Duplicate/irreversible operations are protected against unsafe retries.
12. Progress and completion claims are backed by evidence.
13. Checkpoint/restore recovers the correct goal, queue, approvals and next action where persistence is supported.
14. OFF safely stops new scheduling without losing completed work.
15. Blocked, unavailable, error, awaiting-approval and completed states are distinguishable.
16. Audit records capture material actions and decisions.
17. No background execution or persistence is claimed where unsupported.
18. Mobile menu controls are accessible, clear and usable without relying on colour or icon alone.

## 14. Required test scenarios

At minimum, test:
- Toggle ON/OFF and repeated toggle actions.
- State refresh after navigation and session restore.
- Full AUTO ON with no active goal.
- Simple multi-task goal with no approval gates.
- A task requiring source-code approval.
- A task requiring build/execution approval.
- Scope expansion attempt.
- Missing essential input.
- Transient failure and bounded retry.
- Unsafe-to-retry operation.
- Dependency deadlock/stall detection.
- User OFF while idle and while an operation is in flight.
- Checkpoint and recovery after interruption.
- Evidence mismatch and failed acceptance criteria.
- Runtime unavailable and persistence unavailable.
- Audit completeness and truthful user-facing status.

Tests must distinguish specification review, component tests, integration tests and end-to-end runtime tests. Do not mark runtime tests passed until a real runtime exists and the tests have actually run.

## 15. Delivery stages

1. **Specification foundation:** this controller contract, menu/state/authority rules and acceptance suite.
2. **Runtime foundation:** persistent state model, Command Gateway integration, policy/approval integration and controller lifecycle.
3. **Orchestration:** autonomous planning, queue management, task dispatch and progress integration.
4. **Monitoring and recovery:** failure classification, bounded retries, checkpoints and verification.
5. **Interface integration:** real ON/OFF control in Dedicated Work Menu with authoritative state.
6. **Verification:** repeatable component, integration and end-to-end tests, including approval-boundary tests.

A stage is complete only when its deliverables exist and its acceptance evidence is recorded. Documentation completion does not imply runtime completion.

---

**Implementation note:** Repository inspection on 18 December 2026 found a documentation-only branch with no executable application source, command dispatcher, persistent state store or menu runtime. This document establishes the approved Full AUTO component contract. Runtime implementation requires the software foundation to exist; until then, Full AUTO is not an operational persistent switch.


## 12. Current Work Mode control terminology — superseding clarification

**User-approved Work Mode decision — 18 December 2026:** The Dedicated Work Menu exposes exactly two independent automation ON/OFF controls: **AUTO SPEED** and **FULL AUTO**. The earlier separate AUTO and SPEED toggle/control terminology in this document is historical and must be interpreted under this later rule:

- **AUTO SPEED** is the ON/OFF efficiency preference. It selects the shortest practical safe route when ON; it does not activate FULL AUTO.
- **SPEED** remains a separate non-toggle route-selection action, available alongside CONTINUE. It is not an ON/OFF setting.
- **FULL AUTO** remains the separate end-to-end orchestration controller and does not silently change AUTO SPEED.
- CONTINUE remains a separate progression action.

The controller's responsibilities, authority limits, approval gates, state-verification requirements and safe stop conditions are unchanged. The Work Mode startup sequence is CONTINUE (with SPEED alongside it) → SPEED → STATUS → PROGRESS TRACKER; then display AUTO SPEED and FULL AUTO with truthful states. Do not perform a separate AUTO startup activation or silently enable either toggle.

This clarification supersedes conflicting older menu terminology only; it does not claim executable controller or persistent toggle implementation.


## 13. Dedicated Work Mode SPEED rule — current clarification

In Dedicated Work Mode, SPEED is an always-applied operating rule to select the fastest practical route while maintaining quality, safety, accuracy, verification and approval requirements. It is not a separate Work Mode button, startup action or ON/OFF toggle. CONTINUE progresses eligible work under this rule until essential input, approval or a genuine blocker is required.

The /work startup sequence is CONTINUE → STATUS → PROGRESS TRACKER, followed by display of AUTO SPEED and FULL AUTO as independent ON/OFF controls with truthful authoritative states. Neither is silently enabled. This does not change FULL AUTO's orchestration responsibilities or approval boundaries. Other Factory OS menus retain their existing SPEED controls unless separately changed.

