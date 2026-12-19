# Factory OS Work Menu Runtime — Stage 1

This folder contains a small, static browser runtime for the frozen Work Menu. It is an implementation source, not a deployment.

## Run locally

Serve this folder with any static HTTP server (ES modules require HTTP rather than opening index.html as a file). For example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

Run the state-contract tests with Node.js:

```sh
npm test
```

## Implemented

- Compact black/dark bordered panel.
- Three primary actions in the approved order and muted green/blue/amber outline colours.
- USER INPUT shown as RESERVED / NOT WIRED; no input is accepted.
- AUTO SPEED and FULL AUTO are independent, initially NOT VERIFIED, session-scoped toggles.
- FULL AUTO is explicitly SIMULATION ONLY and only accompanies the next foreground action request.
- Primary action selection hides the primary group during the action exchange; it returns at the blocked endpoint.
- An integration event is emitted as `factoryos:work-action`.
- A host can attach a task handler with `window.FactoryOS.registerWorkActionHandler(handler)`.

## Explicit limitations

- No command gateway, project/task backend, authoritative progress tracker, approval service or persistent controller is connected.
- Without a registered handler, selecting a primary action reaches a truthful BLOCKED endpoint; no project operation is performed.
- USER INPUT is intentionally not wired.
- State is session-scoped only. It is not cross-chat, cross-device or durable account state.
- No background execution or unattended FULL AUTO exists.
- Exact screenshot pixel-match is NOT VERIFIED because the original screenshot asset is not in the repository. The implementation follows the written frozen visual contract; it must not be represented as pixel-certified.
- No deployment or public release is included.

## Host integration contract

A host integration must register a handler that revalidates task eligibility, scope, dependencies, permissions and approval requirements before acting. A UI request is never an approval. Handler success must be based on verified work evidence, not on the click event itself.