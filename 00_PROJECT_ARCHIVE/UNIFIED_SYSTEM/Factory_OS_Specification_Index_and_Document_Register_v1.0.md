# Factory OS — Specification Index and Document Register v1.0

**Project:** Factory OS only; independent from MYAI and all MYAI projects.  
**Repository:** `PeareMichael/App-Factory-Os`  
**Branch inspected:** `integrated-operating-system-redesign`  
**Register date:** 18 December 2026  
**Purpose:** Identify the authoritative Factory OS specification set, preserve document roles, show verification state and prevent accidental modification of protected material.

## 1. Authority and preservation rules

- **Master Specification v1.0 status requires reconciliation:** this register historically describes it as protected/unchanged, but the current Roadmap states that the planned Master Specification v1.0 has not been formally created or approved. Do not assume the file exists or treat the historical register wording as proof of an existing protected baseline. Locate the authoritative original and resolve the contradiction before editing or declaring it present.
- The Technical Architecture Addendum has been located at `00_PROJECT_ARCHIVE/TECHNICAL_ARCHITECTURE_ADDENDUM/Factory_OS_Integrated_Operating_Architecture_v2.0.md` on the inspected redesign branch. Its precise authority and relationship to the current Technical Architecture Master still require reconciliation.
- The Unified Operating System Specification v1.0 is preserved as the original integration baseline.
- Unified Operating System Specification v1.1 is the current consolidated operating-system revision. It integrates Amendments 01 and 02.
- Standalone amendments remain preserved as change-history records. They are not independent operating systems.
- Existing source specifications remain preserved. This register does not overwrite, delete, or silently supersede them.
- GitHub documentation permission does not authorise source-code implementation, builds, Termux execution, downloads, installations, toolchain changes, or destructive operations.

## 2. Current repository document register

| ID | Document | Repository path | Role | Current verification |
|---|---|---|---|---|
| FOS-DOC-001 | Factory OS Development Rules v1.0 | `00_PROJECT_ARCHIVE/DEVELOPMENT_RULES/Factory_OS_Development_Rules_v1.0.md` | Overall development rules | Fetched from integrated-operating-system-redesign; content returned |
| FOS-DOC-002 | Factory OS Goal 0 Development Rules v1.0 | `00_PROJECT_ARCHIVE/DEVELOPMENT_RULES/Factory_OS_Goal_0_Development_Rules_v1.0.md` | First milestone rules | Fetched from integrated-operating-system-redesign; content returned |
| FOS-DOC-003 | Factory OS Control System Specification v1.0 | `00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Control_System_Specification_v1.0.md` | Original control-system source | Fetched from integrated-operating-system-redesign; full-document completeness needs line-range review |
| FOS-DOC-004 | Factory OS Control Panel Quick Reference v1.0 | `00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Control_Panel_Quick_Reference_v1.0.md` | Original quick reference | Fetched from integrated-operating-system-redesign; full-document completeness needs line-range review |
| FOS-DOC-005 | Factory OS ChatGPT Behaviour Specification v1.0 | `00_PROJECT_ARCHIVE/BEHAVIOUR_SYSTEM/Factory_OS_ChatGPT_Behaviour_Specification_v1.0.md` | Original behaviour source | Fetched from integrated-operating-system-redesign; full-document completeness needs line-range review |
| FOS-DOC-006 | Factory OS Control Panel Integration Specification v1.0 | `00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Control_Panel_Integration_Specification_v1.0.md` | Original panel integration source | Fetched from integrated-operating-system-redesign; full-document completeness needs line-range review |
| FOS-DOC-007 | Unified Control Panel Quick Start v1.0 | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Unified_Control_Panel_Quick_Start_v1.0.md` | User-facing operating guide | Fetched from integrated-operating-system-redesign; content returned |
| FOS-DOC-008 | Unified Operating System Specification v1.0 | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Unified_Operating_System_Specification_v1.0.md` | Original integrated baseline | Fetched in full; preserved |
| FOS-DOC-009 | Amendment 01 — Mandatory Stop, Idle and Next-Action Prompt | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Amendment_01_Mandatory_Stop_and_Next_Action_Prompt.md` | Change history; integrated into v1.1 | Fetched and content verified |
| FOS-DOC-010 | Amendment 02 — Visible Work and Activity Indicator | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Amendment_02_Visible_Work_and_Activity_Indicator.md` | Change history; integrated into v1.1 | Fetched and content verified |
| FOS-DOC-011 | Unified Operating System Specification v1.1 | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Unified_Operating_System_Specification_v1.1.md` | Current consolidated operating-system specification | Fetched in full; 866 lines; both amendments and integration sections present |
| FOS-DOC-012 | Factory OS Progress Tracker Specification v1.0 | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Progress_Tracker_Specification_v1.0.md` | Authoritative design for integrated evidence-backed progress tracking | Fetched in full (698 lines) and read-back verified on integrated-operating-system-redesign, 18 December 2026; runtime implementation remains unverified |\n| FOS-DOC-013 | Factory OS Full AUTO Controller Specification v1.0 | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Full_Auto_Controller_Specification_v1.0.md` | Authoritative Full AUTO controller, menu, state, authority and acceptance contract | Created on integrated-operating-system-redesign; runtime not present in inspected repository |

## 2.1 Progress Tracker integration

The user approved the Progress Tracker as a system capability, including a dedicated button in the Continue/continuation menu and the `/progress` command. Its detailed design is recorded in FOS-DOC-012 and integrated into the unified operating specification and control-panel references. The button is a navigation action, not an execution approval. Runtime implementation remains a separate future task requiring its own approval.

## 3. Protected and required documents and audit prerequisites

| Document | Required handling | Current state |
|---|---|---|
| Factory OS Master Specification v1.0 | Protected; do not edit | Not located in inspected repository tree or Library title search; user may need to identify its location |
| Factory OS Technical Architecture Addendum | Separate supplementary architecture document | Located on redesign branch at the path stated in Section 1; content and authority reconciliation remains open |

Do not recreate, replace, or infer either document from summaries or secondary references. Obtain the authoritative originals before the full package audit can be considered complete.

## 4. Consolidated revision history

- Unified Operating System Specification v1.0: original integrated baseline, preserved unchanged.
- Amendment 01: mandatory stop/idle/next-action prompt.
- Amendment 02: visible work/activity indicator.
- Unified Operating System Specification v1.1: new consolidated revision integrating both amendments. v1.0 and both amendments remain preserved.

## 5. Audit status

The full specification-package audit is **not complete**. The following remain required:
1. Locate and verify the protected Master Specification v1.0.
2. Locate and verify the Technical Architecture Addendum.
3. Read all source specifications completely, using line ranges where a fetch response may be truncated.
4. Compare all documents for authority conflicts, contradictions, omissions, duplication, terminology drift and inconsistent permissions.
5. Check architecture feasibility, dependencies, security, privacy, accessibility, licensing, recovery, acceptance criteria and future expansion.
6. Record findings as verified facts, risks, recommendations or unresolved user decisions.
7. Do not alter the protected Master Specification or promote recommendations to approved requirements without explicit approval.

## 6. Next authorised documentation actions

- Continue read-only verification and cross-document comparison of the repository documents.
- Prepare a structured audit report with findings and recommendations.
- Ask the user for the authoritative locations of the two missing documents only when repository and Library discovery has been exhausted.
- Keep all software implementation and execution work outside this documentation authorisation.

---

**Status:** Register created as a navigation and verification aid. It is not a replacement for any source specification and does not declare Factory OS fully ready.


## 7. Historical master proposal — superseded

**Decision:** FACTORY-DEC-MASTER-004  
**Status:** SUPERSEDED by FACTORY-DEC-MASTER-005  
**Reason:** The initial proposal treated four broad areas as peer top-level masters. The user clarified that Factory OS as a whole is **the System**, governed by one System Master, with individual permanent parts represented by Component Masters. This section is retained only as decision history and is not the active master register.

The earlier four proposed peer masters (Core Operating System, Technical Architecture, Android App Builder and AI Build Brain) must not be treated as the current hierarchy.

## 8. Accepted master structure — System Master and Component Masters

**Decision:** FACTORY-DEC-MASTER-005  
**Status:** ACCEPTED — 2026-12-18  
**Implementation status:** RECORDED / PLANNED — structure approved; component inventory, canonical document consolidation and verification remain outstanding.

### Terminology and hierarchy

- **The System** means Factory OS as a whole: all permanent parts, their relationships, rules, workflows, records and supporting capabilities.
- **System Master** is the single authoritative master document governing the whole System.
- **Component Masters** are authoritative master documents for substantial, named and permanent parts of the System.
- The System Master governs the overall structure, global behaviour, system-wide operating and development rules, component relationships, governance, quality, approvals, change control, records, continuity, integration and acceptance.
- Component Masters define their component's requirements, behaviour, interfaces, dependencies, acceptance criteria and change history, consistently with the System Master.
- All general Factory OS development rules belong in the System Master and apply across all components. Component Masters may reference or explain application of those rules but must not create competing copies.
- The Button Layout / Control Panel is explicitly identified as a permanent component that warrants its own Component Master. Other candidate component subjects to inventory include Behaviour, Workstreams, Workflows, Command System, Modes and Session Management, Progress Tracker, Decision Assistant, Technical Architecture, Android App Builder and AI Build Brain. This list is a mapping guide, not a final declaration that every item must be a separate master.
- Create masters for substantial permanent parts, not every button, minor feature or temporary task. Review related subjects together and avoid unnecessary fragmentation.
- Each requirement has one authoritative home. Use references rather than duplicate competing copies.
- Maintain one canonical file per master and update it in place for accepted changes. Preserve prior states through Git history and an internal dated change record.
- Existing specifications, amendments, guides and drafts remain source/history material until reconciled; do not delete or silently supersede them.
- Protected Master Specification v1.0 remains unchanged.
- Documentation approval does not authorise source-code implementation, builds, execution, installations, toolchain changes or merges.

### Master inventory and consolidation status

| Master level | Subject | Intended role | Status |
|---|---|---|---|
| System Master | Factory OS — The System | Single top-level authority for the complete System and all global rules, including general development rules | To be mapped and consolidated |
| Component Master | Button Layout / Control Panel | Permanent interface layout, controls, labels, order, navigation and behaviour | Explicitly identified; canonical master not yet consolidated |
| Component Master | Other permanent named components | To be determined by the full component inventory and boundary review | Inventory and mapping outstanding |

### Required next documentation work

1. Inventory all named permanent Factory OS parts and map each to the System Master or a Component Master.
2. Decide sensible boundaries for closely related subjects before creating masters.
3. Map existing repository documents to the proposed masters and identify authoritative source material.
4. Reconcile conflicts, omissions, duplication, dependencies, protected documents and unapproved drafts.
5. Establish stable canonical paths and update this register as each master is consolidated and verified.
6. Preserve the protected Master Specification v1.0 unchanged and keep implementation outside this documentation scope.

## 9. Accepted architecture direction — one integrated Factory OS program

**Decision:** FACTORY-DEC-INT-001  
**Date:** 2026-12-18  
**Category:** SYSTEM RULE  
**Status:** ACCEPTED  
**Implementation status:** RECORDED / PLANNED — approved long-term direction; not yet implemented.

Factory OS is intended to become one integrated system program. Its Component Masters describe permanent logical and architectural parts of that one program; they do not imply separate standalone applications.

The System Master must govern the overall integrated architecture and define how components cooperate. Component Masters must define their responsibilities, interfaces, dependencies, data ownership and integration requirements. The design should support shared system-wide foundations and coordinated state, records, permissions, commands, navigation, diagnostics and workflows, avoiding duplicate sources of truth and disconnected functionality.

Components may be developed and tested independently, but they must be designed for integration into the single coherent Factory OS program. Maintain consistent user experience and terminology. Prefer the simplest reliable integration architecture; do not introduce speculative frameworks or distributed infrastructure without a demonstrated need.

This is the intended long-term architecture, not a requirement to build every component now. The staged delivery priority remains the first genuine working Android App Builder. This decision does not authorise implementation, builds, execution, installation or merges.



## 10. Accepted system-wide interaction rule — clickable choices by default

**Decision:** FACTORY-DEC-UI-001  
**Status:** ACCEPTED — 2026-12-18  
**Authoritative decision detail:** Roadmap, Section 17.

Factory OS must show clear clickable answer buttons by default whenever it asks the user to make a decision or choose how to proceed and buttons are practical. Recommendations must identify the recommended selectable option. Offer Other / type my own answer where useful, and always retain ordinary typed replies. Approval buttons must state the exact action and scope; buttons must not bypass approval gates or imply completion before verified results. Keep choices concise, actionable and proportionate. If buttons are unavailable, provide a concise text fallback.

The detailed visual and component-specific rules belong in the Button Layout / Control Panel Component Master when consolidated. The System Master must include this as a global interaction rule. This is an accepted specification requirement; current runtime implementation remains to be verified.

The mandatory pre-send enforcement and test requirements are defined by FACTORY-DEC-UI-002; see Register Section 11 and Roadmap Section 18.


## 11. Mandatory Rule 1 enforcement — pre-send validation and testing

**Decision:** FACTORY-DEC-UI-002  
**Status:** ACCEPTED — 2026-12-18  
**Authoritative decision detail:** Roadmap, Section 18; Master Technical Architecture v1.1, Sections 10 and 15.

Rule 1 is mandatory: ALWAYS SHOW BUTTONS. Before a response is released, a pre-send validator must detect questions, decision requests, recommendations requiring a choice, approval requests and requests for direction, then verify that relevant actionable clickable answer buttons are present wherever the interface supports them. Include a selectable recommendation and Other/free-text route where useful; retain typed replies. Validate exact approval scope, action binding, truthful result feedback and policy/permission boundaries. If controls are genuinely unavailable, use the documented concise fallback and disclose the limitation. A failed validation must cause correction before release, not silent waiver.

Required repeatable tests cover direct and follow-up questions, recommendations, Other/free-text, typed replies, missing-button rejection/correction, platform fallback, scoped approvals, action/result truthfulness, irrelevant-button avoidance, and operation across AUTO/SPEED/CONTINUE and supported modes. Test evidence is required before implementation/testing/verification status can be claimed. This is a saved specification requirement, not a claim that runtime enforcement already exists, and it does not authorise source-code implementation or execution.


## 12. Accepted post-recovery navigation requirement

**Decision:** FACTORY-DEC-UI-003  
**Status:** ACCEPTED — 2026-12-18  
**Authoritative decision detail:** Roadmap, Section 25.

After every Factory OS `yo` deep recovery, the recovery response must finish with exactly these three primary Work Mode choices, in this order: **NEXT STEP**, **RECOMMENDATIONS**, **REALIGN ROADMAP**. NEXT STEP resumes the clear, authorised unfinished action; RECOMMENDATIONS reviews and proposes improvements without applying them; REALIGN ROADMAP reviews milestones → goals → tasks and proposes corrections without changing authoritative records absent approval. Each choice must invoke its corresponding behaviour; typed commands remain supported. Do not substitute CONTINUE, MAIN MENU or PROGRESS TRACKER for these three required recovery landing choices. This supersedes the older CONTINUE-first post-recovery wording. The retired `/yo` command is excluded; `yoyo` remains MYAI-only.

This is an accepted system requirement recorded in the roadmap and register; it does not claim runtime implementation or testing and does not authorise source-code changes or execution.


## 2.2 Full AUTO Controller

The user authorised implementation of the Full AUTO capability and its Dedicated Work Menu ON/OFF control. The detailed component contract is recorded in **FOS-DOC-013 — Factory OS Full AUTO Controller Specification v1.0** at `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Full_Auto_Controller_Specification_v1.0.md`.

Full AUTO is defined as end-to-end goal orchestration: planning, ordinary decisions, authorised execution coordination, monitoring, safe recovery, verification, continuity and completion reporting. It remains subordinate to the Command Gateway, Policy/Permission Engine and Approval Manager. FULL AUTO, AUTO, SPEED and CONTINUE are independent controls.

**Repository implementation finding (18 December 2026):** the inspected redesign branch contains specification/documentation files only. No executable application source, command dispatcher, persistent state store or menu runtime was present in the recursive tree. Therefore this document establishes the approved component contract and implementation stages; it does not represent a running controller or persistent ON/OFF switch. Runtime acceptance criteria remain open until the software foundation is available and tested.


---

## 13. Approved Button Layout & Control Panel Component Master

**Document:** Factory OS — Button Layout & Control Panel Component Master v1.0  
**Path:** `00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Button_Layout_and_Control_Panel_Component_Master_v1.0.md`  
**Status:** APPROVED DESIGN BASELINE — 18 December 2026  
**Role:** Canonical Component Master for the Factory OS permanent appearance profile, Main Menu, SESSION configuration, current programme-priority goal editing, goal-driven task recommendations, button semantics and control-panel interaction rules.

This is the approved base UI design for Factory OS. It is subordinate to the System Master and system-wide governance. The detailed design is authoritative in the Component Master; the approved integration is referenced in Unified Operating System Specification v1.1, Section 16.9, and Master Technical Architecture v1.1, Section 17.

The older Control Panel Integration Specification v1.0 and Control System Specification v1.0 remain preserved source documents. Where their earlier session-only goal selector conflicts with the later approved Current Goal behaviour, the new Component Master governs the current UI design.

**Implementation status:** Documentation/design approved and registered. Native runtime implementation, repeatable tests, verification and acceptance remain outstanding. No source-code changes are included in this documentation update.


## 14. Universal Recovery Engine specification

| ID | Document | Repository path | Role | Current verification |
|---|---|---|---|---|
| FOS-DOC-014 | Factory OS Universal Recovery Engine Specification v1.0 | 00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Universal_Recovery_Engine_Specification_v1.0.md | Foundational shared recovery component: five layers, Recovery Manifest, checkpoints, GREEN/AMBER/RED states, shared command routing, failure handling and acceptance tests | Created on integrated-operating-system-redesign; fetch verification pending; implementation not started/verified |

URE is a shared service, not a menu feature or a competing task/decision store. It remains subordinate to the System Master, permission/approval authority and Command & Action Gateway. This specification does not grant implementation permission.

## 15. Requirements-to-document crosswalk

| ID | Document | Repository path | Role | Current verification |
|---|---|---|---|---|
| FOS-DOC-015 | Factory OS Requirements-to-Document Crosswalk v1.0 | 00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Requirements_to_Document_Crosswalk_v1.0.md | Maps major requirements to authoritative/intended document homes; records lifecycle status, conflicts, gaps and next reconciliation work | Created on integrated-operating-system-redesign; fetch verification pending |

The crosswalk is based on inspected repository sources and is not proof that no external or Library-held authoritative source exists. It distinguishes specified/design-approved work from implemented, tested, verified and accepted work.

## 16. Current authority and sequencing clarifications

1. The current Roadmap objective and rebuild sequence govern present Factory OS priority. Older App Builder-first statements in legacy specifications and Goal 3 are historical/conflicting text and must not override the current Roadmap.
2. The System Master is an accepted intended authority, but its canonical document has not yet been mapped and consolidated.
3. The Master Specification v1.0 and Technical Architecture Addendum status/identity remain unresolved. Do not equate the existing Master Technical Architecture file or Integrated Operating Architecture v2.0 with either planned document without an explicit authority decision.
4. The Master Technical Architecture v1.1 filename/internal title discrepancy remains open for controlled metadata review.
5. The URE specification and requirements crosswalk are documentation deliverables only. Their existence does not mean the URE, command dispatcher, persistent store, Work Mode, FULL AUTO or Progress Tracker runtime exists.
6. The next foundational documentation sequence is: confirm authority/source locations; review and approve URE; reconcile Goal 3 and legacy App Builder-first dependencies; complete command classification; finish Component Master inventory; then seek separate implementation approval.



## 17. Dedicated Work Mode specification and approved primary action area

| ID | Document | Repository path | Role | Current verification |
|---|---|---|---|---|
| FOS-DOC-016 | Factory OS Dedicated Work Mode Specification v1.0 | 00_PROJECT_ARCHIVE/CONTROL_SYSTEM/Factory_OS_Dedicated_Work_Mode_Specification_v1.0.md | Work Mode activation/startup integrity checks, contextual Work Menu, continuous authorised work loop, primary action controls, AUTO SPEED/FULL AUTO settings, session controls, approval boundaries and acceptance criteria | Fetched and updated on integrated-operating-system-redesign; approved specification recorded; executable runtime and repeatable interaction tests remain outstanding |

The approved primary Work Mode action area is NEXT STEP (green), RECOMMENDATIONS (blue), and REALIGN ROADMAP (standard styling), stacked in that order. Their operating cycle is organise → improve → execute. The detailed definitions are in FOS-DOC-016 and the Button Layout & Control Panel Component Master.

AUTO SPEED and FULL AUTO remain separate automation ON/OFF controls. The crosswalk records the outstanding conflict with Unified Operating System Specification v1.1 Section 16.8, which still contains the older AUTO-SELECT RECOMMENDED ACTION setting. That conflict is not silently resolved by this register update.

**Implementation status:** The approved design and its document references are saved. The inspected repository remains documentation-only; executable menu handlers, persistent settings, runtime wiring and repeatable tests have not been implemented or verified.


**Implementation status note — yo recovery landing:** The three-choice recovery landing requirement is now aligned with the Unified Operating System Specification. It is a saved design requirement; executable button handlers and automated cross-chat retrieval are not yet verified.


## 18. `yo` command alias and interface work priority

The canonical Factory OS deep-recovery command is `yo`; `/yo` is an accepted alias invoking the identical procedure. Neither form activates AUTO SPEED or FULL AUTO. `yoyo` remains MYAI-only. The former separate `/yo` workflow with automatic activation remains retired.

The current priority is to verify both command spellings, then complete the approved Work Mode interface and its canonical command routing. The approved interface design is documented, but the inspected repository contains no executable interface runtime, persistent button handlers or dispatcher. Implementation and repeatable interaction tests remain outstanding; this register entry does not claim otherwise.
