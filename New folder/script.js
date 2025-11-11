const loginPage = document.getElementById('loginPage');
const app = document.getElementById('app');
const usernameInput = document.getElementById('username');
const loginBtn = document.getElementById('loginBtn');
const greetUser = document.getElementById('greetUser');
const quote = document.getElementById('quote');
const themeToggle = document.getElementById('themeToggle');

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const progress = document.getElementById('progress');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Login
loginBtn.addEventListener('click', () => {
  const name = usernameInput.value.trim();
  if (!name) return alert("Enter your name!");
  localStorage.setItem('username', name);
  greetUser.textContent = `Hey ${name}! 👋`;
  loginPage.classList.add('hidden');
  app.classList.remove('hidden');
  renderTasks();
});

// Add Task
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (!taskText) return;
  tasks.push({ text: taskText, completed: false, starred: false });
  taskInput.value = '';
  saveTasks();
  renderTasks();
});

// Render Tasks
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    const span = document.createElement('span');
    span.textContent = task.text;
    span.addEventListener('click', () => toggleComplete(index));

    const star = document.createElement('button');
    star.textContent = task.starred ? '⭐' : '☆';
    star.addEventListener('click', () => toggleStar(index));

    const del = document.createElement('button');
    del.textContent = '❌';
    del.addEventListener('click', () => deleteTask(index));

    li.appendChild(span);
    li.appendChild(star);
    li.appendChild(del);
    taskList.appendChild(li);
  });

  updateProgress();
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Helpers
function toggleComplete(i) {
  tasks[i].completed = !tasks[i].completed;
  saveTasks();
  renderTasks();
}

function toggleStar(i) {
  tasks[i].starred = !tasks[i].starred;
  saveTasks();
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  saveTasks();
  renderTasks();
}

function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percentage = total ? (completed / total) * 100 : 0;
  progress.style.width = `${percentage}%`;
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Theme Toggle
themeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});

// Quote Generator
const quotes = [
  "“Start where you are. Use what you have. Do what you can.”",
  "“Don’t watch the clock; do what it does. Keep going.”",
  "“Action is the foundational key to all success.”"
];
quote.textContent = quotes[Math.floor(Math.random() * quotes.length)];
