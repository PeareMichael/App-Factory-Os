# Factory OS — /workauto Command Specification v1.0

**Date:** 19 December 2026  
**Status:** USER-APPROVED REQUIREMENT; foreground runtime implementation added, verification pending  
**Project:** Factory OS only  
**Scope:** Dedicated Work Mode command and Work Menu runtime

## 1. Purpose

`/workauto` enables automatic NEXT STEP progression in the active Dedicated Work Mode session. It removes the need for the user to manually select NEXT STEP after each completed eligible action.

## 2. Commands

- `/workauto` or `/workauto on` — enable session-scoped automatic NEXT STEP progression and start NEXT STEP, unless an action is already active (in which case arm continuation after that action).
- `/workauto off` — disable automatic progression at the next safe action boundary.
- `/workauto status` — report the current session-scoped state.

The command is distinct from FULL AUTO and AUTO SPEED. It does not toggle either setting.

## 3. Continuation contract

1. Start or continue with the canonical NEXT_STEP action handler.
2. Wait for that handler to finish.
3. Continue with another NEXT_STEP only when the handler explicitly returns `continueEligible: true`.
4. Stop automatic progression if the handler reports `requiresApproval`, `requiresInput`, `blocked`, `completed`, an error, or does not affirm another eligible step.
5. Re-display the normal primary action controls at the completed action boundary. Keep their existing labels, order, appearance and action semantics.
6. An explicit `/workauto off` request disables further automatic progression.

A handler must not set `continueEligible: true` until it has verified the current action's completion, next-task eligibility, dependencies, scope and permission/approval gates. The runtime treats this flag as a continuation signal, not as permission.

## 4. Authority and safety

- Foreground session only; no background work or operation after the session/runtime is inactive.
- No approval is inferred from `/workauto`, FULL AUTO, AUTO SPEED, button selection or continuation.
- Stop before any action requiring user input, approval, scope expansion or a gated operation.
- Preserve Factory OS / MYAI separation.
- State is session-scoped and stored only in the existing session storage mechanism; it is not a durable cross-chat setting.
- The browser runtime cannot physically click a ChatGPT-rendered response button or force a new ChatGPT turn. It can dispatch the next action through its registered foreground Work Action handler. The ChatGPT conversational surface must not claim that a literal self-click occurred.

## 5. Runtime integration contract

The runtime exposes `window.FactoryOS.executeCommand(command)` for `/workauto`, `/workauto on`, `/workauto off` and `/workauto status`. The existing registered Work Action handler remains the sole execution route. A handler result may include:
- `status`: user-visible truthful result text.
- `continueEligible`: explicit boolean authorising the controller to request the next NEXT_STEP handler invocation within the already-approved scope.
- `requiresApproval`, `requiresInput`, `blocked`, `completed`: stop conditions.

The controller does not invent a handler when none is registered; it reports BLOCKED and stops. It does not change menu design, mode toggles or action order.

## 6. Verification status

Automated test cases have been added for command start, safe stop without a connected gateway, status/off handling, one eligible continuation and an approval stop. Tests have not yet been executed. Runtime integration with a real Factory OS command gateway remains unverified.

## 7. Acceptance criteria

- `/workauto` and `/workauto on` start NEXT_STEP through the existing handler.
- Eligible completion repeats NEXT_STEP only when explicitly confirmed by the handler.
- Approval, input, blocker, completion, handler error or missing eligibility stops the loop.
- `/workauto off` stops future continuation; `/workauto status` reports actual session state.
- No changes to AUTO SPEED, FULL AUTO, Work Menu visual design, button order or approval boundaries.
- No claims of literal ChatGPT button clicking, background execution or cross-chat persistence.
