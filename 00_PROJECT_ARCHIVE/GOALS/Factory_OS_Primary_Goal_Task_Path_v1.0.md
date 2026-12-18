# Factory OS Primary Goal — Task Path v1.0

**Goal ID:** FACTORY-GOAL-PRIMARY-001  
**Decision ID:** FACTORY-DEC-OBJECTIVE-004  
**Project:** Factory OS only  
**Status:** ACCEPTED DELIVERY PATH / PRESERVED — EXECUTION PAUSED PENDING FACTORY OS REBUILD  
**Implementation status:** Planning record created; task execution and product implementation remain evidence-gated  
**Repository branch:** integrated-operating-system-redesign

## 1. Destination

**Sequencing update — FACTORY-DEC-OBJECTIVE-005:** This App Builder route remains accepted and saved, but its execution is paused. First complete and obtain user acceptance of the Factory OS rebuild using Roadmap Section 30 and the sequencing decision in Section 33. After that rebuild exit gate, reconcile completed work against this task path and resume from the first genuinely incomplete task. Do not duplicate completed work.

The downstream destination remains the first genuine, working, installable and verified Factory OS Android App Builder. Broader Factory OS expansion and AI Build Brain work remain subject to the accepted roadmap sequence. MYAI remains separate.

## 2. Delivery principles

- Follow dependencies; do not skip foundational work simply to make visible menu progress.
- Reuse accepted and verified specifications. Do not redesign completed work without evidence.
- Keep one authoritative goal/task register; this task path is a sequencing map, not a second live tracker.
- Keep proposed, accepted, planned, implemented, tested, verified and user-accepted states distinct.
- CONTINUE proceeds through routine work inside approved scope; SPEED chooses the fastest practical safe route.
- Work Mode and route selections do not grant implementation permissions.
- Repository writes to planning documents are permitted only within the user's explicit request to create/update this task path. Source-code changes, builds, execution, installation, downloads, toolchain/permission changes, external data collection, destructive actions and merges require separate exact-scope approval.
- Perform relevant checks as work proceeds; avoid unnecessary test ceremonies.
- If a prerequisite, authority or approval is unclear, stop at that boundary and report the exact issue.

## 3. Phase A — Minimum Factory OS foundation

| Order | Task ID | Task / outcome | Dependencies | Completion evidence / gate |
|---|---|---|---|---|
| 1 | A-01 | Read-only repository and authority inventory. Identify current branch, relevant masters/specifications, statuses, protected material and document conflicts. | None | Verified inventory with exact paths and unresolved authority questions. |
| 2 | A-02 | Complete the requirement-to-document crosswalk. Map accepted roadmap decisions and requirements to one authoritative home; identify gaps, duplication, stale references and contradictions. | A-01 | Traceable crosswalk and issues register. No master edits until authority is established. |
| 3 | A-03 | Define the minimum authoritative System Master / Component Master structure and the role/sequence of any planned Master Specification and Architecture Addendum. | A-01, A-02 | Document purpose, authority, ownership, boundaries, relationships, contents and approval gates. Do not create or designate planned masters without separate instruction/approval. |
| 4 | A-04 | Reconcile the minimum technical architecture and shared operating state needed by the App Builder. | A-02, A-03 | Consistent component boundaries, shared state, dependencies, interfaces and lifecycle contracts; preserve unresolved filename/title discrepancy until controlled resolution. |
| 5 | A-05 | Review and complete the URE design contract against the confirmed authority and architecture. | A-03, A-04 | Recovery Manifest schema/ownership, five recovery layers, checkpoint rules, GREEN/AMBER/RED criteria, integrity checks, safe continuation and test cases reviewed. URE implementation remains separately gated. |
| 6 | A-06 | Reconcile the command/action gateway, command registry, Main Menu, Work Menu, Session controls and approval gateway. | A-04, A-05 | One consistent command/action path, button mappings, action results, permission checks and recovery preflight; no duplicate handlers. |
| 7 | A-07 | Integrate the minimum Work Mode operating policies: CONTINUE, SPEED, AUTO/FULL AUTO, stop conditions and approval boundaries. | A-06 | Clear, non-conflicting policy definitions and verified command/control mapping. No background-work claims without runtime evidence. |
| 8 | A-08 | Establish the minimum Decision & Approval, records and evidence contracts; complete Goal 3 authority mapping and proportionate data workflows. | A-02 to A-07 as relevant | Proposed/accepted decision states, approval evidence, record ownership, source permissions, provenance, validation, storage, exceptions and audit responsibilities. Keep Goal 3 proportionate. |
| 9 | A-09 | Establish the evidence-backed Progress Tracker, goal/task/dependency state and continuity handover contract. | A-04 to A-08 | One authoritative task state; accurate status, blockers, next eligible task, checkpoint references and evidence links. |
| 10 | A-10 | Define and verify the minimum Android build route and App Builder delivery acceptance plan. | A-01 to A-09; feasibility review may run alongside architecture work where safe | Documented project/build route, toolchain/device compatibility, artifact retrieval, installation/test route, target device and exact acceptance criteria. Review only until execution is separately approved. |
| 11 | A-11 | Phase A integration and exit review. | A-01 to A-10 | Evidence that minimum controls, records, recovery, approvals, tracker/continuity and build route are usable and coherent. List limitations and obtain any separate implementation approvals. |

### Phase A dependency path

**A-01 → A-02 → A-03 → A-04 → A-05 → A-06 → A-07 → A-08 → A-09 → A-10 → A-11**

Some read-only inventory, crosswalk and feasibility analysis may proceed in parallel when dependencies permit. The URE remains foundational and must precede dependent runtime modules. Goal 3 is integrated at A-08 and must not become speculative infrastructure work.

### Phase A exit gate

Do not start Phase B implementation merely because documents exist. Confirm with evidence that:
- the minimum architecture and authority structure are coherent;
- required URE and shared-state contracts are defined and approved for implementation;
- command/control and approval boundaries are consistent;
- minimum records, decision, progress and continuity contracts are defined;
- a feasible Android build route and target verification plan exist;
- remaining blockers, risks and exact approvals are recorded.

## 4. Phase B — First working Android App Builder

| Order | Task ID | Task / outcome | Dependencies | Completion evidence / gate |
|---|---|---|---|---|
| 12 | B-01 | Define the smallest useful App Builder feature set and acceptance tests. | A-11 | User-reviewable feature scope, exclusions, interfaces and testable acceptance criteria. |
| 13 | B-02 | Prepare the approved source project structure and build configuration. | B-01; exact-scope implementation approval | Reviewed project tree, dependency/toolchain versions and reproducible build instructions. |
| 14 | B-03 | Implement essential App Builder functions in focused components. | B-02; approved source-code scope | Source changes reviewed; relevant component tests and evidence recorded. |
| 15 | B-04 | Produce a genuine APK from source. | B-03; explicit build/execution approval | Build log, source revision, build configuration and artifact identity. |
| 16 | B-05 | Retrieve and install the APK on the agreed Android target. | B-04; explicit download/install approval | Installation evidence on the agreed device/Android version. |
| 17 | B-06 | Test essential functions and resolve release-blocking faults. | B-05 | Test results, defects/limitations, focused regression evidence and final artifact identity. |
| 18 | B-07 | Present the working App Builder for user acceptance. | B-06 | Complete evidence pack and explicit user acceptance or recorded outstanding issues. |

## 5. Later work — not on the critical path

After B-07, assess broader Factory OS expansion, additional platforms/tooling and AI Build Brain capabilities against actual use and requirements. Develop MYAI only as a separate project with independent source, records, permissions and approvals.

## 6. Current task-path status

**App Builder route:** ACCEPTED / SAVED / PRESERVED.  
**Execution status:** PAUSED — waiting for Factory OS rebuild completion and user acceptance under FACTORY-DEC-OBJECTIVE-005.  
**Next priority:** Resume the Factory OS rebuild sequence in Roadmap Section 30, beginning with the outstanding authority/requirements crosswalk and proceeding through architecture, URE, controls, Work Mode, Goal 3, continuity and integration review.

A-01 and A-02 remain part of the saved App Builder route. Reuse any evidence produced during the rebuild and reconcile task status before resuming; do not repeat completed work. All existing approval boundaries remain unchanged.

## 7. Change control and progress recording

Update task status only when the task's stated evidence exists. Record actual paths, revisions, test outputs and approval references where relevant. If work is interrupted, preserve the exact task, completed substeps, evidence, blocker and next action. Changes to this path require preserving history and updating the central roadmap reference.

---

**End of Factory OS Primary Goal Task Path**
