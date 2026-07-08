import { useState } from 'react';
import { type DateKey, toKey, fromKey, todayKey } from '../model';

type Props = {
  current: DateKey;
  writtenDates: Set<DateKey>;
  weekStart: 'Sunday' | 'Monday';
  onPick: (date: DateKey) => void;
};

const DOW_SUN = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function Calendar({ current, writtenDates, weekStart, onPick }: Props) {
  const cur = fromKey(current);
  const [view, setView] = useState({ y: cur.getFullYear(), m: cur.getMonth() });

  const startOffset = weekStart === 'Monday' ? 1 : 0;
  const dows = Array.from({ length: 7 }, (_, i) => DOW_SUN[(i + startOffset) % 7]);

  const first = new Date(view.y, view.m, 1);
  const lead = (first.getDay() - startOffset + 7) % 7;
  const gridStart = new Date(view.y, view.m, 1 - lead);
  const cells = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    return d;
  });

  const monthName = first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const today = todayKey();

  const shift = (n: number) => {
    const d = new Date(view.y, view.m + n, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  };

  return (
    <div className="popcard" role="dialog" aria-label="Jump to a page">
      <h3>Flip to a page</h3>
      <div className="cal-head">
        <button className="cal-nav" onClick={() => shift(-1)} aria-label="Previous month">‹</button>
        <span className="cal-title">{monthName}</span>
        <button className="cal-nav" onClick={() => shift(1)} aria-label="Next month">›</button>
      </div>
      <div className="cal-grid">
        {dows.map((d, i) => <span className="cal-dow" key={i}>{d}</span>)}
        {cells.map((d) => {
          const key = toKey(d);
          const cls = [
            'cal-day',
            d.getMonth() !== view.m ? 'other' : '',
            key === today ? 'today' : '',
            key === current ? 'current' : '',
          ].filter(Boolean).join(' ');
          return (
            <button className={cls} key={key} onClick={() => onPick(key)}>
              {d.getDate()}
              {writtenDates.has(key) && <span className="ink-dot" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
