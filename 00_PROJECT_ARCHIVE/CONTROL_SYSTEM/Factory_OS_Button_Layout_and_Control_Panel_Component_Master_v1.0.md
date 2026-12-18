# Factory OS — Button Layout & Control Panel Component Master v1.0

**Project:** Factory OS only; independent from MYAI.  
**Status:** APPROVED DESIGN BASELINE — 18 December 2026. Runtime implementation and acceptance remain unverified.  
**Repository:** `PeareMichael/App-Factory-Os`  
**Branch:** `integrated-operating-system-redesign`  
**Authority:** Component Master under the accepted System Master / Component Master hierarchy.  
**Purpose:** Define the base user-interface layout, appearance, navigation and interaction behaviour for Factory OS in ChatGPT and the future standalone Factory OS software.

---

## 1. Authority and scope

This is the canonical Component Master for the Factory OS button layout and control panel. It consolidates the user's approved base appearance and the approved Main Menu and SESSION configuration design from 18 December 2026.

It governs:
- the permanent Factory OS appearance profile;
- main navigation menu and menu-to-command mappings;
- session configuration layout and controls;
- current programme-priority goal editing;
- recommended next-task options, recommendation selection and goal-driven refresh;
- button colour semantics, selection feedback and action truthfulness;
- consistency between the ChatGPT interaction surface and future standalone Factory OS UI.

This document is the approved UI design base for Factory OS. It does not claim that the native application or persistent runtime has been implemented. The ChatGPT-rendered menus are conversational controls; durable settings and runtime behaviour require supported persistence and implementation evidence.

This Component Master is subordinate to platform/safety constraints, protected source documents and the System Master. It does not alter the protected Master Specification v1.0. Where this newly approved priority-goal behaviour conflicts with an earlier session-only goal-selector proposal, this Component Master records the later user decision: the SESSION Current Goal editor changes the current programme priority, not merely a session-local target.

## 2. Permanent appearance profile

The following visual rules are mandatory across Factory OS menus, buttons, controls and panels:

- Black overall background.
- Square or rectangular controls with sharp corners; avoid pill-shaped buttons.
- Black button centres.
- Thin, very subtle orange outlines/edges for standard controls.
- White or silver icons and lettering.
- Green outline with black centre for the single recommended action and for a currently selected option/state where selection feedback is needed.
- Compact, professional, consistent spacing and hierarchy.
- Do not use green as decoration or for ordinary unselected controls.
- Do not change unrelated elements when revising one component. All appearance changes are amendments to this profile.

### 2.1 Colour meaning

| Appearance | Meaning |
|---|---|
| Subtle orange outline, black centre | Standard available control |
| Green outline, black centre | Recommended action or selected/active option |
| White/silver icon and text | Standard foreground content |

Green selected-state styling must remain distinguishable from the green recommended-action treatment through context and accessible text labels. Colour must never be the only indication of state.

## 3. Main Menu

The Main Menu is opened by `/menu`. It uses the permanent appearance profile and contains:

1. **WORK MODE** — opens Work Mode using `/work`.
2. **SESSION** — opens SESSION configuration using `/session`.
3. **LIVE STATUS** — opens the current operating status view.
4. **PROGRESS** — opens progress and outstanding tasks.
5. **MASTER PLAN** — opens the programme roadmap.
6. **DOCUMENTS** — opens specifications and records.
7. **SETTINGS** — opens system settings, including AUTO and SPEED controls.

The Main Menu may use a compact two-column grid, with SETTINGS spanning the full row where appropriate. The Overview/programme area lists the major Factory OS components and workstreams as information, not as extra submenu buttons. Current programme structure references DEV1, DEV2, ExMod and other registered Factory OS components only where supported by authoritative records. MYAI remains a separate programme and must not be merged into Factory OS.

The `/work` command activates Factory OS Work Mode and automatically displays the Work Menu. The `/menu` command displays the Main Menu. The `/session` command displays SESSION configuration.

## 4. SESSION configuration — approved base layout

The SESSION screen is opened by `/session`. Its section order is:

1. Current Goal.
2. Session Type.
3. Work Intensity.
4. Duration.
5. Session Behaviour:
   - Recommended Next Task;
   - Work Behaviour;
   - Additional Behaviour Instructions.
6. Confirm Session.

The phrase **“Priority Goal”** is not displayed as a section heading. The visible heading is **CURRENT GOAL**.

### 4.1 Current Goal

- Display the currently active programme-priority goal at the top of SESSION.
- Do not use a blank user-goal entry field as the primary control.
- Provide an editable text input directly above the **CHANGE GOAL** button.
- The input is prefilled with the current programme-priority goal.
- **CHANGE GOAL** applies the edited value as the new current programme priority; it is not merely a session-only goal override.
- Do not fabricate the current goal. If no authoritative current goal can be verified, show that it is unavailable and request/select a valid goal rather than displaying an illustrative example as fact.

### 4.2 Session Type

Provide four selectable square controls:
- Standard
- Deep Work
- Intensive
- Custom

### 4.3 Work Intensity

Provide four selectable controls:
- Relaxed
- Normal
- Focused
- Maximum

### 4.4 Duration

Provide five selectable controls:
- 15 min
- 25 min
- 45 min
- 60 min
- Unlimited

The selected value must be visibly indicated. Selecting a profile, intensity or duration changes session configuration only; it does not grant permissions or change AUTO/SPEED.

### 4.5 Recommended Next Task

The section heading is **RECOMMENDED NEXT TASK**.

It contains:
- a list of several valid next-task options related to the current goal;
- one distinct green **FACTORY OS RECOMMENDATION** showing the single recommended next task;
- an **ACCEPT RECOMMENDATION** button;
- a separate manual option-selection route for choosing another listed task.

Recommendation options must be derived from the current authoritative goal, roadmap, outstanding tasks, dependencies, blockers and approval boundaries. They must not be generic filler or invented project facts. If the relevant records are unavailable, disclose that and ask for the missing information instead of fabricating options.

**ACCEPT RECOMMENDATION** automatically selects and applies the task shown in the green recommendation as the active next task for the session. It must not merely select an unrelated list item, reopen a recommendation prompt, or claim execution has started. If execution requires approval, the button presents the exact approval request rather than bypassing it.

Choosing another option manually sets that chosen task as the session's active next task. The green recommendation remains the Factory OS recommendation unless the task-selection state is explicitly refreshed.

### 4.6 Goal-driven recommendation refresh

When the user edits and applies a new Current Goal:

1. Save/update the current programme-priority goal through the authorised goal-management operation.
2. Re-read the authoritative goal and related roadmap/task records.
3. Reassess outstanding tasks, dependencies, blockers and approval requirements.
4. Remove options that no longer support the new goal.
5. Generate a refreshed set of valid Recommended Next Task options.
6. Generate exactly one new green Factory OS recommendation.
7. Reset the active next-task selection to the new recommendation.
8. Refresh the displayed task options and recommendation together.

No old-goal recommendation may remain presented as current after the new goal has been applied. If the goal change cannot be saved or task records cannot be refreshed, show the failure/limitation and do not pretend the menu updated successfully.

### 4.7 Work Behaviour

Provide these selectable choices:
- Continue until user input is required.
- Stop at end of each task.
- Work in milestones.

Only one choice is active at a time. This is a session progression preference, not an expanded permission.

### 4.8 Additional Behaviour Instructions

Provide a multiline text input for optional session-specific instructions. These remain subordinate to system rules, permissions, protected boundaries and the approved goal/task scope.

### 4.9 Confirm Session

The **CONFIRM SESSION** button confirms the displayed configuration. It must show or submit the selected goal, session type, intensity, duration, active next task, work behaviour and additional instructions. It must not imply a timer, background process or work execution has started unless the runtime actually supports and verifies that result.

AUTO and SPEED remain independent settings. Confirming a session must preserve their existing states and must not silently toggle either one.

## 5. Interaction and state rules

- Every visible button must perform the action its label advertises.
- A displayed recommendation is not execution approval.
- Navigation buttons open views; they do not silently alter task or goal state.
- A goal update and task refresh must use the same authoritative state/records as other Factory OS goal, roadmap and task views.
- Selected state, recommended state, pending state, blocked state and completion state must be distinguishable in text as well as colour.
- Preserve unrelated session settings and checkpoints when changing one setting.
- Never report a goal/task update as successful until the underlying operation reports success.
- Do not claim persistent cross-session state in ChatGPT unless it is actually stored and reloaded from an authoritative persistent source.
- The same canonical operation must be used by typed commands, buttons and future native controls.

## 6. Authority, safety and implementation boundaries

This Component Master defines approved design and behaviour. It does not itself authorise:
- source-code edits;
- application builds or tests;
- downloads or installations;
- releases, publishing or deployment;
- destructive changes or permission changes;
- changes to protected documents.

Those actions retain their existing specific approval requirements. Documentation changes to this Component Master and related approved documentation may be made within the user's explicit documentation instruction.

## 7. Acceptance criteria

The design is accepted when:
1. Main Menu and SESSION use the permanent black/orange/green appearance profile.
2. Main Menu contains the seven listed navigation controls, including SESSION.
3. SESSION displays Current Goal at the top and an editable input immediately above CHANGE GOAL.
4. Current Goal represents the programme priority, not a session-only override.
5. Session Type, Work Intensity and Duration contain the exact options listed here.
6. Recommended Next Task presents multiple valid options and one distinct green recommendation.
7. ACCEPT RECOMMENDATION applies the green recommendation as the active next task.
8. Manual selection of another task remains available.
9. Applying a changed Current Goal refreshes task options and the single recommendation from the new goal's records.
10. Work Behaviour and Additional Behaviour Instructions remain present.
11. Confirm Session preserves AUTO and SPEED independently and does not falsely claim execution or timer start.
12. No illustrative example is presented as a verified live goal or task.
13. All actions obey canonical command routing, permission and approval rules.

Design approval is recorded. Implementation, repeatable tests, verification and runtime acceptance remain separate lifecycle states.

## 8. Change history

- **2026-12-18 — v1.0:** Created as the canonical Button Layout & Control Panel Component Master. Consolidates the approved permanent appearance profile, Main Menu, SESSION layout, Current Goal editing, goal-driven task recommendation refresh, accept-recommendation behaviour and session controls.
