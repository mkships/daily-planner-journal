export type CheckRow = { d: boolean; t: string };

export type DayPage = {
  weekdays: boolean[]; // 7 dots, index 0 = Sunday
  weather: number | null;
  date: string; // what the user hand-writes on the DATE line
  priorities: CheckRow[];
  todos: CheckRow[];
  things: CheckRow[];
  sched: Record<string, string>;
  musings: string;
  mealB: string;
  mealL: string;
  mealD: string;
  mealS: string;
  water: number;
  mood: number | null;
  activities: boolean[];
  minutes: string;
  steps: string;
};

const row = (): CheckRow => ({ d: false, t: '' });

export function blankPage(): DayPage {
  return {
    weekdays: [false, false, false, false, false, false, false],
    weather: null,
    date: '',
    priorities: [row(), row(), row()],
    todos: [row(), row(), row(), row(), row(), row()],
    things: [row(), row(), row(), row(), row()],
    sched: {},
    musings: '',
    mealB: '',
    mealL: '',
    mealD: '',
    mealS: '',
    water: 0,
    mood: null,
    activities: [false, false, false, false, false, false],
    minutes: '',
    steps: '',
  };
}

export function normalizePage(raw: unknown): DayPage {
  const s = Object.assign(blankPage(), raw ?? {});
  if (!Array.isArray(s.activities) || s.activities.length !== 6) {
    s.activities = [false, false, false, false, false, false];
  }
  if (!Array.isArray(s.weekdays) || s.weekdays.length !== 7) {
    s.weekdays = [false, false, false, false, false, false, false];
  }
  return s;
}

export function pageIsEmpty(p: DayPage): boolean {
  return JSON.stringify(p) === JSON.stringify(blankPage());
}

export const SCHEDULE_TIMES = [
  '06:00 am', '07:00 am', '08:00 am', '09:00 am', '10:00 am', '11:00 am',
  '12:00 noon', '01:00 pm', '02:00 pm', '03:00 pm', '04:00 pm', '05:00 pm',
  '06:00 pm', '07:00 pm', '08:00 pm', '09:00 pm', '10:00 pm', '11:00 pm',
];

export const ACTIVITY_NAMES = ['Cardio', 'Strength', 'Walking', 'Sport', 'Yoga', 'Cycling'];
export const ACTIVITY_RATES: Record<string, number> = {
  Cardio: 10, Strength: 6, Walking: 4, Sport: 8, Yoga: 3, Cycling: 9,
};

export function estimateCalories(p: DayPage): number {
  const selected = ACTIVITY_NAMES.filter((_, i) => p.activities[i]);
  const avgRate = selected.length
    ? selected.reduce((a, n) => a + ACTIVITY_RATES[n], 0) / selected.length
    : 0;
  const mins = parseFloat(String(p.minutes).replace(/,/g, '')) || 0;
  const steps = parseFloat(String(p.steps).replace(/,/g, '')) || 0;
  return Math.round(mins * avgRate + steps * 0.045);
}

// ---- date keys ----

export type DateKey = string; // YYYY-MM-DD, local time

export function toKey(d: Date): DateKey {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromKey(key: DateKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function todayKey(): DateKey {
  return toKey(new Date());
}

export function addDays(key: DateKey, n: number): DateKey {
  const d = fromKey(key);
  d.setDate(d.getDate() + n);
  return toKey(d);
}

export function formatLong(key: DateKey): string {
  return fromKey(key).toLocaleDateString(undefined, {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

export function isPast(key: DateKey): boolean {
  return key < todayKey();
}
