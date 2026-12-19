import test from "node:test";
import assert from "node:assert/strict";

class FakeElement {
  constructor(id = "") {
    this.id = id;
    this.hidden = false;
    this.textContent = "";
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this.children = new Map();
  }
  addEventListener(type, callback) {
    (this.listeners[type] ||= []).push(callback);
  }
  click() {
    for (const callback of this.listeners.click || []) callback();
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  querySelector(selector) {
    if (!this.children.has(selector)) this.children.set(selector, new FakeElement(selector));
    return this.children.get(selector);
  }
}

const elements = {
  "#auto-speed": new FakeElement("auto-speed"),
  "#full-auto": new FakeElement("full-auto"),
  "#focus": new FakeElement("focus"),
  "#exchange": new FakeElement("exchange"),
  "#exchange-title": new FakeElement("exchange-title"),
  "#exchange-message": new FakeElement("exchange-message"),
  "#exchange-status": new FakeElement("exchange-status"),
  ".primary-actions": new FakeElement("primary-actions")
};
const actionButtons = ["NEXT_STEP", "RECOMMENDATIONS", "REALIGN_ROADMAP"].map(action => {
  const button = new FakeElement(action);
  button.dataset.action = action;
  return button;
});
const session = new Map();
const events = [];
globalThis.sessionStorage = {
  getItem: key => session.has(key) ? session.get(key) : null,
  setItem: (key, value) => session.set(key, value)
};
globalThis.CustomEvent = class {
  constructor(type, init) { this.type = type; this.detail = init?.detail; }
};
globalThis.window = {
  FactoryOS: {},
  dispatchEvent: event => { events.push(event); }
};
globalThis.document = {
  querySelector: selector => elements[selector],
  querySelectorAll: selector => selector === "[data-action]" ? actionButtons : []
};

await import("./app.js?ui-contract-test");

test("FOCUS is enabled by default and can be switched off and on", () => {
  let state = window.FactoryOS.getWorkModeState();
  assert.equal(state.focus, true);
  assert.equal(elements["#focus"].attributes["aria-pressed"], "true");
  assert.equal(elements["#focus"].attributes["data-mode"], "on");
  assert.equal(elements["#focus"].querySelector(".mode-action").textContent, "TURN OFF");

  elements["#focus"].click();
  assert.equal(window.FactoryOS.getWorkModeState().focus, false);
  assert.equal(elements["#focus"].attributes["data-mode"], "off");
  elements["#focus"].click();
  assert.equal(window.FactoryOS.getWorkModeState().focus, true);
});

test("mode controls update only their own session state", () => {
  elements["#auto-speed"].click();
  let state = window.FactoryOS.getWorkModeState();
  assert.equal(state.autoSpeed, true);
  assert.equal(state.fullAuto, null);
  assert.equal(state.focus, true);
  assert.equal(elements["#auto-speed"].querySelector(".mode-state").textContent, "ON");
  assert.equal(elements["#auto-speed"].querySelector(".mode-action").textContent, "TURN OFF");
  assert.equal(elements["#auto-speed"].attributes["data-mode"], "on");

  elements["#full-auto"].click();
  state = window.FactoryOS.getWorkModeState();
  assert.equal(state.autoSpeed, true);
  assert.equal(state.fullAuto, true);
  assert.equal(elements["#full-auto"].querySelector(".mode-state").textContent, "ON · SIMULATION ONLY");
  assert.equal(elements["#full-auto"].querySelector(".mode-action").textContent, "TURN OFF");
});

test("primary action emits foreground request and stops at truthful blocker", () => {
  actionButtons[0].click();
  assert.equal(events.at(-1).type, "factoryos:work-action");
  assert.equal(events.at(-1).detail.action, "NEXT_STEP");
  assert.equal(events.at(-1).detail.executionMode, "FOREGROUND_ONLY");
  assert.equal(events.at(-1).detail.focus, true);
  assert.equal(events.at(-1).detail.fullAutoSimulationOnly, true);
  assert.equal(elements[".primary-actions"].hidden, false);
  assert.match(elements["#exchange-message"].textContent, /No project work was executed/);
  assert.match(elements["#exchange-status"].textContent, /BLOCKED/);
});

test("registered handler receives the chosen action and returns the menu", async () => {
  let received;
  window.FactoryOS.registerWorkActionHandler(async request => {
    received = request;
    return { status: "TEST HANDLER COMPLETE" };
  });
  actionButtons[1].click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(received.action, "RECOMMENDATIONS");
  assert.equal(received.focus, true);
  assert.equal(elements["#exchange-status"].textContent, "TEST HANDLER COMPLETE");
  assert.equal(elements[".primary-actions"].hidden, false);
});


test("/workauto starts NEXT STEP and stops safely when no gateway exists", () => {
  window.FactoryOS.handleWorkAction = undefined;
  const result = window.FactoryOS.executeCommand("/workauto");
  assert.match(result.status, /WORKAUTO ON/);
  assert.equal(events.at(-1).detail.action, "NEXT_STEP");
  assert.equal(window.FactoryOS.getWorkModeState().workAuto, false);
  assert.match(elements["#exchange-status"].textContent, /WORKAUTO STOPPED/);
});

test("/workauto status and off commands report and stop session mode", () => {
  const status = window.FactoryOS.executeCommand("/workauto status");
  assert.equal(status.workAuto, false);
  const off = window.FactoryOS.executeCommand("/workauto off");
  assert.equal(off.status, "WORKAUTO OFF.");
  assert.equal(window.FactoryOS.getWorkModeState().workAuto, false);
});

test("/workauto repeats only when handler confirms another eligible step", async () => {
  let calls = 0;
  window.FactoryOS.registerWorkActionHandler(async request => {
    calls += 1;
    return calls === 1
      ? { status: "STEP COMPLETE", continueEligible: true }
      : { status: "WAITING FOR APPROVAL", requiresApproval: true };
  });
  window.FactoryOS.executeCommand("/workauto");
  await new Promise(resolve => setImmediate(resolve));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(calls, 2);
  assert.equal(window.FactoryOS.getWorkModeState().workAuto, false);
  assert.match(elements["#exchange-status"].textContent, /approval required/i);
});
