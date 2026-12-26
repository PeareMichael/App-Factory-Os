# FACTORY OS — Stage 8 Host-Integration Feasibility & Exact-Scope Plan v1.0

**Review date:** 26 December 2026  
**Repository:** PeareMichael/App-Factory-Os  
**Branch:** integrated-operating-system-redesign  
**Baseline branch head inspected:** da54dd94397408298e040868b587cd90155c9385  
**Status:** READ-ONLY FEASIBILITY COMPLETE — IMPLEMENTATION HOST NOT SELECTED — IMPLEMENTATION NOT AUTHORISED  
**Authority:** User approved read-only host-integration feasibility and exact-scope implementation planning only. No implementation, installation, build, deployment, test execution, permission change or scope expansion is authorised by this record.

## 1. Executive finding

There are two different things called a "host" in the existing Factory OS records and they must not be conflated:

1. **Stage A conversational host:** the ChatGPT conversation response surface. It is available for assistant-side Work Mode presentation, conversational task selection, use of connected tools and bounded foreground work. It is not a custom application runtime that repository JavaScript can extend.
2. **Repository browser prototype:** `work-menu-runtime/`, a small static HTML/CSS/JavaScript demonstration. It is a separate browser page with tab-session state and an optional same-page JavaScript handler. It is not connected to the ChatGPT response surface and is not a standalone Factory OS application/backend.

**Feasibility verdict:** The existing browser prototype cannot be connected directly to the ChatGPT response UI by changing its own JavaScript. The inspected repository exposes no supported ChatGPT UI extension point, callback bridge, host SDK, task API, approval API, or persistent runtime service. Conversely, the ChatGPT response surface can render conversational controls and the assistant can use available GitHub tools, but that does not create a persistent Factory OS controller or make the repository browser page its host.

Therefore, a genuine software host integration is **NOT READY FOR IMPLEMENTATION APPROVAL**. The actual implementation host and supported integration mechanism must first be selected and evidenced. This is a dependency decision, not permission to create a new standalone application or expand Factory OS scope.

## 2. Read-only evidence inspected

The active branch tree contains 66 entries across `.github`, `00_PROJECT_ARCHIVE` and `work-menu-runtime`. The runtime directory contains:

- `index.html`, `styles.css`, `app.js`, `state.js`
- `state.test.js`, `ui.test.js`, `package.json`
- `DEVELOPMENT_FULL_AUTO_MILESTONE.md`, `README.md`

The only workflow found is `.github/workflows/work-menu-runtime-tests.yml`. No native Android/desktop application tree, server/API service, database schema, deployment configuration, host SDK, authenticated callback endpoint, task queue, or persistent controller service was found in the inspected branch tree.

Relevant source findings:

- `work-menu-runtime/index.html` renders the three existing primary actions, reserved USER INPUT area, and AUTO SPEED / FULL AUTO / FOCUS controls.
- `work-menu-runtime/state.js` defines the three action identifiers and independent mode values.
- `work-menu-runtime/app.js` persists mode values only through browser `sessionStorage`; it dispatches a local `factoryos:work-action` browser event and exposes `window.FactoryOS.registerWorkActionHandler` for a handler registered in that same page context.
- If no local handler is connected, the runtime explicitly reports that no Factory OS task handler/command gateway is connected and that no project work was executed.
- The local handler contract can return continuation/approval/input/blocker/completion statuses. It does not establish a remote host, ChatGPT integration, durable task store, or live approval authority.
- `package.json` exposes only the existing Node test command. No application framework, backend or persistence dependency is declared.

The previous FWI-02 and toggle host-map records contain a historical "Markdown-only branch" snapshot from before the browser prototype was added. That statement is no longer an accurate description of the current branch. The current-state findings in this plan supersede that old snapshot without deleting the historical record.

## 3. Host capability assessment

| Capability | ChatGPT response surface | Repository browser prototype | Integrated status |
|---|---|---|---|
| Render Work Mode controls | Available as assistant-authored conversational UI | Implemented in static page | Two separate presentations; no shared runtime |
| User-initiated action request | A response control can submit a new conversation turn | Button dispatches a local browser event | No cross-surface event bridge |
| Canonical command gateway | Assistant can route requests through available tools and policy checks | No connected gateway; local optional handler only | Not implemented as a shared service |
| Project identity/scope | Can be established from conversation/project records and checked by assistant | No authoritative project identity provider | No common identity/scope service |
| Durable task/approval state | Not provided by the response surface itself | Not provided; browser state is tab-session scoped | Not implemented |
| Approval enforcement | Conversational explicit-approval boundary applies to assistant actions | Local demo can model handler outcomes but is not an authority service | No executable integrated policy/approval service |
| Task orchestration | Assistant can sequence work during an active supported turn | Optional handler contract only | No persistent task orchestrator |
| AUTO SPEED consumer | Assistant can apply the preference when reliably confirmed in context | Mode value is carried in local action request | No connected shared route planner |
| FULL AUTO controller | Assistant-side operating policy applies during active turns, subject to platform limits | Foreground local handler loop only when registered | No durable/background controller |
| Cross-chat/background continuation | Not guaranteed by this host | Not available | Not implemented |
| Audit/checkpoint records | Repository documentation can record and verify material outcomes | No event/audit service | GitHub records are project evidence, not a live transactional store |

### 3.1 ChatGPT host boundary

The ChatGPT response surface is usable as the Stage A conversational interface. It does not expose a repository-controlled DOM, JavaScript runtime, native extension API, or custom response-button callback endpoint to the Factory OS browser page. A response control can initiate a user-visible conversation action, but the separate browser page cannot intercept or control it.

The assistant may use the connected GitHub capability to inspect and update authorised repository records. That connector is not equivalent to a live Factory OS backend, persistent task database, approval manager, or general-purpose execution host. The assistant must not claim that a repository document is a live state service.

### 3.2 Browser prototype boundary

The browser prototype is a useful isolated UI/interaction contract. Its `window.FactoryOS` registration hook is a same-page JavaScript extension point. It is not an externally authenticated API and cannot by itself connect to ChatGPT, another browser origin, a remote task service, or a persistent approval manager.

Its `sessionStorage` state is not durable account/project state. Its passing tests are browser-runtime tests only. The prior 19/19 CI result remains scoped to source/test commit `1358ea4bf2ad5ca260962a780f565cf717435082`; no new tests were run for this read-only review.

## 4. Feasible routes

### Route A — retain ChatGPT as the Stage A host (recommended within current scope)

Continue using the ChatGPT conversation response surface for Work Mode controls and assistant-side orchestration. Use the existing GitHub connector only for authorised repository inspection and project-record updates. Treat all mode state as conversation-scoped and NOT VERIFIED whenever current-session evidence is missing or ambiguous.

**What this achieves:** a usable conversational operating workflow with visible controls, explicit approval requests, evidence-backed GitHub records and honest platform limitations.

**What it does not achieve:** a live bridge from the repository browser prototype to ChatGPT, durable cross-chat state, a persistent task queue, a real external approval service, background execution, or a native standalone Factory OS runtime.

**Code changes required:** none in the Factory OS repository. The assistant-side interaction policy is not implemented by adding a JavaScript listener to `work-menu-runtime`.

### Route B — select a separate standalone application host (not currently selected)

If the required outcome is a persistent application that owns the Work Menu and connects to services, the user must first select or provide the actual application host/repository and target platform. Only then can a second read-only discovery identify its entry point, supported APIs, identity model, persistence, command routing, approval services, task orchestrator, security model and test harness.

This route is a later Stage B direction in the existing two-stage architecture. It is not activated by this planning approval. No platform, framework, database, cloud service, or deployment target is selected by this document.

### Route C — introduce an external service/connector bridge (not currently authorised)

A separately hosted API or MCP/plugin connector could in principle expose narrowly scoped operations to ChatGPT and a selected application host. This would require a real service host, authentication, least-privilege credentials, explicit project scoping, durable storage, approval lifecycle, audit records, threat modelling, operational ownership and deployment. No such endpoint or service exists in the inspected branch.

This route adds infrastructure, credentials/security handling and external service dependencies. It is therefore not the default recommendation and is excluded from the present approval. Plugin/connector discovery, account connection, permission changes, secrets, hosting and deployment are all outside the approved read-only scope.

## 5. Minimum logical architecture if a host is later selected

Do not create parallel policy or approval systems. Reuse verified host services wherever they exist. The minimum logical components are:

1. **Host adapter:** supported entry point for Work Menu actions and typed commands.
2. **Canonical Command Gateway:** one route for UI and typed requests; validates action identity, deduplicates requests and checks scope.
3. **Project/identity scope resolver:** stable project/profile identifiers; never infer scope from a display label alone.
4. **Task/progress authority:** one authoritative current goal, task, dependencies, checkpoint and completion state.
5. **Policy/permission gate:** checks every proposed operation before dispatch.
6. **Approval manager:** records exact action, target, scope, requester, decision, time and expiry/revocation state; one approval cannot authorise another action.
7. **Mode State Manager:** stores AUTO SPEED and FULL AUTO independently; explicit set operations with expected revision and read-after-write confirmation. Controller lifecycle is separate from the FULL AUTO preference.
8. **Task orchestrator/controller:** schedules only eligible, policy-approved work; pauses on approval, input, blocker, error, safety or completion.
9. **AUTO SPEED route consumer:** changes route selection only; never starts work or activates FULL AUTO.
10. **Audit/checkpoint and recovery:** append material events and support verified recovery without storing secrets in ordinary project records.

A missing host service must be reported as missing. Do not create a duplicate task queue, policy engine, approval store, progress database or background worker merely to make the prototype appear integrated.

## 6. Proposed exact implementation scope — conditional, not yet approvable

The following is the smallest coherent implementation package to prepare **after** the user selects the host and a read-only inspection confirms its capabilities. It is a proposal for a future approval request, not current authority.

**Objective:** connect the existing Work Mode actions to one selected host's verified command/task/approval services while preserving the approved menu, current project scope and existing safeguards.

**Candidate deliverables, only where supported by the selected host:**

1. A host-specific adapter for the existing NEXT STEP, RECOMMENDATIONS and REALIGN ROADMAP actions and their typed equivalents.
2. A canonical gateway that resolves project scope and routes all requests through the same policy/approval checks.
3. Read-only status/recovery operations first, with explicit unavailable/error handling.
4. Authoritative, durable storage for the minimum task/checkpoint/approval state and the two independent mode preferences, with concurrency and read-after-write verification.
5. FULL AUTO lifecycle integration with the existing task orchestrator and policy/approval services; no parallel services.
6. AUTO SPEED route-planner consumption only.
7. Audit/checkpoint/recovery integration and a bounded failure/rollback route.
8. Tests for permission boundaries, cross-project isolation, stale writes, service unavailability, approval stops, essential-input stops, blocker/error/completion states, recovery and end-to-end action routing.

**Files/components:** NOT YET IDENTIFIABLE. No repository file list for implementation can responsibly be named until the target host and its actual source tree are selected and inspected. The current `work-menu-runtime` files are not presumed to be the target implementation surface.

**Dependencies:** selected host SDK/API; authenticated host adapter; stable identity/scope source; durable state store; canonical command gateway; task/progress authority; policy/permission service; approval manager; task orchestrator; audit/checkpoint service; supported test harness. Availability of every dependency is UNVERIFIED.

**Acceptance gates:**
- Buttons and typed commands use the same canonical gateway.
- Cross-project requests are rejected; no state or approval leaks between scopes.
- AUTO SPEED ON/OFF changes route choice only.
- FULL AUTO preference and controller lifecycle remain distinct.
- Every consequential operation is policy-checked before execution.
- Exact approval is required for every separately gated action; no implicit or inherited approval.
- Missing/unavailable dependencies fail closed and are reported truthfully.
- No unattended/background/cross-chat execution is claimed unless supported and separately approved.
- Audit and checkpoint records support verified recovery.
- Unit, persistence, UI, integration, security/approval and end-to-end tests pass on the selected real host.
- Frozen Work Mode layout, labels, action order, USER INPUT reservation, FOCUS and existing capabilities remain unchanged.

**Rollback:** disable the host adapter/controller entry point, preserve verified records, return the UI to a non-executing unavailable/blocked state, and restore the last approved runtime version. Never roll back by deleting audit/approval evidence or silently changing the user's stored mode preference.

## 7. Explicit exclusions

This planning package does not authorise or include:

- Source-code or test-file edits, test execution, builds, downloads, installations or dependency/toolchain changes.
- New host/application/platform selection on the user's behalf.
- New backend, database, API, MCP server, plugin, connector, cloud resource or hosting account.
- Credentials, secrets, account connections, permission changes or security-policy changes.
- Deployment, publication, merge, release, branch governance changes or destructive actions.
- Background workers, unattended execution, cross-chat automation or a new universal orchestrator.
- USER INPUT processing or redesign of the frozen Work Menu.
- Reactivation of the paused website or Android App Builder goals, MYAI, or Stage 9 expansion.

## 8. Decision required before implementation can be scoped to files

The implementation target is the single missing prerequisite. There are two materially different choices:

- **Keep ChatGPT as the only Stage A host:** continue with the conversational workflow and accept that there is no repository-code integration or durable controller. No new implementation approval is needed for that bounded assistant-side operation.
- **Proceed toward a standalone Stage B host:** the user must identify or select the actual host application/repository and platform. After that, perform another read-only, file-level discovery and issue a revised exact implementation approval request naming files, interfaces, dependencies, tests, rollback and exclusions.

Until that choice and evidence exist, implementation is **BLOCKED / NOT READY FOR APPROVAL**. No source edits, tests, installs, builds, deployments or permission changes were performed in this planning cycle.

## 9. Review disposition

- Read-only repository/source/architecture inspection: COMPLETE.
- Current ChatGPT host boundary: IDENTIFIED; no repository-controlled extension bridge found.
- Browser prototype boundary: IDENTIFIED; local same-page handler only.
- Existing host capability documents: historical snapshots identified; current branch correction required.
- Feasible routes and exclusions: DOCUMENTED.
- Conditional implementation architecture and acceptance/rollback: DOCUMENTED.
- Actual implementation host: NOT SELECTED.
- Exact implementation file list: BLOCKED until host selection and file-level discovery.
- Implementation approval: NOT REQUESTED / NOT READY.
- Code, tests, builds, installations, deployment and permission changes: NOT PERFORMED.

**Next action:** retain the ChatGPT Stage A workflow unless/until the user explicitly selects a separate standalone host. If a standalone host is selected, repeat read-only discovery against that actual host before asking for implementation approval.
