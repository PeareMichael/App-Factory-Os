# Unified Fast-and-Safe Development Standard v1.0

**Date:** 2026-12-28  
**Category:** ACCEPTED OPERATING POLICY / DEVELOPMENT GOVERNANCE  
**Status:** ACCEPTED — user-confirmed operating standard  
**Scope:** Shared working method for the user's software projects and substantial development tasks, including SYNTAX, Factory OS and Forge OS.  
**Authority:** Supplements project-specific development rules and plans. It does not merge project repositories, transfer project ownership, or override stricter project-specific safeguards, approval gates, protected-document rules or security requirements.

## 1. Purpose

Establish one consistent development method that maximises practical delivery speed while protecting correctness, security, user data, project continuity and release integrity.

The standard is:

**Finish. Verify. Deliver.**

The objective is completed, accepted work—not activity, optimistic percentages or code that merely exists.

## 2. Policy precedence

Apply requirements in this order:

1. Applicable law, platform constraints and security requirements.
2. The active project's explicit approval boundaries, protected resources and accepted specifications.
3. This shared Fast-and-Safe Development Standard.
4. Routine implementation preferences and optimisation choices.

Where rules conflict, follow the stricter safety or approval requirement. This shared policy does not grant new repository, device, account, signing, publishing, deployment, spending or execution permissions.

Project independence remains mandatory. Shared working practices do not permit mixing repositories, credentials, plans, state or records between projects.

## 3. Start-of-work resolution

Before changing anything:

1. Identify the active project and exact objective.
2. Read its authoritative master plan, current milestone, accepted requirements and relevant project-specific rules.
3. Verify the current repository, branch, commit and working-tree state where applicable.
4. Locate the latest trustworthy checkpoint and read back its referenced evidence.
5. Identify completed work, remaining acceptance criteria, dependencies, blockers and pending approvals.
6. Establish a baseline so existing user work and working behaviour are preserved.

Do not rely on conversational recollection where authoritative project records can be checked. Do not repeat already verified work without a reason.

## 4. Fast execution policy

- Choose the shortest practical route that satisfies the full acceptance criteria.
- Make routine, reversible technical, sequencing and implementation decisions autonomously when they are within the authorised scope.
- Prefer small, coherent, reviewable changes over broad rewrites.
- Reuse sound existing components and tests; avoid duplicate systems and duplicate work.
- Work on independent eligible tasks in parallel only when dependencies, shared files and tool capabilities make that safe. Serialize conflicting writes and dependent operations.
- Keep scope frozen. Do not add features, redesign interfaces or change architecture without approval.
- Prioritise critical-path blockers and high-impact defects over cosmetic or low-value improvements.
- Avoid repeated unchanged checks, unnecessary narration and routine progress interruptions.
- Never claim background execution or ongoing work when the platform does not provide it.

Speed must come from reducing waste, not skipping safeguards.

## 5. Quality and safety policy

- Preserve established contracts, compatibility, user data and existing working functionality.
- Validate inputs and outputs at system boundaries.
- Apply least privilege and protect credentials, signing keys, tokens, private data and production resources.
- Consider failure handling, cancellation, cleanup, recovery and resource limits where relevant.
- Prefer reversible changes and preserve a recovery path before risky transitions.
- Review diffs and unexpected side effects before integration.
- Do not bypass failing tests, weaken security checks, suppress material warnings or relabel failures as success.
- Avoid unnecessary dependencies and infrastructure.
- Do not ask the user to run technical commands or device procedures they cannot perform; use available authorised tooling or clearly report the limitation.

## 6. Verification ladder

Select checks according to the change and its risk. Distinguish these gates explicitly:

1. **Inspection:** requirements, architecture, source and change review.
2. **Focused tests:** tests for the changed component and expected failure paths.
3. **Regression tests:** affected existing behaviour and broader suite as appropriate.
4. **Integration:** compatibility across components, contracts and branches.
5. **Build/package verification:** actual produced artifact, configuration, provenance and integrity.
6. **Runtime acceptance:** actual execution in the intended environment.
7. **Device/platform acceptance:** real target-device or platform evidence where required.
8. **Signing and release:** authorised signing, publication and release evidence.
9. **Deployment/update acceptance:** actual delivery, installation/update and post-delivery behaviour.

Passing an earlier gate never implies that a later gate passed. Source tests do not prove device behaviour; a prepared workflow does not prove a signed build; a signed build does not prove publication; publication does not prove successful installation or operation.

## 7. Completion and evidence rules

A task or milestone is complete only when its defined acceptance criteria have been satisfied and the required evidence is available.

Record, where applicable:
- exact repository, branch and commit;
- files or components changed;
- decision and rationale;
- test names, workflow run IDs/URLs and actual outcomes;
- artifact identity, checksum and signing evidence where authorised;
- runtime/device/release evidence where required;
- known limitations, failed checks and unresolved risks;
- approvals, blockers, checkpoint and exact next action.

Use accurate status labels: Proposed, Approved, Planned, In Progress, Implemented, Tested, Integrated, Accepted, Released or Blocked. Do not use one status as a substitute for another. Estimates must be labelled as estimates. Do not invent a single overall completion percentage without an agreed weighting model.

## 8. Approval and stop boundaries

Proceed autonomously with routine, reversible work already within the active project's authorised scope.

Stop at the relevant boundary before:
- an action requiring explicit user approval;
- changing protected specifications or accepted scope;
- merging, force-pushing or altering protected branches where approval is required;
- accessing or changing credentials, signing secrets or security-sensitive permissions;
- running synthetic or otherwise separately gated execution tests;
- installing on a user's device or accessing a device/account beyond granted authority;
- spending money or accepting paid commitments;
- publishing, releasing, deploying or making an external irreversible change;
- destructive data, repository or environment operations;
- a genuine blocker or essential missing decision.

Prepare everything safely up to the boundary, explain the exact action and consequence, and request only the necessary approval. Silence, AUTO, SPEED, DEVELOPMENT, a menu selection or a button press is never approval.

## 9. Checkpoints, recovery and records

At meaningful milestones, before risky transitions and when pausing:

1. Save a checkpoint in the authoritative project record where permitted.
2. Record verified completed work and evidence references.
3. Record unfinished work, blockers, approvals and uncertainties.
4. State the exact next eligible action.
5. Read the saved record back to verify it.

Recovery must use the latest trustworthy checkpoint and verify current files, branches, commits and external effects before replaying an interrupted action. Never repeat a potentially non-idempotent operation until it is known whether its prior effects occurred.

Do not claim a save, commit, test, release or recovery succeeded until it has been read back or otherwise verified.

## 10. Communication standard

- Keep routine work low-interruption.
- Do not provide unsolicited interim reports when uninterrupted execution is requested.
- Ask only for essential missing information, required approval or a genuine decision.
- Surface material risks, failures, blockers and limitations promptly.
- At completion, provide a concise evidence-based report: what was completed, what passed, exact evidence, what remains and the next action.
- When paused, preserve a clear resume path to the same active milestone.

## 11. Development control panel

The existing **DEVELOPMENT** control remains the primary start/resume action. It must resume the same active milestone from the latest verified checkpoint; it does not grant additional permissions.

The following contextual controls are accepted as the proposed shared development control set:

| Control | Responsibility |
|---|---|
| **DEVELOPMENT** | Start or resume the active authorised milestone. |
| **QUALITY CHECK** | Audit acceptance criteria, source changes, security, reliability, tests and evidence; fix safe in-scope defects. |
| **OPTIMISE** | Identify and implement safe in-scope improvements to speed, reliability, maintainability and resource use without expanding scope. |
| **COMPLETION REPORT** | Present verified milestone state, evidence, acceptance gates, limitations and next actions. |
| **RECOVER** | Reconcile authoritative records and restore the latest trustworthy checkpoint safely. |

### 11.1 Control contracts

- Every control must perform exactly the action its label describes.
- Controls and typed commands must resolve through the same canonical operation and policy checks.
- QUALITY CHECK may inspect freely within read permissions; changes it proposes or performs remain subject to the project's existing implementation approval rules.
- OPTIMISE cannot silently expand scope or weaken verification/security.
- COMPLETION REPORT is evidence-derived and read-only unless a separate record update is explicitly authorised.
- RECOVER must verify state before replaying operations and must not bypass approvals.
- If a control is unavailable or not implemented, show it as unavailable/planned rather than implying that it executed.
- Buttons are navigation/action requests, not approval grants.

### 11.2 Existing menu and command

The canonical Factory OS Main Menu command remains **`/menu`**. It opens the Factory OS Main Menu; it is not a new command for the development control panel. The development controls belong in the relevant contextual Work/Development menu or panel, subject to the existing approved layout.

The existing Factory OS Work Menu master theme and its approved three-button layout must not be replaced or restyled by this standard. The new development controls should be added as a contextual development panel or submenu, preserving existing controls and layout.

## 12. Implementation status and limits

This document records the accepted operating policy and proposed control contracts. It does not claim that the five controls have been implemented in a product runtime, that the menu has changed, or that a persistent cross-project UI exists.

Runtime implementation must be planned and approved within each project's own roadmap, repository and approval process. The same shared policy may be referenced by other projects, but project-specific records remain authoritative for their own scope, status and permissions.

## 13. Change history

- **2026-12-28 — v1.0:** User accepted a unified fast-and-safe development approach across projects. Consolidated execution, verification, safety, approval, checkpoint, evidence and communication rules. Preserved the existing DEVELOPMENT resume control and documented the five contextual development controls. Confirmed `/menu` as the existing Factory OS Main Menu command.
