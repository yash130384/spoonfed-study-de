import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { playGentleGong } from '../lib/audio';
import type { TimerMode } from '../types/app';

interface FocusTimerSuiteProps {
  initialMode: TimerMode;
  plankBestSeconds: number;
  hypnagogicNotes: { id: string; problem: string; insight: string; createdAt: string }[];
  onCompleteSession: (mode: TimerMode, durationSeconds: number, note?: string) => void;
  onSavePlankBest: (seconds: number) => void;
  onSaveHypnagogicNote: (problem: string, insight: string) => void;
}

const MODE_LABELS: { id: TimerMode; label: string }[] = [
  { id: 'focus', label: 'Fokus' },
  { id: 'nap', label: 'Power-Nap' },
  { id: 'hypnagogic', label: 'N1-Idee' },
  { id: 'urge', label: 'Urge Surf' },
  { id: 'workout', label: '10-Min-Fit' },
  { id: 'plank', label: 'Plank' },
];

const WORKOUT_STATIONS = [
  { name: 'Jungle Monkey: Klimmzug · Dead Hang · Knieheben', hint: 'Rücken, Bizeps, Griffkraft', seconds: 120 },
  { name: 'Thick Thighs Matter: Split Squat · Mountain Climbers', hint: 'Beine & Cardio', seconds: 120 },
  { name: 'The Dive: Pike-Liegestütz · Seitstütz mit Seestern', hint: 'Schultern & seitlicher Rumpf', seconds: 120 },
  { name: 'The Backpack: Horizontales Rudern · Hamstring Curls', hint: 'Mittlerer Rücken & Beinbeuger', seconds: 120 },
  { name: 'Burpees', hint: 'Ganzkörper & Herz-Kreislauf', seconds: 120 },
];

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const min = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export function FocusTimerSuite({
  initialMode,
  plankBestSeconds,
  hypnagogicNotes,
  onCompleteSession,
  onSavePlankBest,
  onSaveHypnagogicNote,
}: FocusTimerSuiteProps) {
  const [mode, setMode] = useState<TimerMode>(initialMode);
  const [focusPreset, setFocusPreset] = useState<25 | 50 | 90>(25);
  const [napPreset, setNapPreset] = useState<10 | 20 | 90>(10);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [phase, setPhase] = useState<'work' | 'break'>('work');
  const [statusMessage, setStatusMessage] = useState('');

  // Hypnagogik N1 Eingaben
  const [problem, setProblem] = useState('');
  const [insight, setInsight] = useState('');

  const targetSeconds = (() => {
    if (mode === 'focus') {
      if (phase === 'break') return focusPreset === 25 ? 5 * 60 : focusPreset === 50 ? 10 * 60 : 20 * 60;
      return focusPreset * 60;
    }
    if (mode === 'nap') return napPreset * 60;
    if (mode === 'hypnagogic') return 8 * 60;
    if (mode === 'urge') return 3 * 60;
    if (mode === 'workout') return 10 * 60;
    return Math.max(60, plankBestSeconds + 5);
  })();

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        if (mode !== 'plank' && next >= targetSeconds) {
          setRunning(false);
          playGentleGong();
          if (mode === 'focus' && phase === 'work') {
            onCompleteSession('focus', targetSeconds, `${focusPreset}-Min-Block abgeschlossen`);
            setStatusMessage('Fokusblock geschafft! Starte jetzt eine aktive Bewegungspause.');
            setPhase('break');
            return 0;
          }
          if (mode === 'focus' && phase === 'break') {
            setStatusMessage('Pause vorbei – bereit für den nächsten Block.');
            setPhase('work');
            return 0;
          }
          onCompleteSession(mode, targetSeconds);
          setStatusMessage(
            mode === 'hypnagogic'
              ? 'Sanftes Aufwachen! Notiere jetzt sofort deine ersten Bilder oder Ideen unten.'
              : 'Einheit abgeschlossen!'
          );
          return targetSeconds;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, phase, targetSeconds, focusPreset, onCompleteSession]);

  const switchMode = (nextMode: TimerMode) => {
    setMode(nextMode);
    setRunning(false);
    setElapsed(0);
    setPhase('work');
    setStatusMessage('');
  };

  const displaySeconds = mode === 'plank' ? elapsed : Math.max(0, targetSeconds - elapsed);
  const progressRatio = mode === 'plank' ? Math.min(1, elapsed / targetSeconds) : Math.min(1, elapsed / targetSeconds);
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progressRatio);

  const currentStationIdx = Math.min(WORKOUT_STATIONS.length - 1, Math.floor(elapsed / 120));
  const halfPlankTarget = Math.max(15, Math.round(targetSeconds / 2));

  const savePlank = () => {
    if (elapsed <= 0) return;
    setRunning(false);
    onSavePlankBest(elapsed);
    onCompleteSession('plank', elapsed, `Plank: ${elapsed} Sek.`);
    setStatusMessage(
      elapsed > plankBestSeconds
        ? `Neuer Bestwert: ${elapsed} Sek.! Nächstes Ziel: ${elapsed + 5} Sek.`
        : `${elapsed} Sek. gespeichert.`
    );
  };

  const handleSaveInsight = () => {
    if (!insight.trim()) return;
    onSaveHypnagogicNote(problem.trim() || 'Freie Kreativ-Sitzung', insight.trim());
    setInsight('');
    setStatusMessage('N1-Idee in deinem Notizbuch gesichert.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="chip-scroll" role="tablist" aria-label="Timer-Modi">
        {MODE_LABELS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            className={`chip ${mode === m.id ? 'active' : ''}`}
            onClick={() => switchMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">
              {mode === 'focus' && (phase === 'work' ? 'High-Intensity Focus' : 'Aktive Bewegungspause')}
              {mode === 'nap' && 'Wissenschaftlicher Power-Nap'}
              {mode === 'hypnagogic' && 'Hypnagogik N1-Sitzung'}
              {mode === 'urge' && 'Urge Surfing (Impuls-Welle)'}
              {mode === 'workout' && '10-Min-Pareto-Workout'}
              {mode === 'plank' && 'Plank-Protokoll (+5 Sek.)'}
            </h2>
            <p className="small-note">
              {mode === 'focus' && 'Single-Tasking ohne Handy. Danach kurze Bewegung statt Social Media.'}
              {mode === 'nap' && '10 Min. = beste sofortige Wachheit ohne Trägheit (Brooks & Lack 2006).'}
              {mode === 'hypnagogic' && '8 Min. Dämmerphase mit sanftem Offline-Gong (Lacaux et al. 2021).'}
              {mode === 'urge' && '3 Min. Drang beobachten, ohne reflexartig nachzugeben (Marlatt).'}
              {mode === 'workout' && '5 Stationen à 2 Min. · Alle ~2 Wochen sanft steigern.'}
              {mode === 'plank' &&
                (plankBestSeconds > 0
                  ? `Bester Wert: ${plankBestSeconds} Sek. · Ziel heute: ${plankBestSeconds + 5} Sek.`
                  : '1. Hälfte „Naked Plank“ (ruhig atmen), 2. Hälfte optional mit Ablenkung.')}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Gong testen"
            title="Gong testen"
            onClick={() => playGentleGong()}
          >
            <Volume2 size={17} />
          </button>
        </div>

        {mode === 'focus' && phase === 'work' && (
          <div className="segmented cols-3">
            {([25, 50, 90] as const).map((p) => (
              <button
                key={p}
                type="button"
                className={focusPreset === p ? 'active' : ''}
                onClick={() => {
                  setFocusPreset(p);
                  setRunning(false);
                  setElapsed(0);
                }}
              >
                {p} / {p === 25 ? 5 : p === 50 ? 10 : 20}
              </button>
            ))}
          </div>
        )}

        {mode === 'nap' && (
          <>
            <div className="segmented cols-3">
              {([10, 20, 90] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  className={napPreset === p ? 'active' : ''}
                  onClick={() => {
                    setNapPreset(p);
                    setRunning(false);
                    setElapsed(0);
                  }}
                >
                  {p} Min.
                </button>
              ))}
            </div>
            <p className="small-note" style={{ color: 'var(--accent-secondary-ink)' }}>
              Hinweis: Bewusst keine 30-Min-Option – dort droht Tiefschlaf-Benommenheit (Sleep Inertia,
              5–35 Min. nach dem Aufwachen).
            </p>
          </>
        )}

        {mode === 'hypnagogic' && (
          <div className="field">
            <label htmlFor="hypno-problem">Welches Problem möchtest du vorab ins Denken geben?</label>
            <input
              id="hypno-problem"
              className="input"
              placeholder="z. B. Wie strukturiere ich mein nächstes Projekt?"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
          </div>
        )}

        <div className="timer-stage">
          <div className="timer-ring-wrap">
            <svg className="timer-ring-svg" viewBox="0 0 216 216" aria-hidden="true">
              <circle className="timer-ring-bg" cx="108" cy="108" r={radius} />
              <circle
                className={`timer-ring-fg ${mode === 'urge' || mode === 'plank' ? 'warm' : ''}`}
                cx="108"
                cy="108"
                r={radius}
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
              />
            </svg>
            <div className="timer-center">
              <div className="timer-digits" aria-live="polite">
                {formatClock(displaySeconds)}
              </div>
              <div className="timer-phase">
                {mode === 'plank'
                  ? elapsed < halfPlankTarget
                    ? 'Naked Plank (ruhig spüren)'
                    : '2. Hälfte (Fokus / Musik)'
                  : mode === 'urge'
                    ? elapsed % 10 < 4
                      ? 'Einatmen (4 Sek.)'
                      : 'Ausatmen (6 Sek.)'
                    : mode === 'workout'
                      ? `Station ${currentStationIdx + 1}/5`
                      : phase === 'break'
                        ? 'Pause'
                        : running
                          ? 'Läuft…'
                          : 'Bereit'}
              </div>
            </div>
          </div>

          <div className="timer-controls">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setStatusMessage('');
                setRunning((prev) => !prev);
              }}
            >
              {running ? <Pause size={17} /> : <Play size={17} />}
              {running ? 'Pause' : elapsed > 0 ? 'Weiter' : 'Starten'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setRunning(false);
                setElapsed(0);
                setStatusMessage('');
              }}
              aria-label="Zurücksetzen"
            >
              <RotateCcw size={17} />
            </button>
            {mode === 'plank' && elapsed > 0 && (
              <button type="button" className="btn btn-warm btn-sm" onClick={savePlank}>
                Speichern
              </button>
            )}
          </div>

          {statusMessage && (
            <div className="banner" style={{ width: '100%', justifyContent: 'center', textAlign: 'center' }}>
              {statusMessage}
            </div>
          )}
        </div>

        {mode === 'workout' && (
          <div className="station-grid">
            {WORKOUT_STATIONS.map((st, idx) => (
              <div key={st.name} className={`station-row ${idx === currentStationIdx && elapsed > 0 ? 'active' : ''}`}>
                <div>
                  <div style={{ fontWeight: 600 }}>
                    {idx + 1}. {st.name}
                  </div>
                  <div className="small-note">{st.hint}</div>
                </div>
                <span className="mono small-note">2:00</span>
              </div>
            ))}
            <p className="small-note">
              Hinweis: 10 Min./Tag sind ein starker Einstieg; die WHO empfiehlt insgesamt 150–300 Min. moderate
              bzw. 75–150 Min. intensive Bewegung + 2× Krafttraining pro Woche.
            </p>
          </div>
        )}

        {mode === 'hypnagogic' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="field">
              <label htmlFor="hypno-insight">Eingebung direkt nach dem Gong festhalten</label>
              <textarea
                id="hypno-insight"
                className="textarea"
                placeholder="Auch kurze Bilder oder Bruchstücke sofort notieren…"
                value={insight}
                onChange={(e) => setInsight(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn-outline btn-full" onClick={handleSaveInsight}>
              Idee sichern
            </button>
            {hypnagogicNotes.length > 0 && (
              <div className="check-list">
                {hypnagogicNotes.slice(0, 3).map((n) => (
                  <div key={n.id} className="citation-item">
                    <span className="citation-head">{n.problem}</span>
                    <p style={{ fontSize: '0.86rem' }}>{n.insight}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
