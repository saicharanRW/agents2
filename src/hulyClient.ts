import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

import { HULY_POLL_INTERVAL_MS } from './constants.js';

export interface HulyPerson {
  id: string;
  name: string;
  activeTaskCount: number;
  totalTaskCount: number;
  currentTask: string | null;
  currentTaskStatus: string | null;
  status: 'busy' | 'idle';
}

export interface HulyConfig {
  filePath: string;
}

interface HulySyncFile {
  timestamp: number;
  persons: HulyPerson[];
}

let pollTimer: ReturnType<typeof setInterval> | null = null;
let fileWatcher: fs.FSWatcher | null = null;

/** Default path where huly-persons-sync.ts writes its output */
const DEFAULT_HULY_FILE = path.join(os.homedir(), '.pixel-agents', 'huly-persons.json');

export function getHulyConfig(): HulyConfig | null {
  const filePath = process.env.HULY_PERSONS_FILE ?? DEFAULT_HULY_FILE;

  // Check if the sync file exists
  if (!fs.existsSync(filePath)) {
    return null;
  }

  return { filePath };
}

export function fetchHulyPersons(config: HulyConfig): HulyPerson[] {
  try {
    const raw = fs.readFileSync(config.filePath, 'utf-8');
    const data = JSON.parse(raw) as HulySyncFile;

    // Check if data is stale (older than 10 minutes)
    const age = Date.now() - data.timestamp;
    if (age > 600_000) {
      console.log(`[Huly] Data is ${Math.round(age / 1000)}s old (stale)`);
    }

    // Include all persons from the Huly sync file so every person appears in the office.
    return data.persons;
  } catch {
    return [];
  }
}

export function startHulyPolling(
  config: HulyConfig,
  onUpdate: (persons: HulyPerson[]) => void,
): void {
  stopHulyPolling();

  // Read immediately
  const persons = fetchHulyPersons(config);
  onUpdate(persons);

  // Watch the file for changes
  try {
    fileWatcher = fs.watch(config.filePath, () => {
      const updated = fetchHulyPersons(config);
      onUpdate(updated);
    });
  } catch {
    // Fallback to polling if watch fails
    console.log('[Huly] fs.watch failed, falling back to polling');
  }

  // Also poll as backup (fs.watch can be unreliable on Windows)
  pollTimer = setInterval(() => {
    const updated = fetchHulyPersons(config);
    onUpdate(updated);
  }, HULY_POLL_INTERVAL_MS);
}

export function stopHulyPolling(): void {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
  if (fileWatcher) {
    fileWatcher.close();
    fileWatcher = null;
  }
}
