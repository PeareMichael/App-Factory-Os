# FACTORY OS — GOAL 0 DEVELOPMENT RULES v1.0

**Project:** Factory OS  
**Milestone:** Goal 0 — First Working Android App Builder  
**Status:** Draft for review — not approved  
**Version:** 1.0  
**Date:** 18 December 2026

## 1. Goal 0 objective
Deliver the shortest complete, demonstrably working path from opening Factory OS to producing, retrieving, installing and functionally testing a real Android APK. Goal 0 is the foundation for all later Factory OS development.

## 2. Mandatory deliverables
Goal 0 must provide:
1. A usable Factory OS interface.
2. Basic, reliable navigation.
3. A way to select, open or supply a supported Android project.
4. A genuine Android build operation.
5. A retrievable APK output.
6. A way to install the APK.
7. An agreed basic functional test.
8. Evidence demonstrating that the complete process works.

A collection of disconnected screens is not sufficient.

## 3. Shortest-working-path rule
Prioritise the minimum components required to complete the full workflow. Do not implement the future terminal, package manager, programming environments, advanced plugin system or other full-OS capabilities merely because they are part of the long-term vision. Document their intended boundaries and defer implementation.

## 4. Goal 0 workflow
1. Open Factory OS.
2. Enter the main dashboard.
3. Open the Android App Builder.
4. Select or supply a supported project.
5. Inspect project readiness.
6. Configure required build options.
7. Start a real build.
8. Observe actual build status.
9. Inspect errors or warnings if necessary.
10. Retrieve the generated APK.
11. Install the APK.
12. Run the agreed functional test.
13. Record the result and evidence.

Each step must connect to the next without relying on simulated functionality.

## 5. Minimum interface requirements
The initial interface should contain:
- Main dashboard.
- Project selection.
- Android App Builder.
- Build configuration.
- Build execution and status.
- Build diagnostics.
- APK output and retrieval.
- Basic settings and project information.

Navigation must be understandable, consistent and usable on the intended Android screen. Future capabilities may appear as clearly identified planned features, but must not be presented as operational.

## 6. Project handling
The system must establish which project is selected before project-specific operations. It must identify the project and supported build structure, inspect required configuration, preserve original project files, avoid accidental changes to other projects, identify unsupported or incomplete projects, and explain readiness problems before starting a build.

The initial supported project format must be selected and documented before implementation.

## 7. Build execution
A build must be executed by a genuine Android build process.

The system must distinguish:
- Not started.
- Preparing.
- Running.
- Succeeded.
- Failed.
- Cancelled.
- Interrupted.
- Output unavailable.

Progress must reflect actual information available from the build process. Never manufacture progress percentages or claim a successful build without a successful result.

## 8. APK output
After a successful build, Factory OS must locate the actual generated APK, associate it with the correct project and build, make it retrievable by the user, preserve relevant build information, record a checksum where practical, and distinguish debug and release outputs where supported.

An old APK or unrelated pre-existing artifact cannot satisfy Goal 0.

## 9. Diagnostics and recovery
The initial diagnostics capability must identify and communicate relevant failures, including missing project configuration, missing dependencies, missing or incompatible build tools, incorrect toolchain configuration, build execution failures, missing APK output and installation failures.

Provide actionable explanations where possible. Never automatically perform uncertain or destructive repairs.

## 10. Build history
Record enough information to reproduce and investigate a build:
- Project.
- Build ID.
- Source snapshot or revision.
- Configuration.
- Toolchain/backend versions.
- Status.
- Logs.
- Errors and warnings.
- APK location.
- Checksum where available.

## 11. Goal 0 acceptance requirements
Goal 0 cannot be accepted until all of the following are demonstrated:
- Factory OS opens and basic navigation works.
- A supported Android project can be supplied or selected.
- Project readiness can be checked.
- A genuine Android build runs.
- A new APK is produced by that build.
- The APK can be retrieved.
- The APK can be installed on the agreed target.
- The installed application passes the agreed functional test.
- Evidence is retained for the complete workflow.

Mocks, screenshots, simulated builds and pre-existing APKs do not satisfy these criteria.

## 12. Decisions required before acceptance testing
The following must be established:
- Initial supported Android project type.
- Actual build execution environment.
- Target device and Android version.
- Installation method.
- Basic functional test and expected result.

These are acceptance prerequisites, not assumptions to be silently fixed.

## 13. Implementation boundaries
Goal 0 must not become an excuse to implement the entire future Development OS. Build only what is needed for the mandatory workflow. Future modules must have documented intended responsibilities and dependencies, but remain unimplemented until needed and explicitly approved.

## 14. Testing and verification
Test the workflow progressively, then conduct an end-to-end test. A failed test must be recorded honestly. Fixes must be verified rather than assumed successful. Do not mark Goal 0 complete while a mandatory acceptance requirement remains unverified.

## 15. Approval boundaries
This document does not independently authorise implementation, builds, Termux execution, downloads, installations or toolchain modifications. Explicit user approval is required before any implementation or execution activity. The user's separate GitHub documentation-write permission does not grant those permissions.

---
**End of draft — Factory OS Goal 0 Development Rules v1.0**
