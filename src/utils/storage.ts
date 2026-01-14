import * as fs from 'fs';
import * as path from 'path';
import { LastChecked } from '../types';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORAGE_FILE = path.join(DATA_DIR, 'last-checked.json');

export function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadLastChecked(): LastChecked {
  ensureDataDir();

  if (!fs.existsSync(STORAGE_FILE)) {
    return { x: {}, threads: {} };
  }

  try {
    const data = fs.readFileSync(STORAGE_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading last checked data:', error);
    return { x: {}, threads: {} };
  }
}

export function saveLastChecked(data: LastChecked): void {
  ensureDataDir();

  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error saving last checked data:', error);
  }
}

export function updateLastChecked(platform: 'x' | 'threads', userId: string, timestamp: string): void {
  const data = loadLastChecked();
  data[platform][userId] = timestamp;
  saveLastChecked(data);
}

export function getLastChecked(platform: 'x' | 'threads', userId: string): string | null {
  const data = loadLastChecked();
  return data[platform][userId] || null;
}
