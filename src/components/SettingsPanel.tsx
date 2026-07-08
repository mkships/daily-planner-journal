import { useRef, useState } from 'react';
import { type Settings, type PaperId, type HandId, ACCENTS, PAPERS, HANDS } from '../theme';
import { exportBackup, importBackup } from '../storage';

type Props = {
  settings: Settings;
  onChange: (next: Settings) => void;
  onDataImported: () => void;
};

export default function SettingsPanel({ settings, onChange, onDataImported }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState('');

  const patch = (p: Partial<Settings>) => onChange({ ...settings, ...p });

  const handleImport = async (file: File) => {
    try {
      const count = await importBackup(file, confirm(
        'Overwrite pages that already have writing on them?\n\nOK = the backup file wins on conflicts\nCancel = keep what is already in the journal'
      ));
      setNote(`${count} page${count === 1 ? '' : 's'} restored`);
      onDataImported();
    } catch {
      setNote('That file is not a journal backup');
    }
  };

  return (
    <div className="popcard" role="dialog" aria-label="Stationery settings">
      <h3>Stationery</h3>

      <div className="set-row">
        <span className="metric-label">Accent ink</span>
        <div className="swatches">
          {ACCENTS.map((a) => (
            <button
              key={a.value}
              title={a.name}
              className={'swatch' + (settings.accent === a.value ? ' on' : '')}
              style={{ background: a.value }}
              onClick={() => patch({ accent: a.value })}
            />
          ))}
        </div>
      </div>

      <div className="set-row">
        <span className="metric-label">Paper</span>
        <div className="opt-row">
          {(Object.keys(PAPERS) as PaperId[]).map((id) => (
            <button
              key={id}
              className={'opt' + (settings.paper === id ? ' on' : '')}
              onClick={() => patch({ paper: id })}
            >
              {PAPERS[id].name}
            </button>
          ))}
        </div>
      </div>

      <div className="set-row">
        <span className="metric-label">Handwriting</span>
        <div className="opt-row">
          {(Object.keys(HANDS) as HandId[]).map((id) => (
            <button
              key={id}
              className={'opt' + (settings.hand === id ? ' on' : '')}
              style={{ fontFamily: HANDS[id].family, fontSize: 14 }}
              onClick={() => patch({ hand: id })}
            >
              {HANDS[id].name}
            </button>
          ))}
        </div>
      </div>

      <div className="set-row">
        <span className="metric-label">Week starts on</span>
        <div className="opt-row">
          {(['Sunday', 'Monday'] as const).map((w) => (
            <button
              key={w}
              className={'opt' + (settings.weekStart === w ? ' on' : '')}
              onClick={() => patch({ weekStart: w })}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div className="set-row">
        <span className="metric-label">Spiral binding</span>
        <div className="opt-row">
          <button className={'opt' + (settings.binding ? ' on' : '')} onClick={() => patch({ binding: true })}>Shown</button>
          <button className={'opt' + (!settings.binding ? ' on' : '')} onClick={() => patch({ binding: false })}>Hidden</button>
        </div>
      </div>

      <div className="set-row">
        <span className="metric-label">Sounds</span>
        <div className="opt-row">
          <button className={'opt' + (settings.sound ? ' on' : '')} onClick={() => patch({ sound: true })}>On</button>
          <button className={'opt' + (!settings.sound ? ' on' : '')} onClick={() => patch({ sound: false })}>Muted</button>
        </div>
      </div>

      <div className="set-row">
        <span className="metric-label">Your journal lives only in this browser</span>
        <div className="set-actions">
          <button className="opt" onClick={() => exportBackup()}>Export backup…</button>
          <button className="opt" onClick={() => fileRef.current?.click()}>Import backup…</button>
        </div>
        {note && <div style={{ fontFamily: "'Special Elite', monospace", fontSize: 11, marginTop: 8, color: 'var(--accent)' }}>{note}</div>}
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          style={{ display: 'none' }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleImport(f);
            e.target.value = '';
          }}
        />
      </div>
    </div>
  );
}
