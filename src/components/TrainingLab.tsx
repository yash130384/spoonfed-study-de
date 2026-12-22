import { Check, ChevronDown, ChevronUp, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { playGentleGong } from '../lib/audio';
import { buildSchedule, formatClock, locateSegment, totalSeconds } from '../lib/fitness';
import { formatDateIso } from '../lib/sm2';
import { DAILY_BOOSTS, GEARS, GEAR_MAP, STATION_MAP, TRAINING_STATIONS } from '../data/training';
import type { FitState, TrainingGear, WorkoutLogEntry } from '../types/app';

interface TrainingLabProps {
  fit: FitState;
  onChange: (patch: Partial<FitState>) => void;
  onLogWorkout: (entry: Omit<WorkoutLogEntry, 'id'>) => void;
}

export function TrainingLab({ fit, onChange, onLogWorkout }: TrainingLabProps) {
  const gearInfo = GEAR_MAP[fit.gear];
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [message, setMessage] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const [checked, setChecked] = useState<string[]>([]);
  const elapsedRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const segments = useMemo(
    () => buildSchedule(fit.gear, fit.selectedStations, fit.workSeconds, fit.restSeconds),
    [fit.gear, fit.selectedStations, fit.workSeconds, fit.restSeconds]
  );
  const total = totalSeconds(segments);
  const located = locateSegment(segments, elapsed);
  const current = located ? segments[located.index] : null;
  const nextWork = located ? segments.slice(located.index + 1).find((s) => s.kind === 'work') : undefined;

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    },
    []
  );

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRunning(false);
  };

  const finish = (seconds: number) => {
    stopTimer();
    playGentleGong();
    onLogWorkout({
      date: formatDateIso(),
      gear: fit.gear,
      power: fit.power && fit.gear === 3,
      stationIds: fit.selectedStations,
      seconds,
    });
    setMessage('Workout geschafft und im Trainingslog gespeichert. Stark!');
  };

  const tick = () => {
    const prev = elapsedRef.current;
    const next = prev + 1;
    elapsedRef.current = next;
    setElapsed(next);
    if (next >= total) {
      finish(total);
      return;
    }
    const a = locateSegment(segments, prev);
    const b = locateSegment(segments, next);
    if (a && b && a.index !== b.index) playGentleGong();
  };

  const toggleRun = () => {
    if (running) {
      stopTimer();
      return;
    }
    if (total === 0) return;
    if (elapsedRef.current >= total) {
      elapsedRef.current = 0;
      setElapsed(0);
    }
    setMessage('');
    setRunning(true);
    timerRef.current = window.setInterval(tick, 1000);
  };

  const reset = () => {
    stopTimer();
    elapsedRef.current = 0;
    setElapsed(0);
    setMessage('');
  };

  const skip = () => {
    if (!located) return;
    let acc = 0;
    for (let i = 0; i <= located.index; i++) acc += segments[i].seconds;
    if (acc >= total) {
      finish(total);
      return;
    }
    elapsedRef.current = acc;
    setElapsed(acc);
    playGentleGong();
  };

  const selectGear = (gear: TrainingGear) => {
    reset();
    setChecked([]);
    const g = GEAR_MAP[gear];
    onChange({ gear, workSeconds: g.timed ? g.defaultWork : fit.workSeconds, restSeconds: g.timed ? g.defaultRest : fit.restSeconds });
  };

  const toggleStation = (id: string) => {
    reset();
    const has = fit.selectedStations.includes(id);
    const next = has ? fit.selectedStations.filter((s) => s !== id) : [...fit.selectedStations, id];
    if (next.length === 0) return; // mind. 1 Station
    onChange({ selectedStations: TRAINING_STATIONS.map((s) => s.id).filter((s) => next.includes(s)) });
  };

  const finishGear1 = () => {
    onLogWorkout({
      date: formatDateIso(),
      gear: 1,
      power: false,
      stationIds: fit.selectedStations,
      seconds: 60,
    });
    setChecked([]);
    setMessage('Gang 1 geschafft – die Serie lebt! Auch ein schlechter Tag zählt.');
  };

  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, elapsed / total) : 0;
  const today = formatDateIso();
  const doneToday = fit.workoutLog.filter((w) => w.date === today).length;
  const last7 = fit.workoutLog.filter((w) => {
    const diff = (new Date(today).getTime() - new Date(w.date).getTime()) / 86400000;
    return diff >= 0 && diff < 7;
  }).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Gang wählen</h2>
            <p className="small-note">Entscheide vor jedem Training, wie intensiv es heute sein soll.</p>
          </div>
        </div>
        <div className="segmented" role="tablist" aria-label="Trainingsgang">
          {GEARS.map((g) => (
            <button
              key={g.gear}
              type="button"
              role="tab"
              aria-selected={fit.gear === g.gear}
              className={fit.gear === g.gear ? 'active' : ''}
              onClick={() => selectGear(g.gear)}
            >
              Gang {g.gear}
            </button>
          ))}
        </div>
        <p style={{ fontWeight: 600, marginTop: 10 }}>{gearInfo.name}</p>
        <p className="small-note">{gearInfo.tagline}</p>
        <p style={{ fontSize: '0.88rem', marginTop: 6 }}>{gearInfo.description}</p>

        {fit.gear === 3 && (
          <div className="segmented cols-2" style={{ marginTop: 10 }} role="tablist" aria-label="Modus">
            <button type="button" role="tab" aria-selected={!fit.power} className={!fit.power ? 'active' : ''} onClick={() => onChange({ power: false })}>
              Normal (Kraft)
            </button>
            <button type="button" role="tab" aria-selected={fit.power} className={fit.power ? 'active' : ''} onClick={() => onChange({ power: true })}>
              Power (explosiv)
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Stationen auswählen</h2>
            <p className="small-note">
              {fit.selectedStations.length} von 5 aktiv · tippe auf den Pfeil für Ablauf und Varianten.
            </p>
          </div>
        </div>
        <div className="check-list">
          {TRAINING_STATIONS.map((st, idx) => {
            const on = fit.selectedStations.includes(st.id);
            const expanded = open === st.id;
            return (
              <div key={st.id} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="check-row"
                    role="checkbox"
                    aria-checked={on}
                    aria-label={`Station ${idx + 1}: ${st.nickname}`}
                    onClick={() => toggleStation(st.id)}
                  >
                    <span className={`check-box ${on ? 'checked' : ''}`}>{on && <Check size={14} />}</span>
                    <span className="check-content">
                      <span className="check-title">
                        {idx + 1}. {st.nickname}
                      </span>
                      <span className="small-note" style={{ display: 'block' }}>
                        {st.name}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={expanded ? 'Details schließen' : 'Details öffnen'}
                    onClick={() => setOpen(expanded ? null : st.id)}
                  >
                    {expanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                </div>
                {expanded && (
                  <div className="citation-item" style={{ fontSize: '0.86rem' }}>
                    <span className="citation-head">Ablauf (fließend)</span>
                    <ol style={{ paddingLeft: 18, margin: '4px 0 8px' }}>
                      {st.flow.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ol>
                    <p><strong>Trainiert:</strong> {st.muscles}</p>
                    <p><strong>Equipment:</strong> {st.equipment}</p>
                    <p><strong>Leichter:</strong> {st.easier}</p>
                    <p><strong>Schwerer (Gang 4):</strong> {st.harder}</p>
                    <p><strong>Power (Gang 3):</strong> {st.power}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {gearInfo.timed ? (
        <section className="card">
          <div className="card-header">
            <div className="card-header-left">
              <h2 className="section-title">Workout-Timer</h2>
              <p className="small-note">
                {segments.length > 0
                  ? `${fit.selectedStations.length} Stationen · ${formatClock(total)} gesamt${fit.gear === 3 && fit.power ? ' · Power-Modus' : ''}`
                  : 'Wähle mindestens eine Station.'}
              </p>
            </div>
          </div>

          <div className="field-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="field">
              <label htmlFor="work-sec">Arbeit: {fit.workSeconds} s</label>
              <input
                id="work-sec"
                type="range"
                min={10}
                max={120}
                step={5}
                value={fit.workSeconds}
                onChange={(e) => {
                  reset();
                  onChange({ workSeconds: Number(e.target.value) });
                }}
              />
            </div>
            <div className="field">
              <label htmlFor="rest-sec">Pause: {fit.restSeconds} s</label>
              <input
                id="rest-sec"
                type="range"
                min={0}
                max={120}
                step={5}
                value={fit.restSeconds}
                onChange={(e) => {
                  reset();
                  onChange({ restSeconds: Number(e.target.value) });
                }}
              />
            </div>
          </div>

          <div className="timer-stage">
            <div className="timer-ring-wrap">
              <svg className="timer-ring-svg" viewBox="0 0 216 216" aria-hidden="true">
                <circle className="timer-ring-bg" cx="108" cy="108" r={radius} />
                <circle
                  className={`timer-ring-fg ${current?.kind === 'rest' ? 'warm' : ''}`}
                  cx="108"
                  cy="108"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - ratio)}
                />
              </svg>
              <div className="timer-center">
                <div className="timer-digits" aria-live="polite">
                  {formatClock(located ? located.remaining : total > 0 && elapsed >= total ? 0 : segments[0]?.seconds ?? 0)}
                </div>
                <div className="timer-phase">
                  {current
                    ? current.kind === 'work'
                      ? STATION_MAP[current.stationId].nickname
                      : 'Pause'
                    : elapsed >= total && total > 0
                      ? 'Fertig'
                      : 'Bereit'}
                </div>
              </div>
            </div>
            <div className="timer-controls">
              <button type="button" className="btn btn-primary" onClick={toggleRun} disabled={total === 0}>
                {running ? <Pause size={17} /> : <Play size={17} />}
                {running ? 'Pause' : elapsed > 0 && elapsed < total ? 'Weiter' : 'Starten'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={skip} aria-label="Nächstes Segment" disabled={!located}>
                <SkipForward size={17} />
              </button>
              <button type="button" className="btn btn-secondary" onClick={reset} aria-label="Zurücksetzen">
                <RotateCcw size={17} />
              </button>
            </div>
            {current && (
              <p className="small-note" style={{ textAlign: 'center' }}>
                {current.kind === 'work'
                  ? STATION_MAP[current.stationId].flow.join(' → ')
                  : nextWork
                    ? `Als Nächstes: ${STATION_MAP[nextWork.stationId].nickname}`
                    : ''}
              </p>
            )}
            {message && (
              <div className="banner" style={{ width: '100%', justifyContent: 'center', textAlign: 'center' }}>
                {message}
              </div>
            )}
          </div>
        </section>
      ) : (
        <section className="card">
          <div className="card-header">
            <div className="card-header-left">
              <h2 className="section-title">Gang 1: 1 Wiederholung je Station</h2>
              <p className="small-note">Hake ab – in unter einer Minute erledigt.</p>
            </div>
          </div>
          <div className="check-list">
            {fit.selectedStations.map((id) => {
              const done = checked.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  className="check-row"
                  role="checkbox"
                  aria-checked={done}
                  onClick={() => setChecked(done ? checked.filter((c) => c !== id) : [...checked, id])}
                >
                  <span className={`check-box ${done ? 'checked' : ''}`}>{done && <Check size={14} />}</span>
                  <span className="check-content">
                    <span className={`check-title ${done ? 'done' : ''}`}>{STATION_MAP[id].nickname}</span>
                    <span className="small-note" style={{ display: 'block' }}>{STATION_MAP[id].flow[0]}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full"
            style={{ marginTop: 10 }}
            disabled={checked.length < fit.selectedStations.length}
            onClick={finishGear1}
          >
            Gang 1 abschließen
          </button>
          {message && (
            <div className="banner" style={{ marginTop: 10, justifyContent: 'center', textAlign: 'center' }}>
              {message}
            </div>
          )}
        </section>
      )}

      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Trainingslog</h2>
            <p className="small-note">
              Heute: {doneToday} · Letzte 7 Tage: {last7} Einheiten (WHO: 2× Krafttraining/Woche)
            </p>
          </div>
        </div>
        {fit.workoutLog.length === 0 ? (
          <p className="small-note">Noch keine Einheit. Starte oben deinen ersten Durchgang.</p>
        ) : (
          <div className="check-list">
            {fit.workoutLog.slice(0, 5).map((w) => (
              <div key={w.id} className="station-row">
                <span>
                  {new Date(w.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })} · Gang {w.gear}
                  {w.power ? ' Power' : ''} · {w.stationIds.length} Stationen
                </span>
                <span className="mono small-note">{formatClock(w.seconds)}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Unsichtbares Workout im Alltag</h2>
            <p className="small-note">Bewegung ohne Extra-Zeit.</p>
          </div>
        </div>
        <div className="check-list">
          {DAILY_BOOSTS.map((b) => (
            <div key={b.title} className="citation-item">
              <span className="citation-head">{b.title}</span>
              <p style={{ fontSize: '0.86rem' }}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
