import test from "node:test";
import assert from "node:assert/strict";
import { ACTIONS, initialState, toggleMode, createActionRequest, modeLabel } from "./state.js";

test("new session starts with unknown independent mode states", () => {
  const state = initialState();
  assert.equal(state.autoSpeed, null);
  assert.equal(state.fullAuto, null);
  assert.equal(modeLabel(state.autoSpeed), "NOT VERIFIED");
  assert.equal(modeLabel(state.fullAuto), "NOT VERIFIED");
});

test("AUTO SPEED and FULL AUTO toggle independently", () => {
  const start = initialState();
  const speedOn = toggleMode(start, "autoSpeed");
  assert.equal(speedOn.autoSpeed, true);
  assert.equal(speedOn.fullAuto, null);
  const fullOn = toggleMode(speedOn, "fullAuto");
  assert.equal(fullOn.autoSpeed, true);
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

test("FULL AUTO only preselects the next action and remains simulation-only", () => {
  const state = toggleMode(initialState(), "fullAuto");
  const request = createActionRequest(state, "NEXT_STEP");
  assert.equal(request.fullAuto, true);
  assert.equal(request.fullAutoSimulationOnly, true);
  assert.equal(request.executionMode, "FOREGROUND_ONLY");
});

test("unknown settings and actions are rejected safely", () => {
  assert.throws(() => toggleMode(initialState(), "userInput"), TypeError);
  assert.throws(() => createActionRequest(initialState(), "DELETE_PROJECT"), TypeError);
});