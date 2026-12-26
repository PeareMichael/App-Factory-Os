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

test("FULL AUTO defaults ON; mode controls update only their own session state", () => {
  assert.equal(window.FactoryOS.getWorkModeState().fullAuto, true);
  assert.equal(elements["#full-auto"].querySelector(".mode-state").textContent, "ON · FULL AUTO");
  elements["#auto-speed"].click();
  let state = window.FactoryOS.getWorkModeState();
  assert.equal(state.autoSpeed, true);
  assert.equal(state.fullAuto, true);
  assert.equal(state.focus, true);
  assert.equal(elements["#auto-speed"].querySelector(".mode-state").textContent, "ON");
  assert.equal(elements["#auto-speed"].querySelector(".mode-action").textContent, "TURN OFF");
  assert.equal(elements["#auto-speed"].attributes["data-mode"], "on");

  elements["#full-auto"].click();
  state = window.FactoryOS.getWorkModeState();
  assert.equal(state.autoSpeed, true);
  assert.equal(state.fullAuto, false);
  assert.equal(elements["#full-auto"].querySelector(".mode-state").textContent, "OFF");
  assert.equal(elements["#full-auto"].querySelector(".mode-action").textContent, "TURN ON");
});

test("primary action emits foreground request and stops at truthful blocker", () => {
  actionButtons[0].click();
  assert.equal(events.at(-1).type, "factoryos:work-action");
  assert.equal(events.at(-1).detail.action, "NEXT_STEP");
  assert.equal(events.at(-1).detail.executionMode, "FOREGROUND_ONLY");
  assert.equal(events.at(-1).detail.focus, true);
  assert.equal(events.at(-1).detail.fullAutoSimulationOnly, false);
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


let isolatedFixtureId = 0;
async function createIsolatedFixture({ focus = true, workAuto = true, fullAuto = false } = {}) {
  const fixtureElements = {
    "#auto-speed": new FakeElement("auto-speed"),
    "#full-auto": new FakeElement("full-auto"),
    "#focus": new FakeElement("focus"),
    "#exchange": new FakeElement("exchange"),
    "#exchange-title": new FakeElement("exchange-title"),
    "#exchange-message": new FakeElement("exchange-message"),
    "#exchange-status": new FakeElement("exchange-status"),
    ".primary-actions": new FakeElement("primary-actions")
  };
  const fixtureButtons = ["NEXT_STEP", "RECOMMENDATIONS", "REALIGN_ROADMAP"].map(action => {
    const button = new FakeElement(action);
    button.dataset.action = action;
    return button;
  });
  const fixtureEvents = [];
  const fixtureSession = new Map([[
    "factory-os-work-menu-session-v1",
    JSON.stringify({ autoSpeed: null, fullAuto, focus, workAuto })
  ]]);
  globalThis.sessionStorage = {
    getItem: key => fixtureSession.has(key) ? fixtureSession.get(key) : null,
    setItem: (key, value) => fixtureSession.set(key, value)
  };
  globalThis.CustomEvent = class {
    constructor(type, init) { this.type = type; this.detail = init?.detail; }
  };
  globalThis.window = {
    FactoryOS: {},
    dispatchEvent: event => { fixtureEvents.push(event); }
  };
  globalThis.document = {
    querySelector: selector => fixtureElements[selector],
    querySelectorAll: selector => selector === "[data-action]" ? fixtureButtons : []
  };
  await import("./app.js?isolated-ui-contract-" + (++isolatedFixtureId));
  return { elements: fixtureElements, buttons: fixtureButtons, events: fixtureEvents, session: fixtureSession };
}

test("REALIGN_ROADMAP handler receives the exact foreground request and restores the menu", async () => {
  const fixture = await createIsolatedFixture({ workAuto: false });
  let received;
  window.FactoryOS.registerWorkActionHandler(async request => {
    received = request;
    return { status: "ROADMAP REVIEW RETURNED" };
  });
  fixture.buttons[2].click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(received.action, "REALIGN_ROADMAP");
  assert.equal(received.executionMode, "FOREGROUND_ONLY");
  assert.equal(fixture.elements["#exchange-status"].textContent, "ROADMAP REVIEW RETURNED");
  assert.equal(fixture.elements[".primary-actions"].hidden, false);
});


test("FULL AUTO alone continues NEXT STEP and stops at an approval boundary", async () => {
  const fixture = await createIsolatedFixture({ fullAuto: true, workAuto: false });
  let calls = 0;
  window.FactoryOS.registerWorkActionHandler(async request => {
    calls += 1;
    assert.equal(request.action, "NEXT_STEP");
    return calls === 1
      ? { status: "STEP COMPLETE", continueEligible: true }
      : { status: "APPROVAL REQUIRED", requiresApproval: true };
  });
  fixture.buttons[0].click();
  await new Promise(resolve => setImmediate(resolve));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(calls, 2);
  assert.equal(window.FactoryOS.getWorkModeState().fullAuto, true);
  assert.equal(window.FactoryOS.getWorkModeState().workAuto, false);
  assert.match(fixture.elements["#exchange-status"].textContent, /approval required/i);
  assert.equal(fixture.elements[".primary-actions"].hidden, false);
});

test("each primary action stops /workauto for approval, input, blocked and completed outcomes", async () => {
  const actions = ["NEXT_STEP", "RECOMMENDATIONS", "REALIGN_ROADMAP"];
  const outcomes = [
    { flag: "requiresApproval", status: "APPROVAL NEEDED", stop: /approval required/i },
    { flag: "requiresInput", status: "INPUT NEEDED", stop: /user input required/i },
    { flag: "blocked", status: "BLOCKED BY DEPENDENCY", stop: /work is blocked/i },
    { flag: "completed", status: "ACTION COMPLETE", stop: /completed/i }
  ];

  for (const action of actions) {
    for (const outcome of outcomes) {
      const fixture = await createIsolatedFixture({ workAuto: true });
      const button = fixture.buttons.find(candidate => candidate.dataset.action === action);
      window.FactoryOS.registerWorkActionHandler(async () => ({
        status: outcome.status,
        [outcome.flag]: true
      }));
      button.click();
      await new Promise(resolve => setImmediate(resolve));
      assert.equal(fixture.events.at(-1).detail.action, action);
      assert.equal(window.FactoryOS.getWorkModeState().workAuto, false, action + " should stop for " + outcome.flag);
      assert.match(fixture.elements["#exchange-status"].textContent, outcome.stop);
      assert.equal(fixture.elements[".primary-actions"].hidden, false);
    }
  }
});

test("a rejected handler displays the error, restores the menu and stops /workauto", async () => {
  const fixture = await createIsolatedFixture({ workAuto: true });
  window.FactoryOS.registerWorkActionHandler(async () => {
    throw new Error("controlled test failure");
  });
  fixture.buttons[0].click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(window.FactoryOS.getWorkModeState().workAuto, false);
  assert.match(fixture.elements["#exchange-status"].textContent, /Handler error: controlled test failure/);
  assert.equal(fixture.elements[".primary-actions"].hidden, false);
});

test("FULL AUTO toggle alone invokes no action or handler", async () => {
  const fixture = await createIsolatedFixture({ workAuto: false });
  let handlerCalls = 0;
  window.FactoryOS.registerWorkActionHandler(async () => {
    handlerCalls += 1;
    return { status: "UNEXPECTED HANDLER CALL" };
  });
  fixture.elements["#full-auto"].click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(window.FactoryOS.getWorkModeState().fullAuto, true);
  assert.equal(fixture.events.length, 0);
  assert.equal(handlerCalls, 0);
  assert.equal(window.FactoryOS.getWorkModeState().activeAction, null);
});

test("primary requests carry the current FOCUS value when ON and OFF", async () => {
  for (const focus of [true, false]) {
    const fixture = await createIsolatedFixture({ focus, workAuto: false });
    let received;
    window.FactoryOS.registerWorkActionHandler(async request => {
      received = request;
      return { status: "FOCUS PROPAGATION CHECKED" };
    });
    fixture.buttons[0].click();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(received.focus, focus);
    assert.equal(fixture.elements[".primary-actions"].hidden, false);
  }
});

test("FOCUS ON and OFF both respect approval, input, blocker and completion stop boundaries", async () => {
  const outcomes = [
    { flag: "requiresApproval", stop: /approval required/i },
    { flag: "requiresInput", stop: /user input required/i },
    { flag: "blocked", stop: /work is blocked/i },
    { flag: "completed", stop: /completed/i }
  ];
  for (const focus of [true, false]) {
    for (const outcome of outcomes) {
      const fixture = await createIsolatedFixture({ focus, workAuto: true });
      window.FactoryOS.registerWorkActionHandler(async () => ({
        status: "BOUNDARY CHECK",
        [outcome.flag]: true
      }));
      fixture.buttons[0].click();
      await new Promise(resolve => setImmediate(resolve));
      assert.equal(window.FactoryOS.getWorkModeState().focus, focus);
      assert.equal(window.FactoryOS.getWorkModeState().workAuto, false);
      assert.match(fixture.elements["#exchange-status"].textContent, outcome.stop);
      assert.equal(fixture.elements[".primary-actions"].hidden, false);
    }
  }
});
