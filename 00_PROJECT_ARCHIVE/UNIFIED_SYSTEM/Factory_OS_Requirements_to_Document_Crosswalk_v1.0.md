# Factory OS — Requirements-to-Document Crosswalk v1.0

**Project:** Factory OS only; independent of MYAI.  
**Status:** Reconciled working crosswalk; documentation status only, not evidence that runtime requirements are implemented.  
**Date:** 18 December 2026  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign  
**Purpose:** Map major Factory OS requirements to their authoritative or intended document homes, show lifecycle/verification status, and expose conflicts without creating duplicate masters. This revision reflects the current Factory OS-first objective, the reconstructed Master Specification working baseline, the existing URE specification, Work Mode/FULL AUTO requirements, and the unresolved architecture lineage.

## 1. Mapping rules

1. One requirement has one authoritative home; other documents reference it.
2. The System Master is intended to govern system-wide requirements, but its consolidation is not complete.
3. Component Masters govern substantial permanent components and are subordinate to the System Master.
4. Existing specifications, proposals and amendments remain preserved until controlled reconciliation.
5. A document's existence or detailed design does not prove implementation.
6. The protected original Master Specification v1.0 was not located in the inspected repository or accessible Library sources. A separate reconstructed current-baseline document now exists at `00_PROJECT_ARCHIVE/MASTER/Factory_OS_Master_Specification_v1.0_RECONSTRUCTED.md`; it is not the original and is not to be represented as its recovery or replacement. Use it as a working reconciliation baseline only, pending formal acceptance and any later recovery of the protected original.
7. The current controlling delivery direction is established by Roadmap §§35.26–35.27: complete and verify the minimum running Factory OS foundation, then deliver the First Website Capability. Earlier Objective 005 Android App Builder sequencing is preserved as historical decision context and is superseded where it identifies Android App Builder as the next product or active critical path. Android App Builder remains paused/deferred. MYAI remains separate.
8. Preserve the protected original unchanged if located. Keep the reconstructed baseline distinct; do not promote it to protected-original status.

## 2. Requirement-to-document crosswalk

| Requirement area | Primary / intended authoritative home | Supporting sources | Current status and finding |
|---|---|---|---|
| Factory OS identity, scope and governance | System Master (to be consolidated) | Roadmap Sections 1–2; Master Technical Architecture v1.1 Sections 1–2; Unified OS Specification v1.1 | Direction accepted; System Master not yet consolidated. Factory OS remains separate from MYAI. |
| System architecture and service boundaries | Master Technical Architecture working baseline | Unified OS Specification v1.1; Technical Architecture Addendum reference | Detailed logical architecture exists across v1.0, v1.1 and the v2.0 Integrated Operating Architecture addendum. The v1.1 filename/internal title metadata conflict remains; lineage and authority are unresolved. |
| System Master / Component Master hierarchy | System Master | Specification Index Section 8; Goal 3 | FACTORY-DEC-MASTER-005 accepted; inventory and consolidation outstanding. |
| Universal Recovery Engine | URE Component Specification v1.0 | Architecture Sections 5, 16–18; Roadmap; Goal 3 | Dedicated v1.0 specification exists in `UNIFIED_SYSTEM`. Governance review/approval, implementation, persistence and runtime tests remain outstanding. |
| Recovery Manifest, checkpoints and integrity | Universal Recovery Engine Specification v1.0 | System State, Decision/Approval, Records, Progress/Evidence, Command Gateway and master/document interfaces | Five layers, one manifest index, meaningful-change checkpoints and GREEN/AMBER/RED states are specified. Manifest is an index to authoritative records, not a duplicate state database; no persistent runtime is verified. |
| Command registry and routing | Future Command System Component Specification | Command System Minimum Operational Map v1.0; Architecture Section 6; Control Panel Integration | Existing command map is a recommendation awaiting acceptance. No executable registry/dispatcher verified. |
| Permissions and approvals | System Master global policy; dedicated component spec if justified | Architecture Section 7; Control Panel Integration; Roadmap | Architecture/boundaries detailed; runtime enforcement not verified. Approval must be explicit and exact-scope. |
| Main Menu, Work Menu and visual controls | Button Layout & Control Panel Component Master v1.0 | Control Panel Integration v1.0; Unified OS Specification v1.1; Quick Start | Approved design baseline; persistent runtime and interaction tests not verified. |
| Work Mode | Dedicated Work Mode Specification v1.0 | FULL AUTO Controller; Behaviour Specification; Control Panel Integration; Button Layout & Control Panel Component Master | Accepted requirement/design; runtime activation, startup recovery, continuous loop, persistence and tests are not verified. Work Mode is a permanent Factory OS feature activated per session. |
| FULL AUTO | FULL AUTO Controller Specification v1.0 | Dedicated Work Mode Specification; Behaviour Specification; Control Panel Component Master | User-authorised design and orchestration contract; no executable controller or persistent toggle verified. FULL AUTO, AUTO, SPEED and CONTINUE are independent controls/modes; none grants permissions. |
| Session configuration and operating policies | Button Layout & Control Panel Component Master; System Master for global rules | Work Mode Specification; Roadmap | Approved design; settings persistence needs runtime evidence. |
| Goal, task and workstream management | System Master governance; Progress Tracker/relevant component specs for records/views | Goal 3; Roadmap; Architecture domain services | Requirements spread across accepted sources; integrated authoritative record model not yet verified. |
| Progress tracking and evidence | Progress Tracker Specification v1.0 | Architecture; Roadmap; Unified OS Specification | Approved design/contract; persistent tracker and evidence ingestion not verified. |
| Decisions and change history | System Master / Decision component if warranted | Specification Index; Roadmap; Architecture knowledge/decision services | Decision authority rules exist across sources; canonical decision-record location/lifecycle need consolidation. |
| Documents and document register | Specification Index and Document Register v1.0 | System Master; Goal 3; Roadmap | Register exists but has historical contradictions and lacked a crosswalk; this package adds the crosswalk and URE references. |
| Data collection and provenance | Goal 3 Workstream B; future Records/Data Collection component if warranted | Architecture persistence/evidence services; Roadmap | Accepted goal, planned/not started. Covers source registration, collection, validation, provenance, storage, refresh and audit. |
| Verification, testing and acceptance | System Master global lifecycle; Verification/Assurance component spec if warranted | Architecture Assurance services; Roadmap; URE test matrix | Requirements exist; overall system acceptance evidence not achieved. |
| Mandatory pre-send validation / buttons | System Master global interaction rule; Button Component Master for UI | Specification Index Section 11; Unified OS Specification; platform constraints | Accepted specification requirement. ChatGPT cannot intercept/block every arbitrary response at platform level; runtime enforcement not verified. |
| ChatGPT persistence and background-work limits | System Master; URE and Work Mode specs | Architecture Sections 17–18; Roadmap | Do not claim persistent cross-chat state, background execution or native persistent UI unless implemented and verified. |
| Android App Builder | Future downstream Component Master/specification | Legacy Goal 0 rules; older roadmap/architecture passages | Downstream only after Factory OS operating environment is complete and accepted. Older App Builder-first priorities are superseded by current Roadmap. |
| AI Build Brain | Goal 2 component/goal documentation | Roadmap Phase D; Goal 2 | Deferred; not part of current operating-environment completion sequence. |
| MYAI project separation | System Master global rule (consolidation outstanding) | Reconstructed Master Specification; Roadmap; architecture sources | Explicit requirement. MYAI identity, recovery, data and records remain separate from Factory OS. |

## 3. Current document authority map

### 3.1 System-wide / governing records
- **Current Roadmap and Open Work Register v1.0:** controls current objective, delivery sequence, priorities, open work and approval boundaries. Roadmap §§35.26–35.27 establish the current sequence: complete and verify the minimum running Factory OS foundation, then deliver the First Website Capability. Earlier Objective 005 Android App Builder-first sequencing is historical and superseded where it identifies Android App Builder as the next product or active critical path; Android App Builder remains paused/deferred.
- **Protected original Master Specification v1.0:** referenced as protected and must remain unchanged, but has not been positively located in the inspected repository or accessible prior-file search.
- **Reconstructed Master Specification v1.0 (Reconstructed Current Baseline):** a newly created working baseline assembled from accessible current records. It is not the missing original, is not a recovered copy, and does not silently acquire the original's protected authority. User acknowledgement permits its use as a working reconciliation baseline, not formal acceptance as the protected original.
- **System Master:** intended top-level consolidated authority; canonical consolidation and record ownership remain outstanding.
- **Specification Index and Document Register v1.0:** inventory and status aid; not a substitute for the System Master.
- **Requirements-to-Document Crosswalk:** mapping and conflict register; it does not itself grant authority to the documents it lists.

### 3.2 Technical architecture lineage — unresolved
- **Master Technical Architecture v1.0:** existing architecture document; preserve its content and identity pending comparison.
- **Master Technical Architecture v1.1:** separate existing file; filename is v1.1 while internal title/role identifies v1.0. Do not silently rename or assume it supersedes v1.0.
- **Integrated Operating Architecture v2.0:** existing supplementary architecture artifact in the Technical Architecture Addendum area. Its header identifies it as a new technical architecture addendum and says it does not replace protected specifications. Its relationship to the older referenced/planned addendum remains unresolved.
- **Unified Operating System Specifications v1.0/v1.1 and amendments:** preserved specification lineage; legacy priority passages require controlled reconciliation.
- No single canonical, reconciled technical architecture authority is established by the presence of these files.

### 3.3 Component specifications and design authorities
- **Button Layout & Control Panel Component Master v1.0:** approved visual/layout baseline: black background and button centres, square controls, subtle orange standard outlines, white/silver lettering; recommended action uses green outline.
- **Dedicated Work Mode Specification v1.0:** accepted user requirement and component behaviour contract; implementation is not verified.
- **FULL AUTO Controller Specification v1.0:** user-authorised design/component contract; executable controller and persistent state are not verified.
- **Universal Recovery Engine Specification v1.0:** shared recovery contract; governance review/approval and implementation remain outstanding.
- **Progress Tracker Specification v1.0:** progress/evidence view contract; persistent tracker is not verified.
- **Control Panel Integration Specification v1.0:** approved integration baseline, subordinate to the approved visual Component Master for appearance.
- **Command System Minimum Operational Map v1.0:** recommendation/investigation document, not an accepted canonical command register; no executable dispatcher is verified.

### 3.4 Goal and supporting records
- **Goal 3 — System Master and Data Collection Workflows:** accepted goal, planned/not started. Its older App Builder-first dependency wording is stale against Objective 005.
- **Goal 2 — AI Build Brain:** deferred.
- **Android App Builder route:** preserved and paused until Factory OS rebuild acceptance; it is not cancelled and is not the current delivery priority.

## 4. Conflicts, gaps and unresolved decisions

| ID | Finding | Required treatment |
|---|---|---|
| XW-001 | The protected original Master Specification v1.0 has not been located, while a reconstructed current-baseline document has now been created. | Keep the original and reconstruction distinct. Use the reconstruction only as a working baseline; do not claim it is recovered, original, or formally accepted as the protected master. If the original is found, preserve it unchanged and reconcile explicitly. |
| XW-002 | Master Technical Architecture v1.0 and v1.1 coexist; the v1.1 filename conflicts with its internal title/role identifying v1.0. | Preserve both files. Compare content, provenance, status and intended lineage before any promotion, rename or supersession decision. |
| XW-003 | The controlling delivery objective is FACTORY-DEC-OBJECTIVE-005, not the older App Builder-first sequence. | Finish and verify the Factory OS rebuild inside ChatGPT, obtain explicit user acceptance, and only then resume the preserved Android App Builder route. Objective 005 controls sequencing; older text remains historical until reconciled. |
| XW-004 | A consolidated canonical System Master is not yet positively identified; the approved Button Layout & Control Panel Component Master does exist. | Keep System Master consolidation outstanding. Record existing approved Component Masters individually; do not infer that the entire component inventory or system hierarchy is complete. |
| XW-005 | A dedicated Universal Recovery Engine Specification v1.0 exists; earlier crosswalk wording incorrectly said no URE specification was found. | Correct status: specification exists, governance review/approval is pending, and implementation/persistence/integration/testing are not verified. URE is foundational before dependent runtime modules. |
| XW-006 | ChatGPT cannot guarantee arbitrary pre-send interception or prevent every response from being sent through a native platform-level gate. | Preserve the requirement as a design goal with an explicit platform limitation. Do not claim universal enforcement without a verified runtime/platform capability. |
| XW-007 | Menus, buttons, Work Mode, FULL AUTO, timed sessions and other controls are described in specifications/designs, but repository evidence does not establish a complete executable runtime. | Label each capability by design/specification, implementation, test and verification status separately. Do not treat a rendered chat control or conversational mode as proof of persistent runtime. |
| XW-008 | Goal 3 contains obsolete App Builder-first dependency wording and must align with Objective 005. | Treat Goal 3 as a supporting workstream in the Factory OS rebuild; correct its stale dependency text only through a separately authorised document change. |
| XW-009 | The existing Integrated Operating Architecture v2.0 is a supplementary architecture artifact, while older records refer to a planned/older Technical Architecture Addendum. | Do not assume they are the same artifact. Resolve provenance, intended role and authority explicitly; preserve the v2.0 document as supplementary pending reconciliation. |
| XW-010 | Dedicated Work Mode and FULL AUTO documents define accepted/user-authorised requirements, but activation, startup recovery, continuous execution, timer state and controller persistence are not verified. | Interpret Work Mode as a permanent Factory OS feature activated for an individual session. Keep FULL AUTO, AUTO, SPEED and CONTINUE independent. Full Work is a session profile, not FULL AUTO. Opening the Work Session launcher does not start a timer; only START WORK requests timed-session activation. |
| XW-011 | Shared operational state ownership and the URE Recovery Manifest dependencies are not yet fully consolidated. | Define one System State Manager as the current operational context owner; Task Manager owns tasks/dependencies; Decision/Approval Manager owns decision and approval records; Progress Manager produces views/evidence without a competing task database; URE retrieves, validates and restores authoritative state but is not another database or permission authority. The Recovery Manifest is an index to authoritative masters, active goal/task, checkpoint, command definitions and outstanding issues. |
| XW-012 | Command definitions, aliases, policy/workflow classification and command dispatch are spread across specifications; no executable dispatcher is verified. | Reconcile command intent and ownership under a canonical command specification. Define a common execution contract and route commands through the approval gateway; distinguish commands from policies, modes, profiles and workflows. Do not claim a working dispatcher until implemented and tested. |

## 5. Lifecycle and verification summary

| Deliverable | Documentation / authority status | Runtime / acceptance status |
|---|---|---|
| Objective 005 and rebuild sequence | Current controlling user decision recorded in Roadmap | Factory OS rebuild and user acceptance still outstanding |
| Protected original Master Specification | Referenced as protected; not located | Not verified as available in inspected repository |
| Reconstructed Master Specification | Created and verified as a working current-baseline reconstruction | Not the original; not formally accepted as protected master |
| System Master | Intended authority; consolidation outstanding | Not verified as consolidated canonical master |
| Technical architecture lineage | v1.0, v1.1 and supplementary v2.0 artifacts exist; authority relationship unresolved | No single reconciled architecture baseline verified |
| URE | Dedicated v1.0 specification exists; governance review/approval pending | Not implemented; persistent manifest, checkpoints and recovery not verified |
| Command system | Minimum Operational Map is recommendation; canonical command specification remains outstanding | No executable registry/dispatcher verified |
| Control Panel | Approved Component Master and integration specification exist | Persistent runtime and interaction tests not verified |
| Work Mode | Accepted requirement/specification exists | Session activation, startup recovery and continuous runtime not verified |
| FULL AUTO | User-authorised controller design/specification exists | Executable controller and persistent toggle not verified |
| Progress Tracker | Specification exists | Persistent tracker and evidence ingestion not verified |
| Data collection workflows / Goal 3 | Accepted goal, planned/not started | Implementation not started |
| Verification and acceptance framework | Requirements in architecture/roadmap/specifications | Full Factory OS rebuild acceptance not achieved |
| Android App Builder | Preserved downstream route, paused by Objective 005 | Not current deliverable; resumes after Factory OS acceptance |

## 6. Recommended next documentation sequence

1. Complete the read-only authority and requirements reconciliation, retaining the distinction between the missing protected original and reconstructed working baseline.
2. Resolve the technical architecture lineage across v1.0, v1.1 and supplementary v2.0 without silently renaming, merging or promoting documents.
3. Establish System Master ownership and canonical locations for authoritative state, decisions, approvals, records, progress/evidence, command definitions and master references.
4. Finalise URE governance and its dependencies on those authoritative owners; keep the Recovery Manifest as an index, not a parallel store.
5. Reconcile Work Mode, FULL AUTO, command routing, profiles, timers and approval-gateway contracts against the shared-state model.
6. Reconcile Goal 3 and other affected legacy documents with Objective 005 through separately scoped and authorised changes.
7. Only after the documentation and authority foundation is reconciled, seek separate approval for implementation. Do not infer implementation permission from this crosswalk update.

## 7. Verification note

This crosswalk is based on named files and repository sources inspected for this task, plus accessible continuity records; it is not exhaustive proof that no other source exists elsewhere. The protected original Master Specification was not located; the reconstructed baseline is separately identified and must not be represented as the original. Architecture lineage and the older referenced addendum remain unresolved. Runtime implementation claims require separate repository/runtime evidence.

## Change history

- 2026-12-18 — v1.0: Initial requirements-to-document crosswalk created alongside the dedicated URE specification and register update.
- 2026-12-18 — Reconciled revision: corrected XW-001 to XW-012, Objective 005 sequencing, reconstructed Master Specification provenance, URE status, architecture lineage, Work Mode/FULL AUTO requirements, shared-state ownership and command-system gaps. This is a controlled content revision to the existing crosswalk file only.
- 2026-12-18 — Controlled reconciliation update: corrected XW-001 to XW-012, recorded Objective 005, distinguished the protected original Master Specification from the reconstructed working baseline, clarified architecture/addendum lineage, and updated URE, Work Mode, FULL AUTO, shared-state and implementation-status findings.


## 8. Approved Work Mode control update — 18 December 2026

The current approved primary Work Mode action area is defined in the Dedicated Work Mode Specification and Button Layout & Control Panel Component Master:

- NEXT STEP — green; execute the current authorised next action.
- RECOMMENDATIONS — approved green recommended-action outline/style; directly beneath NEXT STEP; open grounded recommendations to improve the plan/route. Older blue styling descriptions are superseded historical wording.
- REALIGN ROADMAP — standard control styling; review **MILESTONES → GOALS → TASKS** and identify overlap, duplication, unnecessary work, priority and dependency problems.

The operating cycle is REALIGN ROADMAP (organise) → RECOMMENDATIONS (improve) → NEXT STEP (execute), while the visible button order remains NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP. These are action/navigation controls, not automation toggles or approvals.

AUTO SPEED and FULL AUTO remain separate independent ON/OFF controls. /work must not silently enable either. Existing hidden startup checks, recovery routines, continuity features and other Work Menu behaviour remain unchanged. Runtime handlers, persistent state and repeatable interaction tests remain unimplemented/unverified because the inspected repository contains specification documents only.

**Historical conflict — resolved by this crosswalk:** Unified Operating System Specification v1.1 Section 16.8 retains the older AUTO-SELECT RECOMMENDED ACTION ON/OFF wording. The later accepted Work Mode decision establishes AUTO SPEED and FULL AUTO as the only automation ON/OFF controls. The legacy setting is superseded and retained as historical source text; it must not be displayed or enabled as a third toggle. The source specification itself is not edited by this crosswalk.

## 9. Change history

- 2026-12-18 — user-confirmed Work Mode action area recorded; button order, colours, roadmap hierarchy, operating cycle, separation from SESSION's green recommendation item, automation independence and runtime limitations documented.


## 8.1 Latest Work Mode clarification — rounded buttons and silent activation

The Dedicated Work Mode Specification and Button Layout & Control Panel Component Master record the user-confirmed full-size rounded/pill-shaped geometry for the three primary Work Mode buttons only: NEXT STEP (green), RECOMMENDATIONS (approved green recommended-action outline/style), REALIGN ROADMAP (subtle orange). This is a narrow exception to the general square-control baseline; other Factory OS controls remain unchanged. Earlier blue RECOMMENDATIONS wording is superseded historical text.

The `/work` command also silently applies the established Factory OS operating environment as internal context, without a separate `/factory-os` activation message or second system. This does not change the active project, grant permission or enable AUTO SPEED/FULL AUTO.

**Historical startup conflict — resolved by the later accepted Work Mode rule in §8.5:** Older Work Mode, Command System and Behaviour passages may retain CONTINUE → SPEED → STATUS → PROGRESS TRACKER → AUTO. For Dedicated Work Mode, the controlling sequence is CONTINUE → STATUS → PROGRESS TRACKER, followed by truthful display of AUTO SPEED and FULL AUTO states without enabling either. SPEED is the always-applied fastest-practical-safe-route policy, not a separate Work Mode button or startup action. Preserve older source wording as history; do not infer that those source documents have been edited.


## 8.2 Resolution — legacy AUTO-SELECT toggle superseded

The apparent third automation toggle in Unified Operating System Specification v1.1 Section 16.8 is resolved by the later, explicit Work Mode decision in Dedicated Work Mode Specification v1.0 Section 3.14. AUTO SPEED and FULL AUTO are the only automation ON/OFF controls. The older AUTO-SELECT RECOMMENDED ACTION ON/OFF control is superseded and retained as historical context only; it must not be displayed or enabled as a third toggle. Reintroducing that behaviour requires a new explicit user decision. This resolution does not alter the three primary action buttons or the existing approval boundaries.


## 8.3 Resolution — Work Mode startup sequence

The user-approved current /work startup arrangement is:

- CONTINUE.
- STATUS.
- PROGRESS TRACKER.
- Then display AUTO SPEED and FULL AUTO as the two independent ON/OFF controls with truthful authoritative states; do not activate either during startup.

SPEED is the always-applied fastest-practical-safe-route policy within Dedicated Work Mode, not a separate Work Mode button, startup action or automation toggle. CONTINUE proceeds under that policy until essential input, approval or a genuine blocker is required. Other menu items, hidden startup checks, recovery/continuity features and approval boundaries remain unchanged. If authoritative toggle state is unavailable, report NOT VERIFIED/UNAVAILABLE. This mode-specific rule does not change global Factory OS controls outside Work Mode. Runtime implementation and interaction testing remain unverified.


## 8.4 Resolution — Progress Tracker and FULL AUTO terminology

The Progress Tracker's legacy combined “AUTO + SPEED” status label is superseded. It must display **AUTO SPEED** and **FULL AUTO** independently, using actual authoritative states or NOT VERIFIED/UNAVAILABLE. SPEED is a non-toggle route-selection action, not an automation state.

The Full AUTO Controller Specification's older separate AUTO/SPEED menu terminology is likewise superseded by the later two-control rule: AUTO SPEED and FULL AUTO are the only independent automation ON/OFF controls. FULL AUTO remains the distinct goal-orchestration controller; SPEED remains a non-toggle action alongside CONTINUE. Approval, authority, safety and stop conditions are unchanged.

The current startup sequence and primary button appearance/order are consolidated in Unified Operating System Specification v1.1 Section 21 and the Dedicated Work Mode Specification. Persistent state, executable handlers and repeatable interaction tests remain unverified.


## 8.5 User-approved SPEED rule and Work Mode startup revision — 18 December 2026

**Decision:** ACCEPTED by the user after reviewing the Work Mode preview. The Dedicated Work Mode specification is authoritative for this mode-specific exception.

- SPEED is an always-applied Work Mode rule: use the fastest practical route while preserving quality, safety, accuracy, verification and approval requirements.
- Remove SPEED as a separate Work Mode button and startup action.
- Work Mode startup is **CONTINUE → STATUS → PROGRESS TRACKER**, then display the independent AUTO SPEED and FULL AUTO ON/OFF states without enabling either.
- CONTINUE proceeds under the SPEED rule until essential input, approval or a genuine blocker is required.
- AUTO SPEED and FULL AUTO remain independent toggles. SPEED is not a toggle.
- This exception applies only to Dedicated Work Mode. The global CONTINUE/SPEED paired-button rule and other Factory OS menu layouts remain unchanged outside this mode.
- The earlier sequence in Sections 8.3 and related documents is superseded only for Dedicated Work Mode; preserve it as historical traceability.

The change is recorded in the Dedicated Work Mode, Command System, Control Panel, Unified OS, Quick Start, Progress Tracker and Full AUTO specifications. Runtime implementation and interaction testing remain unverified.



## 10. EEPC-001 accepted requirements crosswalk and supersession register — 18 December 2026

**Status:** Controlled reconciliation update for EEPC-05. This section is the current crosswalk authority for the accepted requirements addressed by EEPC-01 through EEPC-04. It supplements the earlier broad project crosswalk and explicitly supersedes conflicting legacy statements identified below. It does not create a new System Master, command registry, task database or runtime.

### 10.1 Mapping and lifecycle rules

- Each requirement has one authoritative document home; supporting documents reference it and must not create competing definitions.
- The Roadmap controls current delivery order and task status. The Progress Tracker specification defines the canonical progress/evidence model. Component specifications govern their named components, subject to system-wide authority and approved supersession.
- Preserve original wording and history where useful, but label superseded passages clearly. A later accepted, explicit decision controls only the scope it expressly changes.
- Report lifecycle states separately: **accepted/approved requirement**, **specified and repository-recorded**, **implemented**, **tested**, and **verified** are not interchangeable. A successful document read-back proves that text was saved; it does not prove executable behaviour.
- EEPC-05 maps the accepted requirements in the EEPC-001 scope (coordinated workstreams, CONTINUE/RESUME, Work Mode startup and controls, persistence/authority boundaries). It does not claim to be a complete crosswalk of every Factory OS requirement.

### 10.2 Current authoritative mapping — EEPC-001 scope

| Accepted requirement | Authoritative home | Supporting / cross-reference documents | Current state and evidence |
|---|---|---|---|
| One coordinated foreground session by default; multiple logical workstreams may be coordinated within it; separate foreground sessions require explicit user intent. | Unified Operating System Specification v1.1, §7.2 and associated session/coordination clauses. | Progress Tracker Specification v1.0; Command System Minimum Operational Map v1.0; Roadmap §35.3. | Accepted and specified; repository text recorded/read-back verified under EEPC-02. Not evidence of multiple live execution processes or background agents. |
| One canonical workstream registry/shared state; each stream tracks scope, task state, dependencies, readiness, priority, blockers, checkpoint, evidence, acceptance criteria and next action. | Progress Tracker Specification v1.0. | Unified OS v1.1 §7.2; Roadmap §35; Command System Minimum Operational Map. | Accepted design/specification; EEPC-01 saved/read-back verified. Persistent runtime storage and evidence ingestion are not verified. |
| Dependency-aware eligibility; independent authorised work may be coordinated in parallel within platform/session capability; dependent/order-sensitive work remains sequential; shared writes are serialised. | Progress Tracker Specification v1.0 for task/workstream state; Unified OS v1.1 §7.2 for session coordination. | Command System Minimum Operational Map §§4.5–4.6; Roadmap §35.3. | Accepted and specified; EEPC-01/02/03 documentation read-back verified. Does not imply extra sessions, background agents or simultaneous execution. |
| CONTINUE reconciles current session, goal/milestone, tracker state, checkpoint, workstreams, approvals and blockers; continues eligible work and pauses on defined input/approval/safety/technical blockers. | Command System Minimum Operational Map §4.5. | Progress Tracker Specification; Unified OS v1.1 §7.2; Roadmap §35.3. | Specified and read-back verified under EEPC-03. Command runtime and autonomous continuation are not implemented/verified. |
| RESUME verifies checkpoint and authoritative records, reconciles conflicts, checks permissions/dependencies and avoids duplicate replay; reports recovery limitations truthfully. | Command System Minimum Operational Map §4.6. | URE Specification v1.0; Progress Tracker Specification; Roadmap recovery requirements. | Specified and read-back verified under EEPC-03. Persistent automatic checkpoint/recovery runtime is not verified. |
| Silent internal Factory OS context application through the existing /work command; no separate /factory-os activation or second system; no permission or automation-state change. | Dedicated Work Mode Specification v1.0 §3.17. | Command System Minimum Operational Map; Control Panel Integration; Unified OS v1.1; Roadmap. | User-approved requirement recorded. It is a conversational operating rule; automated cross-chat context retrieval/persistent runtime is not established. |
| Current Dedicated Work Mode SPEED rule and startup: SPEED is always-applied fastest-practical-safe-route policy, not a separate Work Mode button/startup action; startup is CONTINUE → STATUS → PROGRESS TRACKER, then display independent AUTO SPEED and FULL AUTO states without enabling either. | Dedicated Work Mode Specification v1.0 §3.19 (current mode-specific authority). | Control Panel Integration Specification v1.0 §13–14; Progress Tracker Specification; Command System map; Unified OS v1.1 §21; Roadmap. | User-approved and recorded. Current Work Mode rule supersedes older Work Mode startup wording; persistent setting state/runtime remains unverified. Global CONTINUE/SPEED rules outside Dedicated Work Mode are unchanged. |
| Primary Work Mode action order and meanings: NEXT STEP; RECOMMENDATIONS; REALIGN ROADMAP. | Dedicated Work Mode Specification v1.0 §§3.15–3.16 and superseding §3.21. | Control Panel Integration §12 and §14; Button Layout & Control Panel Component Master §§3.3–3.5; Unified OS v1.1 §21; Roadmap. | Approved design. Preserve labels, order, meanings, full-size rounded geometry, black centres and white/silver lettering. |
| Current primary-button styling: NEXT STEP remains green; RECOMMENDATIONS is directly beneath it and uses the approved green recommended-action outline/style; REALIGN ROADMAP retains its subtle-orange outline. | Dedicated Work Mode Specification v1.0 and the latest user-approved Work Mode appearance decision. | Button Layout & Control Panel Component Master v1.0; Roadmap §35.24; earlier styling decisions retained as history. | Current approved decision is green RECOMMENDATIONS. Older blue styling wording is superseded. Persistent native UI/runtime remains NOT IMPLEMENTED / NOT VERIFIED. |
| AUTO SPEED and FULL AUTO selectors: two independent ON/OFF controls displayed side by side immediately above the three primary Work Mode actions; either or both may be ON; they only set the mode applied when a primary action is pressed and do not execute work or bypass approvals. | Button Layout & Control Panel Component Master v1.0 §3.9; Dedicated Work Mode Specification (corresponding current behaviour contract). | Roadmap §35.24; FULL AUTO Controller Specification v1.0. | User-approved design. Display actual authoritative states only; if unavailable, show NOT VERIFIED. Persistent toggle-state storage and executable handlers are NOT IMPLEMENTED / NOT VERIFIED. |
| AUTO SPEED and FULL AUTO are separate independent ON/OFF controls; neither is silently enabled; no third AUTO-SELECT toggle. | Dedicated Work Mode Specification and FULL AUTO Controller Specification, subject to latest approved Work Mode rule. | Unified OS v1.1 §16.8 supersession note; Progress Tracker; Control Panel Integration; Roadmap. | Requirement/design recorded. Legacy AUTO-SELECT is historical/superseded. Actual persistent toggle states and executable controller remain unverified. |
| General Factory OS visual baseline and narrow Work Mode button exception. | Button Layout & Control Panel Component Master v1.0 §§2, 3.4–3.5. | Dedicated Work Mode Specification §§3.15–3.16, 3.21; Control Panel Integration. | Approved design baseline. Three primary Work Mode buttons are the explicit rounded-button exception; other controls retain general square/rectangular baseline. Native UI implementation is not verified. |
| Approval, scope and platform limits: controls and commands do not grant permission; do not claim background work, persistent cross-chat state, native UI or runtime enforcement without evidence. | System-wide authority is intended for the System Master (consolidation outstanding); current operational constraints are recorded in the Roadmap and relevant component specifications. | Command System map §§4.5–4.6 and §9; Unified OS v1.1; Work Mode; URE; Progress Tracker. | Accepted constraints/specification-level. System Master consolidation and executable enforcement remain outstanding. |
| Approved Work Mode USER INPUT field: multi-line input appears immediately below the three primary action buttons; behaviour deliberately undefined pending a later decision. | Dedicated Work Mode Specification v1.0 and Button Layout & Control Panel Component Master v1.0, as amended by the latest approved requirement. | Crosswalk §8; Roadmap and Work Mode interface decisions. | Presentation and position approved. Purpose, submission, routing, retention, action binding and interaction with AUTO SPEED/FULL AUTO remain undefined. No behaviour or automatic action is implied. |
| Current delivery sequence: minimum running Factory OS foundation, then First Website Capability. | Roadmap §§35.26–35.27. | Progress Tracker Specification v1.0; this crosswalk. | Current approved roadmap direction. Android App Builder remains paused/deferred and is not the current next product or critical path. |


### 10.3 Supersession and conflict register — current interpretation

| ID | Earlier wording / location | Current controlling source | Required interpretation |
|---|---|---|---|
| XW-013 | Crosswalk §10.2 and older source passages describe RECOMMENDATIONS as blue or otherwise conflict with the latest approved Work Mode appearance. | Latest user-approved Work Mode appearance decision, read with the Dedicated Work Mode Specification and Button Layout & Control Panel Component Master. | Current styling: NEXT STEP green; RECOMMENDATIONS directly beneath it with the approved green recommended-action outline/style; REALIGN ROADMAP subtle orange. Older blue wording is superseded and retained as history. |
| XW-014 | This crosswalk §§8.3–8.4 describe a separate SPEED action/startup step and an older Work Mode startup sequence. | Dedicated Work Mode Specification §3.19; Control Panel Integration §13–14. | Superseded for Dedicated Work Mode only. Current sequence: CONTINUE → STATUS → PROGRESS TRACKER; then show AUTO SPEED and FULL AUTO states. SPEED remains an always-applied route-selection rule, not a Work Mode button/startup action. Global rules outside Dedicated Work Mode are unaffected. |
| XW-015 | Unified OS v1.1 §21 contains older blue RECOMMENDATIONS styling and an older startup sequence before its later SPEED-rule clarification. | Dedicated Work Mode Specification §3.21 and §3.19; Control Panel Integration §14. | Apply the later component-specific approved requirements. Treat the earlier §21 wording as historical pending a separately authorised edit to that source document; do not silently alter the Unified OS document during this crosswalk task. |
| XW-016 | Control Panel Integration §§12 and 5.4 retain older blue RECOMMENDATIONS and/or older startup wording. | Control Panel Integration §14 and §13, read with Dedicated Work Mode §§3.19 and 3.21. | The later sections are explicit superseding clarifications. Preserve earlier text as history; do not treat it as current. |
| XW-017 | Earlier Progress Tracker and other legacy text may combine AUTO/SPEED labels or imply a single combined automation state; Dedicated Work Mode §3.8 also used ambiguous AUTO, SPEED and FULL AUTO setting terminology (D-EEPC06-01). | Dedicated Work Mode §§3.14, 3.19 and 3.21; corrected §3.8; current Progress Tracker specification. | AUTO SPEED and FULL AUTO are the two independent automation ON/OFF controls and must be displayed using verified states or NOT VERIFIED/UNAVAILABLE. SPEED is a route-selection policy/action, not a separate automation toggle; in Dedicated Work Mode it is always applied. Do not infer separate AUTO or SPEED ON/OFF states. |
| XW-018 | Historical command/workflow wording may imply multiple simultaneous foreground sessions or background execution when referring to parallel work. | Unified OS v1.1 §7.2 and Command System map §4.5. | Parallel-by-default means coordination of independent logical workstreams within the active foreground session, subject to actual capability. Separate foreground sessions require explicit user intent. No background execution is implied. |
| XW-019 | Earlier Work Mode interface descriptions do not consistently distinguish the two automation selectors and the placement of the primary actions. | Dedicated Work Mode Specification and Button Layout & Control Panel Component Master, read with the latest approved Work Mode layout. | Display AUTO SPEED and FULL AUTO as independent ON/OFF controls directly above the primary action group. The primary action order is NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP. Neither automation control executes work by itself or grants authority. Show NOT VERIFIED/UNAVAILABLE when authoritative state cannot be confirmed; do not imply persistent state or native handlers exist. |
| XW-020 | The approved Work Mode USER INPUT field has no defined operational behaviour. | Dedicated Work Mode Specification and Button Layout & Control Panel Component Master, subject to later explicit user decisions. | Include the multi-line field immediately below the three primary actions. Its purpose, submission, routing, retention, action binding and automation interaction remain undefined; do not invent or implement behaviour. |
| XW-021 | Legacy Objective 005 / Android App Builder-first statements conflict with the current delivery milestone. | Roadmap §§35.26–35.27. | Current sequence is Factory OS foundation → First Website Capability. Android App Builder remains paused/deferred; preserve older statements as historical where superseded. |
| XW-022 | The planned System Master, original Master Specification, reconstructed specification and technical architecture records are sometimes conflated. | Roadmap, Specification Index and Document Register, and inspected source identities. | Keep the planned System Master, missing/unlocated original, reconstructed working baseline, architecture v1.0, filename-v1.1 and supplementary v2.0 distinct. Do not promote, rename, merge or edit source documents through this crosswalk update. |

### 10.4 Ownership and runtime gaps still open

1. **System Master:** intended system-wide authority and canonical ownership model remain to be consolidated; this crosswalk does not appoint itself as the System Master.
2. **Canonical command specification/dispatcher:** the Minimum Operational Map remains a documented operational recommendation/contract; a complete accepted command registry and executable dispatcher are not verified.
3. **Progress Tracker runtime:** the specification exists, but persistent tracker storage, evidence ingestion and automatic checkpoint updates are not verified.
4. **URE integration:** the URE specification exists; governance approval, Recovery Manifest persistence, checkpoint automation, integrity validation and runtime recovery are not verified.
5. **Work Mode runtime:** the approved controls and startup contract are documented; persistent menu, handlers, settings state and repeatable interaction tests are not verified.
6. **Cross-chat/platform limits:** silent context application is an approved operating instruction, not proof of automatic retrieval of every prior conversation or background execution.
7. **System Master / original Master Specification distinction:** the protected original remains unlocated in the inspected repository; the reconstructed baseline remains separate and must not be represented as the original or silently promoted.
8. **Architecture lineage:** Technical Architecture v1.0, v1.1 and supplementary v2.0 remain separate pending explicit provenance/authority reconciliation.

### 10.5 EEPC-01 to EEPC-04 evidence register

- **EEPC-01:** Progress Tracker Specification v1.0 updated and read-back verified; see its recorded EEPC-01 completion entry.
- **EEPC-02:** Unified Operating System Specification v1.1 and Progress Tracker record updated/read-back verified; six documented checks passed.
- **EEPC-03:** Command System Minimum Operational Map §§4.5–4.6 and Progress Tracker record updated/read-back verified; nine documented checks passed.
- **EEPC-04:** Dedicated Work Mode Specification §3.21, Control Panel Integration §14 and Button Layout & Control Panel Component Master §3.5 updated/read-back verified; approved button order, styling and startup alignment checks passed.
- These are repository/documentation verification results only. They do not establish native runtime implementation, live button interaction tests or user acceptance of the full EEPC milestone.

### 10.6 Change history

- 2026-12-18 — EEPC-05 controlled crosswalk update: mapped accepted EEPC-01 to EEPC-04 requirements to their authoritative document homes; recorded the current Work Mode button styling and startup sequence; identified superseded legacy wording and unresolved ownership/runtime gaps; preserved all prior text and history. Repository read-back verification is recorded in the Progress Tracker and Roadmap.
- 2026-12-18 — Controlled alignment with the latest approved Work Mode interface decision: corrected the stale green RECOMMENDATIONS row, added the independent AUTO/FULL AUTO selector requirement and its authority/runtime boundaries, and updated supersession entries XW-013 and XW-019. Prior decisions remain historical; no runtime implementation is claimed.


## 11. PA-02 controlled correction record — 18 December 2026

This revision applies the user-approved PA-02 corrections to this crosswalk only. It updates current interpretations while preserving superseded wording and change history. The authorised scope does not include editing, renaming, merging or promoting any Master Specification, reconstructed specification, System Master or technical architecture source. The companion Specification Index and Document Register is updated separately under the same approval.

The current delivery sequence is Factory OS foundation → First Website Capability under Roadmap §§35.26–35.27. Work Mode uses NEXT STEP (green), RECOMMENDATIONS (approved green recommended-action outline/style), and REALIGN ROADMAP (subtle orange), in that order. AUTO SPEED and FULL AUTO are independent controls; SPEED is an always-applied Work Mode policy, not a toggle. The approved multi-line USER INPUT field appears immediately below the three primary actions; its behaviour remains undefined pending a later user decision.

- 2026-12-18 — PA-02 corrections approved and applied to this crosswalk; companion register updated separately. Fetch-back verification required before recording repository verification as complete.

## 12. Current Factory OS recovery command correction — 18 December 2026

**Status:** USER-CONFIRMED COMMAND DECISION — current command intent recorded here for cross-document traceability. This entry does not claim the underlying command specification or executable dispatcher has been updated.

The current Factory OS deep-recovery command is **`/rec`**. It replaces the former `yo` / `/yo` recovery command wording. `/rec` must recover the relevant prior Factory OS conversation context, decisions, reasoning, project state, unfinished work and outstanding tasks; identify the interruption point; and resume from that point without restarting or duplicating completed work where the evidence allows.

**Project separation:** `yoyo` remains exclusively the MYAI recovery command. Do not route `/rec` to MYAI or treat `yoyo` as a Factory OS alias.

**Supersession and source boundaries:**
- Earlier `yo` and `/yo` Factory OS recovery definitions in this crosswalk's supporting records, the Command System Minimum Operational Map, Unified Operating System Specification and Specification Index are stale and superseded for current command naming.
- The relevant source documents have not been edited under this crosswalk-only correction. Their stale command definitions must remain visible as unresolved source-reconciliation work until separately authorised.
- No executable command registry, dispatcher, automatic prior-chat retrieval or persistent recovery runtime is established by this record.

**Current lifecycle:** User decision confirmed; crosswalk mapping recorded; source-document reconciliation and command-behaviour verification remain outstanding. Do not mark implementation or runtime testing complete.

### 12.1 PA-02 task-state interpretation

The Roadmap is the controlling authority for delivery order and active work-package status; the Progress Tracker specification defines how task evidence/status is represented. The Roadmap §§29.1 and 29.3 and Progress Tracker §32 continue to identify PA-02 as the active foundation review focus. The Specification Index statement that PA-02 was “completed at the document level” refers to the earlier bounded correction/read-back package for the Crosswalk and Document Register; it does not establish completion of the wider PA-02 read-only crosswalk work package. PA-02 therefore remains **IN PROGRESS** until its broader mapping and issue-register exit evidence is complete.

### 12.2 Change history

- 18 December 2026 — added the user-confirmed `/rec` recovery-command decision and clarified the difference between the completed bounded document-correction package and the still-active wider PA-02 work package. Source command specifications were not edited.

