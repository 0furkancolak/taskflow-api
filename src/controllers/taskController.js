import { readTasks, writeTasks } from '../data/taskStore.js';

// Güncellemede yalnızca bu alanlar değiştirilebilir; id ve createdAt korunur.
const EDITABLE_FIELDS = ['title', 'description', 'status', 'priority', 'assignee'];

// POST /tasks -> 201 Created
export async function createTask(req, res) {
  const tasks = await readTasks();
  const { title, description, status, priority, assignee } = req.body ?? {};

  const task = {
    id: tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
    title,
    description,
    status: status ?? 'todo',
    priority: priority ?? 'medium',
    assignee,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  await writeTasks(tasks);
  res.status(201).json(task);
}

// GET /tasks -> 200 OK
export async function getTasks(req, res) {
  res.status(200).json(await readTasks());
}

// GET /tasks/:id -> 200 OK veya 404 Not Found
export async function getTaskById(req, res) {
  const tasks = await readTasks();
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ message: 'Görev bulunamadı' });
  res.status(200).json(task);
}

// PUT /tasks/:id -> 200 OK veya 404 Not Found
export async function updateTask(req, res) {
  const tasks = await readTasks();
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ message: 'Görev bulunamadı' });

  for (const field of EDITABLE_FIELDS) {
    if (req.body?.[field] !== undefined) task[field] = req.body[field];
  }

  await writeTasks(tasks);
  res.status(200).json(task);
}

// DELETE /tasks/:id -> 204 No Content veya 404 Not Found
export async function deleteTask(req, res) {
  const tasks = await readTasks();
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Görev bulunamadı' });

  tasks.splice(index, 1);
  await writeTasks(tasks);
  res.status(204).end();
}
