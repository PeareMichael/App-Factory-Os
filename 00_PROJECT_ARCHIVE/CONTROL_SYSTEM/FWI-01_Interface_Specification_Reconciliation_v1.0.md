# FACTORY OS — FWI-01 Interface Specification Reconciliation v1.0

**Project:** Factory OS  
**Date:** 19 December 2026  
**Status:** FWI-01 reconciliation record — approved user clarifications applied; implementation not authorised  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign

## 1. Purpose and authority

This record completes the read-only crosswalk required by FWI-01. It consolidates the controlling Work Mode and Main Menu requirements, identifies superseded wording, and records the user's latest direct clarification of the three primary button appearance. It does not authorise source-code changes, builds, runtime execution, installation, deployment or implementation.

The canonical progress registry remains Factory_OS_Progress_Tracker_Specification_v1.0.md, §37. FWI-01 is not a second task tracker.

## 2. Controlling Work Mode hierarchy

The current Work Mode presentation order is:

1. Active programme/project and active goal context.
2. Active milestone dashboard: compact header, stable milestone ID/title/status, divider, concise evidence-backed task rows, and a NEXT ACTION footer.
3. Three primary actions, stacked vertically in this exact order:
   - NEXT STEP
   - RECOMMENDATIONS
   - REALIGN ROADMAP
4. USER INPUT presentation directly beneath the three actions. It is reserved/not wired; submission behaviour remains undecided and must not be implied.
5. Supporting controls beneath USER INPUT, including the two independent automation controls AUTO SPEED and FULL AUTO, plus only context-relevant secondary controls.

The checklist is a concise view of the canonical Progress Tracker for the active goal. It is not an independently invented task list. Paused/deferred work is excluded from the active checklist.

Controlling records:
- Factory_OS_Dedicated_Work_Mode_Specification_v1.0.md §§3.29–3.32 and applicable earlier action semantics.
- Factory_OS_Progress_Tracker_Specification_v1.0.md §37.
- Factory_OS_Roadmap_and_Open_Work_Register_v1.0.md, Work Mode interface completion sequence.

## 3. Primary button appearance — latest user clarification

The user's latest direct clarification for the three primary Work Mode buttons is controlling over conflicting older geometry descriptions:

- All three are square-cornered black buttons.
- Each has a two-line coloured outline (two distinct outline lines, not a solid fill).
- Button centres remain black.
- Lettering is silver.
- The colours and order are:
  1. NEXT STEP — green two-line outline.
  2. RECOMMENDATIONS — blue two-line outline.
  3. REALIGN ROADMAP — orange two-line outline.
- Keep the three buttons stacked vertically in the existing order.
- Do not substitute pill-shaped controls, filled buttons, single-line outlines, mock-ups or a different colour assignment.

This clarification supersedes the rounded/pill geometry recorded in Dedicated Work Mode Specification §3.16 and the generic single-outline appearance where those descriptions conflict with this explicit, later user clarification. Preserve the historical entries; do not erase their decision history.

The exact spacing, line thickness, gap between the two outline strokes and corner radius are not specified by the available written evidence. Keep the square-corner geometry; do not invent decorative effects. These fine visual parameters may be matched against the original accepted visual if it is recovered.

Controlling action meanings:
- NEXT STEP executes the current authorised next task/action through the canonical route.
- RECOMMENDATIONS opens grounded recommendations; it does not silently apply them.
- REALIGN ROADMAP reviews the hierarchy MILESTONES → GOALS → TASKS and presents proposed corrections; authoritative changes remain subject to change-control/approval requirements.

## 4. Supporting controls and state rules

- AUTO SPEED and FULL AUTO are exactly two independent automation settings.
- SPEED is a route-selection rule/action, not a third toggle.
- Neither setting is silently enabled by /work, navigation, recovery, recommendations or CONTINUE.
- Unknown state is NOT VERIFIED or UNAVAILABLE, never guessed.
- A setting request does not grant permission or approval.
- FULL AUTO preference and controller lifecycle are separate.
- Stage A ChatGPT interaction is session-scoped only; it is not durable persistence, a native switch or an autonomous background controller.
- USER INPUT remains reserved/not wired until behaviour and implementation are separately defined and approved.

Controlling records:
- Factory_OS_Toggle_Runtime_Host_Capability_and_Integration_Map_v1.0.md.
- Factory_OS_Stage_A_ChatGPT_Prototype_Interaction_and_State_Contract_v1.0.md.
- Factory_OS_Stage_A_ChatGPT_Prototype_Implementation_Scope_v1.0.md.
- Factory_OS_Dedicated_Work_Mode_Specification_v1.0.md §§3.17–3.19, 3.29–3.32.

## 5. Main Menu

The Main Menu is opened by /menu and contains these eight destinations in this order:

1. WORK MODE
2. SESSION
3. LIVE STATUS
4. PROGRESS
5. MASTER PLAN
6. DOCUMENTS
7. DECISIONS & APPROVALS
8. SETTINGS

Use a compact two-column layout where supported; SETTINGS may span the final row. Programme overview content is informational, not extra submenu buttons. MYAI remains separate from Factory OS.

The Main Menu uses the general Component Master appearance profile unless a specific control has a narrower approved treatment: black background, black button centres, square/rectangular controls, subtle orange standard outline and silver/white lettering. The special green/blue/orange two-line outline treatment applies to the three primary Work Mode actions only.

Controlling record: Factory_OS_Button_Layout_and_Control_Panel_Component_Master_v1.0.md, §§2–3.

## 6. Conflict and stale-reference register

| Topic | Conflicting/historical wording | Current resolution |
|---|---|---|
| Three primary button geometry | Dedicated Work Mode Specification §3.16 describes rounded/pill-shaped primary buttons. | Superseded by the user's later direct clarification: square-cornered black buttons with two-line coloured outlines. |
| Three primary button colours | Older sections include green RECOMMENDATIONS or solid/filled NEXT STEP treatments. | Current order/colours: NEXT STEP green; RECOMMENDATIONS blue; REALIGN ROADMAP orange; all black centres and silver lettering. |
| Outline construction | Older written specifications describe a single outline. | Latest user clarification requires two outline lines. Exact stroke spacing/thickness remains unspecified. |
| Generic Factory OS controls | Component Master general profile uses subtle orange outline and silver/white lettering. | Remains valid for other controls; does not override the three primary Work Mode button treatment. |
| PA-02 priority | Older records identify PA-02 as immediate work. | Superseded for current task selection. PA-02 is paused, preserved and resumable; FWI-01–FWI-05 govern the active interface goal. |
| USER INPUT | Some earlier UI descriptions may imply a working input field. | Placement is approved; behaviour is undecided and not wired. |
| Automation state | Older combined labels or assumed ON states appear in historical wording. | AUTO SPEED and FULL AUTO are independent; show only confirmed state, otherwise NOT VERIFIED/UNAVAILABLE. |
| Native runtime | Some UI descriptions are written as target behaviour. | The inspected repository is documentation-only; no native menu, executable handlers, persistent settings store or test harness is verified. |

## 7. FWI-01 acceptance crosswalk

| Requirement | Controlling source | Reconciliation result |
|---|---|---|
| Work Mode dashboard and compact task checklist | Dedicated Work Mode Specification §§3.29–3.30; Progress Tracker §37 | Confirmed; tracker remains sole status authority. |
| Primary action labels, order and meanings | Dedicated Work Mode Specification §3.15 and subsequent colour updates | Confirmed: NEXT STEP → RECOMMENDATIONS → REALIGN ROADMAP. |
| Primary button colours and lettering | Component Master §3.15–3.16; latest user clarification recorded in this document | Confirmed: green / blue / orange; black centres; silver lettering. |
| Primary button geometry and two-line outlines | Latest direct user clarification recorded in this document | Confirmed square-cornered, two-line outlines; micro-dimensions not specified. |
| USER INPUT position and behaviour boundary | Dedicated Work Mode Specification §3.32; Roadmap FWI sequence | Beneath primary actions; reserved/not wired. |
| AUTO SPEED and FULL AUTO | Toggle Runtime Host Capability Map; Stage A interaction contract | Exactly two independent controls; truthful session-state limitations. |
| Main Menu entries and order | Button Component Master §§2–3 | Eight destinations confirmed in listed order. |
| /work activation and startup | Dedicated Work Mode Specification §§3.17–3.19 and current /work rule | Silent context activation; display Work Menu; no silent mode changes. |
| PA-02 stale priority references | Dedicated Work Mode Specification §3.32; Progress Tracker §37; Roadmap FWI section | PA-02 paused/preserved; FWI sequence is current. |
| Implementation/runtime claims | Toggle Host Capability Map; Stage A scope; repository tree inspection | ChatGPT conversational prototype only; native runtime not identified. |

## 8. FWI-01 outcome and next dependency

**FWI-01 — Specification reconciliation: READY FOR TRACKER REVIEW / COMPLETION.**

The crosswalk now identifies the controlling Work Mode hierarchy, primary button treatment, Main Menu contents, supporting controls, USER INPUT boundary, automation semantics, stale PA-02 references and native-runtime limitations.

**Next task:** FWI-02 — read-only runtime and integration discovery. It must identify an actual host/runtime, UI entry point, command routing, state/persistence, policy/approval interfaces and test harness. The repository branch inspected contains Markdown documentation only; no executable source or runtime was found. Do not invent a framework or host.

FWI-03 follows only after FWI-02. FWI-04 requires separate exact-scope implementation approval. FWI-05 remains gated by implementation and applicable test/build approval.

No source code, build, installation, deployment, dependency or automation-mode change is authorised by this record.

---
**End of FWI-01 Interface Specification Reconciliation v1.0**


## 9. Current-authority correction — Work Mode menu-first flow and locked compact theme

**Recorded:** 19 December 2026. **Authority:** Roadmap §§35.32, 35.34 and 35.35; Component Master §9; latest user-approved Work Mode rules.

This addendum corrects the active interpretation of this reconciliation. Sections 2, 3, 6 and 7 above preserve earlier decision snapshots and are not to be used where they conflict with this later authority. Their historical wording is retained; it is not deleted.

### Current controlling Work Mode presentation
- Preserve the compact black background and dark bordered panel, original rounded/pill control shapes, typography, spacing, proportions and menu structure.
- Keep the three primary controls vertically stacked in this exact order, with black centres and silver lettering:
  1. NEXT STEP — muted forest-green outline (`#426B50`; label reference `#789B80`).
  2. RECOMMENDATIONS — muted slate-blue outline (`#465F7C`; label reference `#8198B5`).
  3. REALIGN ROADMAP — muted amber-orange outline (`#80633E`; label reference `#B99A6D`).
- Keep USER INPUT and the compact mode controls in their established positions and dark treatment. USER INPUT remains RESERVED / NOT WIRED.
- Do not use square corners, nested/double outline strokes, bright filled pills, or the former green RECOMMENDATIONS treatment. Those descriptions are historical and superseded for the current Work Mode presentation.

### Current controlling interaction sequence
1. `/work` silently applies Factory OS context and displays only the Work Mode menu. No activation preamble and no second `/menu` command.
2. The menu visibly includes AUTO SPEED and FULL AUTO in the established compact mode-controls area. Showing them does not change either setting.
3. The user selects an existing menu option. Complete that option's exchange without displaying the three primary continuation controls prematurely.
4. Show NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP only when that exchange reaches a genuine completion, decision or blocked endpoint.
5. Preserve the existing action meanings, approval boundaries, checklist continuity and recovery behaviour.

The three primary actions are not required to appear continuously throughout every intermediate response. This later menu-first timing rule supersedes the standing always-show instruction in earlier FWI text. No new controls, menus or features are authorised.

### Status and scope
This is a documentation reconciliation only. The accepted consolidated delivery sequence in Roadmap §35.35 remains WM-01 through WM-05; no proposed alternative priority realignment is adopted by this addendum. It does not authorise source edits, builds, execution, installation, dependency changes, deployment, Stage B, USER INPUT processing or automation-mode changes. Runtime, durable persistence and native UI capabilities remain unclaimed.

**Change history:** Added to preserve the prior FWI-01 crosswalk while making the later approved compact theme and menu-first exchange rule unambiguous.



### Clarification — primary controls are part of the entry menu

The Work Mode menu displayed by /work includes the existing three primary action controls, USER INPUT in its RESERVED / NOT WIRED presentation, and the two compact independent mode controls. “Display only the Work Mode menu” means do not add an activation preamble, separate status report or second menu; it does **not** mean hide the three primary actions from the entry menu.

The user may select one of the three primary actions from that menu. Once selected, do not repeat the primary controls during the selected action's active multi-step exchange. When that exchange reaches a genuine completion, decision point or blocked endpoint, show the same three controls again in their approved order and locked theme. This preserves both the entry-menu composition and the no-premature-continuation rule in Roadmap §35.34.

This clarification changes no menu inventory, action meaning, layout, visual treatment, mode state, approval boundary or scope. It adds no control or feature.
