export const ACTIONS = Object.freeze({
  NEXT_STEP: "NEXT STEP",
  RECOMMENDATIONS: "RECOMMENDATIONS",
  REALIGN_ROADMAP: "REALIGN ROADMAP"
});

export const initialState = () => ({
  autoSpeed: null,
  fullAuto: null,
  activeAction: null,
  workAuto: false
});

export function toggleMode(state, mode) {
  if (mode !== "autoSpeed" && mode !== "fullAuto") {
    throw new TypeError("Unknown Work Mode setting");
  }
  return { ...state, [mode]: state[mode] === true ? false : true };
}

export function createActionRequest(state, action) {
  if (!Object.hasOwn(ACTIONS, action)) throw new TypeError("Unknown Work Mode action");
  return Object.freeze({
    action,
    label: ACTIONS[action],
    autoSpeed: state.autoSpeed,
    fullAuto: state.fullAuto,
    fullAutoSimulationOnly: state.fullAuto === true,
    executionMode: "FOREGROUND_ONLY"
  });
}

export function modeLabel(value) {
  if (value === true) return "ON";
  if (value === false) return "OFF";
  return "NOT VERIFIED";
}