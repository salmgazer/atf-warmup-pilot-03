import { restore, persist as writeTasks } from './storage.js';
const form = document.querySelector('#taskForm');
const input = document.querySelector('#taskInput');
const list = document.querySelector('#taskList');
const status = document.querySelector('#status');
let tasks = restore();
function persist() {
  if (writeTasks(tasks) === false) status.textContent = 'Tasks are available for this session only.';
}
function render() {
  list.replaceChildren();
  const visible = tasks;
  for (const task of visible) {
    const row = document.createElement('li');
    const label = document.createElement('label');
    const title = document.createElement('span');
    title.textContent = task.name;
    title.classList.toggle('done', task.done);
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => { task.done = checkbox.checked; persist(); render(); });
    label.append(checkbox);
    label.append(title);
    row.append(label);
    const remove = document.createElement('button');
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', 'Delete ' + task.name);
    remove.addEventListener('click', () => { tasks = tasks.filter(item => item !== task); persist(); render(); });
    row.append(remove);
    list.append(row);
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  tasks.push({ name, done: false });
  status.textContent = 'Task added.';
  persist();
  input.value = '';
  input.focus();
  render();
});
render();
