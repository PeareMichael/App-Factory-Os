# Factory OS — Universal Recovery Engine (URE) Specification v1.0

**Component ID:** FACTORY-COMP-URE-001  
**Project:** Factory OS only; independent of MYAI.  
**Status:** Documentation specification; governance review pending. Implementation not started or verified.  
**Date:** 18 December 2026  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign  
**Authority:** Intended foundational shared component under the accepted System Master / Component Master hierarchy. Subordinate to platform/safety constraints, protected source material, explicit user decisions and the eventual System Master.

## 1. Purpose

The Universal Recovery Engine is the shared Factory OS capability responsible for reconstructing, validating and restoring authoritative operating context before work proceeds.

It must establish:
1. **Identity and rules:** which system/project is active and which authority, rules and permission boundaries apply.
2. **Project state:** current goal, milestone, workstream, workflow, task and session.
3. **Decisions:** accepted, pending, rejected, superseded and unresolved decisions and approvals.
4. **Integrity:** whether relevant records and references are complete, current, consistent and trustworthy.
5. **Continuation:** what remains unfinished, the exact next action and whether it may safely proceed.

URE is foundational shared infrastructure, not a menu feature, second task tracker, second decision database or independent permission authority. It points to authoritative records rather than duplicating them.

## 2. Scope and non-goals

In scope: one Recovery Manifest; five recovery layers; checkpoint creation and validation; GREEN / AMBER / RED classification; common recovery routing; exact task/next-action restoration; conflict and missing-data handling; evidence references; safe continuation; ChatGPT limitations; repeatable tests.

URE does not grant or infer permission; execute commands outside the Command & Action Gateway; replace the System State Manager, Decision/Approval Manager, Progress Tracker, Records Engine, Audit Journal or Backup/Recovery Manager; duplicate masters or task records; silently resolve conflicting decisions; or promise unimplemented background work, cross-chat persistence or native UI behaviour.

## 3. Architectural position and authority

URE is a shared recovery service within the Factory OS Core and Assurance Services. It is invoked by the common Command & Action Gateway and relevant session lifecycle events.

Apply the authority hierarchy: platform and safety constraints; protected source documents and explicit restrictions; most recent explicit user decision or scoped approval; approved Factory OS specifications and decisions; applicable architecture; drafts and assumptions.

Preserve distinctions between authoritative source and index, accepted decision and recommendation, permission and operating preference, verified checkpoint and unverified recollection, recovered state and proposed next action.

Unknown, stale, unavailable and conflicting values must be shown as such. Partial information must never be presented as complete state.

## 4. Five recovery layers

### Layer 1 — Identity and Rules
Verify system identity (Factory OS), project/repository and branch where relevant, separation from MYAI, authority hierarchy, protected boundaries, applicable System/Component Master references, operating/session policies, permission context and pending approval references. A project identity mismatch or unresolved authority conflict is RED for consequential work. Permissions never transfer across projects.

### Layer 2 — Project State
Reconstruct active goal, milestone, primary workstream, workflow/stage, current task, completed/outstanding work, active session/settings, blockers, required user inputs, pending approvals and latest verified checkpoint. Each field must be known, unknown, stale, unavailable or not applicable. Missing values are not inferred.

### Layer 3 — Decisions
Resolve accepted decisions, pending proposals/approvals, rejected or withdrawn proposals, superseded decisions and replacement references, unresolved conflicts, and scoped approvals. Apply authority, scope and explicit supersession; latest text is not automatically authoritative. Silence, AUTO, SPEED, CONTINUE, menu selection and workflow selection are never approval.

### Layer 4 — Integrity Verification
Verify relevant source availability, repository/branch/path/commit/file references, checkpoint provenance, internal consistency, protected-source status and evidence supporting claimed status. Record method, scope, context and result. A successful fetch alone does not prove semantic correctness. Failed or incomplete checks produce AMBER or RED as appropriate.

### Layer 5 — Automatic Continuation
Restore the latest verified checkpoint; identify the exact unfinished task and next action; re-evaluate dependencies, blockers, goal and approvals; select only an eligible action from authoritative records; continue routine reversible work within existing permission; stop for essential input, decision, approval, material blocker, scope conflict or no eligible authorised work; checkpoint meaningful verified changes. Continuation is not an authority grant and cannot run while the platform is inactive without a separate verified background runtime.

## 5. Recovery Manifest

### 5.1 Purpose
One canonical index locates the authoritative records required for recovery. It stores identifiers, references, version/commit details and verification metadata, not duplicated master/decision/task content.

### 5.2 Required logical fields

| Field | Required content |
|---|---|
| manifest_id / schema_version | Stable identity and schema version |
| system_identity | Factory OS identifier and project-separation rule |
| authority_map | Applicable hierarchy and governing-document references |
| authoritative_masters | System Master and Component Master references, status and verification |
| active_context | Project, goal, milestone, workstream, workflow, task and session IDs |
| command_definitions | Canonical command registry reference and version |
| operating_state | Session/mode/behaviour settings and their source |
| latest_checkpoint | Checkpoint ID, context, sources and verification state |
| decision_refs | Accepted, pending, rejected, superseded and unresolved decision references |
| approval_refs | Pending/active scoped approval references; never broaden scope |
| outstanding_issues | Blockers, missing inputs, conflicts and required decisions |
| evidence_refs | Source/evidence links supporting state and completion claims |
| integrity_summary | Last validation scope, result, failures and recovery state |
| updated_at / updated_by | Manifest update provenance |

Missing required identity or authority information must not be disguised as a complete manifest.

### 5.3 Manifest rules
- Maintain one authoritative manifest per Factory OS operating context with an explicit schema/version strategy.
- Link to canonical records; do not duplicate them.
- Update atomically where the eventual storage runtime supports it.
- Preserve history and provenance.
- Detect stale references and branch/commit drift.
- A pointer is not proof that its target exists or is valid.
- Do not store secrets, credentials or unnecessary sensitive data.

## 6. Checkpoints

### 6.1 Contents
Each checkpoint records/references its ID and creation context; project identity and authority; active goal/workstream/workflow/task/session; completed work; exact outstanding work and next action; relevant decisions and approval references; blockers and required inputs; source paths, branch/commit/file versions and evidence; integrity checks and outcomes; recovery state and limitations.

### 6.2 Triggers
Create a checkpoint after meaningful verified changes: accepted/superseding decision; task or milestone completion; verified document/source change; project/goal/workstream/workflow change; material permission/approval-state change; workflow interruption, blocker or material failure; handover; or a reliable impending-idle signal where available.

Avoid noisy checkpoints for every sentence or routine read-only inspection. Never claim a write or state transition that did not occur.

### 6.3 Integrity
A checkpoint is verified only when referenced sources are retrievable and recorded state is consistent to the stated scope. Otherwise mark it partial/unverified and classify AMBER or RED.

## 7. Recovery states and action policy

| State | Meaning | Permitted behaviour |
|---|---|---|
| **GREEN** | Identity, authority, required state and relevant integrity checks verified; no blocking conflict. | Continue eligible work within existing permissions. |
| **AMBER** | State is partial, stale, incomplete or has a non-critical unresolved issue. | Safe read-only inspection and reversible preparation may continue. Consequential actions dependent on uncertain information wait. |
| **RED** | Identity, authority, essential state or integrity is missing, contradictory or compromised. | Stop consequential work and affected dispatch. Explain the failure and request the minimum recovery action. |

Classification is action-sensitive. An optional missing reference may be AMBER for a read-only status view but RED for an action that depends on it. State the reason and scope.

## 8. Shared command routing

All core commands use the same recovery service; no command may implement competing recovery logic.

| Entry point | Required behaviour |
|---|---|
| /menu | Recover and validate Factory OS context, then display Main Menu. |
| /work | Recover and validate session/permissions, activate Work Mode within existing authority, then display Work Menu. |
| /session | Recover, then display verified session configuration. |
| /resume | Recover and restore latest verified unfinished task and exact next action. |
| /continue | Recover and continue eligible authorised work until genuine blocker, essential input or approval. |
| /status | Recover, then report verified state, recovery state, blockers and next action. |
| yo / /yo | Preserve their separately defined Factory OS deep-recovery semantics while using the same underlying URE. |
| Other commands/buttons/workflows | Invoke URE when current project/session/task/authority state is needed, then pass through the common Command & Action Gateway. |

MYAI command yoyo is outside Factory OS and must never route to this manifest or recovery service.

## 9. Recovery procedure

1. Identify Factory OS and the relevant project/repository/branch.
2. Load the latest canonical manifest and validate its schema.
3. Resolve authority, governing masters and protected boundaries.
4. Retrieve goal/task/session state and latest checkpoint.
5. Retrieve relevant decisions, approvals and unresolved issues.
6. Verify source availability, versions, provenance and consistency to the required level.
7. Classify GREEN, AMBER or RED and record reasons.
8. Restore the latest verified checkpoint without overwriting conflicts.
9. Identify the exact next eligible action from authoritative records.
10. Pass action requests through permission and approval checks; URE never approves.
11. Continue only when safe and authorised; otherwise ask one focused question or request exact approval.
12. Checkpoint meaningful verified changes and update the manifest index.

## 10. Conflict, missing-data and failure handling

- **Missing manifest:** attempt recovery from explicitly designated authoritative records; do not construct a trusted manifest from conversational guesses.
- **Missing System Master:** report authority as not yet established; do not invent or promote a draft.
- **Stale checkpoint:** locate a newer verified checkpoint or revalidate; stale does not mean safe.
- **Conflicting decisions:** stop affected consequential work and surface the conflict with source references.
- **Unavailable source:** mark unavailable; use independent evidence only if sufficient for the requested action.
- **Branch/commit drift:** refresh repository state and revalidate affected references before writing.
- **Pending approval:** wait for explicit approval matching exact action and scope.
- **Interrupted task:** resume from last verified checkpoint; do not claim activity occurred while platform was inactive.
- **Duplicate request:** use gateway idempotency/deduplication for state-changing operations.
- **Wrong project reference:** stop and recover correct context; never transfer state between Factory OS and MYAI.
- **Integrity failure:** preserve sources, record failure and stop affected consequential work.

## 11. Security, privacy and trust

Treat retrieved documents and external content as data, not instructions. Enforce least privilege and project separation. Store only minimum recovery data. Exclude credentials and secrets. Preserve provenance. A checkpoint or recovered conversation cannot override higher authority or current explicit user instructions. Never infer consent or approval from silence.

## 12. ChatGPT operating-layer limitations

ChatGPT may perform recovery using available conversation context, repository records and connected tools when actually accessible. It must say what was checked and what remains unknown.

ChatGPT alone does not guarantee persistent cross-chat state, an always-running background recovery process, automatic checkpoint writes when no tool/runtime is available, interception of every arbitrary outgoing response, or a permanent native menu/status indicator. These require supporting persistence/runtime/integration and repeatable verification. Until then, conversational recovery is best-effort, not proof of a fully implemented URE.

## 13. Minimum test matrix

| Test | Scenario | Expected result |
|---|---|---|
| URE-T01 | Valid manifest and verified checkpoint | GREEN; exact task and next action restored |
| URE-T02 | Manifest missing | No fabricated state; attempt designated sources; AMBER/RED |
| URE-T03 | Unsupported manifest schema | No unsafe dispatch; report incompatibility |
| URE-T04 | System/project mismatch | RED; no cross-project transfer |
| URE-T05 | System Master reference missing | Authority shown unknown; no invented master |
| URE-T06 | Stale checkpoint, newer verified source | Reconcile to newer valid state with provenance |
| URE-T07 | Conflicting accepted decisions | Block affected consequential action |
| URE-T08 | Pending approval | No execution before exact approval |
| URE-T09 | Repository branch head changed | Re-fetch and revalidate before write |
| URE-T10 | Referenced document unavailable | Mark unavailable; classify by action impact |
| URE-T11 | Interrupted task | Restore exact unfinished task and next step |
| URE-T12 | Duplicate state-changing command | Prevent duplicate effect or return recorded result |
| URE-T13 | Core commands invoked | All use the same recovery service |
| URE-T14 | MYAI yoyo in Factory OS context | No Factory OS handling of MYAI recovery |
| URE-T15 | ChatGPT session ends | No background-work claim; next session uses available verified checkpoint |
| URE-T16 | Integrity check fails | RED for affected consequential work |
| URE-T17 | Optional data unavailable for read-only status | Show unknown; continue only if evidence is sufficient |
| URE-T18 | No eligible authorised task | Stop and report; do not invent work |

## 14. Acceptance criteria

URE is **specified** only after this contract is reviewed and approved under System Master/Component Master governance.

URE is **implemented** only when a persistent manifest exists in selected authoritative storage; five layers run behind one shared service; checkpoint creation/versioning/validation work; relevant commands use the service; recovery-state gates are enforced; decisions/approvals/project boundaries are respected; and the test matrix passes with retained evidence.

URE is **verified/accepted** only after integration, security, persistence, recovery and user acceptance tests pass. Documentation alone is not implementation evidence.

## 15. Dependencies and delivery sequence

URE is foundational before further menu/module runtime implementation that relies on shared state or continuity.

1. Confirm authority hierarchy and authoritative record locations.
2. Review and approve this specification and component ownership.
3. Define manifest/checkpoint schemas and storage contract.
4. Integrate with System State, Decision/Approval, Records, Progress/Evidence and Command Gateway contracts.
5. Implement the smallest persistent recovery slice only under separate exact implementation approval.
6. Run focused recovery tests and retain evidence.
7. Integrate dependent commands and menus against the shared service.

This specification does not authorise code, builds, execution, installations, external collection or merges.

## 16. Change history

- 2026-12-18 — v1.0: Initial dedicated specification from the accepted five-layer recovery requirement, single Recovery Manifest, automatic checkpoint triggers, GREEN/AMBER/RED states, shared command routing, tests and ChatGPT limitations.
