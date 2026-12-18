# Factory OS — Specification Index and Document Register v1.0

**Project:** Factory OS only; independent from MYAI and all MYAI projects.  
**Repository:** `PeareMichael/App-Factory-Os`  
**Branch inspected:** `integrated-operating-system-redesign`  
**Register date:** 18 December 2026  
**Purpose:** Identify the authoritative Factory OS specification set, preserve document roles, show verification state and prevent accidental modification of protected material.

## 1. Authority and preservation rules

- The protected **Master Specification v1.0** must remain unchanged. It has not yet been located in the inspected repository tree or in the Library search results for its title. Its absence from those locations does not prove it does not exist elsewhere.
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
| FOS-DOC-012 | Factory OS Progress Tracker Specification v1.0 | `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Progress_Tracker_Specification_v1.0.md` | Authoritative design for integrated evidence-backed progress tracking | Created and fetch verification pending |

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


## 7. Permanent system-master register — accepted four-master structure

**Decision:** FACTORY-DEC-MASTER-004  
**Status:** ACCEPTED — 2026-12-18  
**Meaning:** A master is the single authoritative document for an entire named Factory OS system, including its subsystems, features and applicable development rules. It is not a separate document for each button or small feature.

| Master ID | Permanent system master | Canonical role | Consolidation status |
|---|---|---|---|
| FOS-MASTER-001 | Core Operating System Master | Behaviour, workstreams, workflows, commands, modes, sessions, Control Panel/layout, Decision Assistant, Progress Tracker, governance, approvals, records, continuity and general development rules | To be consolidated |
| FOS-MASTER-002 | Technical Architecture Master | Architecture, services, interfaces, modular extensibility, integrations, dependencies, technical standards, security, privacy, reliability and recovery | Existing architecture documents identified; canonical content reconciliation required |
| FOS-MASTER-003 | Android App Builder Master | Product scope, product-specific development rules, project handling, build environment, toolchain, APK pipeline, diagnostics, testing and acceptance | To be consolidated |
| FOS-MASTER-004 | AI Build Brain Master | AI Build Brain requirements, architecture, operating/development rules, orchestration, diagnostics, automation, verification and recovery | Existing Goal 2 document is source material; master consolidation deferred with implementation |

### Master rules

- Exactly one permanent authoritative master per system.
- Update the canonical master in place for accepted changes; do not create duplicate numbered master copies.
- Git history and an internal change log preserve revisions.
- General Factory OS operating/development rules belong in FOS-MASTER-001.
- Detailed technical rules belong in FOS-MASTER-002; product-specific rules belong in FOS-MASTER-003 or FOS-MASTER-004.
- Each rule has one authoritative home; other masters cross-reference it rather than copy it.
- Existing specifications, guides and drafts are source material or supporting references, not competing masters.
- Protected Master Specification v1.0 remains unchanged.
- Documentation consolidation does not authorise source-code implementation or execution.

### Source-document disposition

Existing Control System, Behaviour, Control Panel, Unified Operating System, Progress Tracker, Development Rules, Goal 0 and Goal 2 documents must be mapped to the appropriate master. Retain source/history documents where needed for traceability, but mark their relationship and authority clearly after consolidation. Do not delete or silently supersede them.

