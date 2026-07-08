export type Settings = {
  accent: string;
  paper: PaperId;
  hand: HandId;
  weekStart: 'Sunday' | 'Monday';
  binding: boolean;
  sound: boolean;
};

export const ACCENTS = [
  { name: 'Terracotta', value: '#a4472f' },
  { name: 'Sage', value: '#4a6a5a' },
  { name: 'Indigo', value: '#3b4a6a' },
  { name: 'Ochre', value: '#8a6a2f' },
  { name: 'Plum', value: '#6d3a55' },
  { name: 'Rust', value: '#7e3320' },
] as const;

export type PaperId = 'cream' | 'porcelain' | 'aged' | 'mist';

export const PAPERS: Record<PaperId, { name: string; a: string; b: string; ink: string; inkSoft: string; desk: string; deskGlow: string }> = {
  cream: {
    name: 'Cream', a: '#f1e9d6', b: '#e5dbc2',
    ink: '#3b3225', inkSoft: '#8a7f68',
    desk: '#211d18', deskGlow: '#2f2a22',
  },
  porcelain: {
    name: 'Porcelain', a: '#f6f3ec', b: '#ece7dc',
    ink: '#37342c', inkSoft: '#8b8577',
    desk: '#1d1f22', deskGlow: '#2a2d31',
  },
  aged: {
    name: 'Aged', a: '#e8dab8', b: '#d8c69e',
    ink: '#42341f', inkSoft: '#8c7a58',
    desk: '#241c12', deskGlow: '#33291b',
  },
  mist: {
    name: 'Mist', a: '#e9ece6', b: '#dbe0d7',
    ink: '#333a33', inkSoft: '#7d857c',
    desk: '#181d1a', deskGlow: '#242b26',
  },
};

export type HandId = 'caveat' | 'shadows' | 'kalam';

export const HANDS: Record<HandId, { name: string; family: string; scale: number }> = {
  caveat: { name: 'Caveat', family: "'Caveat', cursive", scale: 1 },
  shadows: { name: 'Shadows Into Light', family: "'Shadows Into Light', cursive", scale: 0.9 },
  kalam: { name: 'Kalam', family: "'Kalam', cursive", scale: 0.85 },
};

export function defaultSettings(): Settings {
  return { accent: ACCENTS[0].value, paper: 'cream', hand: 'caveat', weekStart: 'Sunday', binding: true, sound: true };
}

export function normalizeSettings(raw: unknown): Settings {
  const d = defaultSettings();
  if (!raw || typeof raw !== 'object') return d;
  const s = raw as Partial<Settings>;
  return {
    accent: typeof s.accent === 'string' && /^#[0-9a-fA-F]{6}$/.test(s.accent) ? s.accent : d.accent,
    paper: s.paper && s.paper in PAPERS ? s.paper : d.paper,
    hand: s.hand && s.hand in HANDS ? s.hand : d.hand,
    weekStart: s.weekStart === 'Monday' ? 'Monday' : 'Sunday',
    binding: s.binding !== false,
    sound: s.sound !== false,
  };
}

export function applyTheme(s: Settings): void {
  const p = PAPERS[s.paper];
  const h = HANDS[s.hand];
  const root = document.documentElement.style;
  root.setProperty('--accent', s.accent);
  root.setProperty('--paper-a', p.a);
  root.setProperty('--paper-b', p.b);
  root.setProperty('--ink', p.ink);
  root.setProperty('--ink-soft', p.inkSoft);
  root.setProperty('--desk', p.desk);
  root.setProperty('--desk-glow', p.deskGlow);
  root.setProperty('--font-hand', h.family);
  root.setProperty('--hand-scale', String(h.scale));
}
