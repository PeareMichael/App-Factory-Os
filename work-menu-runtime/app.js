import { initialState, toggleMode, createActionRequest, modeLabel } from "./state.js";

const STORAGE_KEY = "factory-os-work-menu-session-v1";
const readState = () => {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return initialState();
    const parsed = JSON.parse(saved);
    return {
      autoSpeed: parsed.autoSpeed === true ? true : parsed.autoSpeed === false ? false : null,
      fullAuto: parsed.fullAuto === true ? true : parsed.fullAuto === false ? false : null,
      activeAction: null
    };
  } catch {
    return initialState();
  }
};
let state = readState();

const autoSpeedButton = document.querySelector("#auto-speed");
const fullAutoButton = document.querySelector("#full-auto");
const exchange = document.querySelector("#exchange");
const exchangeTitle = document.querySelector("#exchange-title");
const exchangeMessage = document.querySelector("#exchange-message");
const exchangeStatus = document.querySelector("#exchange-status");
const runtimeStatus = document.querySelector("#runtime-status");
const modeNote = document.querySelector("#mode-note");

function saveState() {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
    autoSpeed: state.autoSpeed,
    fullAuto: state.fullAuto
  })); } catch { /* Session storage may be unavailable; UI remains session-local. */ }
}

function renderModes() {
  for (const [button, key] of [[autoSpeedButton, "autoSpeed"], [fullAutoButton, "fullAuto"]]) {
    const value = state[key];
    button.querySelector(".mode-state").textContent = modeLabel(value);
    button.setAttribute("aria-pressed", value === true ? "true" : "false");
  }
  modeNote.textContent = state.fullAuto === true
    ? "FULL AUTO: SIMULATION ONLY · PRESELECTED FOR THE NEXT primary action. No autonomous or background work is started."
    : "States are session-only. FULL AUTO is SIMULATION ONLY and never starts work.";
}

function setBlockedResult(request, reason) {
  state.activeAction = null;
  exchange.hidden = false;
  exchangeTitle.textContent = request.label;
  exchangeMessage.textContent = "The action was selected, but no Factory OS task handler is connected to this runtime. No project work was executed.";
  exchangeStatus.textContent = reason;
  runtimeStatus.textContent = "BLOCKED · ACTION HANDLER UNAVAILABLE";
  document.querySelector(".primary-actions").hidden = false;
}

function dispatchAction(action) {
  const request = createActionRequest(state, action);
  state.activeAction = action;
  document.querySelector(".primary-actions").hidden = true;
  exchange.hidden = false;
  exchangeTitle.textContent = request.label;
  exchangeMessage.textContent = "Requesting the selected Factory OS action.";
  exchangeStatus.textContent = request.fullAutoSimulationOnly
    ? "FULL AUTO preselected · SIMULATION ONLY · foreground action only."
    : "Foreground action only · existing approval boundaries remain in force.";
  runtimeStatus.textContent = "ACTION REQUESTED · WAITING FOR HANDLER";

  const event = new CustomEvent("factoryos:work-action", { detail: request });
  window.dispatchEvent(event);

  // A host may register a real handler. Until then, this is a truthful blocked endpoint.
  if (!window.FactoryOS || typeof window.FactoryOS.handleWorkAction !== "function") {
    setBlockedResult(request, "BLOCKED: runtime shell has no connected command gateway.");
  } else {
    window.FactoryOS.handleWorkAction(request);
  }
}

function setMode(key) {
  state = toggleMode(state, key);
  saveState();
  renderModes();
}

autoSpeedButton.addEventListener("click", () => setMode("autoSpeed"));
fullAutoButton.addEventListener("click", () => setMode("fullAuto"));

document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => dispatchAction(button.dataset.action));
});

window.FactoryOS = window.FactoryOS || {};
window.FactoryOS.getWorkModeState = () => ({ ...state });
window.FactoryOS.registerWorkActionHandler = handler => {
  if (typeof handler !== "function") throw new TypeError("Handler must be a function");
  window.FactoryOS.handleWorkAction = async request => {
    try {
      const result = await handler(request);
      exchangeStatus.textContent = result?.status || "Handler returned without a status.";
      runtimeStatus.textContent = "ACTION HANDLER RETURNED";
    } catch (error) {
      exchangeStatus.textContent = "Handler error: " + String(error?.message || error);
      runtimeStatus.textContent = "BLOCKED · HANDLER ERROR";
    } finally {
      state.activeAction = null;
      document.querySelector(".primary-actions").hidden = false;
    }
  };
};

renderModes();