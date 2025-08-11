import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');

const read = (file) => {
  const fullPath = path.join(dataDir, file);
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
};

const write = (file, data) => {
  const fullPath = path.join(dataDir, file);
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2));
};

export const store = {
  getUsers: () => read('users.json'),
  getServices: () => read('services.json'),
  getMessages: () => read('messages.json'),

  saveUsers: (data) => write('users.json', data),
  saveServices: (data) => write('services.json', data),
  saveMessages: (data) => write('messages.json', data)
};
