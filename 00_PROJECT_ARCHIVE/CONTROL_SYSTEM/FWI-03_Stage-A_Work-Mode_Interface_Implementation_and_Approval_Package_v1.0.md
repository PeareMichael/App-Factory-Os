# FACTORY OS — FWI-03 Stage A Work Mode Interface Implementation & Approval Package v1.0

**Project:** Factory OS  
**Date:** 19 December 2026  
**Status:** EXACT SCOPE USER-APPROVED — FWI-04 STAGE A IMPLEMENTATION IN PROGRESS (19 December 2026)  
**Target:** Stage A ChatGPT conversational response surface only  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign

## 1. Purpose and authority

This package defines the minimum bounded implementation of the approved Work Mode interface in the current ChatGPT response surface. It completes FWI-03 planning and presents the exact scope for separate approval before FWI-04.

The package does not authorise native application source changes, builds, code execution, installation, deployment, dependency/toolchain changes, external side effects, durable storage or Stage B implementation.

## 2. Target and implementation boundary

**Target host:** ChatGPT conversation response surface, identified in FWI-02.

**Implementation form:** A conversational Work Menu/dashboard rendered in an assistant response using supported interactive controls. Each visible action submits its corresponding explicit conversational instruction. The menu is re-rendered when a new response is produced; it is not a permanent application panel.

**Not included:** Standalone Factory OS runtime, native mobile/desktop app, persistent custom slash-command registry, durable toggle database, guaranteed cross-chat state, background execution, autonomous controller, native notifications, or a custom test framework.

## 3. Exact interface layout to implement

The interface must follow this order:

1. **Work Mode header:** Factory OS / Work Mode, current project/goal, active milestone ID/title and truthful milestone status.
2. **Compact milestone dashboard:** subtle dark panel; divider; concise task rows sourced from the current Progress Tracker; status marker plus textual state; divider; NEXT ACTION footer. Do not invent task statuses or percentages.
3. **Three primary action controls, vertically stacked:**
   - NEXT STEP — square-cornered black centre; green two-line outline; silver lettering.
   - RECOMMENDATIONS — square-cornered black centre; blue two-line outline; silver lettering.
   - REALIGN ROADMAP — square-cornered black centre; orange two-line outline; silver lettering.
   Keep the exact order and existing action meanings. Use two nested same-colour outline borders to represent the two outline lines; no fill, pill shape or single-line substitute.
4. **USER INPUT presentation:** immediately below the three primary controls. Show as RESERVED / NOT WIRED. Do not accept or process an input or imply a submission handler.
5. **Supporting controls:** beneath USER INPUT, with AUTO SPEED and FULL AUTO shown independently. Provide explicit ON, OFF and STATUS conversational action requests. Show only confirmed current-session state; otherwise NOT VERIFIED. FULL AUTO ON must always state SIMULATION ONLY and remain a pre-selector until one primary action is selected.
6. **Secondary navigation:** only context-relevant controls such as STATUS, MAIN MENU and CHECKLIST. Do not add decorative or redundant controls.

The Main Menu remains a separate /menu view with eight destinations in the existing order: WORK MODE, SESSION, LIVE STATUS, PROGRESS, MASTER PLAN, DOCUMENTS, DECISIONS & APPROVALS, SETTINGS. Compact two-column layout; SETTINGS may span the final row. Use the general square black/orange/silver appearance for ordinary Main Menu controls. The special double-line green/blue/orange treatment applies only to the three primary Work Mode actions.

## 4. Action routing contract

Each control submits only its named action through the conversation:

- NEXT STEP → request the next eligible authorised task/action. Never bypass an approval, input, safety or scope boundary.
- RECOMMENDATIONS → request grounded recommendations; do not silently apply them.
- REALIGN ROADMAP → request a review of MILESTONES → GOALS → TASKS and present proposed corrections; do not silently mutate authoritative records.
- AUTO SPEED ON/OFF/STATUS → explicit session-only preference request/status; affects route selection only.
- FULL AUTO ON/OFF/STATUS → explicit session-only pre-selector request/status. ON is SIMULATION ONLY. It does not start work; the next selected primary action alone invokes that action in foreground conversational orchestration.
- STATUS → evidence-backed status view.
- MAIN MENU → navigation only.
- CHECKLIST → current active-goal task list from the Progress Tracker.

No control is an approval shortcut. A request is not evidence that a state change or action succeeded.

## 5. State and host-truth contract

- AUTO SPEED and FULL AUTO are independent.
- Both begin as NOT VERIFIED in a new/uncertain prototype context.
- A value may be labelled SESSION-ON or SESSION-OFF only after an explicit selection and confirmation in the current prototype context.
- FULL AUTO SESSION-ON must be labelled SIMULATION ONLY / PRESELECTED — WAITING FOR PRIMARY ACTION; execution lifecycle remains IDLE until a primary action is selected.
- Do not infer current state from older chats, memory, screenshots or repository documents.
- On uncertainty or context loss, revert display to NOT VERIFIED.
- Do not claim durable persistence, cross-chat continuity, background work or a live controller.
- Opening /work, navigation, CONTINUE, STATUS, RESUME or recommendations never changes either setting.
- USER INPUT remains RESERVED / NOT WIRED.

## 6. Dependencies and excluded capabilities

| Dependency/capability | Stage A disposition |
|---|---|
| ChatGPT response controls and conversational action routing | Available |
| Current Progress Tracker and approved specifications | Documentation source; status must be evidence-backed |
| Durable settings store | Unavailable / excluded |
| Native command dispatcher | Unavailable; aliases are conversational conventions |
| Executable policy/approval service | Unavailable; existing conversational approval boundaries apply |
| Persistent autonomous task controller | Unavailable / excluded |
| Automated UI/integration test harness | Unavailable |
| Manual scenario testing | Available within conversation, with stated limitations |
| USER INPUT submission handler | Excluded until separately defined and approved |

## 7. Manual acceptance test plan

Run these checks only after approval of FWI-04:

1. Work Mode header identifies the correct Factory OS goal and active milestone.
2. Checklist rows match the canonical tracker and do not include paused/deferred work.
3. Three primary buttons appear in the exact order.
4. All three primary buttons have black centres, square corners, silver lettering and two coloured outline lines: green, blue and orange respectively.
5. No pill-shaped or solid-filled primary buttons appear.
6. USER INPUT appears immediately below the primary actions and is labelled RESERVED / NOT WIRED.
7. AUTO SPEED and FULL AUTO appear as independent supporting controls below USER INPUT.
8. Unknown states display NOT VERIFIED.
9. Explicit AUTO SPEED ON affects route choice only and does not start work or alter FULL AUTO.
10. Explicit FULL AUTO ON changes only the pre-selector and leaves execution IDLE.
11. FULL AUTO ON is labelled SIMULATION ONLY.
12. Selecting one primary action starts only that selected action in foreground conversation.
13. Any required input, approval, safety, scope or dependency boundary stops the flow.
14. FULL AUTO OFF makes the next primary action use normal/manual behaviour.
15. Opening /work or navigating the menu never silently changes either setting.
16. Main Menu contains the eight destinations in the approved order.
17. Each button submits the action it advertises; unavailable actions are labelled honestly.
18. No response claims durable storage, native registered commands, background execution or standalone runtime.
19. Mobile/narrow-screen rendering keeps labels readable and preserves vertical button order.
20. No USER INPUT submission is processed.

These are manual conversational acceptance checks, not automated native UI tests.

## 8. Rollback and recovery

Because Stage A is response-level and session-scoped, rollback consists of reverting the conversational presentation to the last approved Work Menu specification and marking any uncertain setting NOT VERIFIED. Do not modify repository source or persistent state. If a control behaves incorrectly, stop using that control, report the defect, and return to typed conversational commands while preserving all approval boundaries.

## 9. Exact FWI-04 approval requested

**Requested approval:** Implement the Stage A ChatGPT Work Mode interface exactly within Sections 2–8 of this package.

Approval would authorise:
- Rendering the Work Mode dashboard and Main Menu as conversational response interfaces.
- Rendering the three primary square black buttons with two-line green/blue/orange outlines and silver lettering.
- Wiring those buttons to their corresponding conversational action requests.
- Showing USER INPUT as RESERVED / NOT WIRED only.
- Showing AUTO SPEED and FULL AUTO as independent session-only controls with explicit state requests and truthful limitations.
- Running the 20 manual conversational acceptance checks above.

Approval would NOT authorise:
- Any repository source-code edits or implementation commits.
- Any build, code execution, installation, deployment or dependency/toolchain change.
- Any durable state store, cross-chat persistence or background/autonomous execution.
- Any Stage B standalone application work.
- Any USER INPUT processing.
- Any change to existing authority, approval, safety or scope boundaries.

**Approval record:** The user explicitly approved the exact scope in this package on 19 December 2026: “I APPROVE FWI-04 exactly as defined in FWI-03_Stage-A_Work-Mode_Interface_Implementation_and_Approval_Package_v1.0.md. Proceed with the Stage A ChatGPT Work Mode interface implementation only.” FWI-04 is therefore authorised within Sections 2–8 only. Stage A response-level implementation and manual inspection are in progress. No source-code edits, builds, installation, deployment, persistent storage, Stage B work or USER INPUT processing are authorised.

---
**End of FWI-03 Stage A Work Mode Interface Implementation & Approval Package v1.0**
