import { AREAS, ASSIGNEES, INITIAL_TASKS, PHASES } from "./tasks.js";

export function hydrateTasks(state) {
  const completedSet = new Set(state.completedIds);
  const validAssignees = new Set(ASSIGNEES.map((item) => item.id));
  return INITIAL_TASKS.map((task) => {
    const override = state.assignees[task.id];
    const assignee = validAssignees.has(override) ? override : task.defaultAssignee;
    return { ...task, assignee, completed: completedSet.has(task.id) };
  });
}

export function filterTasks(tasks, filters) {
  return tasks.filter((task) => {
    const matchesAssignee = filters.assignee === "all" || task.assignee === filters.assignee;
    const matchesPhase = filters.phase === "all" || task.phase === filters.phase;
    const matchesArea = filters.area === "all" || task.area === filters.area;
    const matchesCompletion = !filters.incompleteOnly || !task.completed;
    return matchesAssignee && matchesPhase && matchesArea && matchesCompletion;
  });
}

export function groupTasksByPhase(tasks) {
  return PHASES.map((phase, index) => ({
    ...phase,
    step: index + 1,
    tasks: tasks.filter((task) => task.phase === phase.id),
  })).filter((group) => group.tasks.length > 0);
}

export function groupTasksByArea(tasks) {
  return AREAS.map((area) => ({
    ...area,
    tasks: tasks.filter((task) => task.area === area.id),
  })).filter((group) => group.tasks.length > 0);
}

export function summarizeProgress(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const byAssignee = ASSIGNEES.map((assignee) => {
    const assigned = tasks.filter((task) => task.assignee === assignee.id);
    return {
      ...assignee,
      total: assigned.length,
      completed: assigned.filter((task) => task.completed).length,
    };
  });
  return { total, completed, percent, byAssignee };
}

export function countByFilter(tasks, key, value) {
  if (value === "all") return tasks.length;
  return tasks.filter((task) => task[key] === value).length;
}

export function toggleCompleted(state, taskId) {
  const exists = state.completedIds.includes(taskId);
  const completedIds = exists
    ? state.completedIds.filter((id) => id !== taskId)
    : [...state.completedIds, taskId];
  return { ...state, completedIds };
}

export function updateTaskAssignee(state, taskId, assigneeId) {
  return {
    ...state,
    assignees: { ...state.assignees, [taskId]: assigneeId },
  };
}

export function updateFilters(state, patch) {
  return { ...state, filters: { ...state.filters, ...patch } };
}
