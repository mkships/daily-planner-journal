import { createStore, get, set, del, keys } from 'idb-keyval';
import { type DayPage, type DateKey, normalizePage, pageIsEmpty } from './model';
import { type Settings, normalizeSettings } from './theme';

const store = createStore('daily-planner-journal', 'journal');

const PAGE_PREFIX = 'page:';
const SETTINGS_KEY = 'settings';

export async function requestPersistence(): Promise<void> {
  try {
    if (navigator.storage?.persist) await navigator.storage.persist();
  } catch {
    // best effort only
  }
}

export async function loadPage(date: DateKey): Promise<DayPage> {
  const raw = await get(PAGE_PREFIX + date, store);
  return normalizePage(raw);
}

export async function savePage(date: DateKey, page: DayPage): Promise<void> {
  if (pageIsEmpty(page)) {
    await del(PAGE_PREFIX + date, store);
  } else {
    await set(PAGE_PREFIX + date, page, store);
  }
}

export async function listPageDates(): Promise<DateKey[]> {
  const all = await keys(store);
  return all
    .filter((k): k is string => typeof k === 'string' && k.startsWith(PAGE_PREFIX))
    .map((k) => k.slice(PAGE_PREFIX.length))
    .sort();
}

export async function loadSettings(): Promise<Settings> {
  const raw = await get(SETTINGS_KEY, store);
  return normalizeSettings(raw);
}

export async function saveSettings(s: Settings): Promise<void> {
  await set(SETTINGS_KEY, s, store);
}

// ---- backup ----

type Backup = {
  app: 'daily-planner-journal';
  version: 1;
  exportedAt: string;
  settings: Settings;
  pages: Record<DateKey, DayPage>;
};

export async function exportBackup(): Promise<void> {
  const dates = await listPageDates();
  const pages: Record<DateKey, DayPage> = {};
  for (const d of dates) pages[d] = await loadPage(d);
  const backup: Backup = {
    app: 'daily-planner-journal',
    version: 1,
    exportedAt: new Date().toISOString(),
    settings: await loadSettings(),
    pages,
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `journal-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/** Merges pages from the file; existing non-empty pages win unless the file's is newer-looking (file wins on conflict only if overwrite=true). Returns count imported. */
export async function importBackup(file: File, overwrite: boolean): Promise<number> {
  const text = await file.text();
  const data = JSON.parse(text) as Partial<Backup>;
  if (data.app !== 'daily-planner-journal' || typeof data.pages !== 'object' || !data.pages) {
    throw new Error('Not a journal backup file');
  }
  let count = 0;
  for (const [date, page] of Object.entries(data.pages)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    const existing = await loadPage(date);
    if (!overwrite && !pageIsEmpty(existing)) continue;
    await savePage(date, normalizePage(page));
    count++;
  }
  if (data.settings) await saveSettings(normalizeSettings(data.settings));
  return count;
}
