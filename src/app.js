import { AREAS, ASSIGNEES, PHASES } from "./tasks.js";
import { createDefaultState, loadState, loadTheme, saveState, saveTheme } from "./storage.js";
import {
  countByFilter,
  filterTasks,
  groupTasksByArea,
  groupTasksByPhase,
  hydrateTasks,
  summarizeProgress,
  toggleCompleted,
  updateFilters,
  updateTaskAssignee,
} from "./state.js";

const elements = {
  summary: document.getElementById("summary"),
  assigneeFilters: document.getElementById("assignee-filters"),
  phaseFilters: document.getElementById("phase-filters"),
  areaFilters: document.getElementById("area-filters"),
  incompleteOnly: document.getElementById("incomplete-only"),
  taskList: document.getElementById("task-list"),
  themeToggle: document.getElementById("theme-toggle"),
  resetProgress: document.getElementById("reset-progress"),
  resetAll: document.getElementById("reset-all"),
};

const darkSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
let state = loadState(createDefaultState());

export function startApp() {
  applyTheme(loadTheme());
  bindStaticEvents();
  render();
}

function setState(nextState) {
  state = nextState;
  saveState(state);
  render();
}

function bindStaticEvents() {
  elements.themeToggle.addEventListener("click", () => {
    const nextTheme = isDarkModeActive() ? "light" : "dark";
    saveTheme(nextTheme);
    applyTheme(nextTheme);
  });
  darkSchemeQuery.addEventListener("change", () => {
    if (!loadTheme()) updateThemeToggleLabel();
  });
  elements.incompleteOnly.addEventListener("change", (event) => {
    setState(updateFilters(state, { incompleteOnly: event.target.checked }));
  });
  elements.resetProgress.addEventListener("click", () => {
    if (!window.confirm("完了チェックをすべて未完了に戻しますか？")) return;
    setState({ ...state, completedIds: [] });
  });
  elements.resetAll.addEventListener("click", () => {
    if (!window.confirm("完了チェック・担当変更・フィルタを初期状態に戻しますか？")) return;
    setState(createDefaultState());
  });
}

function render() {
  const allTasks = hydrateTasks(state);
  const visibleTasks = filterTasks(allTasks, state.filters);
  elements.incompleteOnly.checked = Boolean(state.filters.incompleteOnly);
  renderSummary(summarizeProgress(allTasks));
  renderFilterPills(elements.assigneeFilters, "assignee", ASSIGNEES, allTasks);
  renderFilterPills(elements.phaseFilters, "phase", PHASES, allTasks);
  renderFilterPills(elements.areaFilters, "area", AREAS, allTasks);
  renderTaskGroups(groupTasksByPhase(visibleTasks), allTasks);
}

function renderSummary(summary) {
  const statsHtml = summary.byAssignee
    .map(
      (item) => `
        <div class="stat-card" data-assignee="${item.id}">
          <span class="stat-name">${escapeHtml(item.label)}</span>
          <span class="stat-count">${item.completed} / ${item.total}</span>
        </div>
      `,
    )
    .join("");
  elements.summary.innerHTML = `
    <div class="summary-main">
      <span class="summary-title">全体の進捗</span>
      <span class="summary-numbers"><strong>${summary.percent}%</strong>(${summary.completed} / ${summary.total})</span>
    </div>
    <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${summary.percent}">
      <div class="progress-fill" style="width: ${summary.percent}%"></div>
    </div>
    <div class="assignee-stats">${statsHtml}</div>
  `;
}

function renderFilterPills(container, filterKey, items, allTasks) {
  const options = [{ id: "all", label: "すべて" }, ...items];
  const buttons = options.map((option) => {
    const active = state.filters[filterKey] === option.id;
    const count = countByFilter(allTasks, filterKey, option.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-pill";
    button.setAttribute("aria-pressed", String(active));
    button.innerHTML = `${escapeHtml(option.label)}<span class="pill-count">${count}</span>`;
    button.addEventListener("click", () => {
      setState(updateFilters(state, { [filterKey]: option.id }));
    });
    return button;
  });
  container.replaceChildren(...buttons);
}

function renderTaskGroups(groups, allTasks) {
  if (groups.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "条件に一致するタスクはありません。";
    elements.taskList.replaceChildren(empty);
    return;
  }
  const sections = groups.map((group) => buildPhaseSection(group, allTasks));
  elements.taskList.replaceChildren(...sections);
}

function buildPhaseSection(group, allTasks) {
  const phaseTasks = allTasks.filter((task) => task.phase === group.id);
  const doneCount = phaseTasks.filter((task) => task.completed).length;
  const isComplete = doneCount === phaseTasks.length;
  const section = document.createElement("section");
  section.className = "phase-card";
  section.innerHTML = `
    <div class="phase-header">
      <div>
        <h2 class="phase-title"><span class="phase-step">STEP ${group.step}</span>${escapeHtml(group.label)}</h2>
        <p class="phase-description">${escapeHtml(group.description)}</p>
      </div>
      <span class="phase-progress${isComplete ? " is-complete" : ""}">${doneCount} / ${phaseTasks.length}</span>
    </div>
  `;
  section.append(...groupTasksByArea(group.tasks).map(buildAreaGroup));
  return section;
}

function buildAreaGroup(area) {
  const group = document.createElement("div");
  group.className = "area-group";
  group.innerHTML = `<h3 class="area-title">${escapeHtml(area.label)}</h3>`;
  const list = document.createElement("ul");
  list.className = "area-list";
  list.replaceChildren(...area.tasks.map(buildTaskRow));
  group.append(list);
  return group;
}

function buildTaskRow(task) {
  const row = document.createElement("li");
  row.className = `task-row${task.completed ? " is-done" : ""}`;
  row.append(buildTaskLabel(task), buildAssigneeSwitch(task));
  return row;
}

function buildTaskLabel(task) {
  const label = document.createElement("label");
  label.className = "task-label";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.completed;
  checkbox.addEventListener("change", () => setState(toggleCompleted(state, task.id)));
  const text = document.createElement("span");
  text.className = "task-text";
  text.innerHTML = `
    <span class="task-title">${escapeHtml(task.title)}</span>
    <span class="task-hint">${escapeHtml(task.hint)}</span>
  `;
  label.append(checkbox, text);
  return label;
}

function buildAssigneeSwitch(task) {
  const group = document.createElement("div");
  group.className = "assignee-switch";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", `${task.title} の担当`);
  const buttons = ASSIGNEES.map((assignee) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "assignee-option";
    button.dataset.assignee = assignee.id;
    button.setAttribute("aria-pressed", String(task.assignee === assignee.id));
    button.textContent = assignee.label;
    button.addEventListener("click", () => {
      setState(updateTaskAssignee(state, task.id, assignee.id));
    });
    return button;
  });
  group.replaceChildren(...buttons);
  return group;
}

function applyTheme(theme) {
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }
  updateThemeToggleLabel();
}

function isDarkModeActive() {
  const explicit = document.documentElement.dataset.theme;
  return explicit ? explicit === "dark" : darkSchemeQuery.matches;
}

function updateThemeToggleLabel() {
  const isDark = isDarkModeActive();
  elements.themeToggle.textContent = isDark ? "ライト" : "ダーク";
  elements.themeToggle.setAttribute(
    "aria-label",
    isDark ? "ライトモードに切り替え" : "ダークモードに切り替え",
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

startApp();
