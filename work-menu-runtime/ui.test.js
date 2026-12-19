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

test("mode controls update only their own session state", () => {
  elements["#auto-speed"].click();
  let state = window.FactoryOS.getWorkModeState();
  assert.equal(state.autoSpeed, true);
  assert.equal(state.fullAuto, null);
  assert.equal(elements["#auto-speed"].querySelector(".mode-state").textContent, "ON");
  assert.equal(elements["#auto-speed"].querySelector(".mode-action").textContent, "TURN OFF");
  assert.equal(elements["#auto-speed"].attributes["data-mode"], "on");

  elements["#full-auto"].click();
  state = window.FactoryOS.getWorkModeState();
  assert.equal(state.autoSpeed, true);
  assert.equal(state.fullAuto, true);
  assert.equal(elements["#full-auto"].querySelector(".mode-state").textContent, "ON · SIMULATION ONLY");
  assert.equal(elements["#full-auto"].querySelector(".mode-action").textContent, "TURN OFF");
  assert.equal(elements["#full-auto"].attributes["data-mode"], "on");
});

test("primary action emits foreground request and stops at truthful blocker", () => {
  actionButtons[0].click();
  assert.equal(events.at(-1).type, "factoryos:work-action");
  assert.equal(events.at(-1).detail.action, "NEXT_STEP");
  assert.equal(events.at(-1).detail.executionMode, "FOREGROUND_ONLY");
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
  assert.equal(elements["#exchange-status"].textContent, "TEST HANDLER COMPLETE");
  assert.equal(elements[".primary-actions"].hidden, false);
});
