import { initialState, toggleMode, createActionRequest, modeLabel } from "./state.js";

const STORAGE_KEY = "factory-os-work-menu-session-v1";
const readState = () => {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return initialState();
    const parsed = JSON.parse(saved);
    return {
      autoSpeed: parsed.autoSpeed === true ? true : parsed.autoSpeed === false ? false : null,
      fullAuto: parsed.fullAuto === false ? false : true,
      focus: parsed.focus === false ? false : true,
      activeAction: null,
      workAuto: parsed.workAuto === true,
      autoPaused: false
    };
  } catch {
    return initialState();
  }
};
let state = readState();

const autoSpeedButton = document.querySelector("#auto-speed");
const fullAutoButton = document.querySelector("#full-auto");
const focusButton = document.querySelector("#focus");
const exchange = document.querySelector("#exchange");
const exchangeTitle = document.querySelector("#exchange-title");
const exchangeMessage = document.querySelector("#exchange-message");
const exchangeStatus = document.querySelector("#exchange-status");

function saveState() {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
    autoSpeed: state.autoSpeed,
    fullAuto: state.fullAuto,
    focus: state.focus,
    workAuto: state.workAuto
  })); } catch { /* Session storage may be unavailable; UI remains session-local. */ }
}

function renderModes() {
  for (const [button, key] of [
    [autoSpeedButton, "autoSpeed"],
    [fullAutoButton, "fullAuto"],
    [focusButton, "focus"]
  ]) {
    const value = state[key];
    button.querySelector(".mode-state").textContent =
      key === "fullAuto" && value === true ? "ON · FULL AUTO" : modeLabel(value);
    button.querySelector(".mode-action").textContent = value === true ? "TURN OFF" : "TURN ON";
    button.setAttribute("aria-pressed", value === true ? "true" : "false");
    button.setAttribute("data-mode", value === true ? "on" : value === false ? "off" : "unknown");
  }
}

function setBlockedResult(request, reason) {
  state.activeAction = null;
  exchange.hidden = false;
  exchangeTitle.textContent = request.label;
  exchangeMessage.textContent = "The action was selected, but no Factory OS task handler is connected to this runtime. No project work was executed.";
  exchangeStatus.textContent = reason;
  document.querySelector(".primary-actions").hidden = false;
}

function stopWorkAuto(reason) {
  if (state.workAuto || state.fullAuto) {
    state.workAuto = false;
    state.autoPaused = true;
    saveState();
    exchangeStatus.textContent = reason || "WORKAUTO STOPPED.";
  }
}

function dispatchAction(action) {
  const request = createActionRequest(state, action);
  state.activeAction = action;
  document.querySelector(".primary-actions").hidden = true;
  exchange.hidden = state.fullAuto === true;
  exchangeTitle.textContent = request.label;
  exchangeMessage.textContent = state.fullAuto === true
    ? ""
    : "Requesting the selected Factory OS action.";
  exchangeStatus.textContent = state.fullAuto === true
    ? ""
    : "Foreground action only · existing approval boundaries remain in force.";

  const event = new CustomEvent("factoryos:work-action", { detail: request });
  window.dispatchEvent(event);

  if (!window.FactoryOS || typeof window.FactoryOS.handleWorkAction !== "function") {
    setBlockedResult(request, "BLOCKED: runtime shell has no connected command gateway.");
    stopWorkAuto("WORKAUTO STOPPED: BLOCKED — no connected command gateway.");
  } else {
    window.FactoryOS.handleWorkAction(request);
  }
}

function setMode(key) {
  state = toggleMode(state, key);
  if (key === "fullAuto") state.autoPaused = false;
  saveState();
  renderModes();
}

autoSpeedButton.addEventListener("click", () => setMode("autoSpeed"));
fullAutoButton.addEventListener("click", () => setMode("fullAuto"));
focusButton.addEventListener("click", () => setMode("focus"));

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => dispatchAction(button.dataset.action));
});

window.FactoryOS = window.FactoryOS || {};
window.FactoryOS.getWorkModeState = () => ({ ...state });
window.FactoryOS.executeCommand = command => {
  const normalized = String(command || "").trim().toLowerCase();
  if (normalized === "/workauto" || normalized === "/workauto on") {
    state.workAuto = true;
    state.autoPaused = false;
    saveState();
    if (state.activeAction) return { status: "WORKAUTO ARMED: current action will continue the loop if eligible." };
    dispatchAction("NEXT_STEP");
    return { status: "WORKAUTO ON · foreground only." };
  }
  if (normalized === "/workauto off") {
    state.workAuto = false;
    saveState();
    return { status: "WORKAUTO OFF." };
  }
  if (normalized === "/workauto status") {
    return { status: state.workAuto ? "WORKAUTO ON · foreground only." : "WORKAUTO OFF.", workAuto: state.workAuto };
  }
  return { status: "UNKNOWN COMMAND." };
};
window.FactoryOS.registerWorkActionHandler = handler => {
  if (typeof handler !== "function") throw new TypeError("Handler must be a function");
  window.FactoryOS.handleWorkAction = async request => {
    let continueLoop = false;
    try {
      const result = await handler(request);
      exchangeStatus.textContent = result?.status || "Handler returned without a status.";
      const stopReason = result?.requiresApproval ? "WORKAUTO STOPPED: approval required."
        : result?.requiresInput ? "WORKAUTO STOPPED: user input required."
        : result?.blocked ? "WORKAUTO STOPPED: work is blocked."
        : result?.completed ? "WORKAUTO STOPPED: goal/workflow completed."
        : result?.continueEligible !== true ? "WORKAUTO STOPPED: handler did not confirm another eligible step."
        : null;
      const autoEnabled = (state.fullAuto || state.workAuto) && !state.autoPaused;
      if (autoEnabled && stopReason) {
        stopWorkAuto(stopReason);
        exchange.hidden = false;
        exchangeStatus.textContent = stopReason;
      } else if (autoEnabled && result?.continueEligible === true) {
        continueLoop = true;
        if (state.fullAuto) exchange.hidden = true;
      } else if (state.fullAuto) {
        exchange.hidden = false;
        exchangeStatus.textContent = "FULL AUTO paused: handler did not verify another eligible step.";
      }
    } catch (error) {
      stopWorkAuto("AUTOMATION STOPPED: handler error.");
      exchange.hidden = false;
      exchangeStatus.textContent = "Handler error: " + String(error?.message || error);
    } finally {
      state.activeAction = null;
      document.querySelector(".primary-actions").hidden = false;
    }
    if (continueLoop && (state.fullAuto || state.workAuto) && !state.autoPaused) dispatchAction("NEXT_STEP");
  };
};

renderModes();
