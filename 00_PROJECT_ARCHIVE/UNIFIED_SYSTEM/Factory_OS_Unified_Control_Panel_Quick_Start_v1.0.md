# Factory OS — Unified Control Panel Quick Start v1.0

**Companion to:** [Factory OS — Unified Operating System Specification v1.0](../UNIFIED_SYSTEM/Factory_OS_Unified_Operating_System_Specification_v1.0.md)  
**Project:** Factory OS only; separate from MYAI  
**Status:** Ready-to-use ChatGPT operating reference  
**Date:** 18 December 2026

## 1. Start here

Use `/menu` to display the unified conversational control panel.

Default operating setup:
- Behaviour: Proactive, Practical and Critically Minded.
- Profile: Normal.
- Mode: Continue.
- Autonomy: Level 1 for routine work; Level 2 only for explicitly approved scope.
- Workstream: WS-00 Governance and Unified Control during system setup; otherwise the verified active workstream.
- Workflow: Resume from the latest verified checkpoint when continuing prior work.

## 2. The four control families

| Family | What it controls |
|---|---|
| Behaviours | How ChatGPT approaches and communicates work. |
| Commands | Which named operation to invoke. |
| Workstreams | Which Factory OS area is active. |
| Workflows | The ordered process used to complete a task. |

Profiles, working modes and sessions support these four families. They are not substitutes for them.

## 3. Everyday commands

| Command | Use |
|---|---|
| `/menu` | Open the control panel. |
| `/status` | Show verified current state. |
| `/continue` | Continue authorised work until a blocker or approval gate. |\n| `/full-auto on` | Request Full AUTO for the active goal/session. |\n| `/full-auto off` | Request safe Full AUTO deactivation. |\n| `/full-auto status` | Show actual Full AUTO state and current work position. |
| `/next` | Do the next already-authorised task. |
| `/resume` | Restore the latest verified checkpoint. |
| `/tasks` | Show outstanding tasks. |
| `/progress` | Open the evidence-backed Progress Tracker. |
| `/plan` | Plan a task or milestone. |
| `/roadmap` | Review milestones and dependencies. |
| `/review` | Review without assuming edit permission. |
| `/checkpoint` | Record and verify progress. |
| `/handover` | Prepare a continuity handover. |
| `/hold` | Pause and preserve the current position. |

## 3.1 Continue/continuation menu

The Continue menu includes a dedicated **Progress Tracker** button alongside Continue. Select it to open the active project's tracker without changing the current task or session. The same view is available with `/progress`. Progress is based on verified records and evidence; the button does not grant permission to execute restricted work.

## 4. Behaviours and profiles

- `/behaviour` — show current behaviour and profile.
- `/recommend` — get the strongest practical recommendation.
- `/challenge` — critically test an idea or plan.
- `/explain` — explain the current task or concept.
- `/autonomy` — show the applicable permission level.
- `/brief` / `/detailed` — change session communication depth.

Profiles: Normal, Developer, Architect, Researcher, Auditor and Teacher.

## 5. Workstreams

- WS-00 Governance and Unified Control.
- WS-01 Product and Requirements.
- WS-02 Architecture and Technical Design.
- WS-03 Android App Builder / Goal 0.
- WS-04 Build Environment and Toolchain Research.
- WS-05 Quality, Testing and Acceptance.
- WS-06 Documentation and Project Records.
- WS-07 Future Development OS Expansion (deferred).

Workstream priorities and approval status must be checked against the authoritative roadmap. The full register is in the Unified Operating System Specification.

## 6. Workflows

- WF-01 Resume from checkpoint.
- WF-02 New task intake and scope.
- WF-03 Requirements capture and review.
- WF-04 Architecture and design review.
- WF-05 Specification-package audit.
- WF-06 Source Code Session.
- WF-07 Build-readiness review.
- WF-08 Controlled implementation cycle.
- WF-09 Build execution and APK verification.
- WF-10 Test and verification.
- WF-11 Release readiness.
- WF-12 Checkpoint and handover.
- WF-13 Progress tracking.

The full workflow stages, gates and completion criteria are in the Unified Operating System Specification.

## 7. Source Code Session

Use `/code-start` to start the dedicated, session-scoped coding workflow.

Sequence:
1. Inspect repository, branch, commit and working-tree state.
2. Establish a verified baseline and preserve existing changes.
3. Define scope, files, dependencies, risks and acceptance criteria.
4. Obtain explicit implementation approval.
5. Make only the approved changes.
6. Review the full diff.
7. Run only separately authorised tests/builds.
8. Record evidence and hand over.

Use `/code-inspect`, `/code-plan`, `/code-review`, `/code-test`, `/code-checkpoint`, `/code-suspend`, `/code-restore` and `/code-end` as needed.

## 8. Approval reminder

Selecting a behaviour, profile, mode, workstream, workflow or command does not grant permission.

Explicit approval remains required for source-code edits, builds, execution, Termux, downloads, installations, toolchain changes, destructive actions, paid services, release/distribution and protected-document changes. GitHub documentation-write permission is not source-code implementation permission.

## 9. Current readiness boundary

The unified ChatGPT operating design is saved and available as the working reference. This does not mean a permanent Android control panel, native application, background service or software implementation exists.

The protected Master Specification v1.0 and Technical Architecture Addendum still need to be located and verified before the complete specification-package audit can be closed.

---
**End of Quick Start v1.0**


## 3.2 Full AUTO

**FULL AUTO** is a distinct ON/OFF control in the Dedicated Work Menu. When ON, it manages the route from the user's goal through planning, ordinary decisions, authorised task execution, monitoring, safe recovery and verification. It is separate from CONTINUE, AUTO and SPEED.

FULL AUTO does not grant permission. It must stop at approval gates, missing information, material scope changes and unsafe or restricted operations. Its detailed controller and acceptance contract is in [Factory OS Full AUTO Controller Specification v1.0](Factory_OS_Full_Auto_Controller_Specification_v1.0.md).

The repository currently contains the specification only; the persistent toggle and autonomous runtime are not yet implemented.


## 3.3 CONTINUE-first controls and clickable answers

At the end of a Factory OS work cycle, when authorised work remains, show a visible clickable **CONTINUE** control that resumes the current work. Do not merely mention the command in text. Show **SPEED** separately whenever CONTINUE is shown. Add contextual controls such as **Progress Tracker** and **STATUS** where useful.

When a question, decision or approval is genuinely needed, provide relevant clickable answer buttons wherever supported, as well as accepting typed answers. Buttons must invoke the same canonical operations and permission checks as typed commands. Do not offer CONTINUE as executable when work is blocked, awaiting approval or complete; show the actual state and the relevant response controls instead.

A button never grants permission or bypasses an approval gate. In ChatGPT, use supported clickable controls without implying that a permanent native menu or background process exists.


## 3.4 RECOMMEND control

Show a clickable **RECOMMEND** button with the Factory OS work controls when a recommendation would help. It invokes `/recommend` and returns the strongest practical recommendation for the current task or decision, with a concise reason and relevant trade-offs or approval boundary. It is advisory only and never grants permission or performs a gated action. Keep CONTINUE primary and SPEED separate; RECOMMEND is an additional contextual control.


## 3.5 Named recommended-action button

After giving a recommendation, show a green clickable button labelled with the **recommended action itself** (for example, **Continue specification audit**), not a generic **RECOMMEND** label. One tap must start that recommended action in the current Factory OS context, subject to the normal command routing and approval checks. If approval is required, the button must present/request that approval instead of executing. Keep the generic RECOMMEND control separate as the way to ask for advice again. Use the same green primary-action style as the other Factory OS controls.


## 3.6 AUTO-SELECT RECOMMENDED ACTION setting

**Dedicated Work Menu setting — default ON.**

- **ON:** Run a continuous recommendation loop. After each completed action, automatically activate the next single, clear, recommended action when it is already authorised, in scope, routine, reversible and low risk. Review the actual result, then repeat. Do not wait for a CONTINUE tap between eligible steps.
- Keep going until the task is complete, a genuine blocker occurs, essential information or a user decision is needed, the next action is materially ambiguous, or an approval/safety boundary is reached.
- **OFF:** Show the named green recommended-action button and wait for the user's tap at each step.
- Never auto-activate actions requiring approval, scope changes, protected-document changes, source-code writes, builds/commands, downloads/installs, permission changes, spending, publication/releases, or destructive/irreversible operations. Stop and present the exact approval request or user choice.
- Check the result of every action before recommending or starting the next one. Do not assume success or skip verification.
- This setting never grants authority or bypasses Factory OS rules. Show its ON/OFF state in the Work Menu.
- Persistence across sessions remains unverified until durable software storage is implemented and tested. In the ChatGPT operating layer, honour ON while this context is available.



## 3.3 Current Work Mode startup order

On /work, complete the established hidden context/integrity checks, then follow: **CONTINUE** (keep SPEED alongside it) → **SPEED** (non-toggle fastest-safe-route action) → **STATUS** → **PROGRESS TRACKER**. Then show **AUTO SPEED** and **FULL AUTO** as separate ON/OFF controls with truthful states. Do not perform a separate AUTO startup activation step or silently enable either toggle. SPEED is an action; AUTO SPEED is the ON/OFF preference. Unverified states must be labelled NOT VERIFIED/UNAVAILABLE. All existing approval gates remain unchanged.


## 3.7 Dedicated Work Mode SPEED rule — current approved presentation

In Dedicated Work Mode, SPEED is an always-applied rule: use the fastest practical route that preserves quality, safety, accuracy, verification and approval requirements. Do not show a separate SPEED button or perform a separate SPEED startup action in this mode.

The current /work startup sequence is **CONTINUE → STATUS → PROGRESS TRACKER**. Then display AUTO SPEED and FULL AUTO as independent ON/OFF controls with truthful authoritative states; do not enable either automatically. CONTINUE keeps eligible work moving under the SPEED rule until essential input, approval or a genuine blocker is required.

This is a Work Mode-only exception. Other Factory OS menus retain their separately approved SPEED controls and global paired-button rule. Existing primary Work Mode action buttons and approval gates are unchanged.

