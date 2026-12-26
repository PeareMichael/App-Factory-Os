import test from "node:test";
import assert from "node:assert/strict";
import { ACTIONS, initialState, toggleMode, createActionRequest, modeLabel } from "./state.js";

test("new session starts with FULL AUTO enabled and AUTO SPEED unverified", () => {
  const state = initialState();
  assert.equal(state.autoSpeed, null);
  assert.equal(state.fullAuto, true);
  assert.equal(modeLabel(state.autoSpeed), "NOT VERIFIED");
  assert.equal(modeLabel(state.fullAuto), "ON");
});

test("AUTO SPEED and FULL AUTO toggle independently", () => {
  const start = initialState();
  const speedOn = toggleMode(start, "autoSpeed");
  assert.equal(speedOn.autoSpeed, true);
  assert.equal(speedOn.fullAuto, null);
  const fullOff = toggleMode(speedOn, "fullAuto");
  assert.equal(fullOff.autoSpeed, true);
  assert.equal(fullOff.fullAuto, false);
  const fullOn = toggleMode(fullOff, "fullAuto");
  assert.equal(fullOn.fullAuto, true);
  const speedOff = toggleMode(fullOn, "autoSpeed");
  assert.equal(speedOff.autoSpeed, false);
  assert.equal(speedOff.fullAuto, true);
});

test("all three primary actions create foreground-only requests", () => {
  for (const action of Object.keys(ACTIONS)) {
    const request = createActionRequest(initialState(), action);
    assert.equal(request.action, action);
    assert.equal(request.executionMode, "FOREGROUND_ONLY");
    assert.equal(request.fullAutoSimulationOnly, false);
  }
});

test("FULL AUTO request enables silent continuation without bypassing foreground boundaries", () => {
  const state = toggleMode(initialState(), "fullAuto");
  const request = createActionRequest(state, "NEXT_STEP");
  assert.equal(request.fullAuto, true);
  assert.equal(request.fullAutoSimulationOnly, false);
  assert.equal(request.silentRoutineUpdates, true);
  assert.equal(request.continueUntilBoundary, true);
  assert.equal(request.executionMode, "FOREGROUND_ONLY");
});

test("unknown settings and actions are rejected safely", () => {
  assert.throws(() => toggleMode(initialState(), "userInput"), TypeError);
  assert.throws(() => createActionRequest(initialState(), "DELETE_PROJECT"), TypeError);
});