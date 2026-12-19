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
7. **DECISIONS & APPROVALS** — opens pending decision checklists, approval requests and recorded outcomes.
8. **SETTINGS** — opens system settings, including AUTO and SPEED controls.

The Main Menu may use a compact two-column grid, with SETTINGS spanning the full row where appropriate. The Overview/programme area lists the major Factory OS components and workstreams as information, not as extra submenu buttons. Current programme structure references DEV1, DEV2, ExMod and other registered Factory OS components only where supported by authoritative records. MYAI remains a separate programme and must not be merged into Factory OS.

The `/work` command activates Factory OS Work Mode and automatically displays the Work Menu. The `/menu` command displays the Main Menu. The `/session` command displays SESSION configuration.

## 3.1 DECISIONS & APPROVALS — decision checklist view

The **DECISIONS & APPROVALS** Main Menu button opens a secondary view containing pending decision checklists, individual decision reviews, approval requests and recorded outcomes. It is a navigation/control surface, not an approval shortcut.

### Decision Checklist

The view must support a reusable, compact checklist for a defined decision set:
- Display each decision with a stable identifier, short title and concise description of the available/recommended choice.
- Provide one independent checkbox per decision so the user can mark the decisions they select.
- Show a live selected/decided count and progress indicator.
- Provide a notes field for corrections, exceptions or alternative choices.
- Provide a **SUBMIT DECISIONS** action that submits the selected choices and notes for recording against the relevant decision register.
- Provide **CLEAR CHECKLIST** to clear the current unsent selections only.
- Preserve unselected items as undecided; never infer acceptance from silence or an unchecked item.
- On submission, distinguish selected design decisions from formal implementation approval. A selected recommendation does not authorise repository edits, implementation, builds, releases or other gated actions.
- Show the submission result and any remaining undecided items. Do not claim a decision was recorded until the authoritative decision-recording operation confirms success.
- Where durable storage is unavailable, identify the checklist as session-local and do not claim cross-session persistence.

### Initial URE Interface Decision Checklist

The first checklist instance is the URE Interface Decision Review and contains these nine decisions:

1. **GOV-01 — Authority hierarchy:** adopt an explicit authority hierarchy with platform/safety constraints protected and clear scope/supersession rules.
2. **GOV-02 — System Master:** consolidate the single Factory OS System Master and map component ownership before approving URE interfaces.
3. **GOV-03 — Technical Architecture Addendum:** retain the existing v2.0 document as supporting architecture pending formal review and approval.
4. **URE-01 — Gateway sequence:** Gateway ingress, mandatory URE recovery preflight, then Gateway validation/routing and authorised execution.
5. **URE-02 — Record ownership:** retain distributed ownership in existing services; do not introduce a central Records Engine without a separate decision.
6. **URE-03 — Recovery Manifest:** use one canonical Factory OS Manifest referencing active projects and sessions.
7. **URE-04 — Checkpoints:** use immutable, versioned checkpoints and a separate pointer to the latest verified checkpoint.
8. **URE-05 — State consistency:** use version checks, conflict detection, event reconciliation and recoverable Manifest updates.
9. **URE-06 — Events and duplicates:** adopt a shared event contract and idempotency rules to prevent duplicate consequential effects.

These are proposed choices in the initial checklist, not pre-approved decisions. All nine begin unchecked. The checklist records the user's selections; it does not automatically approve implementation or alter authoritative specifications.

### Balanced decision notes — advantages and drawbacks

Each checklist item must display both **GOOD POINTS** (benefits) and **BAD POINTS** (drawbacks, risks or costs) directly beneath its decision description. Keep the notes concise, neutral and specific to the choice. Do not imply that a drawback makes a choice unacceptable or that a benefit proves it is correct.

| Decision | GOOD POINTS | BAD POINTS |
|---|---|---|
| **GOV-01 — Authority hierarchy** | Reduces conflicting instructions; protects safety and user authority; gives a clear way to resolve superseded documents. | Requires careful rules for scope, precedence and supersession; can slow decisions when authority is unclear; hierarchy maintenance creates governance work. |
| **GOV-02 — System Master** | Creates one authoritative system-level reference; reduces duplication and drift; clarifies component ownership and integration dependencies. | Consolidation takes time; can expose unresolved contradictions; premature consolidation may freeze incomplete architecture or create a documentation bottleneck. |
| **GOV-03 — Technical Architecture Addendum** | Avoids falsely treating an unapproved document as authoritative; preserves useful prior work; allows its conflicting sections to be reviewed safely. | Leaves some architecture guidance provisional; creates temporary uncertainty about which details can be relied upon; formal review may delay downstream specification work. |
| **URE-01 — Gateway sequence** | Preserves one command entry point; makes recovery a consistent preflight; separates request intake from validated dispatch and avoids recursive routing. | Adds a recovery step and potential latency; Gateway/URE boundary must be precisely defined; recovery unavailability can block otherwise valid commands unless safe degraded behaviour is specified. |
| **URE-02 — Record ownership** | Keeps domain expertise with existing services; avoids a central data bottleneck; reduces duplicate authoritative records and migration cost. | Cross-service queries and updates are more complex; ownership boundaries and shared metadata must be maintained; consistency and availability depend on several services. |
| **URE-03 — Recovery Manifest** | Gives recovery one clear starting point; simplifies locating active projects and sessions; reduces ambiguity about the current recovery index. | A single Manifest can become a critical dependency or bottleneck; must safely represent multiple projects and isolation boundaries; corruption or interrupted publication needs robust recovery. |
| **URE-04 — Checkpoints** | Preserves history and provenance; supports rollback/recovery comparisons; prevents accidental loss of earlier recovery points. | Uses more storage; requires retention and cleanup policies; immutable records need careful handling of sensitive data and corrections through superseding records. |
| **URE-05 — State consistency** | Detects stale writes and conflicting updates; makes partial failures recoverable; improves agreement between state, events and Manifest. | Adds implementation complexity and coordination overhead; concurrent updates may need retries; atomic transactions may not be available across all persistence systems. |
| **URE-06 — Events and duplicates** | Improves auditability and cross-service traceability; prevents duplicate consequential effects; supports reliable retries and recovery. | Requires shared event schemas and disciplined adoption; idempotency keys and event history need storage/retention; exactly-once effects are difficult across external systems and need explicit limits. |

**Checklist interaction:** Show GOOD POINTS and BAD POINTS as readable expandable notes or compact two-column content on larger screens and stacked content on narrow screens. Keep both visible before submission, not hidden behind a preselected recommendation. Notes explain trade-offs; they do not change the decision status or grant approval.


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
2. Main Menu contains the eight listed navigation controls, including SESSION and DECISIONS & APPROVALS.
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

- **2026-12-19 — §3.17:** Added the user-approved compact Work Mode checklist colour-marker key and precedence rule; retained the existing checklist layout and Progress Tracker authority.


- **2026-12-18 — v1.0:** Created as the canonical Button Layout & Control Panel Component Master. Consolidates the approved permanent appearance profile, Main Menu, SESSION layout, Current Goal editing, goal-driven task recommendation refresh, accept-recommendation behaviour and session controls.
- **2026-12-18 — additive menu design update:** Added the DECISIONS & APPROVALS Main Menu entry and reusable Decision Checklist view. Added the nine-item URE Interface Decision Checklist as its initial proposed checklist. Selections remain distinct from implementation approval; runtime persistence and execution remain unverified.


## 3.2 Priority-goal-driven Decisions & Approvals

**DECISIONS & APPROVALS is a permanent Main Menu and Control Panel component.** It is not a temporary checklist or a separate utility. The existing approved visual layout, dimensions, spacing, typography, button geometry and colour profile remain unchanged. This update adds behaviour and content inside the existing layout only.

### Active priority goal

- The default decision view is generated from the **currently verified active programme-priority goal** and its authoritative roadmap, milestones, tasks, dependencies, blockers and approval gates.
- Display the active goal clearly at the top of the view.
- Show only decisions relevant to progressing that goal. Keep other decision sets, such as the URE Interface Decision Review, available as separate named lists rather than mixing unrelated decisions into the active-goal list.
- If the active goal or its records cannot be verified, show that they are unavailable and request the missing information. Never invent a goal, decision, task or progress state.

### Goal path and decision structure

For the active goal, present the ordered steps needed to reach it. Where a step requires a decision, show a decision card at that point in the path. Each decision must include:
- a stable identifier, concise title and explanation of why it matters to the active goal;
- the milestone or step it unlocks or affects;
- exactly three routes, in this order: **RECOMMENDED**, **SPEED**, **FULL SAFE**;
- route-specific **GOOD POINTS** and **BAD POINTS** directly under each route's explanation;
- an independent selection control, with no route preselected;
- any dependency, blocker, risk or approval requirement that affects the choice.

**RECOMMENDED** is the assistant's reasoned best balance for the current evidence and constraints. **SPEED** is the quickest practical route and must disclose what is deferred or accepted as a trade-off. **FULL SAFE** is the most cautious route, with additional checks and safeguards. These are alternative ways to proceed, not different permission levels. Each route's advantages and disadvantages must be specific to that route, neutral and understandable.

The goal path must distinguish:
1. completed and verified steps;
2. current step;
3. upcoming steps;
4. blocked steps and the reason;
5. decisions awaiting the user's choice;
6. approval gates that require explicit authorisation.

Do not mark a step complete merely because its decision was selected. Completion requires the relevant work and evidence to meet its stated exit criteria.

### Decision progression and safeguards

- Decisions may be presented in dependency order. Independent decisions may be considered in parallel where safe.
- Selecting a route records the user's chosen design direction only when the authoritative decision-recording operation confirms success.
- A decision selection is not approval to edit source code, build, execute, deploy, release, change permissions, perform destructive actions or exceed scope.
- If the chosen route reaches a separately gated action, stop and present a precise approval request naming the action and scope.
- Unselected decisions remain undecided. Silence is never consent.
- The user may add notes, propose an alternative or revise an unsent selection.
- The existing checklist selection counter, notes area, submit and clear controls remain in place.
- After a decision is recorded, refresh the goal path and show which steps are now ready, unchanged, blocked or awaiting approval. Do not silently discard prior choices or evidence.
- If durable decision storage is unavailable, identify the selection as session-local; do not claim cross-session persistence.

### Layout preservation

The existing Decisions & Approvals menu appearance is retained exactly: black background and button centres, square controls, subtle orange standard outlines, white/silver lettering and green outline for the recommended route. The three route choices and their GOOD POINTS/BAD POINTS are content added within each existing decision item; they do not introduce a new visual theme or redesign the control panel.

### Acceptance criteria

1. DECISIONS & APPROVALS is permanently listed in the Main Menu and Control Panel.
2. Opening it shows decisions relevant to the verified active priority goal.
3. The goal path displays the steps and milestones required to reach the goal.
4. Each decision offers RECOMMENDED, SPEED and FULL SAFE, in that order.
5. Each route has its own GOOD POINTS and BAD POINTS.
6. No route is preselected and no selection is mistaken for implementation approval.
7. Dependencies, blockers, completion evidence and approval gates are visible.
8. The goal path refreshes after confirmed decision updates without losing recorded history.
9. The existing approved layout and appearance remain unchanged.
10. Unknown goal or task data is reported as unavailable rather than fabricated.


## 9. Dedicated Work Mode primary action controls — approved addition

The primary action area in the Dedicated Work Menu contains three vertically stacked controls, in this exact visual order:

1. **NEXT STEP** — green outline with black centre; retains its established label, position and execution behaviour.
2. **RECOMMENDATIONS** — blue outline with black centre; directly below NEXT STEP; opens grounded recommendations for improving the current plan or task route.
3. **REALIGN ROADMAP** — standard control styling: subtle orange outline, black centre, white/silver lettering; reviews the roadmap structure **MILESTONES → GOALS → TASKS**, identifies overlap, duplication, unnecessary work, misplaced priorities and dependency issues, and presents safe corrections or required approvals.

The operating cycle is **REALIGN ROADMAP (ORGANISE) → RECOMMENDATIONS (IMPROVE) → NEXT STEP (EXECUTE)**. The visual order remains as listed above.

The RECOMMENDATIONS button's blue outline is a specific Work Menu action-button treatment. It is distinct from the separate green Factory OS Recommendation item used inside SESSION's Recommended Next Task view; do not conflate the two controls.

Every button invokes its canonical action through shared command routing and policy checks. REALIGN ROADMAP is read/analysis-first; authoritative roadmap edits remain subject to existing change-control and approval requirements. No button itself grants permission or proves that an action succeeded.

This is an additive Work Mode control-area definition. It does not alter the permanent appearance profile, Main Menu, SESSION layout, existing secondary Work Menu controls, hidden startup checks, or approval boundaries. AUTO SPEED and FULL AUTO remain separate automation ON/OFF controls as specified in the Dedicated Work Mode Specification.

**Implementation status:** Approved design recorded; native runtime, persistence, handler wiring and repeatable interaction tests remain unimplemented/unverified.


## 3.4 Work Mode primary-button geometry — user-confirmed exception

**Status:** USER-CONFIRMED — 18 December 2026.  
**Authority:** Specific exception to Section 2, limited to the three primary action buttons in the Dedicated Work Menu.

The **NEXT STEP**, **RECOMMENDATIONS** and **REALIGN ROADMAP** buttons use the established full-size rounded/pill-shaped button treatment, not the square-cornered geometry specified for the general control baseline. Retain black centres and white/silver lettering. Preserve the exact order and outline colours already defined in Section 3.3:

1. **NEXT STEP** — green outline.
2. **RECOMMENDATIONS** — blue outline.
3. **REALIGN ROADMAP** — subtle orange outline.

This exception applies only to these three primary Work Mode buttons. All other Factory OS controls continue to follow the permanent appearance profile unless separately changed by an approved decision. Button meanings, canonical routing, safety rules and approval boundaries are unchanged.

**Implementation status:** Approved design clarification recorded; native runtime and interaction tests remain unimplemented/unverified.


## 3.5 Superseding Work Mode primary-action styling clarification — user-approved

**Status:** USER-APPROVED — 18 December 2026. This section supersedes earlier blue-outline wording for RECOMMENDATIONS in Sections 3.3 and 3.4. It is a narrow clarification to the three primary Dedicated Work Mode buttons only.

Preserve the exact existing order, labels, full-size rounded/pill-shaped geometry, black centres and white/silver lettering:
1. **NEXT STEP** — first; green outline; unchanged.
2. **RECOMMENDATIONS** — second, directly beneath NEXT STEP; **green recommended-action outline/style**, replacing the earlier blue mock-up/specification.
3. **REALIGN ROADMAP** — third; standard subtle-orange outline.

NEXT STEP must remain unchanged. Do not move, rename, resize or redesign any of the three controls. The change is limited to the RECOMMENDATIONS outline treatment. All other Factory OS controls retain the permanent appearance profile and existing exceptions.

The labels, action meanings, shared canonical routing, policy checks and approval boundaries remain unchanged. This is an approved design/documentation clarification, not evidence of native runtime implementation or interaction testing.


## 3.6 Always-present Work Mode primary action group — accepted update

**Status:** ACCEPTED — standing Work Mode presentation requirement.

Whenever Dedicated Work Mode is active, the primary action group must be supplied on every Work Mode response, not only on request or at selected workflow stages. Keep all three controls visible together, normally at the end of the response, in this exact order:

1. **NEXT STEP** — unchanged; full-size rounded/pill-shaped button, black centre, green outline, white/silver lettering.
2. **RECOMMENDATIONS** — directly underneath NEXT STEP; full-size rounded/pill-shaped button, black centre, green recommended-action outline/style, white/silver lettering.
3. **REALIGN ROADMAP** — third; full-size rounded/pill-shaped button, black centre, standard subtle-orange outline, white/silver lettering.

All three remain available during ordinary progress updates, explanations, blockers, approval/input requests and completion reports. Their existing meanings and canonical action routing remain unchanged. A blocked NEXT STEP must surface the blocker or exact approval/input request; it must not bypass the gate. RECOMMENDATIONS remains advisory. REALIGN ROADMAP remains review-first and subject to existing change control.

This requirement applies only within active Dedicated Work Mode. It does not add the buttons to ordinary conversation or change other menus and controls.

If persistent/native buttons are not supported by the current interface, present the three labelled conversational action choices and state the limitation truthfully. This design rule does not claim native persistent UI or executable handlers have been implemented.


## 3.7 Work Mode activation layout: milestone checklist with primary actions

**Status:** ACCEPTED — standard Dedicated Work Mode presentation.

When Work Mode is activated, present the active milestone's authoritative task checklist as the central working/progress view, with the three primary action controls together directly beneath it:

1. **NEXT STEP** — unchanged; full-size rounded/pill-shaped button, black centre, green outline, white/silver lettering.
2. **RECOMMENDATIONS** — directly beneath NEXT STEP; full-size rounded/pill-shaped button, black centre, green recommended-action outline/style, white/silver lettering.
3. **REALIGN ROADMAP** — third; full-size rounded/pill-shaped button, black centre, standard subtle-orange outline, white/silver lettering.

Keep this checklist-and-actions layout present throughout active Work Mode responses, not only at activation or on request. Refresh the checklist from the canonical Progress Tracker after meaningful task/status/evidence changes. Include the verified active milestone, task statuses and relevant next task/blockers/dependencies; never invent missing tracker state.

If no active milestone/checklist can be verified, state that clearly and show only verified progress information, while still supplying all three primary action choices. Deferred or paused work must not be mixed into the active checklist as ready work.

The existing /work startup sequence, AUTO SPEED/FULL AUTO state display, button meanings, canonical routing, styling, authority and approval boundaries remain unchanged. This layout is a presentation contract; it does not claim native persistent UI or executable handlers are implemented.

## 3.8 Work Mode primary interface hierarchy — user-approved clarification

**Status:** ACCEPTED — standard main interface composition for Dedicated Work Mode.

Arrange the Work Mode interface in this visual hierarchy:

1. Active milestone header at the top.
2. Authoritative milestone checklist/progress area as the central, primary working surface.
3. Three full-size rounded/pill-shaped primary controls directly below the checklist, in this exact order:
   - **NEXT STEP** — black centre, green outline, white/silver lettering.
   - **RECOMMENDATIONS** — black centre, green recommended-action outline/style, white/silver lettering.
   - **REALIGN ROADMAP** — black centre, subtle-orange standard outline, white/silver lettering.

Use the established black Factory OS background, black control centres and white/silver typography/icons. The checklist and action group together form the main Work Mode interface; they are not optional report elements. Supporting status/automation indicators and explanatory content must remain secondary and must not displace or obscure this hierarchy.

Populate the milestone/checklist only from verified canonical Progress Tracker state. If unavailable, disclose the limitation and do not fabricate milestone or task information. Preserve the established action meanings, order, command routing and approval boundaries. Native persistent UI and executable handlers remain unimplemented/unverified unless separately delivered and tested.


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

## 3.9 Work Mode automation mode selectors and primary-action styling — user-approved update

**Status:** USER-APPROVED — 18 December 2026. This section supersedes earlier conflicting RECOMMENDATIONS colour wording in Sections 3.5–3.8 and adds the two mode selectors to the Work Mode primary interface. It does not change the three primary actions' labels, order, meanings or approval boundaries.

### Mode selectors

Place two full-size, clearly labelled toggle controls side by side immediately above the three primary Work Mode action buttons:

- **AUTO SPEED** (short display label may be **AUTO** where space requires) — independent ON/OFF toggle.
- **FULL AUTO** — independent ON/OFF toggle.

Each selector changes only its own stored mode state: tapping an OFF selector turns it ON; tapping an ON selector turns it OFF. The selectors do not start, continue, recommend, or otherwise execute work by themselves. They only set the operating mode that will be applied when the user subsequently selects one of the three primary action buttons.

The two toggles are independent; both may be ON at the same time, or either/both may be OFF. Show each actual state clearly. Do not infer, silently enable, or claim a state change that has not been performed and verified. If the state cannot be verified, show **NOT VERIFIED**.

When a primary action is selected, apply the currently enabled mode setting(s) within the existing authority, safety, approval and verification boundaries. Neither mode grants additional permission or bypasses an approval gate. Existing definitions of AUTO SPEED and FULL AUTO remain authoritative; this section defines their placement and interaction with the three Work Mode actions, not new automation capabilities.

### Primary action buttons

Keep the three existing primary actions directly beneath the mode-selector row, in their established order and full-size rounded/pill-shaped form:

1. **NEXT STEP** — green outline, black centre, white/silver lettering; unchanged.
2. **RECOMMENDATIONS** — **blue outline**, black centre, white/silver lettering. This replaces the previously approved green recommendation outline for these three primary Work Mode buttons only.
3. **REALIGN ROADMAP** — subtle-orange outline, black centre, white/silver lettering; unchanged.

The active milestone header and compact authoritative checklist remain above the mode-selector row. The complete hierarchy is: milestone header → compact checklist/progress area → side-by-side AUTO SPEED and FULL AUTO toggles → NEXT STEP → RECOMMENDATIONS → REALIGN ROADMAP.

This is an approved interface and behaviour specification. It does not claim that persistent native controls, durable toggle-state storage, executable handlers, or automation runtime have been implemented or tested. Until those capabilities are independently implemented and verified, represent the controls and their state truthfully and do not simulate persistence.

## 3.10 Work Mode action input and interactive toggle presentation — user-approved addition

**Status:** USER-REQUESTED — 18 December 2026. Add this requirement without changing the approved Work Mode control order, colours, geometry or authority boundaries.

### Action input

Place a clearly labelled, multi-line **USER INPUT** text-entry box immediately below the three primary action buttons, in this order:

1. NEXT STEP.
2. RECOMMENDATIONS.
3. REALIGN ROADMAP.
4. USER INPUT text-entry box.

The user may enter instructions, context, corrections or task details. The text is included with the next selected Work Mode action and routed through the normal command/policy checks. Typing or submitting text alone does not authorise an otherwise restricted action. Preserve the text until the user submits an action or explicitly clears it; do not claim durable storage unless implemented and verified.

### Interactive toggle controls

AUTO SPEED and FULL AUTO must be independently operable ON/OFF toggle buttons. Each click changes only its own state and immediately displays the resulting state. Both may be ON, either may be ON, or both may be OFF. Their current states are applied as mode context when one of the three primary action buttons is selected; toggling alone never starts work.

The current ChatGPT interaction may provide working session-local toggle state. Do not represent that state as persistent across chats, sessions, devices or reloads. Persistent settings require a separate implementation with durable storage and read-back verification. If persistence is unavailable, label the state as session-only; if actual state cannot be read, show NOT VERIFIED rather than inventing a value.

Neither toggle expands the approved task scope, grants permission, bypasses user approval, or overrides platform/safety rules.



## 3.11 USER INPUT field — presentation-only addition

**Status:** USER-APPROVED PRESENTATION REQUIREMENT; behaviour deferred.

Add a clearly labelled, multi-line **USER INPUT** text-entry box immediately below the three primary Work Mode action buttons. The visible order is NEXT STEP → RECOMMENDATIONS → REALIGN ROADMAP → USER INPUT field.

This addition specifies the presence and placement of the field only. Its purpose, submission mechanism, routing, retention, action binding and interaction with AUTO SPEED or FULL AUTO are intentionally left undefined for a later user decision. Do not infer behaviour or present the field as a working command input until that behaviour is separately specified and implemented.

This section supersedes the behavioural assumptions in §3.10 that the text is automatically included with the next selected action, routed through command/policy checks, or retained until submission/clearing. Preserve §3.10 as historical context; this later clarification controls.

The addition does not alter the existing button order, styling, geometry, mode-state rules or authority boundaries. Persistent native rendering and functional input behaviour remain NOT IMPLEMENTED / NOT VERIFIED.

## 3.9 Current Work Mode primary-action styling — precedence clarification

**Status:** ACCEPTED CURRENT DESIGN — 18 December 2026.

The current Work Mode primary-action group is governed by the later accepted Work Mode interface requirements and is fixed as follows:

1. **NEXT STEP** — green outline, black centre, white/silver lettering; unchanged.
2. **RECOMMENDATIONS** — directly underneath NEXT STEP; green recommended-action outline/style, black centre, white/silver lettering.
3. **REALIGN ROADMAP** — subtle-orange standard outline, black centre, white/silver lettering.

Keep the three full-size rounded/pill-shaped controls directly below the verified active-milestone checklist. Keep the active milestone header and compact checklist above the controls. The three controls remain present on every response while Dedicated Work Mode is active, including blockers, approval/input requests and completion reports.

**Precedence:** This section and §3.8 define the current approved styling. The earlier blue RECOMMENDATIONS description in §3.6 is retained as historical wording only and is superseded for the current Work Mode interface. The separate green recommendation item within SESSION's Recommended Next Task view remains a distinct component and is not the Work Mode RECOMMENDATIONS button.

This clarification does not change action meanings, button order, canonical routing, AUTO SPEED/FULL AUTO independence, approval boundaries or the permanent base appearance profile.

**Implementation status:** Design clarification recorded. The repository contains no executable Work Mode menu runtime or persistent button handlers; native rendering and handler execution remain NOT IMPLEMENTED / NOT VERIFIED. ChatGPT Work Mode responses must provide the three conversational action controls wherever the interface supports them, without claiming native persistence.



## 3.12 Superseding placement of Work Mode supporting controls — user-approved 18 December 2026

**Status:** USER-APPROVED — 18 December 2026. This section records the approved reconciliation of the secondary Work Menu and automation-toggle layout. It supersedes any earlier placement wording that puts supporting controls between the milestone checklist and the primary action group, or places the automation toggles immediately above the primary actions.

The approved Work Mode interface hierarchy is:

1. **Active milestone header** — verified current milestone.
2. **Compact milestone checklist / progress area** — authoritative task state from the Progress Tracker.
3. **Primary action group**, immediately beneath the checklist, in the unchanged order and styling:
   - **NEXT STEP** — green outline.
   - **RECOMMENDATIONS** — green recommended-action outline/style.
   - **REALIGN ROADMAP** — standard subtle-orange outline.
4. **USER INPUT** — multi-line field immediately below the three primary actions. Its presentation is approved; its behaviour remains undefined/reserved for a later user decision under §3.11 and the Dedicated Work Mode specification.
5. **Supporting controls area** — all secondary navigation, continuity, session, automation and contextual controls appear below USER INPUT or in a separate supporting view. They must not interrupt, displace or obscure the milestone/checklist/primary-action/USER INPUT hierarchy.

The supporting area retains the existing Work Menu features and meanings; this layout decision does not add new commands or automation controls:

- **Progress and navigation:** CONTINUE, STATUS, PROGRESS TRACKER and WORK MENU.
- **Session and continuity:** WORK SESSION, CHECKPOINT, HOLD / PAUSE and RESUME when applicable.
- **Automation:** exactly two independent ON/OFF controls, AUTO SPEED and FULL AUTO. Display only their actual verified states; otherwise show NOT VERIFIED/UNAVAILABLE. Neither is silently enabled, and neither grants permission or bypasses approval gates.
- **Recommended next action:** retain the separate, dynamically named green recommended-action control required by the Control Panel Integration Specification. It is distinct from the RECOMMENDATIONS primary button and from SESSION's FACTORY OS RECOMMENDATION item. Show it in the supporting area when a verified eligible next action exists; route it through the normal command/policy checks.
- **Contextual actions:** show only actions relevant to the current project, task, stage, permissions and blockers. Less-used actions may be grouped under MORE or a relevant category. Examples include repository/specification inspection, dependency review, evidence review, approval review, authorised testing and handover preparation.

This decision preserves all existing Work Menu items, hidden startup checks, commands, meanings, canonical routing, toggle independence, session behaviour, and authority/approval boundaries. It changes their visual grouping/placement only. The Work Session launcher remains navigation to the separate configuration view and does not start a session or change automation states.

**Runtime status:** Approved design reconciliation recorded. Persistent native rendering, durable toggle storage and executable handlers remain NOT IMPLEMENTED / NOT VERIFIED until independently implemented and tested.


## 3.13 Work Mode compact mode-toggle layout — user-approved 18 December 2026

**Status:** USER-APPROVED LAYOUT CHANGE — 18 December 2026.

The two independent mode controls, AUTO SPEED and FULL AUTO, must be presented as compact, single-button ON/OFF toggles positioned underneath the complete three-button primary action group. They must not appear between or above the primary action buttons.

**Required hierarchy:**
1. NEXT STEP.
2. RECOMMENDATIONS.
3. REALIGN ROADMAP.
4. Compact mode-toggle row/area beneath all three primary actions:
   - AUTO SPEED — one compact toggle button.
   - FULL AUTO — one compact toggle button.

**Toggle appearance and interaction:**
- OFF: black button centre/background with the established standard subtle outline and white/silver OFF label.
- ON: green button using the established recommended-action green treatment, with a clear ON label.
- Each setting is represented by one button, not separate ON and OFF buttons.
- Pressing a toggle changes only that toggle's own preselected mode state. It does not start, queue, or activate work.
- The two settings remain independent.
- Only a subsequent selection of NEXT STEP, RECOMMENDATIONS, or REALIGN ROADMAP starts that selected action and applies the currently selected modes, subject to all existing approval, safety, scope, authority and host boundaries.

This is a placement and control-presentation change only. It does not change the primary action order, button styling, toggle semantics, command routing rules, session-only limitation, or execution permissions.

**Implementation status:** Layout specification saved. This does not establish that persistent native controls or repository runtime handlers have been implemented or tested.

## 3.14 /work command output — Work Menu only — user-approved 18 December 2026

**Status:** USER-APPROVED COMMAND-PRESENTATION CHANGE — 18 December 2026.

When the user enters /work, the visible response must consist only of the Work Menu interface, matching the approved Work Menu presentation. Do not prepend or append automatic startup narration, status reports, progress trackers, task summaries, mode-state explanations, recovery notes, or commentary.

The Work Menu consists of:
- NEXT STEP
- RECOMMENDATIONS
- REALIGN ROADMAP
- USER INPUT field
- Compact AUTO SPEED and FULL AUTO single-button toggles beneath the primary action group and USER INPUT field, as specified in §3.13.

The command may apply the Factory OS operating context silently, but activation itself must not create additional visible output. Do not automatically run or display CONTINUE, STATUS, or PROGRESS TRACKER as part of the /work response. These remain separately available when explicitly requested.

This changes only the visible output of /work. It does not remove or disable the separately callable status, progress, continuation, or recovery commands; it does not change mode states, activate either toggle, start work, or grant additional permissions.

**Runtime status:** Command-presentation specification recorded. The ChatGPT response must follow this rule; this record alone does not establish implementation of a persistent native application runtime.


## 3.15 Work Menu primary-action colour update — user-approved 19 December 2026

**Status:** USER-APPROVED — 19 December 2026. This section is the latest colour decision and supersedes conflicting earlier Work Mode primary-action colour descriptions, including the prior green RECOMMENDATIONS styling in §3.9 and §3.12. Preserve those earlier entries as historical decision records; this section controls the current presentation.

The three primary Work Menu action buttons retain their existing order, geometry, labels, placement and behaviour. Their current colours are:

1. **NEXT STEP** — green outline, black centre, white/silver lettering; unchanged.
2. **RECOMMENDATIONS** — blue outline, black centre, white/silver lettering.
3. **REALIGN ROADMAP** — subtle-orange outline, black centre, white/silver lettering.

This colour-only update does not change the compact AUTO SPEED and FULL AUTO toggle design, USER INPUT placement, action routing, mode semantics, or any authority, safety, approval or execution boundary. The separate green FACTORY OS RECOMMENDATION component within SESSION remains unchanged.

**Implementation status:** Approved colour specification recorded. Native persistent rendering and executable handlers remain NOT IMPLEMENTED / NOT VERIFIED unless independently implemented and tested.


## 3.16 Work Menu NEXT STEP outline-style update — user-approved 19 December 2026

**Status:** USER-APPROVED — 19 December 2026. This section updates the current Work Menu presentation defined in §3.15.

Change the **NEXT STEP** primary action from a filled/solid green button treatment to the same outlined button style used by RECOMMENDATIONS and REALIGN ROADMAP. Its outline remains green; its centre remains black; its lettering remains white/silver. The three primary actions therefore share the same outlined visual treatment while retaining their distinct approved outline colours:

1. **NEXT STEP** — green outline, black centre, white/silver lettering.
2. **RECOMMENDATIONS** — blue outline, black centre, white/silver lettering.
3. **REALIGN ROADMAP** — subtle-orange outline, black centre, white/silver lettering.

Keep the existing order, labels, dimensions, placement, action routing and all other semantics unchanged. This is the permanent default Work Menu appearance from this decision onward. AUTO SPEED and FULL AUTO remain independent compact toggles; the separate green FACTORY OS RECOMMENDATION component within SESSION is unaffected.

**Implementation status:** Permanent default presentation specification recorded. Native persistent rendering and executable handlers remain NOT IMPLEMENTED / NOT VERIFIED unless independently implemented and tested.


- **2026-12-19 — §3.18:** Added the professional dashboard visual refinement for the compact Work Mode milestone checklist.

## 3.17 Compact Work Mode checklist — approved colour-marker system

**Status:** USER-APPROVED — 19 December 2026. This section is the current controlling colour-marker definition for the compact Work Mode checklist and supersedes conflicting marker meanings in earlier checklist wording. It changes presentation semantics only; it does not change task state, milestone scope, Progress Tracker authority, action controls or approval boundaries.

Keep the Work Mode checklist compact and scannable: one short task label per line, with its status marker at the start. Avoid long progress reports or explanatory paragraphs. Show supporting detail only where needed to explain a blocker, dependency, failed check or required user input/approval.

**Colour-marker key:**
- **✓ Green tick** — completed and verified against the required evidence/acceptance criteria.
- **● Amber marker** — in progress or partially tested; work is not yet fully verified.
- **○ Grey circle** — not started.
- **! Red marker** — blocked; give the brief reason where relevant.

Use **? NOT VERIFIED** when the authoritative status/evidence cannot be checked. Never guess a status or use green without verification. A failed check must not be presented as complete; use the red blocked marker only when that failure actually blocks progress, otherwise retain the appropriate in-progress/partially-tested state and explain the failed check briefly.

Populate and refresh the checklist only from the authoritative Progress Tracker after meaningful task, status or evidence changes. Keep deferred/paused work outside the active checklist. Show the active milestone and concise next action; do not turn the checklist into a long status report.

The checklist remains part of the Work Mode interface, alongside the existing primary actions and supporting controls in their already-approved hierarchy. All established button labels, order, colours, placement, command routing and approval boundaries remain unchanged.

**Implementation status:** Approved presentation specification recorded. This documentation change does not establish native persistent UI, executable handlers or automatic Progress Tracker synchronisation; those remain separately subject to implementation and verification.


## 3.18 Professional Work Mode checklist dashboard — approved visual refinement

**Status:** USER-APPROVED — 19 December 2026. This section refines the visual presentation of the compact Work Mode checklist governed by §3.17. It does not alter the checklist's status meanings, tracker authority, milestone/task state, or existing action hierarchy.

Render the checklist as a compact professional dashboard panel using the established Factory OS visual language:

- Black/dark panel background with a restrained, subtle border and consistent internal spacing.
- Active milestone identifier and concise title at the top, with a clearly legible textual state label aligned opposite it.
- A thin divider between the milestone header, task list and next-action footer.
- One task per row, with consistent alignment: a small status icon in a subtle status-tinted square, short task label, and concise uppercase state text aligned to the right where space allows.
- Use restrained green, amber, grey and red accents only for their established status meanings. Keep the main text white/silver and secondary labels muted.
- Highlight the current/next action in a dedicated footer row with a subtle divider and directional icon.
- Use consistent row spacing, typography, icon sizing and alignment. Avoid decorative clutter, oversized headings, bright filled backgrounds, progress claims unsupported by the tracker, and long descriptions.
- On narrow screens, keep task labels readable; allow state labels to move below or wrap rather than compressing the task text.

**Required panel hierarchy:** active milestone header → compact task rows → next-action footer. The existing NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP controls remain immediately below the checklist in their separately approved order and colours. USER INPUT and supporting controls retain their existing approved positions.

Use only the authoritative Progress Tracker state. A status icon and its text label must agree. Use **? NOT VERIFIED** if the underlying status cannot be confirmed. The professional styling must not imply that tracker synchronisation, native persistence or executable handlers exist when they have not been implemented and tested.

**Implementation status:** Visual design approved and specified. ChatGPT conversational rendering may implement this presentation within the response; native persistent UI and application-level rendering/handlers remain separate implementation work.

## 3.19 Progress Tracker-driven Work Mode workflow — user-approved 19 December 2026

**Status:** USER-APPROVED WORKFLOW INTEGRATION — 19 December 2026. This section makes the professional checklist dashboard in §3.18 an integral part of the normal Work Mode workflow. It clarifies that the checklist is a live presentation of the authoritative programme Progress Tracker, not an independent task list or a separate milestone-only register.

### Work Mode data relationship

The checklist must represent the current programme and goal through this hierarchy:

**Programme → Current Programme Goal → Active Phase/Milestone → Tracker Tasks → Next Eligible Action.**

- Read the current programme, current goal, active phase/milestone, task records, dependencies, blockers, acceptance criteria, evidence and next eligible action from the authoritative Progress Tracker and its referenced authoritative records.
- The Progress Tracker remains the sole authority for progress state. The Work Mode checklist is a read-only presentation/projection of that state; it must not create, own, independently edit or silently override task records.
- Show the current programme goal at the top of the checklist panel, followed by the active milestone and its compact task rows.
- Show only the active milestone's task rows in the compact Work Mode panel by default. Keep other milestones represented in programme-level progress/roadmap views, not mixed into the active task list.
- Derive the next-action footer from the next eligible tracker task, respecting dependencies, blockers, priority and approval requirements. Never invent a next action when the tracker cannot establish one.
- Deferred or paused work stays outside the active checklist unless the Progress Tracker explicitly makes it relevant to the current goal or active milestone.

### Required Work Mode sequence

Whenever Work Mode is opened, and whenever a Work Mode action returns control to the Work Menu:

1. Resolve and read the authoritative current programme and current goal.
2. Read the current Progress Tracker state and identify the active phase/milestone.
3. Read the active milestone's task states, dependencies, blockers and verification evidence.
4. Determine the next eligible action using tracker order and existing authority/approval rules.
5. Render the compact professional checklist dashboard defined in §3.18, showing the programme goal, active milestone, tracker-derived task rows and next-action footer.
6. Place the existing primary action controls immediately below the checklist, preserving their current approved order, colours, labels, routing and behaviour: NEXT STEP → RECOMMENDATIONS → REALIGN ROADMAP.
7. Preserve USER INPUT and supporting controls in their existing approved positions below the primary action group.

The checklist refreshes after any meaningful task, status, evidence, dependency, blocker, goal or milestone change, and whenever Work Mode is reopened. The refresh must re-read the authoritative tracker rather than relying on stale conversational display state.

### Data unavailable, stale or inconsistent

- If the Progress Tracker cannot be accessed or its current version cannot be verified, show **? NOT VERIFIED** and state briefly that the tracker could not be checked. Do not substitute remembered or illustrative task states as live facts.
- If the current goal or active milestone cannot be established from authoritative records, label that field **NOT VERIFIED** rather than guessing.
- If tracker records conflict, preserve the conflict as unresolved and do not choose a value by assumption.
- Never display a green completion tick without the required tracker status and verification evidence.
- Do not report a successful refresh until the authoritative read succeeds.
- A failed tracker read must not prevent the user from using available navigation or requesting a recovery/repair action, but it must prevent the interface from presenting stale data as current.

### Command and action integration

- `/work` silently activates Factory OS context and displays the Work Menu only; the tracker-driven checklist is part of that Work Menu and is not a separate report or preamble.
- NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP must use the same current goal and tracker state displayed in the checklist. Each action revalidates relevant tracker state and eligibility before acting.
- STATUS and PROGRESS TRACKER remain separately callable views; their existence does not justify omitting the compact tracker-driven checklist from Work Mode.
- Work Mode must not independently mark tasks complete. Completion and verification updates must be made through the authorised Progress Tracker workflow and only on supporting evidence.
- Preserve all existing scope, permissions, user-approval, safety and protected-document boundaries.

### Acceptance criteria

1. Opening `/work` displays the current programme goal and active milestone checklist as part of the Work Menu, without an introductory status preamble.
2. The programme goal, milestone, task rows, statuses and next action are sourced from the authoritative Progress Tracker.
3. The checklist is a read-only presentation, not a duplicate task register.
4. The compact professional styling and colour-marker meanings in §§3.17–3.18 are preserved.
5. The primary action controls remain directly below the checklist in their currently approved order and styling.
6. A meaningful tracker change is reflected on the next refresh/re-entry; stale display data is not presented as current.
7. Missing, stale or conflicting tracker data is explicitly labelled NOT VERIFIED; no status or percentage is fabricated.
8. Action buttons operate against the same current goal and tracker state shown in the panel, with all existing approval boundaries intact.
9. Reopening Work Mode reconstructs the panel from authoritative records rather than relying on transient chat state.

**Implementation status:** Workflow and presentation requirements are approved and documented. This specification does not itself implement persistent native rendering, automatic tracker reads, durable state, or executable application handlers. Those capabilities remain NOT IMPLEMENTED / NOT VERIFIED until built and repeatably tested.


## 3.20 Screenshot-based cross-interface button and panel visual standard — user-approved 19 December 2026

**Status:** USER-APPROVED — 19 December 2026. This is the latest controlling visual direction for Factory OS interfaces and supersedes conflicting earlier button geometry and colour treatments, including §§2, 3.15 and 3.16 wherever they differ. Earlier entries remain historical decision records.

The user's Work Menu screenshot supplied on 19 December 2026 is the visual reference. Apply its consistent dark-panel presentation and button treatment across Factory OS interfaces, including Work Mode and Main Menu:

- Black overall background and dark/black bordered control panels.
- Consistent rounded/pill-shaped buttons, dimensions, spacing, typography and alignment; do not mix square-outline, pill-outline and unrelated filled-button styles within the interface family.
- **NEXT STEP:** bright green filled button with white/silver lettering.
- **RECOMMENDATIONS:** bright green filled button with white/silver lettering.
- **REALIGN ROADMAP:** black/dark fill with a subtle grey outline and muted white/silver lettering, matching the screenshot's secondary treatment.
- Preserve the established labels, order, action semantics, routing, placement hierarchy, approval boundaries and honest state labels. This visual update does not authorise changes to control behaviour or scope.
- Apply the same component language to other Factory OS interfaces, adapting only layout density and responsive arrangement where required; retain role-appropriate colours and clear readable labels.

Where the screenshot and earlier component specifications conflict on visual styling, this latest user-approved screenshot-based direction controls. Do not claim native application implementation or device-level acceptance solely from this specification update.

**Implementation status:** Design direction approved and recorded. ChatGPT-rendered interfaces should follow it immediately. Persistent native rendering and application-level implementation remain separately subject to implementation and verification.


## 3.21 Compact screenshot-matched theme — permanent default refinement

**Status:** USER-APPROVED DEFAULT THEME — 19 December 2026.

This section refines the screenshot-based cross-interface standard in §3.20 with the compact proportions subsequently shown to and approved by the user. It is the current default for Factory OS menus and interfaces. It supersedes conflicting earlier size, density and button-colour instructions while preserving the established action semantics and approval boundaries.

### Compact layout proportions

- Keep the black overall background and dark, subtly bordered rounded panel.
- Use compact panel padding, button heights, text sizing, vertical gaps and divider spacing, following the user's approved compact preview.
- The result must be compact but not cramped; maintain readable labels, clear touch targets and consistent alignment.
- Keep the three primary actions full-width and vertically stacked in their established order.
- Keep USER INPUT as a compact full-width rounded field directly beneath the primary actions.
- Place a restrained divider after USER INPUT, then the COMPACT MODE CONTROLS label.
- Place AUTO SPEED and FULL AUTO side by side as compact controls beneath that label.
- Apply the same compact component scale, typography, spacing and panel treatment across Factory OS menus and interfaces. Adapt arrangement responsively where necessary without changing visual hierarchy.

### Controlling button colours

1. **NEXT STEP** — bright green filled pill button; white/silver lettering.
2. **RECOMMENDATIONS** — bright green filled pill button; white/silver lettering.
3. **REALIGN ROADMAP** — black/dark fill; subtle grey outline; muted white/silver lettering.
4. **AUTO SPEED / FULL AUTO** — dark fill; subtle grey outline; muted white/silver lettering in OFF state. ON state must be clearly labelled and use the established green active treatment without implying that work has started.

### Precedence and behaviour

This compact default is the controlling visual standard and is read together with §3.20. It replaces older conflicting square-corner, outline-only and blue/orange primary-button treatments. Preserve all established labels, order, action routing, toggle independence, state truthfulness, authority boundaries, user-approval requirements and execution permissions. Visual changes do not authorise behavioural or scope changes.

**Implementation status:** Design approved and specified as the permanent default. ChatGPT-rendered interfaces should follow it immediately. This record does not establish persistent native rendering, executable handlers, durable settings or device-level verification; these remain separate implementation and acceptance states.


## 9. User-approved Work Mode compact theme refinement — 19 December 2026

**Decision:** ACCEPTED — the user approved the compact presentation shown in the 19 December 2026 conversation as the controlling Work Mode visual reference, with a specific refinement to make the three primary outline colours more subtle.

**Locked presentation:** retain the original screenshot's black background, dark bordered panel, compact proportions, rounded button shapes, typography, spacing and menu structure. Do not redesign or reinterpret unrelated elements.

**Primary controls, in exact order:**
1. **NEXT STEP** — black centre; thin, muted forest-green outline; silver lettering.
2. **RECOMMENDATIONS** — black centre; thin, muted slate-blue outline; silver lettering.
3. **REALIGN ROADMAP** — black centre; thin, muted amber-orange outline; silver lettering.

**Other controls:** preserve USER INPUT and COMPACT MODE CONTROLS in their established positions and restrained dark treatment. This refinement changes only the primary outline colour intensity and colour assignments; it does not add, remove or rename buttons or menus, or change action semantics.

**Lock rule:** this approved theme is the default Factory OS theme. Do not alter its colours, layout, proportions, typography or menu structure unless the user specifically requests a change. This later decision supersedes conflicting earlier Work Mode styling descriptions, including the green RECOMMENDATIONS treatment in §35.28 of the roadmap and the older square/double-outline descriptions in earlier implementation packages, for the current compact Work Mode presentation. Preserve those historical records for traceability.

**Implementation status:** DESIGN APPROVED AND RECORDED. This documentation decision does not establish native runtime implementation or device-level visual verification.
