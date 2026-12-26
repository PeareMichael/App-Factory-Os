# FACTORY OS — MINIMUM INTEGRATED CORE DEFINITION v0.1

**Status:** DRAFT — planning baseline only; not user-accepted as a final architecture and not implementation approval.  
**Date:** 19 December 2026  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign  
**Purpose:** Define the smallest coherent operating core that can connect the accepted Factory OS ChatGPT + GitHub foundation without rebuilding accepted components or inventing a new platform.

## 1. Design objective

Establish one dependable, evidence-backed operating workflow for Factory OS inside the supported ChatGPT + GitHub environment. The core must recover the correct project context, identify the next authorised task, apply existing authority/approval boundaries, perform only permitted work, preserve a verifiable checkpoint and resume from authoritative records.

This is a minimum core, not a complete standalone operating system, development platform, website builder or Android app builder.

## 2. Controlling records and ownership

Use existing authoritative records; do not create duplicate stores.

| Concern | Current controlling source / owner | Core responsibility |
|---|---|---|
| Active delivery order, scope, pause decisions | Factory_OS_Roadmap_and_Open_Work_Register_v1.0.md | Select the active milestone/task and preserve approved sequence. |
| Task/progress/evidence status model | Factory_OS_Progress_Tracker_Specification_v1.0.md | Record status, evidence, blockers and next action consistently. |
| Accepted minimum platform boundary | Factory_OS_Minimum_Operational_Foundation_v1.0.md | Preserve accepted MOF scope and limitations. |
| Work Mode labels, order, semantics and theme | Factory_OS_Dedicated_Work_Mode_Specification_v1.0.md plus latest accepted theme decision | Keep the approved interface and action meanings unchanged. |
| Component contracts | Each named component specification | Govern that component only; design is not implementation. |
| Current evidence/gaps | Factory_OS_Current_State_and_Gap_Register_v1.0.md | Provide concise status/gap snapshot; not a replacement master. |
| Current core proposal | This draft | Describe minimum integration only; remains subordinate to user decisions and controlling records. |

The protected original Master Specification v1.0 remains unlocated. Do not recreate or promote a reconstructed document as its substitute. The canonical System Master and full Component Master inventory are not yet established.

## 3. Minimum logical components

### 3.1 Identity and authority resolver

Responsibilities:
- Confirm Factory OS project identity and repository.
- Recover the active branch and current authoritative Roadmap/Progress Tracker records.
- Apply platform/safety constraints, explicit user decisions, accepted specifications and exact-scope approvals.
- Distinguish approval to plan/document from approval to edit source, execute tests/builds, install, deploy, merge or perform destructive work.
- Stop affected consequential work when identity, scope or authority cannot be verified.

No separate permission authority is created by this draft.

### 3.2 Context and task resolver

Responsibilities:
- Read the current Roadmap and Progress Tracker before selecting work.
- Identify the active work order, exact next task, dependencies, blockers, completion evidence and required approval.
- Preserve the approved order; do not substitute assistant-created checklists for the controlling Roadmap/Tracker.
- Continue independent eligible documentation tasks only when they do not bypass a dependency or approval gate.
- Never infer a task is complete from attempted work or a conversational claim without evidence.

### 3.3 Command and action layer

Minimum semantic actions:
- STATUS — report verified current task, progress, blockers and next action.
- NEXT STEP — perform the next authorised task in the controlling order.
- CONTINUE — continue eligible authorised tasks in order until essential input, approval, genuine blocker, capability limit or verified completion.
- RESUME — recover from the latest verified checkpoint; do not replay uncertain consequential actions.
- RECOMMENDATIONS — present grounded improvements without silently applying them.
- REALIGN ROADMAP — inspect milestone/goal/task order and propose safe corrections; authoritative changes require applicable approval.
- WORK MENU — present the approved compact Work Mode interface when supported.

Button and typed-command meanings should converge on the same semantic action and policy checks. This is a conversational operating contract in the current host, not a claim that permanent slash commands or a canonical software dispatcher exist.

### 3.4 Work Mode and operating policies

- Preserve the frozen compact Work Menu exactly; no redesign is included.
- Preserve the primary action order: NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP.
- FOCUS ON: suppress nonessential narration and interruptions, make routine decisions within approved scope, and stop for essential input, genuine decisions, exact approval, material blockers or capability limits. Do not treat a visible toggle as proof of runtime enforcement.
- SPEED in Dedicated Work Mode: choose the fastest practical safe route while retaining quality, accuracy, verification and approvals.
- AUTO SPEED: a separate route-selection preference only. It does not start work, change scope or grant permission. Its actual authoritative state remains NOT VERIFIED unless explicitly confirmed from an authoritative source.
- FULL AUTO: a separate orchestration preference. In the current browser prototype it is SIMULATION ONLY; it does not create background work, a real controller, cross-chat state or approval. Do not claim operational FULL AUTO until a real host/controller is separately implemented and verified.
- FOCUS, AUTO SPEED and FULL AUTO are not interchangeable and must not silently change one another.

### 3.5 Approval and stop gate

Before any consequential action, check:
1. Is the action within the active goal and exact approved scope?
2. Is the action permitted by platform/tool capabilities?
3. Does it require separate explicit user approval?
4. Is the exact approval present and still applicable?
5. Can the result be verified and recorded safely?

Stop before source-code edits, test execution, builds, downloads, installations, runtime/settings changes, deployments, merges, destructive operations, paid services or scope expansion unless the user has explicitly approved that exact scope. Never infer approval from silence, CONTINUE, AUTO SPEED, FULL AUTO or a button selection.

### 3.6 Records and checkpoint service

Use the existing Roadmap and Progress Tracker as the authoritative programme records. After each material approved documentation change:
- save the exact record to the active branch;
- fetch it back;
- verify the expected text and report the file, branch and commit;
- record evidence, status, blocker and next action;
- avoid duplicate permanent notes or a parallel task database.

This process is GitHub-backed documentation continuity, not a live transactional database or guaranteed cross-chat persistence.

### 3.7 Recovery and resume

Minimum recovery sequence:
- confirm Factory OS identity and active repository/branch;
- retrieve Roadmap and Progress Tracker;
- retrieve the latest verified checkpoint and any relevant approval;
- reconcile conflicting or stale status;
- identify the exact unfinished task and dependencies;
- continue only if scope, authority and capability are valid.

The Universal Recovery Engine remains a specification, not an implemented runtime. Conversational recovery is best-effort and bounded by available records and platform context.

## 4. Minimum integrated operating workflow

The core must support this single sequence:

**RECOVER → STATUS → NEXT STEP → CONTINUE → AUTHORITY / APPROVAL CHECK → PERMITTED WORK → CHECKPOINT / SAVE → READ-BACK VERIFICATION → RESUME**

Rules:
- RECOVER and STATUS must precede task selection when context is uncertain or a new session begins.
- NEXT STEP selects the next task from the controlling Roadmap/Tracker, not an invented replacement.
- CONTINUE advances through eligible authorised work without repeated unnecessary prompts.
- The approval gate is checked before each consequential action, not only once at session start.
- After material work, save and read back the authoritative record before reporting completion.
- If the platform turn ends, do not claim background continuation. Resume from the latest verified record when a new user turn is available.

## 5. Minimum acceptance criteria

The minimum core is not accepted as integrated until evidence shows:

1. Correct Factory OS identity and active repository/branch are recovered.
2. Roadmap and Progress Tracker are read as controlling authorities.
3. STATUS reports the actual active task and next action without invented progress.
4. NEXT STEP selects the correct authorised next task.
5. CONTINUE proceeds through eligible work without repeated unnecessary prompts and stops at exact input/approval/blocker/capability boundaries.
6. RECOMMENDATIONS does not silently apply changes.
7. REALIGN ROADMAP distinguishes analysis/proposal from approved record changes.
8. FOCUS behaviour is demonstrated beyond merely toggling a UI state.
9. AUTO SPEED affects route selection only; FULL AUTO is not misrepresented as operational before real controller integration.
10. Material records are saved, fetched back and verified with branch/commit evidence.
11. RESUME restores the latest verified checkpoint without duplicate consequential actions.
12. Browser prototype tests, conversational scenarios and integrated-system tests are reported as separate evidence classes.
13. MOF-05 and MOF-08 remain explicitly partial until their stated limitations are genuinely resolved by supported evidence.

## 6. Exclusions

Not part of this minimum core:
- Website development or Website Builder work while paused.
- Android App Builder or Android app development while paused.
- A standalone Development OS or new application host.
- Native persistent ChatGPT menus, globally registered slash commands or cross-chat live state not supported by the platform.
- Background workers, unattended execution or a real FULL AUTO controller.
- Rebuilding the accepted Work Menu or redesigning its theme.
- Replacing the Roadmap/Progress Tracker with a new database.
- A full URE implementation, speculative plugin/AI modules or broad command catalogue.
- Merging branches or changing repository governance without separate approval.

## 7. Dependencies and implementation sequence

1. Confirm this minimum-core definition and reconcile any necessary wording against accepted component contracts.
2. Identify the smallest supported host/interaction boundary; do not assume a standalone host is selected.
3. Map existing source artefacts to the minimum interfaces and list missing dependencies.
4. Prepare exact file-level implementation and test plan.
5. Obtain separate explicit approval for any source changes and test execution.
6. Implement only approved scope, reusing existing components.
7. Run approved component/integration tests and record actual results.
8. Present evidence and limitations for user acceptance.

No source edits, execution, installation, build, deployment or merge is authorised by this draft.

## 8. Open decisions / constraints

- Original protected Master Specification v1.0 location and provenance: unresolved.
- Technical Architecture Addendum lineage: unresolved.
- Canonical System Master and Component Master inventory: not yet consolidated.
- Actual host for any durable runtime/controller: not selected.
- Live command gateway, shared runtime state and approval enforcement: not implemented/verified.
- Test execution and code implementation: require separate exact-scope approval.

## 9. Change history

- 2026-12-19 — v0.1 DRAFT created under the approved stabilisation/core-integration work order. It defines a minimum ChatGPT + GitHub operating core and explicit acceptance boundaries. Not yet user-accepted as final architecture; no source/runtime changes or tests executed.

## 10. Current workflow capability map — source-review baseline

| Workflow step | Current ChatGPT + GitHub documentation capability | Browser prototype / integrated runtime state | Disposition |
|---|---|---|---|
| RECOVER | Can retrieve Roadmap, Progress Tracker and checkpoint evidence through available GitHub tools when accessible. | No implemented Universal Recovery Engine or persistent manifest service. | Bounded conversational recovery demonstrated; integrated URE NOT IMPLEMENTED. |
| STATUS | Can read authoritative records and report their recorded task/status. | No connected live task-state service or global command dispatcher. | Documentation-based STATUS possible; runtime command NOT VERIFIED. |
| NEXT STEP | Can select the next authorised Roadmap/Tracker task in the active conversation. | Browser button emits a request; no live host gateway was evidenced. | Conversational task selection possible; software integration PARTIAL. |
| CONTINUE | Can continue eligible authorised documentation work during an active response/continuation exchange. | Browser /workauto repeats only through a registered handler and stops without one; no connected host handler. ChatGPT cannot create a future turn or work after the chat becomes inactive. | Foreground bounded continuation only; no background automation. |
| Authority / approval check | Can apply explicit user decisions and stop before separately gated actions. | No integrated executable approval service was evidenced. | Conversational policy application demonstrated; runtime enforcement NOT VERIFIED. |
| Permitted work | Read-only repository review and approved documentation updates are available. | No project-operation gateway connected. | Bounded documentation work demonstrated. |
| Checkpoint / save | Can update the Roadmap/Tracker and create a verified record in GitHub. | Browser sessionStorage is not a replacement for durable programme records. | GitHub-backed document checkpoint verified. |
| Read-back verification | Can fetch saved records and compare expected content/commit evidence. | No integrated automated record-verification service. | Manual tool-backed read-back verified. |
| RESUME | Can re-read verified Roadmap/Tracker/checkpoint records and continue within available context. | No persistent cross-chat URE or automatic resume service. | Earlier same-conversation recovery runs are recorded; automatic cross-chat resume NOT VERIFIED. |

**Bounded workflow evidence:** This work cycle recovered the active Roadmap/Tracker, selected the approved work order, checked scope/approval boundaries, performed read-only reviews, saved material findings, fetched records back and verified commits. This is evidence of a bounded ChatGPT + GitHub documentation workflow, not proof of a connected runtime or all nine steps operating through one executable controller.

## 11. Stage 7 integration disposition and approval boundary

**Stage 7 status:** PARTIAL / conversational documentation workflow demonstrated; integrated software workflow NOT IMPLEMENTED / NOT VERIFIED.

The browser Work Menu prototype is not connected to the ChatGPT response surface, authoritative task store, command gateway or approval service. The current supported minimum can be operated conversationally with GitHub records, but cannot honestly be represented as a single integrated executable runtime.

Before any software integration, prepare and obtain separate exact-scope approval for: (a) target host and supported interaction boundary; (b) exact files/components to change; (c) whether tests may be executed; (d) required dependencies/toolchain and any installation; (e) state and approval interfaces; (f) acceptance tests and rollback; and (g) exclusions. No source changes, tests, builds, installs or deployments are authorised by this draft.

## 12. Reliability test matrix and exact next approval package

### 12.1 Existing test suite — execution not yet authorised

**Target:** existing GitHub Actions workflow .github/workflows/work-menu-runtime-tests.yml on branch integrated-operating-system-redesign. It uses Node.js 22 and runs npm test in work-menu-runtime. package.json maps npm test to node --test; no third-party test dependency is declared.

Existing test-source coverage:
- State tests: unknown initial automation values; independent AUTO SPEED/FULL AUTO toggles; foreground-only request construction for all three primary actions; FULL AUTO simulation-only preselection; rejection of unknown settings/actions.
- UI tests: FOCUS default and ON/OFF switching; independent mode controls; NEXT_STEP no-gateway blocked path; RECOMMENDATIONS test-handler return; /workauto no-gateway stop; /workauto status/off; continuation only when a handler confirms another eligible step, with approval stop.

Historical audit notes three successful CI runs for the browser runtime, but this work cycle has not executed the test suite. A current run is needed before reporting a fresh test result.

### 12.2 Known coverage gaps — test design only

- Add a dedicated REALIGN_ROADMAP UI handler/return test.
- Add connected-handler tests for NEXT_STEP and blocked/approval/input/error/completion outcomes across all primary actions.
- Assert that selecting FULL AUTO alone dispatches no primary action and leaves execution lifecycle IDLE.
- Verify FOCUS operational effects rather than only the toggle state: continuation, reduced interruptions, and correct stop conditions.
- AUTO SPEED route-selection consumer tests cannot be written meaningfully until a real route planner/router consumer exists.
- Durable state, cross-chat continuity, live approval enforcement and FULL AUTO controller tests require real host services; do not simulate these as integrated acceptance.

### 12.3 Exact approval requested for the next test action

Approval requested is limited to:
1. Manually dispatch the existing Work Menu Runtime Tests GitHub Actions workflow on integrated-operating-system-redesign.
2. Execute the workflow's existing npm test command in work-menu-runtime using its configured Node.js 22 runner.
3. Inspect and record the resulting run status and test output.

This limited approval would NOT include source/test-file edits, adding coverage, dependency installation, builds beyond the existing test workflow, other workflow dispatches, settings changes, deployment, merge, release, destructive actions or live gateway/controller integration. Any such work needs separate exact-scope approval. A passing browser-runtime test run will not constitute integrated Factory OS acceptance.

**Current status:** WAITING FOR EXPLICIT APPROVAL TO EXECUTE THE EXISTING TEST SUITE. No test has been run as part of this work cycle.


## 13. Stage 8 post-run acceptance reconciliation — 26 December 2026

**Execution approval and evidence:** The user explicitly approved the test-only additions to `work-menu-runtime/ui.test.js` and execution of the existing `npm test` workflow, excluding production-code changes, dependencies, workflow/settings changes, builds, deployment, merge and release. That bounded test work was performed. A subsequent user request explicitly authorised implementing FULL AUTO as an addition to DEVELOPMENT; the browser runtime changes remained within that requested feature scope.

**Current browser-prototype result:** FULL AUTO defaults ON, emits the silent-routine/continue-until-boundary request flags, and the registered-handler runtime continues only on explicit `continueEligible: true`. A source audit found and repaired a continuation condition that had required /workauto to be ON as well; the added test now proves FULL AUTO alone continues and stops at an approval requirement. GitHub Actions run [52006146250](https://github.com/PeareMichael/App-Factory-Os/actions/runs/52006146250) passed **19/19 tests** on exact source/test head `1358ea4bf2ad5ca260962a780f565cf717435082`.

**Integrated acceptance remains PARTIAL:** The passing suite covers only the isolated browser Work Menu runtime and registered-handler contract. It does not provide a live ChatGPT host gateway, canonical command dispatcher, authoritative live task/approval service, durable cross-chat state, real assistant-side no-report enforcement, background execution, or AUTO SPEED route consumer. The browser runtime cannot itself create a future ChatGPT turn or suppress the ChatGPT response surface. No mock or prototype result is counted as integrated-system acceptance.

**Disposition:** The approved browser test tranche is complete and verified. Stage 8 overall remains PARTIAL because the integrated services/host connection are absent. The next safe action is to maintain the evidence and prepare an exact-scope host-integration feasibility/approval package only if that is within the user's current direction. No new host/service implementation, dependency/toolchain changes, settings/permission changes, builds, deployment, merge or release are authorised by the test approval or FULL AUTO preference alone.

**Change history:** 2026-12-26 — Recorded 19/19 browser-runtime test evidence, FULL AUTO-only continuation repair, and the remaining integrated acceptance boundary.
