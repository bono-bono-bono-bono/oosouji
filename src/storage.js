const STORAGE_KEY = "oosouji.state.v1";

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
      area: "all",
      incompleteOnly: false,
    },
  };
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
