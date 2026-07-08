import { useCallback, useEffect, useRef, useState } from 'react';
import {
  type DayPage, type DateKey,
  blankPage, todayKey, addDays, formatLong, isPast, pageIsEmpty,
} from './model';
import { type Settings, applyTheme } from './theme';
import { playFlip, setSoundEnabled } from './sound';
import {
  loadPage, savePage, listPageDates, loadSettings, saveSettings, requestPersistence,
} from './storage';
import JournalPage from './components/JournalPage';
import Calendar from './components/Calendar';
import SettingsPanel from './components/SettingsPanel';

const FLIP_MS = 560;

type Flip = { dir: 'fwd' | 'back'; from: DateKey; to: DateKey };

export default function App() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [current, setCurrent] = useState<DateKey>(todayKey());
  const [pages, setPages] = useState<Map<DateKey, DayPage>>(new Map());
  const [written, setWritten] = useState<Set<DateKey>>(new Set());
  const [unlocked, setUnlocked] = useState<Set<DateKey>>(new Set());
  const [flip, setFlip] = useState<Flip | null>(null);
  const [popover, setPopover] = useState<'calendar' | 'settings' | null>(null);

  const saveTimer = useRef<number | null>(null);
  const pendingSave = useRef<{ date: DateKey; page: DayPage } | null>(null);
  const flipTimer = useRef<number | null>(null);

  // ---- boot ----
  useEffect(() => {
    (async () => {
      await requestPersistence();
      const [s, dates, page] = await Promise.all([
        loadSettings(), listPageDates(), loadPage(todayKey()),
      ]);
      setSettings(s);
      applyTheme(s);
      setSoundEnabled(s.sound);
      setWritten(new Set(dates));
      setPages(new Map([[todayKey(), page]]));
    })();
  }, []);

  // ---- saving ----
  const flushSave = useCallback(() => {
    if (saveTimer.current !== null) {
      window.clearTimeout(saveTimer.current);
      saveTimer.current = null;
    }
    const p = pendingSave.current;
    if (p) {
      pendingSave.current = null;
      void savePage(p.date, p.page);
    }
  }, []);

  useEffect(() => {
    const onHide = () => flushSave();
    window.addEventListener('pagehide', onHide);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      window.removeEventListener('pagehide', onHide);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [flushSave]);

  const handlePageChange = (date: DateKey, next: DayPage) => {
    setPages((m) => new Map(m).set(date, next));
    setWritten((w) => {
      const nw = new Set(w);
      if (pageIsEmpty(next)) nw.delete(date); else nw.add(date);
      return nw;
    });
    pendingSave.current = { date, page: next };
    if (saveTimer.current !== null) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(flushSave, 400);
  };

  // ---- navigation with page flip ----
  const navigate = useCallback(async (to: DateKey) => {
    if (flip || to === current) return;
    flushSave();
    setPopover(null);
    const target = pages.get(to) ?? await loadPage(to);
    setPages((m) => (m.has(to) ? m : new Map(m).set(to, target)));
    setFlip({ dir: to > current ? 'fwd' : 'back', from: current, to });
    playFlip();
    flipTimer.current = window.setTimeout(() => {
      setCurrent(to);
      setFlip(null);
      flipTimer.current = null;
    }, FLIP_MS);
  }, [flip, current, pages, flushSave]);

  useEffect(() => () => {
    if (flipTimer.current !== null) window.clearTimeout(flipTimer.current);
  }, []);

  // keyboard arrows (when not typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') navigate(addDays(current, -1));
      if (e.key === 'ArrowRight') navigate(addDays(current, 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, navigate]);

  // swipe to flip
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 45) {
      navigate(addDays(current, dx < 0 ? 1 : -1));
    }
  };

  if (!settings) return null;

  const handleSettings = (next: Settings) => {
    setSettings(next);
    applyTheme(next);
    setSoundEnabled(next.sound);
    void saveSettings(next);
  };

  const refreshAfterImport = async () => {
    const dates = await listPageDates();
    setWritten(new Set(dates));
    const page = await loadPage(current);
    setPages((m) => new Map(m).set(current, page));
  };

  const renderPage = (date: DateKey) => (
    <JournalPage
      date={date}
      page={pages.get(date) ?? blankPage()}
      locked={isPast(date) && !unlocked.has(date)}
      weekStart={settings.weekStart}
      showBinding={settings.binding}
      onChange={(next) => handlePageChange(date, next)}
      onUnlock={() => setUnlocked((u) => new Set(u).add(date))}
    />
  );

  const displayed = flip ? flip.to : current;

  return (
    <div className="desk">
      <nav className="ribbon">
        <button className="rbtn arrow" onClick={() => navigate(addDays(current, -1))} aria-label="Previous day">‹</button>
        <span className="ribbon-date">{formatLong(displayed)}</span>
        <button className="rbtn arrow" onClick={() => navigate(addDays(current, 1))} aria-label="Next day">›</button>
        <span className="spacer" />
        {displayed !== todayKey() && (
          <button className="rbtn" onClick={() => navigate(todayKey())}>TODAY</button>
        )}
        <button className="rbtn" onClick={() => setPopover(popover === 'calendar' ? null : 'calendar')}>CALENDAR</button>
        <button className="rbtn" onClick={() => setPopover(popover === 'settings' ? null : 'settings')}>STATIONERY</button>

        {popover === 'calendar' && (
          <Calendar
            current={displayed}
            writtenDates={written}
            weekStart={settings.weekStart}
            onPick={(d) => navigate(d)}
          />
        )}
        {popover === 'settings' && (
          <SettingsPanel
            settings={settings}
            onChange={handleSettings}
            onDataImported={refreshAfterImport}
          />
        )}
      </nav>

      <div className="book" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="leaf-stage">
          {!flip && renderPage(current)}

          {flip?.dir === 'fwd' && (
            <>
              {/* the new page lies beneath; the old page swings away over the binding */}
              {renderPage(flip.to)}
              <div className="leaf flip-out">{renderPage(flip.from)}</div>
            </>
          )}

          {flip?.dir === 'back' && (
            <>
              {/* the earlier page swings back in over the current one */}
              <div className="leaf-under">{renderPage(flip.from)}</div>
              <div className="leaf flip-in">{renderPage(flip.to)}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
