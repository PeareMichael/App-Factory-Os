# Factory OS Control System Specification v1.0

**Status:** Proposed control-system baseline, prepared for user review  
**Project:** Factory OS (independent of MYAI)  
**Repository:** `PeareMichael/App-Factory-Os`  
**Branch:** `main`  
**Scope:** ChatGPT-based project workflows, working modes, commands, decision support, session management and button-panel behaviour.

## 1. Purpose

The Factory OS Control System provides one consistent way to direct, organise and resume Factory OS work. It combines:
- Workflows: repeatable processes for common project activities.
- Commands: concise instructions that invoke a workflow or report.
- Working modes: rules for how the assistant approaches work.
- Sessions: bounded work periods with objectives and checkpoints.
- Decision support: comparable options and a clear recommendation.
- Button controls: convenient choices that submit the corresponding instruction.

This specification describes a ChatGPT-based control layer. It does not claim that a permanent standalone application interface, background process, or cross-chat stateful UI has been implemented. The repository is the durable record; chat controls are interaction shortcuts.

## 2. Project separation

Factory OS is a standalone project and must remain separate from MYAI and all MYAI projects. Do not merge their records, repositories, roadmaps, commands, workflows or instructions.

## 3. Core operating principles

1. Continue toward the shortest complete path to a working APK.
2. Inspect before changing; establish a verified baseline before implementation.
3. Keep work within the current goal and approved scope.
4. Design future architecture where useful, but do not prematurely implement future capabilities.
5. Distinguish verified facts, assumptions, proposals, decisions and unresolved questions.
6. Never report untested work as working or simulated output as a real build.
7. Preserve user work; avoid destructive changes and provide a recovery path.
8. Record meaningful decisions, changes, evidence, blockers and next actions.
9. Ask one clear question when an essential decision or approval is required.
10. A mode or button selection is not blanket permission for restricted actions.

## 4. Working modes

Modes govern the manner of working, not the authority to perform actions. The user may change modes at any time. Unless the user specifies otherwise, a mode applies to the current task/session. A mode change must not discard the current session record.

### 4.1 Initial mode set

| Mode | Behaviour |
|---|---|
| Continue (recommended default) | Progress through authorised work and routine reversible decisions. Stop when user input, a consequential decision or approval is required. |
| Guided | Work step by step, explaining the next action and waiting for the user's direction at each meaningful stage. |
| Planning | Create plans, milestones, task breakdowns, dependencies and acceptance criteria; do not implement. |
| Decision | Frame a decision, compare options, explain consequences and recommend one. |
| Research | Investigate feasibility, technical approaches and evidence; distinguish evidence from assumptions. |
| Review | Inspect existing work for omissions, contradictions, defects, risks and improvements; do not modify unless separately authorised. |
| Focused | Concentrate on one named task and avoid unrelated work. |
| Manual | Wait for direct user instructions before progressing to the next task or stage. |
| Source Code Session | Activate the dedicated coding-session workflow in section 8. This is session-scoped and can be ended or suspended independently. |

### 4.2 Mode rules

- Continue is the recommended default, not an override of approval boundaries.
- Modes may be combined with a task command; the command defines what to do and the mode defines how.
- If two mode instructions conflict, ask the user or follow the more restrictive instruction until clarified.
- On switching modes, preserve objective, completed work, pending tasks, decisions, approvals, blockers and exact next action.
- The user can add, rename, refine or retire modes as Factory OS evolves. New modes begin as proposed until accepted.

## 5. Command register

Commands are shortcuts to workflows. They do not bypass permissions or approval checks.

### 5.1 Core commands

| Command | Function |
|---|---|
| `/menu` | Display the main Factory OS control panel and command groups. |
| `/status` | Report verified project status, current objective, progress, blockers and next action. |
| `/next` | Identify and perform the next task already authorised within the active scope. |
| `/continue` | Continue through authorised tasks until user input, approval or a material blocker is required. |
| `/plan` | Create or update a work plan. |
| `/tasks` | List outstanding, active, blocked and completed tasks. |
| `/progress` | Open the evidence-backed Progress Tracker view for the active project. |
| `/roadmap` | Display milestones, dependencies and current position. |
| `/resume` | Restore the latest verified checkpoint and continue from its exact next action. |
| `/checkpoint` | Prepare and verify a progress checkpoint. |
| `/checkpoint-review` | Check a checkpoint for accuracy, completeness and consistency. |
| `/review` | Review documents, decisions, architecture, code or project work without assuming permission to edit. |
| `/approve` | Present a clearly defined pending action and record explicit user approval or rejection. The command itself is not approval. |
| `/hold` | Pause active work and record the exact position. |
| `/handover` | Prepare a structured handover with verified state and next action. |

### 5.2 Specification and engineering commands

| Command | Function |
|---|---|
| `/requirements` | Work on requirements and acceptance criteria. |
| `/specification` | Draft, organise or review specification documents within permission boundaries. |
| `/architecture` | Work on technical architecture, interfaces, dependencies and design decisions. |
| `/readiness` | Assess feasibility, dependencies, risks, tools and approval readiness. |
| `/build` | Inspect build readiness and, only when authorised, invoke the build workflow. |
| `/test` | Plan or run authorised tests and record evidence. |
| `/release` | Prepare a release; publication or distribution requires applicable approval. |

### 5.3 Source-code session commands

| Command | Function |
|---|---|
| `/code-start` | Start a Source Code Session and establish a verified repository baseline. |
| `/code-inspect` | Inspect repository, branch, commit, working tree, project structure and relevant files. |
| `/code-plan` | Define a focused code change, affected files, risks and acceptance criteria. |
| `/code-review` | Review source code and/or current diffs without editing. |
| `/code-test` | Check test strategy and run only authorised tests. |
| `/code-checkpoint` | Record the coding session state, changes and evidence. |
| `/code-end` | End the coding session with a complete handover and return to the prior general mode. |
| `/code-suspend` | Suspend the coding session while preserving its state. |
| `/code-restore` | Restore a previously suspended coding session. |

Aliases may be added later, but the above names are the initial proposed register. Unknown or ambiguous commands should prompt clarification rather than guessed execution.

## 6. Standard workflows

### 6.1 Project-control workflow
1. Load the latest verified checkpoint and repository context where accessible.
2. Identify the current milestone and active objective.
3. Summarise progress, blockers, pending decisions and next action.
4. Confirm the active mode and any relevant restrictions.
5. Proceed only within authorised scope.

### 6.2 Planning workflow
1. Define the intended outcome.
2. Inspect relevant specifications and decisions.
3. Break the outcome into small tasks.
4. Identify dependencies, risks and unknowns.
5. Define measurable acceptance criteria.
6. Recommend the smallest practical sequence.
7. Identify approval gates before execution.

### 6.3 Specification workflow
1. Locate the authoritative source documents.
2. Identify protected documents and their change restrictions.
3. Separate approved requirements from proposals and recommendations.
4. Check consistency, traceability, omissions and dependencies.
5. Draft additions in the correct separate document.
6. Review the result and record its status.
7. Never modify the protected Master Specification v1.0 without explicit approval.

### 6.4 Readiness and approval workflow
1. Verify the current project/repository position.
2. Identify the proposed action and its exact scope.
3. Check required tools, permissions, dependencies and feasibility.
4. Identify data-loss, security, privacy, cost and recovery risks.
5. State what is authorised and what is not.
6. Present a specific approval request when required.
7. Do not infer approval from silence, a mode selection or a general request to continue.

### 6.5 Build workflow
1. Inspect source revision, build configuration and environment.
2. Confirm supported project type, target and build method.
3. Check dependencies and build readiness.
4. Obtain any required execution approval.
5. Execute a real build only when authorised.
6. Record actual status, logs, warnings, errors and output.
7. Verify the APK exists and is retrievable; record checksum where practical.
8. Do not claim success solely because a command completed or an old APK exists.

### 6.6 Testing and acceptance workflow
1. Define expected behaviour and acceptance criteria.
2. Identify test environment and target.
3. Run only authorised tests.
4. Capture actual results and relevant evidence.
5. Record failures and unresolved issues.
6. Mark Tested only when testing has actually occurred.
7. Mark Accepted only when agreed acceptance criteria are met.

### 6.7 Review workflow
1. Confirm review scope and source of truth.
2. Inspect all relevant materials as a coherent set.
3. Identify omissions, contradictions, duplication, dependencies, risks and unresolved decisions.
4. Separate findings from recommendations.
5. Prioritise recommendations by impact and urgency.
6. Do not change protected material or promote recommendations to requirements without approval.

## 7. Decision Assistant

For every material decision, use this structure:

1. **Decision required:** one clear statement.
2. **Context:** why the decision matters now.
3. **Options:** practical alternatives, normally two to four.
4. **Trade-offs:** benefits, disadvantages, cost/effort, risks and future impact.
5. **Recommendation:** identify one preferred option and explain why.
6. **Consequences:** explain what selecting each option means.
7. **User choice:** provide selectable buttons where the interface supports them, otherwise concise numbered options.
8. **Record:** capture the selected option, rationale, date/context and whether it is approved.

Decision buttons should include, where relevant:
- Choose recommended option.
- Choose another option.
- Compare in more detail.
- Defer decision.
- Reject all options / propose an alternative.

A choice is not an implementation approval unless the button explicitly identifies the action, scope and approval being granted. Ambiguous selections must be clarified.

## 8. Dedicated Source Code Session workflow

### 8.1 Purpose and lifecycle
The Source Code Session is a dedicated, session-scoped working mode for actual source-code work. It starts when the user selects Start Source Code Session or invokes `/code-start`. It remains active until ended, suspended or explicitly switched away from. Its records must survive session changes.

### 8.2 Session start: verified baseline
Before proposing edits:
1. Identify the active repository and its exact URL.
2. Identify branch and latest commit.
3. Inspect working-tree status and retained/uncommitted changes where accessible.
4. Inspect project structure, build configuration and relevant scripts.
5. Identify existing tests and known build/test status.
6. Distinguish verified facts from assumptions and inaccessible information.
7. Do not overwrite or discard user changes.
8. Report the safest starting point and any baseline risks.

### 8.3 Select a coding strategy
Offer an appropriate strategy:
- **Quick Fix:** smallest change for a specific defect.
- **Feature Development:** implement a defined capability.
- **Refactoring:** improve internal structure while preserving intended behaviour.
- **Component Replacement:** replace a component when justified by evidence and approved scope.
- **Full Code Review:** inspect source without making changes.

Explain why the selected strategy fits and recommend the smallest safe approach.

### 8.4 Change plan
Before editing, state:
- Objective and expected behaviour.
- Files/components expected to change.
- Dependencies and compatibility concerns.
- Risks and likely regressions.
- Tests and acceptance criteria.
- Backup/recovery approach.
- Exact scope of requested approval.

### 8.5 Approval and implementation
- Source-code implementation requires explicit user approval for the defined scope.
- Existing permission to write documentation to GitHub is not permission to implement source code.
- Builds, code execution, downloads, installations, toolchain changes, destructive operations and paid services remain separately gated as applicable.
- Approval for one task does not automatically authorise unrelated changes.
- Keep changes focused; avoid unrelated refactoring.
- If scope must expand materially, stop and ask.

### 8.6 Code review and verification
After an authorised change:
1. Inspect the complete diff.
2. Check for accidental changes, secrets, unsafe handling, dependency changes and compatibility issues.
3. Check code consistency and error handling.
4. Run only authorised tests/builds.
5. Record exact commands/actions and actual outcomes where available.
6. Do not claim tests passed if they were not run.
7. Identify remaining risks and recommended next steps.

### 8.7 Session end and handover
Record:
- Session ID/title and objective.
- Repository, branch and baseline commit.
- Files changed and summary of changes.
- Commit(s), if any, and exact references.
- Tests/builds actually run and results.
- Evidence and output locations.
- Pending approvals, blockers and unresolved decisions.
- Current mode and next recommended action.

Ending a session does not imply committing, pushing, merging or releasing. Those actions require their own applicable authorisation.

## 9. Session Manager

The Session Manager coordinates active, suspended and completed work sessions.

### 9.1 Session record
Each session should contain:
- Unique session identifier.
- Session name and workflow type.
- Objective and scope.
- Active working mode.
- Start and last-update context.
- Current status: Planned, Active, Suspended, Awaiting Input, Completed or Abandoned.
- Completed and outstanding tasks.
- Decisions and approvals, including exact scope.
- Files/repository references where applicable.
- Risks, blockers and dependencies.
- Last verified checkpoint.
- Exact next action.

### 9.2 Session controls
- **Start session:** create a new objective and initial record.
- **Switch mode:** change approach without losing session state.
- **Switch session:** leave one session safely and open another.
- **Suspend:** preserve state and pause.
- **Restore:** return to a suspended session.
- **Checkpoint:** record verified progress.
- **End:** close with a final summary and handover.

Only one session should be treated as the active foreground session at a time unless the user explicitly asks for parallel tracking. Do not claim background execution or autonomous work between conversations.

### 9.3 Session switching protocol
Before switching:
1. Capture current progress and uncommitted work state where accessible.
2. Record unfinished tasks and exact next action.
3. Record any pending user decision or approval.
4. Mark the session Suspended or Completed as appropriate.
5. Activate the selected session and restore its checkpoint.

## 10. Button-based Control Panel

The main panel should group controls into:

1. **Main controls:** Menu, Status, Continue, **Progress Tracker**, Next, Tasks, Roadmap, Resume. The Progress Tracker button is also available from the Continue/continuation menu and opens the shared tracker without altering the active task.
2. **Workflows:** Requirements, Specifications, Architecture, Readiness, Build, Testing, Release, Review.
3. **Working modes:** Continue, Guided, Planning, Decision, Research, Review, Focused, Manual, Source Code Session.
4. **Session Manager:** Start, Switch, Suspend, Restore, Checkpoint, End.
5. **Source Code Workspace:** Start coding session, Inspect source, Plan changes, Review diff, Test status, Save session, End session.
6. **Project controls:** Approval review, Hold, Checkpoint, Handover.

### 10.1 Button behaviour
- Each button submits a clear, human-readable instruction corresponding to its label.
- Buttons must not imply that an action has succeeded before it has run and been verified.
- Destructive or consequential actions must not be hidden behind ambiguous buttons.
- Use confirmation/approval steps for restricted actions.
- Provide text-command equivalents for accessibility and reliability.
- If an interactive button is unavailable, show the command equivalent.

### 10.2 Interface limitations
The initial ChatGPT panel is a conversational control surface, not a persistent standalone app. A rendered button may submit a new chat instruction, but does not by itself guarantee persistent mode state, repository changes or cross-chat session storage. Durable state must be recorded in repository documents/checkpoints and reloaded on resume. A later Factory OS application may implement a persistent native control panel.

## 11. Progress Tracker integration

The Progress Tracker is a shared Factory OS capability, not a separate checklist. It is opened from the Continue/continuation menu using the **Progress Tracker** button or by invoking `/progress`. It shares the same authoritative records as Status, Tasks, Roadmap, Next, Continue and Resume.

The tracker follows the hierarchy Project → Goal → Milestone → Workstream/Workflow → Task → Evidence. It records status, priority, dependencies, blockers, approval requirements, acceptance criteria, evidence references, verification date and exact next action. Progress is derived from verified records; manual ticks cannot override evidence or acceptance requirements. Distinguish Planned, In Progress, Implemented, Tested, Verified and Accepted. Percentages may be shown only when their calculation basis is defined; otherwise use counts and status summaries. The button is navigation only and does not grant execution permission. The detailed design is in [Factory OS Progress Tracker Specification v1.0](../UNIFIED_SYSTEM/Factory_OS_Progress_Tracker_Specification_v1.0.md).

## 12. Status and progress vocabulary

Use consistent, evidence-based statuses:
- **Proposed:** suggested, not approved.
- **Approved:** explicitly authorised within a defined scope.
- **Planned:** scheduled, not started.
- **In Progress:** work has actually begun.
- **Awaiting Input:** blocked on a user decision or information.
- **Blocked:** a dependency or issue prevents progress.
- **Implemented:** change has been made, not necessarily tested.
- **Tested:** specified tests have actually run; results must be recorded.
- **Accepted:** agreed acceptance criteria have been met.
- **Suspended:** deliberately paused with a checkpoint.

Never use Completed, Tested or Accepted interchangeably.

## 12. Safety, authority and recovery

The following are not authorised merely by this control-system specification:
- Source-code implementation.
- Builds or arbitrary code execution.
- Downloads, installations or toolchain changes.
- Destructive or irreversible actions.
- Paid services or purchases.
- Protected Master Specification v1.0 modifications.
- Publication, release or distribution.
- Expanding the approved task scope.

The user's explicit GitHub permission for Factory OS documentation/repository work remains limited to that scope. It does not grant the above permissions.

Before a risky action, explain the change, affected assets, risks and recovery option. Preserve existing work and never silently discard changes.

## 13. Records and continuity

Use repository records as the durable source of truth. At each meaningful milestone and before a handover:
- Update the relevant task/decision/session record.
- Save a checkpoint containing verified facts, unfinished work and next action.
- Verify the saved record before claiming it is saved.
- Keep one clearly identified latest checkpoint and preserve history.
- Do not claim automatic chat-close saving or background execution where the platform does not provide it.

## 14. Extensibility

This is an initial v1.0 control-system design. New modes, commands, workflows, buttons and session types may be added as real needs arise. Additions must be documented with purpose, trigger, inputs, outputs, authority boundaries, failure behaviour and acceptance criteria. Avoid building a complex permanent application before the core workflow is proven useful.

## 15. Initial recommended operating defaults

- Default mode: **Continue**.
- Default project workflow: current approved milestone, not an unrelated task.
- Coding workflow: **Source Code Session**, explicitly activated and session-scoped.
- Decision format: options, trade-offs, recommendation and user choice.
- Session persistence: verified repository checkpoint and handover.
- Implementation: only after explicit approval of the specific scope.
- Control panel: commands plus buttons where available.

## 16. Open items for later refinement

These remain open for future design and are not silently decided:
- Final visual layout and navigation hierarchy for the eventual standalone Factory OS interface.
- Whether session records should be stored as separate files or consolidated session registers.
- Exact session ID format and checkpoint naming convention.
- Additional specialist modes and workflows.
- Which actions may later be safely automated within user-defined permissions.
- Native application-level persistent state and multi-session support.

---
**Document control:** Factory OS Control System Specification v1.0. This document defines the proposed ChatGPT-based control layer. It does not amend the protected Master Specification v1.0 or authorise software implementation.
