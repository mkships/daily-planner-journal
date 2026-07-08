import {
  type DayPage, type DateKey, type CheckRow,
  SCHEDULE_TIMES, ACTIVITY_NAMES, estimateCalories, blankPage, formatLong, fromKey,
} from '../model';
import { playTick, playDrop } from '../sound';
import { WEATHER_ICONS, MOOD_ICONS, MEAL_ICONS, CheckMark, Glass } from './icons';

// Per-weather tint for the writing trays (priorities / to-dos / things / musings /
// exercise). Deliberately scoped to trays only so it never fights the stationery theme.
const WEATHER_TRAYS: { bg: string; border: string; shadow: string }[] = [
  // sunny — warm honey
  { bg: 'rgba(216, 178, 110, .40)', border: 'rgba(164, 124, 58, .55)', shadow: 'inset 0 2px 6px rgba(120, 80, 20, .15)' },
  // partly cloudy — soft sage
  { bg: 'rgba(170, 180, 148, .45)', border: 'rgba(112, 126, 88, .55)', shadow: 'inset 0 2px 6px rgba(60, 70, 40, .15)' },
  // cloudy — pewter grey
  { bg: 'rgba(168, 168, 160, .45)', border: 'rgba(108, 108, 100, .55)', shadow: 'inset 0 2px 6px rgba(60, 60, 55, .15)' },
  // rainy — rain blue
  { bg: 'rgba(132, 158, 184, .45)', border: 'rgba(72, 102, 132, .60)', shadow: 'inset 0 2px 6px rgba(30, 60, 90, .18)' },
  // snowy — icy white
  { bg: 'rgba(228, 238, 244, .60)', border: 'rgba(142, 168, 184, .65)', shadow: 'inset 0 2px 6px rgba(90, 120, 140, .18)' },
];

type ListName = 'priorities' | 'todos' | 'things';

type Props = {
  date: DateKey;
  page: DayPage;
  locked: boolean;
  weekStart: 'Sunday' | 'Monday';
  showBinding: boolean;
  onChange: (next: DayPage) => void;
  onUnlock: () => void;
};

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function JournalPage({ date, page, locked, weekStart, showBinding, onChange, onUnlock }: Props) {
  const patch = (p: Partial<DayPage>) => onChange({ ...page, ...p });

  const patchRow = (name: ListName, i: number, rowPatch: Partial<CheckRow>) => {
    const list = page[name].map((r, j) => (j === i ? { ...r, ...rowPatch } : r));
    patch({ [name]: list } as Partial<DayPage>);
  };

  const weekdayOrder = weekStart === 'Monday' ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6];
  const pageDow = fromKey(date).getDay();
  const calories = estimateCalories(page);

  const tint = page.weather !== null ? WEATHER_TRAYS[page.weather] : null;
  const tintVars = (tint
    ? { '--tray-bg': tint.bg, '--tray-border': tint.border, '--tray-shadow': tint.shadow }
    : {}) as React.CSSProperties;

  const checklist = (title: string, name: ListName) => (
    <div>
      <div className="label-rule"><span>{title}</span><span /></div>
      <div className="tray rows">
        {page[name].map((r, i) => (
          <div className="check-row" key={i}>
            <button
              className="checkbox"
              disabled={locked}
              onClick={() => { playTick(); patchRow(name, i, { d: !r.d }); }}
              aria-label={r.d ? 'Uncheck' : 'Check'}
            >
              {r.d && <CheckMark />}
            </button>
            <input
              className={'hand-input' + (r.d ? ' done' : '')}
              value={r.t}
              readOnly={locked}
              onChange={(e) => patchRow(name, i, { t: e.target.value })}
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className={'page' + (locked ? ' locked' : '')} style={tintVars}>
      <div className="page-grain" />

      {locked ? (
        <div className="lock-banner">
          <span>the ink has dried</span>
          <button onClick={onUnlock}>UNLOCK</button>
        </div>
      ) : (
        <button
          className="clear-btn"
          onClick={() => { if (confirm('Clear the whole page?')) onChange(blankPage()); }}
        >
          CLEAR PAGE
        </button>
      )}

      <div className="page-inner">
        {/* HEADER */}
        <div className="header-flex">
          <h1 className="headline">Today's Plan<span className="dot">.</span></h1>
          {/* pre-printed week strip: the page's own day comes circled, like a printed diary */}
          <div className="weekday-grid">
            {weekdayOrder.map((idx) => (
              <div className="weekday-col" key={idx}>
                <span>{WEEKDAY_LABELS[idx]}</span>
                <div className={'weekday-dot' + (idx === pageDow ? ' on' : '')} />
              </div>
            ))}
          </div>
        </div>

        {/* WEATHER + DATE */}
        <div className="weather-date">
          <div className="weather-group">
            <span>Weather</span>
            <div className="weather-icons">
              {WEATHER_ICONS.map((icon, i) => (
                <button
                  key={i}
                  className={'pick-circle' + (page.weather === i ? ' on' : '')}
                  disabled={locked}
                  onClick={() => { playTick(); patch({ weather: page.weather === i ? null : i }); }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
          <div className="date-line">
            <span>DATE</span>
            <input
              value={page.date}
              readOnly={locked}
              placeholder={formatLong(date)}
              onChange={(e) => patch({ date: e.target.value })}
            />
          </div>
        </div>

        {/* BODY */}
        <div className="two-col">
          <div className="col-stack">
            {checklist('Priorities', 'priorities')}
            {checklist('To Do List', 'todos')}
            {checklist('Things To Get Done', 'things')}
          </div>

          <div>
            <div className="label-rule"><span>Plan &amp; Schedules</span><span /></div>
            <div className="sched-col">
              {SCHEDULE_TIMES.map((tm) => (
                <div className="sched-row" key={tm}>
                  <span className="sched-time">{tm}</span>
                  <input
                    className="sched-input"
                    value={page.sched[tm] || ''}
                    readOnly={locked}
                    onChange={(e) => patch({ sched: { ...page.sched, [tm]: e.target.value } })}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MUSINGS */}
        <div style={{ marginTop: 24 }}>
          <div className="label-rule"><span>Musings</span><span /></div>
          <textarea
            className="musings-area"
            value={page.musings}
            readOnly={locked}
            placeholder="Thoughts, reflections, comments…"
            onChange={(e) => patch({ musings: e.target.value })}
          />
        </div>

        {/* MEALS */}
        <div className="meal-strip">
          {([['breakfast', 'mealB'], ['lunch', 'mealL'], ['dinner', 'mealD'], ['snacks', 'mealS']] as const).map(([meal, key]) => (
            <div className="meal" key={key}>
              <span title={meal[0].toUpperCase() + meal.slice(1)} style={{ lineHeight: 0 }}>{MEAL_ICONS[meal]}</span>
              <input
                value={page[key]}
                readOnly={locked}
                onChange={(e) => patch({ [key]: e.target.value })}
              />
            </div>
          ))}
        </div>

        {/* WATER + MOOD */}
        <div className="water-mood">
          <div className="group">
            <span className="group-label">Water</span>
            <div className="glass-row">
              {Array.from({ length: 8 }, (_, i) => (
                <button
                  key={i}
                  className="glass-btn"
                  disabled={locked}
                  aria-label={`${i + 1} glasses`}
                  onClick={() => {
                    const next = i + 1 === page.water ? i : i + 1;
                    playDrop(next);
                    patch({ water: next });
                  }}
                >
                  <Glass filled={i < page.water} />
                </button>
              ))}
            </div>
          </div>
          <div className="group">
            <span className="group-label">Mood</span>
            <div className="mood-row">
              {MOOD_ICONS.map((icon, i) => (
                <button
                  key={i}
                  className={'mood-btn' + (page.mood === i ? ' on' : '')}
                  disabled={locked}
                  onClick={() => { playTick(); patch({ mood: page.mood === i ? null : i }); }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* EXERCISE & HEALTH */}
        <div style={{ marginTop: 22 }}>
          <div className="rule-center"><span className="line" /><span className="text">Exercise &amp; Health</span><span className="line" /></div>
          <div className="tray" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
              {ACTIVITY_NAMES.map((n, i) => (
                <button
                  key={n}
                  className={'chip' + (page.activities[i] ? ' on' : '')}
                  disabled={locked}
                  onClick={() => {
                    playTick();
                    const a = page.activities.slice();
                    a[i] = !a[i];
                    patch({ activities: a });
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="metrics-flex">
              <div className="metric-stack">
                <span className="metric-label">Active Minutes</span>
                <div className="metric-box">
                  <input value={page.minutes} readOnly={locked} placeholder="0" onChange={(e) => patch({ minutes: e.target.value })} />
                </div>
              </div>
              <div className="metric-stack">
                <span className="metric-label">Total Steps</span>
                <div className="metric-box">
                  <input value={page.steps} readOnly={locked} placeholder="0" onChange={(e) => patch({ steps: e.target.value })} />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 20 }} />
              <div className="metric-stack" style={{ alignItems: 'flex-end' }}>
                <span className="metric-label">Est. Burn</span>
                <div className="kcal-box">
                  <span className="kcal-num">{calories}</span>
                  <span className="kcal-unit">KCAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* paper character */}
      <div className="crease-h" />
      <div className="crease-v" />
      <div className="stain-ring" />
      <div className="stain-drop" />

      {showBinding && (
        <div className="binding">
          {Array.from({ length: 22 }, (_, i) => <div className="coil" key={i} />)}
        </div>
      )}
    </div>
  );
}
