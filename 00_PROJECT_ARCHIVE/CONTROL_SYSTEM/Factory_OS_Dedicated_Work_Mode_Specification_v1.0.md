# Factory OS — Dedicated Work Mode Specification v1.0

**Project:** Factory OS (independent of MYAI)  
**Decision ID:** FACTORY-DEC-WORK-001  
**Date:** 2026-12-18  
**Category:** SYSTEM RULE / DESIGN CHANGE  
**Status:** ACCEPTED — user-confirmed system requirement  
**Implementation status:** RECORDED / PLANNED — specification only; runtime behaviour is not implemented or verified.  
**Activation command:** `/work`  
**Authority:** Supplements the Factory OS Behaviour Specification, Control System Specification and Control Panel Integration Specification. Does not modify the protected Master Specification v1.0.

## 1. Purpose

Dedicated Work Mode is a permanent Factory OS operating mode for sustained, low-interruption work. It is not merely a temporary chat formatting preference or a static menu. It coordinates the current task, work progression, relevant controls, truthful activity visibility, user-input requests, approval gates and session continuity.

The initial implementation target is the Factory OS ChatGPT control surface. A later native Factory OS interface should preserve the same behaviour through a persistent menu, status area and input field.

## 2. Activation and recommended startup sequence

The user activates the mode with `/work`.

On activation, the system should:
1. Resolve the active Factory OS project, session, goal, workstream, workflow, task and latest verified checkpoint.
2. Restore the exact unfinished work and pending decisions without confusing Factory OS with MYAI.
3. Present the Dedicated Work Menu with actions relevant to the recovered context.
4. Start the recommended operating sequence, unless a required decision, approval or blocker prevents it:
   - **CONTINUE** — resume the current authorised task.
   - **SPEED** — choose the shortest practical safe route without weakening safeguards.
   - **STATUS** — establish and display the evidence-backed current state.
   - **PROGRESS TRACKER** — use the shared tracker as the authoritative task, milestone, dependency, blocker and evidence view.
   - **AUTO** — continue through routine, reversible work already within approved scope.
5. Enter the continuous work loop in Section 4.

This is the recommended startup order and operating policy, not a claim that each label is already an executable command or that pressing a button itself performs work. The command registry and runtime must define and test the actual handlers.

## 3. Dedicated Work Menu — contextual and useful

The Work Menu must be a compact, button-first control surface. It must show the most useful actions for the active project, task, workflow stage and current state. It must not be a fixed wall of generic buttons.

### 3.1 Persistent core controls

Expose these core controls where relevant:
- **CONTINUE** — resume the current eligible task or work loop.
- **SPEED** — use the fastest practical safe route.
- **STATUS** — show verified current task, milestone, blockers and next action.
- **PROGRESS TRACKER** — open the shared evidence-backed tracker.
- **WORK MENU** — return to the contextual work menu.
- **CHECKPOINT** — save a verified checkpoint when the operation is available and permitted.
- **HOLD / PAUSE** — pause work safely and preserve the current position.
- **RESUME** — restore the latest verified checkpoint.

Whenever CONTINUE is displayed, display SPEED as a separate control alongside it. Do not represent a navigation button as approval.

### 3.2 Contextual work actions

Add only actions useful to the current context. Examples include:
- inspect repository / branch / files;
- review specification or architecture;
- record an accepted decision;
- resolve a documented conflict;
- review requirements or dependencies;
- inspect build readiness;
- review source changes or a diff;
- run an authorised test;
- inspect evidence or test results;
- prepare handover;
- review pending approvals;
- open the current task or relevant document.

The menu should prioritise the next actionable step and may group secondary actions under a concise **More** or relevant category view. It must not expose irrelevant controls merely to fill space.

### 3.3 Button contract

Every button must have a clear label and perform the action it advertises. Button and typed-command paths must resolve through the same command definitions and policy checks. Show unavailable actions as unavailable with a reason, or omit them when they are not useful. Consequential actions require a separate exact-scope confirmation/approval. No button, menu, mode, AUTO, SPEED, CONTINUE or FULL AUTO selection grants permission.

### 3.4 Input field

Keep a user response/input box at the bottom of the interface at all times where the platform supports that layout. It remains available for typed commands, answers and new instructions. Do not require the user to type when a suitable button is available.

## 4. Continuous work loop

Dedicated Work Mode is continuous by default. After activation and initial context resolution, it should repeat the following cycle automatically:

1. Read the authoritative Progress Tracker and current verified checkpoint.
2. Identify the next eligible task in the active approved goal/workstream and its dependencies.
3. Select the shortest practical safe route (SPEED).
4. Check scope, preconditions, permissions and approval requirements.
5. Carry out the task using AUTO only for routine, reversible actions already within the approved scope.
6. Verify the actual result using relevant evidence.
7. Update the shared task/progress/evidence records and create a checkpoint at meaningful milestones or before a risky transition.
8. Refresh the work indicator and contextual Work Menu.
9. Select the next eligible task and repeat.

The loop must not create a competing task database. The Progress Tracker and existing authoritative project records remain the source of truth.

### 4.1 Stop / wait conditions

Pause the loop and request user input only when:
- essential information or a genuine decision is missing;
- explicit approval is required;
- a material blocker prevents safe progress;
- the available next actions would expand scope or conflict with an approved requirement;
- no eligible authorised task remains;
- the user selects HOLD / PAUSE / STOP.

When the user resolves a blocker or supplies the required approval, resume from the checkpoint and continue the loop. Silence is never approval. If no eligible work remains, report that state and offer relevant next actions rather than inventing work.

### 4.2 Approval boundaries

AUTO, CONTINUE, SPEED, `/work`, menu selection and workflow selection do not grant new permissions. Source-code edits, builds, execution, installations, downloads, toolchain changes, destructive actions, paid services, releases and other gated operations remain subject to explicit approval for the exact scope. Work Mode may prepare, inspect and plan within its existing authority, then stop at the relevant gate.

## 5. Green activity indicator and status area

The interface should provide a persistent, clearly visible status area at the bottom of the work surface, visually using green text/indicator while genuine work is actively being performed.

Preferred active wording:
- **FACTORY OS WORKING**
- A short truthful description of the current action, such as “Reviewing command specifications” or “Updating the roadmap”.

The indicator must change to an accurate state when work is:
- **WAITING FOR YOUR INPUT**
- **AWAITING APPROVAL**
- **BLOCKED**
- **PAUSED**
- **COMPLETED**
- **IDLE**

Do not leave a green working indicator active when no work is being performed. Do not fabricate progress, background activity, elapsed time or live execution. If the platform cannot provide a persistent bottom status component, use the closest supported truthful status presentation and record the UI limitation; do not pretend the native persistent UI exists in ChatGPT.

## 6. Pre-idle / impending-timeout prompt

When the platform exposes a reliable impending-idle or impending-timeout signal, Work Mode should ask the user at the last practical opportunity before that transition—not at an arbitrary timer or routine interval.

Recommended prompt:
**“Before this session goes idle, do you need anything else?”**

Provide relevant clickable actions, normally:
- **CONTINUE** — continue the current work if the session remains active.
- **I NEED SOMETHING** — let the user add an instruction.
- **PAUSE & CHECKPOINT** — preserve progress and pause safely.

The prompt should be shown only when a genuine platform signal or reliable indication makes an idle/timeout transition imminent. If ChatGPT does not expose such a signal, the system cannot know the exact timeout in advance and must not claim that it can. It may only prompt at the last reliable opportunity available. It cannot guarantee that a prompt will appear before an unexpected timeout.

No execution is implied after the session times out, the application is closed or the platform stops the interaction. Work Mode must not claim background continuation without a real, verified background execution capability. A checkpoint should preserve the exact next action for recovery.

## 7. Communication behaviour

- Button-first, low-interruption interface.
- Avoid unnecessary typed assistant narration, routine progress paragraphs and repeated summaries.
- Show the contextual Work Menu and concise truthful status instead.
- Ask a question only when user input is necessary to proceed safely or correctly.
- Whenever a question or decision is presented, show relevant clickable answer buttons wherever supported; accept typed answers as well.
- When blocked, identify the exact missing input, decision or approval and show only relevant choices.
- Provide a concise completion/result message when a meaningful task or work session finishes.
- Do not suppress important risks, approval requests, failures or limitations merely to keep the interface quiet.

## 8. Session and continuity rules

- Work Mode is a session-scoped operating mode activated by `/work`; it does not silently change the active project.
- It applies persistent Factory OS system rules while active and preserves project separation from MYAI.
- Maintain one foreground active work session unless the user explicitly requests otherwise.
- At meaningful milestones and before a known impending idle transition, save and verify a checkpoint where the available tools and permissions allow.
- Checkpoints must include current task, completed work, outstanding work, decisions, approvals, blockers, evidence references and exact next action.
- If the session ends unexpectedly, the next `/work` activation should recover from the latest verified checkpoint, not claim that work continued while idle.

## 9. Acceptance criteria for future implementation

The feature is not implemented or accepted as operational until tests demonstrate:
1. `/work` activates the correct Factory OS session mode and does not activate MYAI.
2. Startup restores the latest verified context and presents the recommended control sequence.
3. The Work Menu adapts to current tasks, workflow stage, permissions and blockers.
4. Core and contextual buttons resolve to the same registered operations as typed commands.
5. The response box remains available in the intended interface.
6. The continuous loop selects only eligible tasks from authoritative records and repeats after verified completion.
7. The loop stops correctly for missing input, approval, blockers, pause/stop and lack of eligible work.
8. AUTO, SPEED, CONTINUE and menu buttons cannot bypass approval gates.
9. The green indicator accurately reflects active, waiting, blocked, paused, completed and idle states.
10. The pre-idle prompt responds to a genuine platform-provided warning/signal and does not claim unsupported timeout prediction.
11. Checkpoint and recovery tests restore the exact unfinished task and next action.
12. Tests verify no false claims of background work, persistence, live activity or successful completion.

## 10. Authority and limitations

This specification records the user's accepted system requirements and the recommended detailed design. It does not prove that the ChatGPT interface currently supports a persistent bottom menu, input box, green live status, impending-timeout signal or continuous background execution. Those capabilities must be implemented and tested in the eventual Factory OS runtime, and ChatGPT-specific behaviour must remain truthful about platform limitations.

This documentation update does not authorise source-code implementation, builds, execution, installations, downloads, toolchain changes, merges or other separately gated actions. The protected Master Specification v1.0 remains unchanged.

## 11. Change history

- 2026-12-18 — v1.0 created — records accepted Dedicated Work Mode requirements: `/work` activation, recommended startup sequence, continuous authorised work loop, contextual Work Menu, bottom input field, green activity indicator, minimal questions, approval gates, checkpoint/recovery and last-practical-moment pre-idle prompt.


## 3.5 AUTO and SPEED toggle behaviour — accepted change

AUTO and SPEED are independent session settings, not menu-navigation actions.

- **AUTO** has an explicit ON/OFF toggle. When ON, it permits continuation through routine, reversible work that is already within the approved scope. When OFF, automatic progression stops; the user may still issue individual commands.
- **SPEED** has an explicit ON/OFF toggle. When ON, choose the shortest practical safe route. When OFF, do not apply the accelerated/shortest-route preference by default.
- Each setting retains its own state independently. Changing one must not change the other.
- The current Work Menu presentation is preserved exactly as displayed and accepted by the user. AUTO and SPEED toggle controls/state must not add, remove, reorder, rename, or rearrange any menu item, nor change the menu's layout or wording.
- The displayed state must accurately show whether each setting is ON or OFF. Do not imply that either setting is active when it is not.
- Neither toggle grants permission, expands scope, or bypasses approval, safety, verification, or stop conditions.
- These are accepted interaction requirements; persistent storage and runtime toggle behaviour remain unimplemented until the Factory OS runtime supports and passes tests.

## 12. Change history

- 2026-12-18 — accepted update — AUTO and SPEED defined as independent ON/OFF session toggles; existing Work Menu layout and wording explicitly preserved.


## 3.6 FULL AUTO toggle — accepted addition

FULL AUTO is a distinct operating control in the Dedicated Work Menu, separate from CONTINUE, AUTO and SPEED. It has an explicit ON/OFF state and must display the state confirmed by the authoritative controller/session store.

- **FULL AUTO ON** delegates end-to-end goal orchestration: planning, ordinary decisions, selection of the next task, authorised execution coordination, monitoring, safe recovery, verification and completion reporting.
- **FULL AUTO OFF** stops new autonomous task scheduling and safely pauses at an operation boundary, preserving completed work and a verified checkpoint where supported.
- FULL AUTO does not change the state of AUTO, SPEED or CONTINUE. Those controls remain independent.
- FULL AUTO must be presented as one additive control. Preserve the existing menu hierarchy, labels and order of existing controls; do not redesign or rearrange the menu as part of this addition.
- Show OFF, ON, AWAITING APPROVAL, BLOCKED, COMPLETED or UNAVAILABLE as appropriate. Never display ON unless the authoritative state confirms it.
- If no persistent runtime state store exists, label the control as unavailable or session-scoped; do not imply cross-chat persistence or background execution.
- The toggle is a controller request, not an approval. Every proposed operation still passes through the Command Gateway, Policy Engine and Approval Manager.
- Full controller behaviour, state transitions, approval boundaries, recovery and acceptance tests are defined by [Factory OS Full AUTO Controller Specification v1.0](../UNIFIED_SYSTEM/Factory_OS_Full_Auto_Controller_Specification_v1.0.md).

## 3.7 FULL AUTO commands

- `/full-auto on` — request activation for the active goal/session.
- `/full-auto off` — request safe deactivation.
- `/full-auto status` — show authoritative state, goal, current task, phase and blocker.

Button and text command paths must invoke the same canonical operations. A command request is not confirmation that the requested state change succeeded.

## 12. Change history — Full AUTO addition

- 2026-12-18 — user-authorised Full AUTO addition — distinct ON/OFF control added to the Dedicated Work Menu contract; independent from AUTO, SPEED and CONTINUE; controller and approval boundaries defined in the Full AUTO Controller Specification. Runtime implementation remains pending the software foundation.

## 3.8 Hidden `/work` startup system-integrity check — accepted addition

Every invocation of `/work` must automatically run a hidden startup recovery and validation routine before the Work Mode interface is activated or work begins. This is an internal startup procedure, not a separate user-facing command.

The routine must:

1. **Recover authoritative system context:** inspect the available Factory OS system memory, accepted decisions, governing specifications and current-chat context. Prefer the latest authoritative source; distinguish accepted rules from proposals, superseded rules and unverified assumptions.
2. **Validate interface requirements:** check the current menu contract, required visible controls, button labels/order, navigation behaviour, input availability and the always-show-active-mode requirement.
3. **Validate command wiring:** check that visible buttons and typed commands map to the correct registered command definitions and handlers, and that unavailable or unverified handlers are not represented as working.
4. **Recover automation settings and route policy:** establish the available authoritative ON/OFF states for the two independent automation controls, **AUTO SPEED** and **FULL AUTO**, plus any other applicable independent settings. Treat **SPEED** as the fastest-practical-safe-route policy in Dedicated Work Mode, not as a separate setting or toggle; do not infer separate AUTO or SPEED ON/OFF states. Never infer an ON/OFF state from an earlier conversation if a current authoritative state is available; if no authoritative state can be read, mark AUTO SPEED or FULL AUTO **NOT VERIFIED** or **UNAVAILABLE**.
5. **Recover work continuity:** identify the active Factory OS project, session, goal, workstream, current task, latest verified checkpoint, outstanding work, blockers and pending approvals. Keep Factory OS separate from MYAI.
6. **Run a consistency check:** identify conflicts, missing dependencies, stale interface definitions or incompatible command rules. Apply the highest-authority current rule where the hierarchy resolves the conflict; otherwise preserve the conflict and stop only the affected operation for clarification.
7. **Activate the interface:** after the checks, show the Work Mode menu with CONTINUE clearly available, show the active mode and truthful setting states, and proceed with the normal `/work` startup sequence and authorised work loop.

The check must be performed automatically on every `/work` activation, including in a new chat when the relevant system memory and project records are available. The user must not need to issue a separate recovery or validation command.

**Visibility and truthfulness:** The routine itself is hidden; its outcome is reflected in the correct visible interface and truthful status. Do not expose internal diagnostic detail unless a material conflict, missing source, unavailable capability or user decision requires it. Do not claim that memory, repositories, runtime stores or interface handlers were checked unless the relevant source/tool was actually accessible and checked. Record unavailable checks as unavailable rather than silently passing them.

**Authority and limits:** This startup check does not create new permissions, change AUTO/SPEED/FULL AUTO settings, approve actions, bypass approval gates or authorise repository writes, code changes, builds, execution, installations, releases or destructive actions. It validates and restores the existing authorised system context only. If the check detects a material conflict affecting safety, authority or the next action, pause that action and request the minimum necessary input.

**Acceptance tests:** Future implementation must verify that (a) every `/work` invocation triggers the routine before menu activation; (b) the latest authoritative system rules and interface requirements are recovered; (c) the Work Menu always exposes CONTINUE; (d) commands and buttons resolve to the same registered handlers; (e) independent mode states are recovered without inference; (f) stale/conflicting rules are detected and handled by authority; (g) unavailable memory or runtime sources are reported honestly; and (h) no approval or permission boundary is bypassed.

## 12. Change history — hidden startup integrity check

- 2026-12-18 — user-authorised addition — every `/work` activation must run a hidden system-memory recovery, interface/command validation, operating-state recovery, continuity restoration and consistency check before activating the Work Mode menu. The routine is a specification requirement; runtime implementation and cross-chat persistence remain unverified.

## 3.9 Permanent recommended next-action button — accepted addition

The Dedicated Work Menu must always display one prominent **green recommended-action button** as a permanent control, including when the recommended action changes. This is separate from the persistent **CONTINUE** control; neither replaces or hides the other.

- The button label must name the specific next action recommended by Factory OS (for example, **CONTINUE DOCUMENT CROSSWALK**), not merely say “Recommended”.
- Select the recommendation from the current goal, task, verified project state, dependencies, blockers and applicable approval boundaries.
- Refresh the recommendation whenever the task state or best next action changes. Do not leave a stale recommendation displayed.
- Activating the button must invoke the named recommended action through the same registered command/handler and policy checks used by its typed-command equivalent. It must not merely open an unrelated menu or claim that work has started before the action is invoked.
- If the next step requires user input or approval, the button must clearly lead to that exact decision/approval request; it must not perform the gated action.
- Do not recommend unavailable, unverified or unauthorised operations as executable. If no safe actionable recommendation exists, show the appropriate blocked/waiting state and a truthful next-step label.
- Preserve the existing menu hierarchy and all existing controls, including CONTINUE and the separate SPEED control. The green button is additive and must not reorder or remove existing controls.
- The recommendation is guidance, not permission. All existing scope, approval, safety and verification rules remain in force.

**Runtime note:** This is an accepted interface requirement. Persistent display, dynamic recommendation selection and button-handler execution are not claimed to exist until implemented and tested in the Factory OS runtime.

## 12. Change history — recommended next-action control

- 2026-12-18 — user-authorised addition — permanent green recommended next-action button added to the Work Menu contract; it dynamically names and invokes the best eligible next action while remaining separate from CONTINUE and subject to all existing approval gates.


## 3.10 Timed Work Session setup and profiles — accepted addition

The Dedicated Work Menu must include a **WORK SESSION** setup area so the user can configure a focused session before starting work. Place the controls in this order:

1. **Duration input** — a clearly labelled numeric text-entry field where the user specifies the session length in minutes.
2. **Session profile selector** — selectable presets displayed directly below the duration input:
   - **Quick** — short, focused task completion.
   - **Deep Work** — sustained, uninterrupted work on the current task.
   - **Full Work** — progress through the current goal and eligible dependencies within the session.
   - **Review** — inspect, review, verify and test within existing permissions.
   - **Planning** — organise goals, tasks, priorities and dependencies.
3. **Work intensity selector**:
   - **Normal** — balanced pace and context switching.
   - **Focused** — minimise distractions and unnecessary context switching.
   - **Intensive** — maximise useful progress within the approved scope.
4. **START WORK** button — starts the configured timed session only after the user selects it.

The duration input must be visible above the profile choices, with all five profiles selectable before START WORK. The selected duration, profile and intensity must be visible in the session summary before the session begins. Validate that the duration is a positive, supported value; reject empty, invalid or out-of-range entries with a clear explanation.

### Session behaviour

- FOCUS is a distinct timed session mode managed by the Work Session Controller. It does not replace or merge the independent AUTO and SPEED settings.
- The selected profile configures the session's work strategy; it must not silently toggle AUTO, SPEED or FULL AUTO, change permissions, expand scope or bypass approval gates.
- In particular, **Full Work** is a session profile, not FULL AUTO and not permission to perform restricted actions.
- The selected intensity controls work pacing and context-switching preference; it does not grant autonomy or permission.
- Once started, the session should maintain a truthful remaining-time display and continue eligible work until the time limit, a genuine blocker, a required approval/input, a user stop/pause request or completion of eligible work.
- When the time limit is reached, stop scheduling new work and finish only the current safe operation boundary. Create/verify a checkpoint where supported, then provide a concise session report and exact next action. Never abandon an operation in an unsafe intermediate state.
- If a safe milestone can be completed within the remaining time, prioritise it; do not extend the session automatically.
- Preserve unfinished work and the exact next action for a later session.

### Session controls and commands

The active session should provide:
- **PAUSE** — pause at a safe operation boundary and preserve session state.
- **RESUME** — resume the same configured session and remaining duration where the runtime can verify it.
- **EXTEND** — let the user add time explicitly.
- **STOP** — end the session safely, checkpoint and report.
- **CHECKPOINT** — record the verified current position.
- **REPORT** — show session outcomes and outstanding work.

Proposed command forms:
- `/focus <minutes>` — configure/start a timed focus session using the default profile and intensity, unless supplied through the menu.
- `/focus stop` — request safe session termination.
- `/focus status` — show verified session state and remaining time.
- `/focus pause` and `/focus resume` — pause/resume the configured session.
- `/focus extend <minutes>` — request an explicit duration extension.

Menu buttons and typed commands must invoke the same registered operations. A button press or command request is not proof that the session started or that a timer is running.

### Acceptance criteria

Future implementation must verify that:
1. The duration input appears above the profile selector.
2. All five profiles and all three intensity levels can be selected before START WORK.
3. Invalid durations are rejected.
4. START WORK starts the exact displayed configuration and reports the authoritative session state.
5. AUTO, SPEED and FULL AUTO retain their independent states.
6. Full Work profile does not activate FULL AUTO or bypass permissions.
7. Pause, resume, extend, stop, checkpoint and report behave as specified.
8. Timer expiry safely stops new task scheduling, preserves a verified checkpoint and reports unfinished work.
9. Remaining time is based on a real, reliable timer source; no fabricated countdown or background activity is shown.
10. If persistent timing or background execution is unavailable, the interface labels the capability unavailable and does not claim a timed autonomous session is running.

**Runtime note:** This is an accepted Work Menu design requirement. The visible configuration can be represented in the ChatGPT interaction surface, but a persistent countdown, reliable session timer, automatic expiry handling and background continuity are not implemented or verified until the Factory OS runtime passes the acceptance tests.

## 12. Change history — timed Work Session setup

- 2026-12-18 — user-authorised addition — duration input, five selectable session profiles, three work-intensity levels and START WORK control added to the Dedicated Work Menu specification. Timed session lifecycle, controls, command forms, safe expiry and runtime acceptance criteria recorded.


## 3.11 Work Session menu-launch button — accepted addition

The main Dedicated Work Menu must include a clearly labelled **WORK SESSION** button. Selecting it opens the separate **WORK SESSION configuration view** defined in Section 3.10; it does not start a session.

The configuration view must show, in order, the duration input, the five session profiles, the three intensity choices and the **START WORK** button. The user must be able to return to the main Work Menu without starting a session or losing the current task/checkpoint.

The WORK SESSION launcher is a navigation control only. It must not change AUTO, SPEED or FULL AUTO, start a timer, or imply that a session is active. Only the explicit START WORK action requests session start, and the runtime must report the authoritative result.

Add a matching typed command, **`/work-session`**, to open the configuration view. The button and command must invoke the same navigation handler. Do not confuse this launcher with **`/focus <minutes>`**, which is the proposed direct timed-session command.

**Acceptance criteria:** the main Work Menu displays the WORK SESSION button; selecting it opens the configuration view without starting work; returning preserves the current work context; and the button/command do not alter mode states or permissions.

## 12. Change history — Work Session launcher

- 2026-12-18 — user-authorised addition — added a WORK SESSION button to the main Work Menu to open the timed-session configuration view without starting a session.


## 3.12 Work Session goal selector — accepted addition

The WORK SESSION configuration view must include a **SESSION GOAL** selector so the user can choose what the timed session should work towards. Place it after the session profile choices and before the work-intensity selector.

The selector must:
- Present available goals from the authoritative Factory OS goal/roadmap records, with concise goal names and enough context to distinguish them.
- Include the current active goal when one exists, while allowing the user to choose another eligible recorded goal.
- Allow a specific eligible task under a goal to be selected when the user wants a narrower session target.
- Offer **Custom session goal** for a goal stated by the user for this session only. It must be clearly marked session-only and must not be silently added to or replace the programme roadmap.
- Require one primary session goal. If the selected goal has eligible dependencies, the session may work through those dependencies only where they are within the goal's approved scope and existing permissions.
- Show the selected goal clearly before **START WORK**. If no authoritative goal records can be read, say so and allow a user-entered session-only goal rather than inventing a goal list.

Selecting a session goal sets the target for that session only. It does not change the programme's active goal, roadmap order, task priorities, workstream, approvals or permissions. Changing the session goal must preserve the current checkpoint and must not discard existing work. If the selected goal is blocked, unavailable or outside the current authorised scope, explain why and request the necessary user decision instead of silently switching targets.

**Acceptance criteria:** the selector lists only grounded available goals/tasks; the user can choose a recorded goal, a specific eligible task or a custom session-only goal; the selected target is visible before start; and selection does not mutate the programme goal, roadmap, permissions or approval state.

## 12. Change history — Work Session goal selector

- 2026-12-18 — user-authorised addition — added a SESSION GOAL selector to the timed Work Session configuration, with authoritative goal choices, optional task-level targeting and a session-only custom goal. Selection does not alter the programme's active goal or permissions.


## 3.14 Superseding Work Menu automation controls — user-confirmed decision

**Status:** CONFIRMED BY USER — 18 December 2026  
**Authority:** This section supersedes conflicting earlier Work Menu toggle-presentation requirements in Sections 3.5 and 3.6. Earlier entries remain in the history for traceability.

The Work Menu must expose exactly two independent ON/OFF automation controls:

1. **AUTO SPEED** — one control for the existing speed/efficiency preference: ON selects the shortest practical safe route; OFF leaves the default pacing/route selection in place. It does not enable FULL AUTO.
2. **FULL AUTO** — one separate control for the existing Full AUTO orchestration behaviour, subject to its controller specification and all existing approval boundaries.

**Menu and behaviour constraints:**
- AUTO SPEED and FULL AUTO remain separate controls. Do not merge them into one toggle or make one toggle change the state of the other.
- Do not show separate AUTO or SPEED toggle buttons in addition to AUTO SPEED.
- No other hidden command, startup check, recovery routine, continuity feature, supporting subsystem or existing Work Menu feature receives a new ON/OFF button under this decision.
- All other Work Menu items, hidden commands, startup checks, activation behaviour, labels, order, layout and operating rules remain unchanged unless separately approved.
- Entering /work must not silently switch AUTO SPEED or FULL AUTO ON. It must recover/read their authoritative states where available and display truthful states; if no authoritative state is available, show NOT VERIFIED or UNAVAILABLE rather than assuming ON.
- The hidden /work startup integrity/recovery routine remains in place and continues to perform its documented checks. This decision does not disable, expose as buttons, or alter those checks.
- Neither control grants permission, expands scope or bypasses policy, approval, safety, verification or stop conditions.
- Existing runtime limitations remain: do not claim persistent toggle storage or operational handlers until implemented and tested.

**Acceptance checks:**
1. The Work Menu exposes AUTO SPEED and FULL AUTO as the only automation ON/OFF controls.
2. Each control changes only its own state.
3. No separate AUTO or SPEED toggle is displayed.
4. No other hidden feature gains an ON/OFF button.
5. Entering /work does not silently enable either control.
6. Existing hidden startup checks and all other menu behaviour remain unchanged.
7. Missing/unavailable authoritative state is reported truthfully.
8. All existing approval and safety boundaries remain effective.

## 12. Change history — superseding automation-control decision

- 2026-12-18 — user-confirmed update — Work Menu automation controls standardised to two separate ON/OFF controls, AUTO SPEED and FULL AUTO. Earlier separate AUTO/SPEED toggle presentation is superseded. All other menu features and hidden checks remain unchanged; neither control is silently enabled by /work. Runtime implementation and verification remain pending.


## 3.15 Three primary Work Mode action buttons — user-confirmed

**Status:** USER-CONFIRMED DESIGN — 18 December 2026  
**Authority:** Adds the three primary action controls to the existing Work Menu. It does not replace the Work Menu, hidden startup checks, existing secondary controls or any approved operating rules.

The primary Work Mode action area must display exactly these three controls, stacked vertically in this order:

1. **NEXT STEP** — green outline, black centre. Executes the current authorised next task/action. It remains the primary execution control and retains its established label, position and behaviour.
2. **RECOMMENDATIONS** — blue outline, black centre, directly underneath NEXT STEP. Opens recommendations for improving the current plan/task route, grounded in the current goal, roadmap, tasks, dependencies, blockers and approval boundaries. It does not silently apply a recommendation.
3. **REALIGN ROADMAP** — standard Factory OS control styling (subtle orange outline, black centre). Reviews and realigns the roadmap hierarchy in this order: **MILESTONES → GOALS → TASKS**. It identifies overlap, duplication, unnecessary work, misplaced priorities and broken dependencies, then presents the exact safe corrections or approval requests.

The three controls form one operating cycle:
- **REALIGN ROADMAP = ORGANISE**
- **RECOMMENDATIONS = IMPROVE**
- **NEXT STEP = EXECUTE**

The visual order remains NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP. The conceptual cycle does not change the button order.

All three controls must use the same canonical command/handler and policy checks as their typed-command equivalents. They must report unavailable data, blocked actions and required approvals truthfully. REALIGN ROADMAP may inspect and prepare a realignment without approval; changes to authoritative roadmap records must follow existing approval and change-control requirements. No control grants permission or bypasses a gate.

This three-button primary action area does not replace or remove the Work Menu's other existing controls or hidden checks. AUTO SPEED and FULL AUTO remain the only two independent automation ON/OFF controls under the user-confirmed Section 3.14 decision. Neither is silently enabled by /work.

**Runtime status:** The design is recorded here. The repository currently contains no executable menu runtime or command handlers; the controls are not yet implemented or interaction-tested as software.

## 12. Change history — three primary Work Mode buttons

- 2026-12-18 — user-confirmed update — established the stacked NEXT STEP (green), RECOMMENDATIONS (blue), and REALIGN ROADMAP (standard) controls; defined the organise → improve → execute cycle and preserved existing Work Menu features and approval boundaries.


## 3.16 Rounded full-size primary action buttons — user-confirmed clarification

**Status:** USER-CONFIRMED — 18 December 2026  
**Scope:** The three primary Dedicated Work Mode action buttons only.

The three primary action buttons defined in Section 3.15 must use the established full-size rounded button treatment (rounded/pill-shaped outer profile), not square-cornered or compact/minimal controls. Preserve the existing black button centre and white/silver lettering. Their outline colours and order remain:

1. **NEXT STEP** — green outline.
2. **RECOMMENDATIONS** — blue outline, directly beneath NEXT STEP.
3. **REALIGN ROADMAP** — standard subtle-orange outline.

This is a narrow, explicit exception to the general square-control appearance baseline. It changes only the geometry/size treatment of these three Work Mode primary buttons; it does not redesign other Factory OS controls, the Main Menu, SESSION, or secondary Work Menu controls. The three actions retain their existing meanings, routing requirements and approval boundaries.

**Implementation status:** Approved visual requirement recorded; ChatGPT rendering is conversational and does not establish a persistent native runtime or verified software implementation.

## 12. Change history — rounded primary action buttons

- 2026-12-18 — user-confirmed clarification — primary Work Mode action buttons specified as full-size rounded/pill-shaped controls; NEXT STEP green, RECOMMENDATIONS blue, REALIGN ROADMAP standard orange; other controls unchanged.


## 3.17 Silent Factory OS context activation through `/work`

**Status:** USER-APPROVED ADDITIVE REQUIREMENT.  
**Scope:** The existing `/work` command only; its name and established startup sequence remain unchanged.

When `/work` is invoked, it must silently apply/activate the Factory OS operating environment as an internal context reminder. This includes the established Factory OS architecture, shared infrastructure, commands, terminology, approved decisions, operating rules and authority/approval boundaries relevant to the current task.

- Do not display a separate `/factory-os` activation message or create a second activation command/system.
- Preserve the existing `/work` behaviour, hidden startup integrity/recovery checks and startup sequence, except where a later explicitly approved decision changes a specific item.
- Silent context activation is not permission to perform an action, does not change the active project, and does not enable AUTO SPEED or FULL AUTO.
- Continue to report unavailable context or sources honestly; do not claim that inaccessible records or runtime state were recovered.

**Implementation status:** Approved conversational operating rule recorded; automated cross-chat context retrieval and persistent runtime activation are not established by this documentation change.


## 3.18 Superseding startup arrangement — user-approved

**Status:** USER-APPROVED — 18 December 2026. This section supersedes only the older startup-sequence wording that ends with a separate AUTO activation step. It does not remove existing menu items or hidden checks.

The /work startup order is:
1. **CONTINUE** — identify/resume the current authorised task; keep SPEED visible alongside it as a separate action.
2. **SPEED** — a non-toggle action for choosing the fastest practical safe route. It is not an ON/OFF setting and must not be presented as a separate SPEED toggle.
3. **STATUS** — establish and report the evidence-backed current state.
4. **PROGRESS TRACKER** — open/use the shared evidence-backed task, milestone, dependency, blocker and evidence view.

After these startup actions, display the two independent automation controls with their actual authoritative states:
- **AUTO SPEED** — ON/OFF efficiency preference.
- **FULL AUTO** — ON/OFF orchestration mode.

Displaying or reading either state is not an instruction to change it. /work must not enable either control. If a state cannot be verified, show NOT VERIFIED or UNAVAILABLE. Do not perform a separate AUTO activation step during startup. The continuous authorised work loop follows the recovered settings and all existing approval, safety and stop conditions.

**Control distinction:** SPEED is a one-shot/non-toggle route-selection action; AUTO SPEED is the independent ON/OFF efficiency preference control. They are not duplicate buttons or aliases. No separate AUTO or SPEED toggle is shown.

**Implementation status:** Approved operating sequence recorded; command/menu runtime and repeatable interaction tests remain unimplemented/unverified.


## 3.19 User-approved SPEED operating rule and Work Mode presentation — 18 December 2026

**Status:** ACCEPTED — user approved the preview on 18 December 2026. This section supersedes the separate SPEED button and SPEED startup action in Work Mode only. Earlier wording is retained as historical decision context.

- SPEED is an always-applied Work Mode operating rule: choose the fastest practical route that maintains quality, safety, accuracy, verification and all approval requirements.
- CONTINUE keeps eligible work moving under that rule until essential user input, explicit approval or a genuine blocker is required.
- Do not display SPEED as a separate Work Mode button and do not run a separate SPEED startup action.
- The Work Mode startup sequence is now: **CONTINUE → STATUS → PROGRESS TRACKER**. Then display **AUTO SPEED** and **FULL AUTO** as independent ON/OFF controls with their actual authoritative states. Do not silently enable either setting.
- AUTO SPEED and FULL AUTO remain separate toggles; this decision does not merge them, change their states or grant permissions. The SPEED operating rule is not a toggle.
- This is a Work Mode-specific presentation exception. It does not remove SPEED from other Factory OS menus or global layouts where it is separately specified.
- The existing CONTINUE/SPEED paired-button rule is not applied to the Dedicated Work Mode startup/menu presentation; it remains in force elsewhere unless separately revised.
- Existing hidden startup checks, recovery/continuity features, the three primary action buttons, other supporting controls and all approval boundaries remain unchanged.

**Implementation status:** Specification decision recorded; executable menu/dispatcher, persistent setting storage and repeatable interaction tests remain unimplemented/unverified.

## 3.20 Work Mode Efficiency Engine, parallel coordination and incremental update/testing rule — user-approved 18 December 2026

**Status:** USER-APPROVED STANDING UPDATE RULE. This is an additive extension of the existing Dedicated Work Mode. It does not create a new command, mode, duplicate operating system, task database or permission authority.

### A. Standing update and persistence rule

Until the Work Mode Efficiency Engine and Parallel Coordination specification update is completed and verified, apply the following standing rule to every step of this update:

1. Work through the existing Dedicated Work Mode and its established controls.
2. Capture each user-approved requirement, decision, specification change, conflict resolution, implementation note, test, defect and verification result in the appropriate authoritative Factory OS project record as the work progresses. Do not defer all recording until the end.
3. Preserve document identity, version/history, provenance and the distinction between proposed, approved, implemented, tested and verified.
4. After each authorised repository change, re-fetch the changed file and verify the exact saved content and commit before reporting it as saved.
5. Keep a concise running update record and cross-document references so the work can be resumed without reconstructing decisions from chat.
6. Do not change unrelated components or protected documents. Existing approval, safety, scope and source-code/build permission boundaries remain in force.
7. This standing rule remains active until the user-approved update is complete, cross-document consistency has been checked, and the user has accepted the completed update.

### B. Efficiency Engine responsibilities

The existing Work Mode components coordinate the following responsibilities; they are not new independent databases or permission systems:

- **Work Mode:** overall work-cycle coordination and user-facing controls.
- **Progress Tracker:** goal/task hierarchy, priority, dependency graph, readiness, blockers, acceptance criteria and evidence-backed progress.
- **Session/Continuity management:** per-workstream checkpoints, exact next actions, recovery and handover.
- **Decision and Approval management:** decision status, rationale, approval scope and permission gates.
- **Quality management:** incremental, risk-based verification, defect tracking and acceptance evidence.
- **Records management:** durable change history, source references, version lineage and verification results.
- **Shared system-state ownership:** one consistent current operational context; component views must not create competing copies of authoritative state.

The Efficiency Engine applies dependency-first planning, task batching, duplicate-work detection, scope control, risk-based verification, confidence and contradiction checks, tool/route selection, safe fallback after failure, workload balancing, resource awareness, completion criteria, blocker-aware continuation and an evidence-based improvement loop. It stops or requests input when required by existing authority and approval rules.

### C. Automatic parallel-by-default coordination

Within one coordinated foreground Work Mode session, independently actionable tasks should be progressed in parallel by default when doing so is practical, safe and permitted.

- Respect task dependencies and execute dependent tasks in the required order.
- Keep one foreground session and one authoritative project state; multiple logical workstreams do not mean separate parallel foreground sessions or autonomous background agents.
- Assign distinct scopes and track each logical workstream's status, dependencies, owner/action, evidence and exact next step.
- Do not duplicate work or make conflicting concurrent changes to the same shared file/resource.
- Coordinate shared-file edits sequentially, using the latest verified version before each write.
- If one workstream is blocked, continue other independent eligible work where useful and authorised.
- Integrate completed work, resolve cross-workstream conflicts and verify the combined result.
- Choose sequential execution when tasks are tightly coupled, share a mutable resource, are too small to benefit from parallelism, or when coordination overhead/risk outweighs the benefit.
- CONTINUE and RESUME apply this coordination automatically; no separate /parallel command or user toggle is introduced.
- Parallel coordination does not grant permission, bypass approvals, authorise source-code changes/builds, or imply continuous/background execution beyond actual available capabilities.

### D. Incremental Work Mode button use and bug-finding

The user will use the existing Work Mode controls throughout this update to exercise the design and identify interaction or workflow defects as they appear.

Preserve the approved primary action controls and their order:
1. **NEXT STEP** — perform the next authorised update/test action.
2. **RECOMMENDATIONS** — surface grounded improvements or relevant test suggestions.
3. **REALIGN ROADMAP** — review milestones, goals and tasks for dependencies, duplication, priority and scope.

Use these controls as an iterative review/test surface at each meaningful update increment, not merely as a final demonstration. Where the current ChatGPT interface supports an actionable button, wire it to the corresponding next conversational action. Where a native persistent menu, command handler or runtime button is not available, state that limitation and do not represent a simulated/conversational control as verified software functionality.

For each increment:
1. State the specific change or behaviour being exercised.
2. Let the user operate the relevant available Work Mode control or provide a typed equivalent.
3. Check the actual outcome against the button/command contract and acceptance criteria.
4. Record defects, unexpected behaviour and missing capabilities in the appropriate issue/test record.
5. Correct the specification or authorised documentation, re-test the affected behaviour and verify the saved change before moving on where practical.
6. Keep unresolved defects visible and do not mark a feature passed merely because its design is documented.

The three primary buttons retain their approved appearance, labels, order and meanings. This rule does not authorise a redesign or claim that repository-backed executable handlers, persistent UI state or native software interaction tests already exist.

### E. Completion criteria for this update

The update is complete only when:
- the Efficiency Engine responsibilities are mapped to existing authoritative components without creating duplicate systems/stores;
- the parallel-by-default rule and the single-foreground-session distinction are reconciled across the governing specifications;
- CONTINUE and RESUME behaviour, Progress Tracker state, checkpoints, recovery and verification are aligned;
- the approved Work Mode buttons have been used as far as the current interface genuinely supports, and discovered defects are recorded with outcomes;
- affected documents have been cross-checked for contradictory or stale wording;
- every authorised repository change has been re-fetched and verified;
- documentation status is distinguished from runtime implementation and software test status; and
- the user has reviewed and accepted the completed update.

**Capability limitation:** ChatGPT conversation buttons can route the user's next instruction when supported, but they do not by themselves establish a persistent Factory OS application UI, executable command dispatcher, independent background agents, cross-chat storage or runtime parallel execution. Report and test only capabilities actually available.

## 12. Change history — Efficiency Engine and incremental update rule

- 2026-12-18 — user-approved standing update — added the Work Mode Efficiency Engine responsibilities, automatic parallel-by-default coordination within one foreground session, incremental durable-record and read-back verification requirements, and user-led testing through the existing Work Mode primary controls. Existing commands, button contract, approval boundaries, protected-document rules and runtime truthfulness are preserved.


## 3.21 Superseding RECOMMENDATIONS styling clarification and EEPC-04 alignment — 18 December 2026

**Status:** USER-APPROVED — superseding clarification. This section takes precedence over the earlier blue-outline wording in Sections 3.15 and 3.16.

Preserve the three primary Work Mode controls in their established order and geometry:
1. **NEXT STEP** — unchanged; full-size rounded/pill-shaped button, black centre, green outline, white/silver lettering.
2. **RECOMMENDATIONS** — directly beneath NEXT STEP; full-size rounded/pill-shaped button, black centre, **green recommended-action outline/style** (the established green recommendation treatment), white/silver lettering.
3. **REALIGN ROADMAP** — third; full-size rounded/pill-shaped button, black centre, standard subtle-orange outline, white/silver lettering.

Keep NEXT STEP exactly as already approved. Do not move, rename, resize or otherwise redesign the three controls. RECOMMENDATIONS uses the green outline treatment rather than the earlier blue mock-up/specification. This is the authoritative colour clarification for the primary Work Mode action area.

The current /work startup remains **CONTINUE → STATUS → PROGRESS TRACKER**, followed by display of the actual independent AUTO SPEED and FULL AUTO states. SPEED remains an always-applied fastest-practical-safe-route rule within Dedicated Work Mode, not a separate button or startup action. Neither AUTO SPEED nor FULL AUTO is silently enabled. The silent internal Factory OS context application through /work remains additive and does not create another activation command/system or grant permission.

The three action buttons retain their distinct meanings, canonical routing and approval boundaries. This is a documentation/design clarification only; it does not establish persistent native UI, executable handlers or completed software interaction tests.

## 3.22 Milestone checklist as a standing Work Mode method — user-approved 18 December 2026

**Status:** USER-APPROVED OPERATING RULE. This is an additive Work Mode procedure and uses the existing authoritative Progress Tracker; it does not create a second checklist database or change milestone/task authority.

For every active milestone, Work Mode must use the milestone's authoritative task checklist as its normal way of working and as the concise progress display:

1. Show the milestone's task IDs and short task descriptions in a compact checklist, with the current task clearly identified.
2. Use consistent status markers: **✓ green** = completed and evidence-verified; **● amber** = partially completed/tested; **○ grey** = not started; **! red** = blocked. A task is not complete merely because work was attempted or described.
3. Update the checklist and authoritative Progress Tracker after each meaningful task/status/evidence change, not only when the milestone ends. Reconcile the displayed checklist from the tracker rather than maintaining a competing copy.
4. Show an accurate overall count/progress summary. Count only completed-and-verified tasks as complete; keep partial, blocked and not-started work distinct.
5. Keep the presentation brief and readable: checklist first, current task/next action, and only material blockers or approval requests. Avoid long reports, tables or repeated summaries unless the user asks for them.
6. At milestone close, perform a final checklist/evidence review against every exit criterion. Report remaining partial tests, blockers and limitations explicitly. Recommend acceptance only when the documented criteria and evidence support it; record user acceptance separately and never infer it.
7. Preserve the distinction between documentation/specification completion and native runtime implementation/testing. A green task marker requires the evidence standard defined by the task and tracker; it must not imply untested runtime capability.

The checklist is a Work Mode presentation and operating method, not a new source of truth. The Progress Tracker remains authoritative for milestone/task status, dependencies, blockers, acceptance criteria and evidence. Native persistent checklist rendering/automatic synchronisation remains subject to implementation and testing; conversational display does not prove native UI functionality.


## 3.23 Always-present primary Work Mode action buttons — accepted update

**Status:** ACCEPTED — standing presentation requirement.

Whenever Dedicated Work Mode is active, every Work Mode response must supply the three primary action buttons. They are not optional, must not be hidden merely because the user did not ask for them, and must not appear only at selected workflow stages.

**Required controls and order:**
1. **NEXT STEP** — first; unchanged; full-size rounded/pill-shaped button, black centre, green outline, white/silver lettering.
2. **RECOMMENDATIONS** — second, directly beneath NEXT STEP; full-size rounded/pill-shaped button, black centre, green recommended-action outline/style, white/silver lettering.
3. **REALIGN ROADMAP** — third; full-size rounded/pill-shaped button, black centre, standard subtle-orange outline, white/silver lettering.

**Availability and behaviour:**
- Supply all three controls on every response while Work Mode remains active, including progress updates, explanations, blockers, approval/input requests and completion reports.
- Keep their labels, order, appearance, meanings and canonical routing unchanged.
- NEXT STEP must remain available when work is blocked or awaiting input; selecting it must report or request the exact required input/approval rather than bypassing the gate.
- RECOMMENDATIONS remains advisory and must not silently apply a recommendation.
- REALIGN ROADMAP remains review-first; authoritative record changes continue to require the existing approval/change-control process.
- Do not replace the three primary controls with a reduced set, and do not add unrelated controls to this primary action group.
- The three controls are presented as the standard Work Mode action area, normally at the end of each Work Mode response so they remain easy to find.

**Capability truthfulness:** Where the current ChatGPT interface supports actionable buttons, provide the corresponding actions. If persistent/native buttons are unavailable, provide the three clearly labelled conversational action choices in the response and do not claim that a persistent menu, native handler or runtime control exists. This requirement does not itself implement native UI or persistent handlers.

**Scope:** Applies only while Dedicated Work Mode is active. It does not add these controls to ordinary non-Work-Mode conversation or change /work startup, AUTO SPEED/FULL AUTO settings, the hidden startup checks, task authority or approval boundaries.

**Verification:** This is an accepted specification change. Native persistent display and handlers remain NOT IMPLEMENTED / NOT VERIFIED until implemented and tested.


## 3.24 Work Mode activation: milestone checklist and primary action controls

**Status:** ACCEPTED — standard operating interface for every activation of Dedicated Work Mode.

When `/work` activates Work Mode, the user-facing working interface must be built around the active milestone's authoritative task checklist and the three primary action buttons. This is the normal Work Mode experience, not an optional view or a presentation shown only when requested.

**Activation presentation:**
1. Preserve the established silent application of the Factory OS operating context and the existing startup integrity/recovery checks.
2. Preserve the established startup sequence: **CONTINUE → STATUS → PROGRESS TRACKER**, then truthfully display the independent **AUTO SPEED** and **FULL AUTO** states. Do not silently enable either setting.
3. Present the active milestone and its authoritative task checklist as the central work/progress view. Derive it from the canonical Progress Tracker; show task status, the current eligible next task, blockers/dependencies and acceptance/evidence state where relevant.
4. Supply the three primary action buttons together with the checklist on every Work Mode response, normally directly below the checklist and at the end of the response:
   - **NEXT STEP** — execute the next authorised task/action.
   - **RECOMMENDATIONS** — show grounded improvements or useful route/test recommendations; do not silently apply them.
   - **REALIGN ROADMAP** — review milestone/goal/task structure and present proposed corrections; authoritative changes remain subject to approval/change control.

**Continuous operation:**
- Keep the checklist and all three buttons present throughout the active Work Mode session, including progress updates, explanations, blockers, approval/input requests and completion reports.
- After every meaningful task, status, dependency, blocker or evidence change, reconcile the displayed checklist from the authoritative Progress Tracker.
- The buttons are the user's standard controls for progressing, improving and organising the work. Typed equivalents remain accepted and must follow the same canonical routing and policy checks.
- Keep the three buttons in their approved order and styling under §3.23. Do not conditionally hide one because work is blocked or awaiting input.
- If there is no verified active milestone/checklist, say so plainly and show the available verified state or ask for the one essential decision. Do not invent a milestone or fabricate checklist entries. The three primary action choices must still be supplied.
- Deferred/inactive work remains visible only in its proper deferred/future-work context and must not be inserted into the active milestone checklist or presented as an immediate next action.

**Authority and capability boundary:** The Progress Tracker remains the sole authority for live task state. This interface does not create a second task database, alter milestone acceptance, grant permissions, bypass approval gates or change automation settings. Where native persistent buttons are unavailable, provide the three labelled conversational action choices and the checklist in the response; do not claim native UI or handlers are implemented.

**Scope:** Applies whenever Dedicated Work Mode is active. It does not add these controls/checklist to ordinary non-Work-Mode conversation or change other Factory OS menus.

**Verification:** Accepted operating specification. Persistent native activation, checklist rendering/synchronisation and executable button handlers remain NOT IMPLEMENTED / NOT VERIFIED until separately implemented and tested.

## 3.25 Work Mode primary interface composition — user-approved clarification

**Status:** ACCEPTED — the milestone checklist and three primary action controls define both how Work Mode operates and how its main interface is organised.

The Dedicated Work Mode interface must use this hierarchy whenever active:

1. **Active milestone header** — clearly identify the current verified milestone.
2. **Milestone checklist / progress area** — the main working area; show the authoritative milestone tasks and their current states, with the next eligible task and relevant blockers/dependencies visible.
3. **Primary action group** — immediately below the checklist, always show the three controls in this order: **NEXT STEP**, **RECOMMENDATIONS**, **REALIGN ROADMAP**.

Apply the approved Factory OS visual language: black background and button centres, white/silver lettering and icons; NEXT STEP green outline; RECOMMENDATIONS green recommended-action outline/style; REALIGN ROADMAP subtle-orange standard outline. Retain the approved full-size rounded/pill-shaped Work Mode buttons.

This is the main Work Mode interface, not merely an optional report, checklist attachment or workflow description. Other information (such as startup state, automation-state indicators, supporting detail or notices) must not displace or obscure the milestone/checklist/action hierarchy. Preserve the established startup sequence and all existing command, authority, approval and automation boundaries.

Use only verified active milestone/task state from the canonical Progress Tracker. If that state is unavailable, clearly show that it is unverified rather than inventing a header or checklist. The three primary actions remain available.

This is an accepted interface specification. It does not claim that a persistent native interface or executable handlers have been implemented; those remain NOT IMPLEMENTED / NOT VERIFIED until separately delivered and tested.


## Compact Work Mode milestone checklist — user-approved presentation refinement

**Status:** ACCEPTED — standing checklist presentation preference.

Keep the active Work Mode milestone checklist compact and scannable. Use short task labels, one task per line, and a simple status symbol at the start of each line. Avoid long explanatory descriptions inside the checklist; show supporting detail only when it is needed to explain a blocker, dependency, failed check or approval request.

**Status key:**
- ✓ green tick — completed / passed.
- ✕ red cross — failed, blocked, or acceptance/check did not pass. State the reason briefly where relevant; do not use a cross merely to mean not started.
- ● amber marker — in progress or awaiting user input/approval.
- ○ grey circle — not started / pending.

Use the actual semantic status from the authoritative Progress Tracker. Do not convert unknown or unverified state into a tick or cross. If status cannot be verified, label it **? NOT VERIFIED** rather than guessing. Keep deferred/paused work outside the active checklist.

This is a presentation refinement only. It does not change task state, acceptance criteria, tracker authority, milestone scope, approval boundaries or the three primary action controls and their order/style. The active milestone header remains above the compact checklist, and NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP remain directly below it.
## 3.25 Permanent `/work` → Work Menu binding — accepted clarification

**Status:** USER-CONFIRMED — 18 December 2026. This clarification makes the existing activation/menu requirement explicit; it does not create a new command or menu.

Every invocation of `/work` must activate Dedicated Work Mode **and automatically present its Dedicated Work Menu in the same startup response**. The command and menu are permanently bound as one startup behaviour:

1. Run the existing hidden startup integrity/recovery checks.
2. Silently apply the Factory OS operating context internally. “Silently” applies only to this internal context activation; it must never suppress, defer or make optional the user-facing Work Menu.
3. Restore the active Factory OS task, milestone, checkpoint and relevant session state where authoritative sources are available.
4. Present the Dedicated Work Menu automatically, including the active milestone checklist and the three always-present primary actions required by §§3.23–3.24.
5. Continue the established startup sequence and authorised work loop, respecting all existing approval and capability boundaries.

The Work Menu must remain available throughout the active Work Mode session. Every response while Work Mode is active must retain the three primary action controls required by §3.23; the contextual Work Menu must be directly available from the menu/navigation control. Do not require the user to issue a second command such as `/menu` to see the Work Menu after `/work`.

A response that merely states “Work Mode active”, gives a status report, or silently applies context without presenting the menu is **not compliant** with this requirement.

This is a conversational operating requirement and approved UI specification. It does not claim that ChatGPT provides a persistent native menu between messages; persistent/native rendering and executable handlers remain subject to implementation and verification.


## 3.26 USER INPUT field — presentation approved, behaviour deferred

**Status:** USER-APPROVED PRESENTATION REQUIREMENT. The field is included in the Work Mode interface now; its function is deliberately undefined pending a later user decision.

Place a clearly labelled, multi-line **USER INPUT** text-entry box immediately below the three primary Work Mode action buttons, in this order:

1. NEXT STEP.
2. RECOMMENDATIONS.
3. REALIGN ROADMAP.
4. USER INPUT text-entry box.

For this stage, the requirement is visual/presentational only. Do not assume or implement what the text is for, how it is submitted, whether it is attached to a button action, where it is routed, how long it is retained, or how it interacts with AUTO SPEED or FULL AUTO. Those behaviours remain **UNDEFINED — RESERVED FOR LATER USER DECISION**.

The presence of the field does not itself authorise an action, change task state, grant permission or bypass approval gates. Do not claim persistent storage or functional submission behaviour. Preserve the approved positions, labels, styles and meanings of the existing controls.

This clarification supersedes any earlier assumption that USER INPUT text is automatically included with the next selected Work Mode action or routed through command/policy checks. The earlier proposal remains in history but is not an active behaviour specification.

**Implementation status:** Field placement is approved in the design. Native persistent rendering and functional behaviour remain NOT IMPLEMENTED / NOT VERIFIED.

## 3.27 Current Work Mode button styling — precedence clarification

**Status:** ACCEPTED CURRENT DESIGN — 18 December 2026. This clarification records the latest approved styling and resolves older conflicting wording without deleting historical decisions.

The controlling Work Mode primary-action presentation is:

1. **NEXT STEP** — first; unchanged; full-size rounded/pill-shaped control, black centre, green outline, white/silver lettering.
2. **RECOMMENDATIONS** — second, directly beneath NEXT STEP; full-size rounded/pill-shaped control, black centre, **green recommended-action outline/style**, white/silver lettering.
3. **REALIGN ROADMAP** — third; full-size rounded/pill-shaped control, black centre, standard subtle-orange outline, white/silver lettering.

The active milestone header and compact authoritative checklist remain above the primary action group. The group remains visible on every response while Dedicated Work Mode is active, including blockers, explanations, approval/input requests and completion reports.

**Precedence:** This current clarification and §§3.23–3.25 control the present Work Mode design. Earlier blue RECOMMENDATIONS wording in §§3.15 and 3.9, and any earlier roadmap entries that repeat it, are retained as historical decision records only; they must not be used to render the current interface. This clarification does not change button order, labels, meanings, geometry, action routing, AUTO SPEED/FULL AUTO independence or approval boundaries.

**Implementation boundary:** The repository contains specification/documentation, not an executable Work Mode UI or persistent button handlers. The approved design is recorded; native persistent rendering and executable handlers remain NOT IMPLEMENTED / NOT VERIFIED. In ChatGPT responses while Work Mode is active, provide all three actionable conversational controls in the approved order and styling as closely as the interface supports. Do not claim cross-chat persistence or native runtime implementation.

**Verification:** Repository fetch-back is required after this record is saved. Conversational control display can be checked in Work Mode responses; native persistence and handler execution require a future runtime and repeatable tests.



## 3.28 Superseding Work Menu secondary-control hierarchy — user-approved 18 December 2026

**Status:** USER-APPROVED — 18 December 2026. This section records the approved reconciliation of the secondary Work Menu and toggle-system placement. It supplements the existing menu and does not replace or remove any approved controls, hidden checks or operating rules.

### Controlling visual hierarchy

The Work Mode interface must appear in this order:

1. Active milestone header.
2. Compact authoritative milestone checklist / progress area.
3. The three primary actions immediately beneath the checklist, in their fixed order: **NEXT STEP → RECOMMENDATIONS → REALIGN ROADMAP**.
4. The multi-line **USER INPUT** field immediately beneath the three primary actions. Its presentation is approved; its behaviour remains undefined/reserved for a later user decision.
5. A separate supporting-controls area below USER INPUT or in a separate supporting view.

No secondary control, toggle, navigation item, recommendation shortcut or contextual action may be inserted between the checklist and the primary action group, between the primary action buttons, or between the primary action group and USER INPUT. Supporting information must not obscure or displace this hierarchy.

### Supporting-control groups

Retain the existing Work Menu controls, grouped as follows for clarity:

- **Progress and navigation:** CONTINUE, STATUS, PROGRESS TRACKER and WORK MENU.
- **Session and continuity:** WORK SESSION, CHECKPOINT, HOLD / PAUSE and RESUME when applicable.
- **Automation settings:** exactly two independent ON/OFF controls — AUTO SPEED and FULL AUTO. Show only their actual verified states; otherwise report NOT VERIFIED/UNAVAILABLE. Never silently enable either control. Neither toggle grants permission, expands scope or bypasses approval.
- **Recommended next action:** retain the separate dynamically named green recommended-action control required by the Control Panel Integration Specification. It is distinct from the RECOMMENDATIONS primary action button and from SESSION's FACTORY OS RECOMMENDATION item. Display it when a verified eligible recommended action exists and route it through the normal command/policy/approval checks.
- **Contextual actions:** show only actions relevant to the current project, task, workflow stage, permissions and blockers. Less-used actions may be grouped under MORE or an appropriate category. Examples include repository/specification inspection, dependency review, evidence review, approval review, authorised testing and handover preparation.

### Preservation and precedence

This is a placement/grouping decision only. It does not rename, remove, duplicate, merge or redefine existing commands or controls. It preserves the approved /work startup sequence, hidden integrity/recovery checks, milestone checklist authority, primary-button order and styling, USER INPUT presentation-only status, WORK SESSION launcher behaviour, two-toggle independence, canonical command routing and all safety/approval boundaries.

This section supersedes earlier Work Mode toggle-placement wording that places AUTO SPEED and FULL AUTO immediately above the primary buttons. The current layout places both toggles in the supporting-controls area below USER INPUT (or in a separate supporting view), never between the checklist and primary actions.

**Implementation status:** Approved specification recorded. This does not establish persistent native UI, durable toggle-state storage or executable handlers. Those remain NOT IMPLEMENTED / NOT VERIFIED until separately implemented and acceptance-tested.

## 12. Change history — secondary Work Menu hierarchy

- 2026-12-18 — user-approved reconciliation — preserved the milestone/checklist → three primary actions → USER INPUT hierarchy and grouped existing secondary controls below it; clarified the distinct recommended-next-action control and retained exactly two independent automation toggles.


## 3.29 Professional compact Work Mode checklist dashboard — user-approved

**Status:** USER-APPROVED — 19 December 2026. This section adopts the professional dashboard visual refinement as the standard conversational Work Mode checklist presentation and supplements §§3.22–3.28.

### Required presentation

Render the active milestone as a restrained dark dashboard panel with:
1. A compact milestone header showing its ID, short title and textual state label.
2. A subtle divider.
3. Consistently aligned task rows, each containing a small status icon in a subtly tinted square, a short task label and a concise textual state label.
4. A divider and dedicated NEXT ACTION footer with a directional icon and the next eligible action.

Use the established black/dark Factory OS surface, subtle border, white/silver primary text, muted secondary labels and restrained status accents. Keep spacing, typography, icon dimensions and row alignment consistent. On narrow screens, wrap state labels rather than squeezing task names. Avoid long progress reports, decorative clutter, oversized headings and unsupported progress percentages.

### Status and evidence rules

Use the exact status semantics in §3.17:
- ✓ green — completed and evidence-verified.
- ● amber — in progress or partially tested.
- ○ grey — not started.
- ! red — blocked, with a brief reason where relevant.
- ? NOT VERIFIED — authoritative status/evidence unavailable.

The icon and textual state label must agree. The Progress Tracker remains the sole authority for live task state. Do not invent tasks, progress, percentages, completion or verification. Keep deferred/paused work outside the active checklist.

### Layout and action preservation

The controlling hierarchy remains: active milestone header → compact checklist panel → NEXT STEP → RECOMMENDATIONS → REALIGN ROADMAP → USER INPUT → supporting controls. Preserve all approved button colours, labels, order, action meanings, routing, toggle placement, approval boundaries and hidden startup checks.

### Implementation and verification boundary

The ChatGPT Work Mode response can render this dashboard as a conversational interface immediately. That is not equivalent to native application implementation. The inspected repository currently contains specifications/documentation and no executable Work Mode UI source or persistent handlers. Native rendering, durable tracker synchronisation and executable handlers therefore remain NOT IMPLEMENTED / NOT VERIFIED pending a separately available software runtime and repeatable acceptance tests.

**Acceptance checks for conversational rendering:**
1. Every Work Mode response displays the verified active milestone and compact checklist when tracker data is available.
2. Each task row shows the correct marker, short label and matching text state.
3. The next-action footer names the next eligible action.
4. Unknown status is explicitly marked NOT VERIFIED.
5. The three primary actions remain directly below the checklist in the approved order.
6. The panel remains readable on narrow/mobile screens.
7. No response claims native persistence or background execution.

## 12. Change history — professional checklist dashboard

- **2026-12-19 — §3.29:** User approved the professional compact checklist dashboard. Added the panel structure, row treatment, next-action footer, responsive behaviour, evidence/status rules and separate conversational/native implementation boundary.


## 3.30 Work Mode checklist must reflect the current programme goal and Progress Tracker — user-approved clarification

**Status:** USER-APPROVED — 19 December 2026. This clarification defines what the Work Mode checklist represents. It corrects any interpretation that the checklist is a standalone or locally invented task list.

### Source and relationship

The Work Mode checklist is a live, concise view of the **current active programme goal and its authoritative Progress Tracker**. It is not an independent checklist, a generic example, or a substitute for the programme plan.

At the top, identify the current programme/project and its active goal. Under that, identify the active milestone/workstream that advances that goal. Populate the task rows directly from the corresponding active-goal/milestone/task records in the canonical Progress Tracker, preserving task IDs, short descriptions, dependencies and actual statuses. The next-action footer must name the next eligible tracker task/action for the current goal.

Show the wider programme goal context sufficiently to make clear what the active milestone is contributing to. Do not confuse the active milestone with the overall programme goal, and do not show a milestone in isolation from its goal.

### Selection and display rules

1. Resolve the current programme and current goal from the authoritative programme/roadmap and Progress Tracker records.
2. Resolve the active milestone/workstream and its tasks from the Progress Tracker; do not invent, paraphrase into new tasks, or substitute illustrative examples.
3. Display only the relevant active-goal task list in the compact panel. Include material dependencies/blockers where they affect the next action.
4. Keep upcoming goals/milestones visibly distinct from the active goal; do not mix future or deferred tasks into the active checklist.
5. If the programme goal, tracker, milestone or task-level records cannot be retrieved or reconciled, state **? NOT VERIFIED** and do not fabricate a checklist or progress.
6. Refresh the display after meaningful tracker changes. The Progress Tracker remains the sole authority for task state and evidence; the programme/roadmap remains authoritative for goal identity, scope and sequence.
7. Retain the approved professional dashboard design, marker semantics, compactness, and placement of the three primary actions. This clarification changes the checklist's source/context, not its visual design or action hierarchy.

**Current programme context at approval:** Factory OS is the programme. The active programme goal is to complete the minimum running Factory OS foundation. PA-02 — read-only specification and decision crosswalk — is the current immediate task/milestone focus. First Website Capability is the next major milestone after the foundation exit gate, not part of the current active checklist. Android App Builder remains paused/deferred; MYAI remains a separate programme.

**Implementation boundary:** The conversational Work Mode display must follow this rule immediately when the authoritative records are available. Persistent native tracker integration and automatic synchronisation remain NOT IMPLEMENTED / NOT VERIFIED until a runtime is implemented and acceptance-tested.

## 12. Change history — programme-goal-linked Work Mode checklist

- **2026-12-19 — §3.30:** Clarified that the Work Mode checklist must be sourced from the current programme goal and canonical Progress Tracker, with goal → active milestone → tracker tasks → next eligible action context. Prohibited standalone/illustrative checklists and mixing future/deferred work into the active list.


## 3.31 Work Mode buttons and interface completion — priority goal alignment

**Status:** USER-APPROVED — 19 December 2026.

The next priority goal is to finish the Factory OS buttons and Work Mode interface. This is the immediate active priority within the Factory OS foundation and takes precedence over PA-02 and First Website Capability. PA-02 is paused, preserved and resumable; it is not cancelled.

### Required completion scope
- Complete the approved Work Mode dashboard/menu presentation and preserve the approved button component design.
- Keep NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP in their approved order, styling, action meanings and routing.
- Resolve and implement the remaining in-scope button, menu and command interactions.
- Identify the actual runtime/host and required state/persistence integration before planning native implementation.
- Define and separately approve the exact source implementation scope before changing source code or performing builds/execution.
- Resolve USER INPUT behaviour; show it as reserved/not wired until actual submission functionality exists.
- Verify responsive mobile layout, visibility, action routing, state accuracy, blocker/error handling and approval boundaries through repeatable tests.

### Current implementation truth
The approved design and behaviour are partly specified and conversational controls have been displayed in ChatGPT. The inspected repository branch contains documentation/specifications only; no executable Work Mode UI, persistent button renderer, runtime host, command dispatcher, durable state store or test harness has been evidenced. Native interface implementation and end-to-end interaction testing therefore remain NOT IMPLEMENTED / NOT VERIFIED.

### Approval and acceptance boundaries
This priority decision authorises documentation and read-only discovery/planning only. It does not authorise source-code edits, builds, execution, installation, dependency/toolchain changes, deployment or automation-mode changes. Obtain separate explicit approval for the exact implementation scope. Do not mark the interface complete until the actual target runtime has the working controls, agreed responsive and state behaviour, passing repeatable tests with inspected evidence, and recorded user acceptance.

## 12. Change history — Work Mode interface priority

- **2026-12-19 — §3.31:** User approved completion of the Work Mode buttons and interface as the next priority goal; PA-02 is paused/resumable and First Website Capability remains downstream.


## 3.32 Approved Work Mode interface delivery sequence and task binding

**Status:** USER-APPROVED REALIGNMENT — 19 December 2026. This section aligns Dedicated Work Mode with the approved five-stage delivery sequence and the canonical tracker tasks FWI-01 to FWI-05.

### Controlling task sequence
- **FWI-01 — Specification reconciliation:** VERIFIED. Crosswalk saved and read-back verified at `../CONTROL_SYSTEM/FWI-01_Interface_Specification_Reconciliation_v1.0.md`; approved interface hierarchy, button treatment, Main Menu, supporting controls, stale references, USER INPUT boundary and runtime limitations reconciled.
- **FWI-02 — Runtime and integration discovery:** VERIFIED for Stage A ChatGPT host; Stage B standalone host NOT IDENTIFIED. Evidence: `../CONTROL_SYSTEM/FWI-02_Runtime_and_Integration_Discovery_v1.0.md`. Read-only capability and dependency map completed.
- **FWI-03 — Minimum implementation plan and approval package:** VERIFIED; exact Stage A scope, dependencies, 20 manual conversational acceptance checks and rollback saved/read-back verified at `../CONTROL_SYSTEM/FWI-03_Stage-A_Work-Mode_Interface_Implementation_and_Approval_Package_v1.0.md`. FWI-04 exact-scope approval requested.
- **FWI-04 — Approved interface implementation:** AWAITING SEPARATE EXACT-SCOPE APPROVAL; depends on FWI-03. No source changes or builds are authorised by this roadmap acceptance.
- **FWI-05 — Verification and user acceptance:** PLANNED/GATED; depends on FWI-04 and applicable approval for builds/execution/tests. Requires inspected evidence and explicit user acceptance.

The canonical Progress Tracker (§37) owns task status, dependencies and evidence. This specification describes the required interface behaviour and presentation; it must not create a parallel task list.

### Priority and historical-reference rule
The Work Mode interface completion goal is the immediate active priority. PA-02 is paused, preserved and resumable; it is not cancelled. Older references in this specification or related tracker/roadmap sections that identify PA-02 as the current immediate task are historical and superseded for current task selection by the later approved interface-priority decision and FWI task sequence. First Website Capability remains downstream of this goal and applicable foundation exit checks.

### USER INPUT
The approved USER INPUT presentation/placement remains valid. Its submission behaviour remains undecided and deferred. Until defined and separately approved, show it as reserved/not wired and do not imply it accepts or processes submissions.

### Approval and capability boundary
This realignment authorises specification reconciliation, documentation, tracker alignment and read-only discovery/planning only. It does not authorise source-code edits, builds, execution, installation, dependency/toolchain changes, deployment or automation-mode changes. Obtain separate explicit approval for FWI-04 and any gated build/test actions. Do not claim native persistence, executable handlers or completed tests without implementation evidence.

**Change history:** 2026-12-19 — Added the accepted five-stage delivery sequence, FWI task binding, PA-02 historical-reference rule and USER INPUT decision boundary.


## 3.33 Current Work Mode presentation and menu-first exchange rule — controlling update

**Status:** USER-APPROVED — 19 December 2026. This section aligns the older Work Mode specification with Roadmap §§35.32, 35.34 and 35.35 and Component Master §9. It does not erase earlier decisions or change their historical record.

### Locked compact visual standard
- Black background and dark bordered panel.
- Compact original proportions, rounded/pill control shapes, typography, spacing and menu structure.
- Three primary controls vertically stacked in this exact order, with black centres and silver lettering:
  1. **NEXT STEP** — muted forest-green outline (`#426B50`; label reference `#789B80`).
  2. **RECOMMENDATIONS** — muted slate-blue outline (`#465F7C`; label reference `#8198B5`).
  3. **REALIGN ROADMAP** — muted amber-orange outline (`#80633E`; label reference `#B99A6D`).
- USER INPUT and compact mode controls retain their established positions and dark treatment. USER INPUT remains **RESERVED / NOT WIRED**.
- This locked standard supersedes older square-corner/double-outline, bright-filled, or all-green recommendation descriptions wherever they conflict. Preserve those descriptions as historical records only.
- No redesign, recolouring, resizing, reinterpretation, additional controls, menus or features unless the user specifically requests a design change.

### Menu-first interaction rule
1. `/work` silently applies Factory OS context and displays only the Work Mode menu. Do not show an activation preamble or require a second `/menu`.
2. Show AUTO SPEED and FULL AUTO in the established compact mode-controls area. They are independent settings; showing them does not change either state.
3. The user selects an existing menu option. Complete that option's exchange without prematurely showing NEXT STEP, RECOMMENDATIONS or REALIGN ROADMAP.
4. Show the three primary controls only when the exchange reaches a genuine completion, decision point or blocked endpoint, in their approved order and locked theme.
5. Keep `/menu` independent. Preserve checklist/progress authority, existing command meanings, recovery, approval boundaries and response-surface limitations.

This menu-first rule supersedes older instructions in this specification that require the three primary controls to remain visible on every response or throughout every active Work Mode exchange. Those older statements remain historical and must not govern current response timing.

### Automation and authority boundaries
- AUTO SPEED and FULL AUTO remain independent. AUTO SPEED affects route efficiency only. FULL AUTO is a pre-selector for the next selected primary action, not a start control; Stage A remains SIMULATION ONLY.
- Neither setting is silently enabled by startup, navigation, recovery or continuation. Unknown state is NOT VERIFIED.
- Neither setting bypasses input, approval, safety, scope or authority gates. No background/unattended execution or durable cross-chat state is implied.
- The checklist is sourced from the canonical Progress Tracker; if current tracker evidence cannot be retrieved, state NOT VERIFIED rather than inventing task state.
- No USER INPUT submission is accepted or processed until its behaviour is separately defined and approved.

### Delivery and implementation status
Roadmap §35.35 controls the consolidated WM-01 to WM-05 delivery sequence. The earlier FWI sequence remains relevant as historical specification/approval evidence but does not replace the active WM sequence. This update is documentation reconciliation only: no source-code edits, builds, code execution, installation, dependency/toolchain changes, deployment, Stage B host selection, USER INPUT processing or automation-mode activation is authorised. The verified target remains the ChatGPT response surface; do not claim native runtime, durable UI/state, registered slash commands or background execution.

**Change history:** Added as the current controlling interpretation while preserving earlier Work Mode decisions and their provenance.



### Clarification — primary controls are part of the entry menu

The Work Mode menu displayed by /work includes the existing three primary action controls, USER INPUT in its RESERVED / NOT WIRED presentation, and the two compact independent mode controls. “Display only the Work Mode menu” means do not add an activation preamble, separate status report or second menu; it does **not** mean hide the three primary actions from the entry menu.

The user may select one of the three primary actions from that menu. Once selected, do not repeat the primary controls during the selected action's active multi-step exchange. When that exchange reaches a genuine completion, decision point or blocked endpoint, show the same three controls again in their approved order and locked theme. This preserves both the entry-menu composition and the no-premature-continuation rule in Roadmap §35.34.

This clarification changes no menu inventory, action meaning, layout, visual treatment, mode state, approval boundary or scope. It adds no control or feature.


## 3.34 Work Mode completion menu visibility rule — user-approved

**Status:** USER-APPROVED — 19 December 2026. This rule records the user's approval that the Work Mode action controls must be shown whenever an action cannot continue or reaches its completed/blocked endpoint, so the user can choose the next action without having to request the menu again.

### Required response behaviour
- At the end of every completed Work Mode action/exchange, display the existing Work Menu controls in their frozen approved layout and order: NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP.
- Also retain the existing USER INPUT reserved/not-wired presentation and the compact AUTO SPEED, FULL AUTO and FOCUS controls in their established positions. Do not silently change any mode state.
- If continuation cannot proceed because of a blocker, capability limit, missing essential input or approval gate, explain the specific reason briefly and show the same existing Work Menu controls so the user can choose or provide the required input.
- Do not hide the controls merely because the assistant has reached the end of its current response. Do not claim the controls create background work, persistent settings or native/global command registration.
- This is a response-presentation and interaction rule only. It does not add controls, change the frozen design, alter task order, grant authority, bypass approvals, wire USER INPUT, or authorise source/runtime changes.

### Control and evidence boundaries
The rendered controls are available in the current ChatGPT response only. Their display does not prove durable cross-chat persistence, native callbacks, background execution or platform-level registration. AUTO SPEED, FULL AUTO and FOCUS retain their separately defined meanings and authority limits. USER INPUT remains RESERVED / NOT WIRED.

**Change history:** 2026-12-19 — Added following the user's explicit approval to save the Work Menu visibility recommendation into Factory OS.
