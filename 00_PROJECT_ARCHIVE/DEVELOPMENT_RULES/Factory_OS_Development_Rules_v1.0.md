# FACTORY OS — DEVELOPMENT RULES v1.0

**Project:** Factory OS  
**Status:** Draft for review — not approved  
**Version:** 1.0  
**Date:** 18 December 2026

## 1. Project independence
Factory OS is a standalone project, completely separate from MYAI and all MYAI projects. Its specifications, repositories, development rules, architecture, records and workflows must remain independent.

## 2. Core development objective
Develop Factory OS progressively, beginning as an Android App Builder and ultimately expanding into a broader independent development operating environment. The first priority is a genuinely working product, not an extensive collection of unfinished features.

## 3. Central development principle
Build the shortest complete path to a working APK.
- Design the wider architecture early.
- Implement only capabilities needed for the current milestone.
- Record future capabilities as planned placeholders.
- Avoid premature infrastructure and unnecessary complexity.
- Prefer reusable components where they reduce genuine duplication.
- Never sacrifice reliability for apparent development speed.

## 4. Development lifecycle
Every significant task follows this sequence:
1. Establish the requirement.
2. Check existing specifications and decisions.
3. Identify dependencies and risks.
4. Design the smallest viable solution.
5. Define measurable acceptance criteria.
6. Obtain required approval.
7. Implement within the approved scope.
8. Test the actual result.
9. Record evidence and outstanding issues.
10. Update the roadmap and checkpoint.

A task is not complete merely because its design or code exists.

## 5. Architecture rules
- Use clear modular boundaries.
- Define interfaces and contracts before substantial implementation.
- Keep module responsibilities explicit.
- Document dependencies and compatibility.
- Prefer replaceable components where practical.
- Avoid circular dependencies.
- Separate user-interface responsibilities from build execution.
- Separate project data from system configuration.
- Design error handling and recovery as part of each relevant subsystem.

## 6. Development stages
**Stage 1 — Android App Builder:** Establish a usable interface, project selection, genuine Android build execution, APK output and installation/testing.

**Stage 2 — Independent Development Environment:** Expand the environment with independently managed development capabilities.

**Stage 3 — Full Development OS:** Progressively introduce terminal, shell, package management and broader programming environments.

Progression between stages requires evidence and review.

## 7. Evidence and status rules
Use these distinctions consistently:
- **Proposed:** suggested, not approved.
- **Approved:** explicitly accepted.
- **Drafted:** documented but not approved.
- **Planned:** scheduled but not started.
- **In progress:** work actually underway.
- **Implemented:** implementation exists.
- **Tested:** specified tests passed with evidence.
- **Accepted:** agreed acceptance criteria satisfied.

Never describe untested work as working. Never describe a simulated build as a successful Android build.

## 8. Security and reliability
Development must account for project isolation, file and permission boundaries, protection of user source code, safe handling of build tools, dependency integrity, validation of external inputs, build-log and diagnostic privacy, secure storage of credentials and secrets, recovery from interrupted operations, and backup/restoration where required.

Destructive actions require appropriate safeguards and explicit authorisation.

## 9. Build integrity
A build record should preserve, where available:
- Build identifier.
- Project identity.
- Source revision or snapshot.
- Build configuration.
- Backend and toolchain versions.
- Actual status and progress.
- Logs and diagnostics.
- Warnings and errors.
- Output location.
- APK identity and checksum.

Only verified output may be reported as successfully produced.

## 10. Testing principles
Testing must be proportional to the feature and its risks. Distinguish design review, unit testing, integration testing, build verification, installation testing, functional testing, regression testing and device compatibility testing. Testing must use actual outputs rather than assumptions.

## 11. Development autonomy and approval
Routine, reversible decisions within an explicitly approved task may be handled independently.

**Explicit user approval is required before any implementation begins**, even where the proposed implementation appears in an approved plan or specification. Separate approval is also required for builds and execution operations, Termux execution, downloads, installations, toolchain changes, repository changes or commits beyond the specific document-writing permission, destructive or irreversible actions, spending or paid services, and consequential unresolved architecture decisions.

GitHub write permission for Factory OS documentation is not blanket permission to implement software or modify protected specifications.

When approval is needed, stop at that boundary and explain the decision required.

## 12. Project records
Maintain traceable records of specifications, architecture decisions, requirements, roadmap and milestones, development decisions, testing evidence, risks and blockers, releases and build records, and continuity checkpoints. Preserve historical decisions and distinguish superseded material from current requirements.

## 13. Continuity
The `/resume` command restores the latest reliable Factory OS checkpoint and continues the unfinished task.

The `FOS_HANDOVER` process records current milestone and task, completed and unfinished work, decisions and rationale, approvals and restrictions, dependencies and blockers, document and repository locations, and the exact next action.

Use explicit handovers and milestone checkpoints. Do not claim that chat closure automatically triggers saving or background work.

## 14. Protected documents
Master Specification v1.0 is protected and must remain unchanged. Supplementary architecture material belongs in the separate Technical Architecture Addendum. No changes to protected specifications without explicit approval.

## 15. Completion principle
Factory OS advances through verified milestones. A milestone is complete only when its acceptance criteria are satisfied and supporting evidence is recorded.

---
**End of draft — Factory OS Development Rules v1.0**
