# Factory OS Work Menu Runtime — Stage 1

This folder contains a small, static browser runtime for the approved Factory OS Work Menu. It is an implementation source, not a deployment or a live connection to the ChatGPT conversation UI.

## Run locally

Serve this folder with any static HTTP server (ES modules require HTTP rather than opening `index.html` as a file). For example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

Run the state-contract tests with Node.js:

```sh
npm test
```

## Approved menu and implemented controls

- Compact dark panel with three primary actions stacked vertically in this exact order: NEXT STEP, RECOMMENDATIONS, REALIGN ROADMAP.
- Primary actions use the frozen muted green, blue and amber treatments respectively. The approved visual design, labels and order are not changed by this runtime description.
- USER INPUT is displayed as RESERVED / NOT WIRED. It does not accept input.
- Three compact mode controls appear together: AUTO SPEED, FULL AUTO and FOCUS.
- AUTO SPEED and FULL AUTO are independent toggles. FULL AUTO initialises ON by default; AUTO SPEED remains NOT VERIFIED until selected. Their values are stored in browser `sessionStorage` for the current tab session.
- FULL AUTO adds silent routine execution and automatic NEXT STEP continuation to the existing DEVELOPMENT action flow. It suppresses routine status narration, continues only when the registered host handler explicitly verifies `continueEligible: true`, and stops for approval, essential input, blockers, errors or verified completion.
- FULL AUTO does not grant permission, bypass approval gates, create background execution or remove the foreground-only execution boundary.
- FOCUS initialises ON and can be switched independently. Its value is stored in the same tab-session storage.
- The primary action group is hidden during an action exchange and restored when the registered handler finishes, or immediately at the truthful blocked endpoint when no handler is connected.
- Selecting a primary action emits the `factoryos:work-action` event. A host may register a handler with `window.FactoryOS.registerWorkActionHandler(handler)`.
- The handler is the only route for host-side action execution. A button selection is a request, not approval or evidence of completed work.

## /workauto command API

The browser runtime exposes `window.FactoryOS.executeCommand(command)` for:

- `/workauto` or `/workauto on` — enable session-scoped foreground continuation and start NEXT STEP, or arm continuation if an action is already active.
- `/workauto off` — disable further continuation.
- `/workauto status` — report the current state.

When FULL AUTO or `/workauto` is enabled, a registered handler returning `continueEligible: true` triggers another NEXT STEP automatically. Routine handler status is suppressed in FULL AUTO. It stops and surfaces an essential boundary when approval or input is required, work is blocked, an error occurs, the goal is complete, or the handler does not verify another eligible step. With no connected handler, it reports BLOCKED and stops.

This is a browser-runtime command API, not a globally registered ChatGPT slash command. It cannot physically click a ChatGPT-rendered response button or create another ChatGPT turn. It is foreground-only and does not run while the browser session is inactive. `/workauto` is separate from AUTO SPEED and FULL AUTO.

### Continuous foreground NEXT STEP rule

When `/workauto` is enabled, the intended operating cycle is continuous NEXT STEP continuation:

1. Complete the current authorised NEXT STEP.
2. At the end of that response, expose the NEXT STEP continuation action.
3. Continue with the next eligible authorised step, repeating the cycle.
4. Stop only when essential user input, explicit approval, a genuine blocker, a capability limit or verified completion requires a stop.

FOCUS ON applies throughout: suppress nonessential narrative and interruptions, make routine decisions within the approved scope, and do not bypass approval boundaries.

**ChatGPT host limitation:** the assistant cannot physically auto-click a rendered control or create a new user turn after the response ends, and must not claim background execution. Within an active continuation exchange, however, the assistant must continue through successive eligible NEXT STEP tasks from the user's existing approved checklist without asking the user to press NEXT STEP repeatedly. The platform turn boundary is a capability limit, not permission to replace continuous continuation with repeated manual prompts. The browser runtime's separate handler-based continuation contract does not remove this ChatGPT host limitation.

**Approved checklist authority:** the user's existing approved checklist and authoritative Progress Tracker are the controlling work plan. Never replace, reconstruct, reorder or silently alter them. Assistant-created acceptance checklists, audits and test matrices are supporting evidence only; the PA-03 acceptance checklist must not displace the approved work sequence. Re-read the approved tracker state before each continuation cycle. If it cannot be retrieved or verified, report NOT VERIFIED rather than inventing a substitute. See §42 of `00_PROJECT_ARCHIVE/UNIFIED_SYSTEM/Factory_OS_Progress_Tracker_Specification_v1.0.md`.

## Explicit limitations and verification status

- No live ChatGPT conversation integration, canonical Factory OS command gateway, project/task backend, authoritative progress tracker, approval service or persistent cross-chat controller is connected.
- Browser `sessionStorage` is limited to the current tab session. It is not durable account storage, cross-chat state or a substitute for the GitHub project records.
- Without a registered handler, selecting a primary action reaches a truthful BLOCKED endpoint; no project operation is performed.
- USER INPUT is intentionally not wired.
- FULL AUTO continuation is foreground-only and depends on a connected host handler; no background execution or unattended operation exists.
- The browser runtime cannot itself control ChatGPT's response narration or cause a new ChatGPT turn. The `silentRoutineUpdates` request flag communicates the no-report policy to a connected host; actual ChatGPT-side silence is governed by the assistant's DEVELOPMENT workflow.
- Automated state-contract tests are present in `state.test.js` and `ui.test.js`. The latest verified CI evidence for the current source/test implementation is GitHub Actions run [52006146250](https://github.com/PeareMichael/App-Factory-Os/actions/runs/52006146250), on exact source/test head `1358ea4bf2ad5ca260962a780f565cf717435082`: **19 passed, 0 failed**. This run verifies the browser-runtime test suite at that commit; it does not prove a live host integration or that tests were rerun on later documentation-only commits.
- Exact screenshot pixel-match is NOT VERIFIED because the original screenshot asset is not in the repository. The implementation follows the written frozen visual contract; it must not be represented as pixel-certified.
- No deployment or public release is included.

## Host integration contract

A host integration must register a handler that revalidates task eligibility, scope, dependencies, permissions and approval requirements before acting. The handler may return `continueEligible: true` only after verifying that another step is eligible within the already-approved scope. UI requests and mode settings are never approvals. Handler success must be based on verified work evidence, not on the click event itself.
