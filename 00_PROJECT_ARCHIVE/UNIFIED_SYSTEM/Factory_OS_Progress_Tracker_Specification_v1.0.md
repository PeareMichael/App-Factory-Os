# Factory OS — Progress Tracker Specification v1.0

**Project:** Factory OS only; independent from MYAI and all MYAI projects  
**Date:** 18 December 2026  
**Status:** User-approved design; documentation integration authorised  
**Role:** Authoritative feature specification for system-wide progress tracking

## 1. Purpose

The Progress Tracker is a central Factory OS capability, not a standalone checklist or decorative dashboard. It provides one reliable view of progress across the active project, goals, milestones, workstreams, workflows and tasks. It is available from the Continue/continuation menu through a dedicated **Progress Tracker** button and through the `/progress` command.

The tracker supports the shortest safe route to the agreed outcome by showing what is complete, what remains, what depends on what, what is blocked, which approvals are pending and what evidence supports each status.

## 2. Core principles

1. Progress is calculated from verified task and milestone records, not optimistic estimates or discussion alone.
2. A task is not complete merely because it was proposed, described, planned, or partially implemented.
3. Manual user updates may add context or request a status change, but must not bypass evidence, acceptance criteria or approval gates.
4. Distinguish planned, active, implemented, tested, verified and accepted work.
5. Preserve one authoritative progress record and link to supporting specifications, decisions, checkpoints, commits, tests and evidence.
6. Never invent percentages, dates, completed work or background activity.
7. Continue automatically through authorised work; stop at required input, approval or a material blocker.
8. The Progress Tracker button is navigation only. It does not grant permission to perform restricted actions.

## 3. Access and navigation

### 3.1 Continue/continuation menu

Add a dedicated button labelled **Progress Tracker** to the existing Continue/continuation menu, alongside the Continue action. Selecting it opens the current project Progress Tracker view without starting, cancelling or changing the active task.

The button must:
- Open the current Factory OS project's tracker.
- Show current goal, milestone, progress summary, completed and outstanding tasks, blockers, dependencies, pending approvals and next recommended action.
- Provide a return-to-Continue action.
- Preserve active session, mode, workstream and checkpoint.
- Never imply that work continues in the background after the response ends.

### 3.2 Command

`/progress` opens the same tracker view. `/status` remains the concise operational status report; `/tasks` remains the task-list view; `/roadmap` remains the milestone/dependency overview. These operations should share the same underlying records and must not create competing progress sources.

## 4. Tracker hierarchy and records

Track progress through this hierarchy:

Project → Goal → Milestone → Workstream/Workflow → Task → Evidence.

Each record should have a stable identifier and, where relevant:
- Title and description.
- Parent record and linked requirements.
- Status and priority.
- Owner/responsible subsystem where applicable.
- Dependencies and blockers.
- Planned sequence and next action.
- Approval requirement and approval reference.
- Acceptance criteria.
- Evidence references and verification date.
- Last updated context and change history.

## 5. Status model

Use these distinct states:

| Status | Meaning |
|---|---|
| Identified | Work has been recognised but not yet planned. |
| Planned | Scope, dependencies and acceptance criteria are defined; work has not begun. |
| In Progress | Work has actually started. |
| Awaiting Approval | A required explicit approval has not been granted. |
| Awaiting Input | Essential user information or a decision is required. |
| Blocked | A dependency, defect or external issue prevents progress. |
| Implemented | The defined change exists; testing/verification may remain. |
| Tested | The required tests have actually run and results are recorded. |
| Verified | Evidence has been checked against the defined criteria. |
| Accepted | The user/agreed acceptance authority has accepted the outcome. |
| Deferred | Deliberately postponed, with reason where known. |
| Cancelled | Explicitly withdrawn; retain the record and reason. |

Do not collapse Implemented, Tested, Verified and Accepted into one generic completed state.

## 6. Evidence and completion rules

Evidence may include verified repository paths, commit references, fetched document content, test results, build logs, APK identity/checksum, screenshots where relevant, acceptance decisions and verified checkpoints.

A task may move to:
- **Implemented** only when the approved change is actually present.
- **Tested** only when its specified tests have actually run and results are recorded.
- **Verified** only when the evidence has been inspected and the acceptance criteria are met.
- **Accepted** only when the required acceptance decision has been made.

If evidence is missing, stale, inaccessible or contradictory, show the task as unverified or blocked rather than complete. A manual tick cannot override these rules.

## 7. Dependencies, blockers and critical path

The tracker must:
- Show prerequisite tasks and downstream tasks.
- Identify blocked work and the reason.
- Distinguish internal dependencies, external dependencies and approval gates.
- Identify the shortest practical safe sequence to the current goal.
- Recommend parallel work only where dependencies and permissions allow it.
- Recalculate the next action when a task is completed, blocked, deferred or re-scoped.

## 8. Progress calculation and presentation

Progress percentages are optional and must be derived from defined, weighted work items. If reliable weights or a meaningful denominator are unavailable, show counts and statuses instead of a misleading percentage.

When a percentage is displayed, show its basis (for example, verified accepted milestones / total approved milestones) and the date/context of calculation. Do not count cancelled or deferred work as completed. Separate implementation progress from testing, verification and acceptance progress where that distinction matters.

The main view should present:
1. Current goal and milestone.
2. Evidence-backed overall progress.
3. Completed/accepted work.
4. Active work.
5. Remaining work.
6. Blockers and dependencies.
7. Pending approvals and user inputs.
8. Next recommended action and fastest safe route.
9. Last verified update/checkpoint.

The status header must additionally show:
- Confirmed active operating modes (AUTO + SPEED shown in green only when both are actually active).
- Current task/activity and current goal/milestone.
- Next task and next/future goal from the approved roadmap, distinguished from current work.
- Current operating state (working, waiting for user, blocked, paused, idle or completed) and last verified update.

The tracker and Notification Manager must share authoritative state and event records. Notify the user when work starts/resumes, meaningful progress occurs, the next task/future goal changes, user input or approval is required, a blocker/failure occurs, a task/milestone is completed, or work pauses/ends. Consolidate routine updates to avoid notification noise. ChatGPT responses may provide conversational status updates, but must not claim OS push notifications or background execution; persistent/native notifications are a future application capability.

## 9. Integration

The Progress Tracker is a shared system capability integrated with:
- Goal and milestone management.
- Task management.
- Workstream and workflow registers.
- Dependency management.
- Decision and Approval Manager.
- Quality, testing and acceptance records.
- Activity and Decision Log.
- Records and Continuity Manager.
- Checkpoints and handovers.
- The Continue/continuation menu and unified control panel.

Commands `/progress`, `/status`, `/tasks`, `/roadmap`, `/next`, `/continue` and `/resume` must use consistent shared state. They are different views/actions over the same records, not independent trackers.

## 10. Update lifecycle

After meaningful work:
1. Identify affected goal, milestone and task records.
2. Update only statuses supported by the actual outcome.
3. Attach or link evidence.
4. Re-evaluate dependencies and blockers.
5. Recalculate progress using the documented basis.
6. Set the exact next action.
7. Save and verify the durable record when repository persistence is available and authorised.
8. Report any update that could not be saved or verified.

Do not claim continuous live updates when no active execution or data source is running. In the ChatGPT operating layer, refresh the tracker when invoked and after work performed in the current response. A future native Factory OS implementation may add event-driven updates.

## 11. Permissions and safety

The tracker is read/report/navigation by default. Viewing it, refreshing its summary or selecting its button does not authorise implementation, builds, code execution, downloads, installations, toolchain changes, destructive actions, paid services, releases or protected-document changes. Existing Factory OS approval boundaries remain fully in force.

## 12. Acceptance criteria

The feature design is complete when:
- The Progress Tracker is part of the unified Factory OS architecture.
- A Progress Tracker button is specified in the Continue/continuation menu and unified control panel.
- `/progress` is defined as the command equivalent.
- Tracker hierarchy, status meanings and evidence rules are documented.
- Dependency, approval, blocker and acceptance tracking are defined.
- The tracker shares state with status, tasks, roadmap, continue and resume operations.
- The design distinguishes the current ChatGPT conversational implementation from future persistent software.
- The feature is included in the full specification-package audit.

Software implementation and runtime testing remain separate work requiring a future approved implementation scope.

---

**End of Factory OS — Progress Tracker Specification v1.0**


## 13. Work Mode automation-state display — current rule

**User-approved clarification — 18 December 2026:** The Progress Tracker status header must show the two current Work Mode automation controls independently:

- **AUTO SPEED:** actual authoritative ON/OFF state, or NOT VERIFIED/UNAVAILABLE.
- **FULL AUTO:** actual authoritative ON/OFF state, or NOT VERIFIED/UNAVAILABLE.

Do not use the legacy combined label “AUTO + SPEED” or infer either state from the other. **SPEED** is a separate non-toggle route-selection action and is not an automation state. Displaying tracker state never changes a setting. Neither setting may be silently enabled by /work. These controls do not grant permission or bypass approval gates.

The specification's earlier combined AUTO + SPEED status wording is superseded by this clarification. Persistent state and runtime display remain unimplemented/unverified in the inspected repository.


## 14. Dedicated Work Mode SPEED rule — current clarification

Within Dedicated Work Mode, SPEED is an always-applied route-selection rule, not a separate button or startup action. It means choosing the fastest practical route while preserving quality, safety, accuracy, verification and approval requirements. CONTINUE progresses eligible work under that rule until essential input, approval or a genuine blocker is required.

The Work Mode startup sequence is CONTINUE → STATUS → PROGRESS TRACKER, followed by display of AUTO SPEED and FULL AUTO as independent ON/OFF states. Neither is silently enabled. SPEED is not an automation state. Other Factory OS menu presentations retain their existing SPEED controls unless separately changed.

