const STORAGE_KEY = "oosouji.state.v1";
const THEME_KEY = "oosouji.theme";

export function loadTheme() {
  try {
    const theme = window.localStorage.getItem(THEME_KEY);
    return theme === "light" || theme === "dark" ? theme : null;
  } catch {
    return null;
  }
}

export function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    return;
  }
}

export function loadState(defaultState) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      assignees: isPlainObject(parsed.assignees) ? parsed.assignees : {},
      filters: {
        ...defaultState.filters,
        ...(isPlainObject(parsed.filters) ? parsed.filters : {}),
      },
    };
  } catch {
    return defaultState;
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    return;
  }
}

export function createDefaultState() {
  return {
    completedIds: [],
    assignees: {},
    filters: {
      assignee: "all",
      phase: "all",
      area: "all",
      incompleteOnly: false,
    },
  };
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
