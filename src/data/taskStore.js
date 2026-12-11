import { readFile, writeFile } from 'node:fs/promises';

// Görevler proje kökündeki data/tasks.json dosyasında tutulur.
const FILE = new URL('../../data/tasks.json', import.meta.url);

export async function readTasks() {
  return JSON.parse(await readFile(FILE, 'utf-8'));
}

// shortcut: aynı anda gelen iki yazma isteği birbirini ezebilir; çok kullanıcılı gerçek kullanımda veri tabanına geçilmeli.
export async function writeTasks(tasks) {
  await writeFile(FILE, JSON.stringify(tasks, null, 2) + '\n');
}
