import { COLUMNS } from './constants';
export function generateId() {
  return crypto.randomUUID();
}
export function groupTasksByColumn(tasks) {
  const columns = {};
    for (let i = 0; i < COLUMNS.length; i++) {
    columns[COLUMNS[i].id] = [];
  }  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    if (columns[task.status]) {
      columns[task.status].push(task);
    }
  }
  return columns;
}
export function filterTasksByTerm(tasks, search) {
  if (!search || search.trim() === '') {
    return tasks;
  } 
  const term = search.toLowerCase().trim();
  const results = [];
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    if (task.text.toLowerCase().includes(term)) {
      results.push(task);
    }
  }
  return results;
}
export function getAdjacentColumn(currentId, goForward) {
  const idx = COLUMNS.findIndex(c => c.id === currentId);
  if (idx === -1) {
    return currentId;
  }
  const nextIdx = goForward ? idx + 1 : idx - 1;
  if (nextIdx < 0 || nextIdx >= COLUMNS.length) {
    return currentId;
  }
  return COLUMNS[nextIdx].id;
}