import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  generateMarkLaurenWorkout,
  MARK_LAUREN_DOCTRINE,
  MARK_LAUREN_FOCUSES,
  MARK_LAUREN_LEVELS,
  MARK_LAUREN_METHODS,
  PATTERN_LABELS,
} from '../data/markLauren';
import { playGentleGong } from '../lib/audio';
import { formatClock } from '../lib/fitness';
import { formatDateIso } from '../lib/sm2';
import type {
  MarkLaurenFocus,
  MarkLaurenLevel,
  MarkLaurenLogEntry,
  MarkLaurenMethod,
} from '../types/app';

interface MarkLaurenLabProps {
  logs: MarkLaurenLogEntry[];
  onLogWorkout: (entry: Omit<MarkLaurenLogEntry, 'id'>) => void;
}

const FOCUS_LABEL_MAP: Record<MarkLaurenFocus, string> = Object.fromEntries(
  MARK_LAUREN_FOCUSES.map((f) => [f.id, f.label])
) as Record<MarkLaurenFocus, string>;

const METHOD_LABEL_MAP: Record<MarkLaurenMethod, string> = Object.fromEntries(
  MARK_LAUREN_METHODS.map((m) => [m.id, m.shortLabel])
) as Record<MarkLaurenMethod, string>;

const LEVEL_LABEL_MAP: Record<MarkLaurenLevel, string> = Object.fromEntries(
  MARK_LAUREN_LEVELS.map((l) => [l.id, l.label])
) as Record<MarkLaurenLevel, string>;

export function MarkLaurenLab({ logs, onLogWorkout }: MarkLaurenLabProps) {
  const [focus, setFocus] = useState<MarkLaurenFocus>('ganzkoerper');
  const [method, setMethod] = useState<MarkLaurenMethod>('leiter');
  const [level, setLevel] = useState<MarkLaurenLevel>('standard');

  const [expandedExerciseId, setExpandedExerciseId] = useState<string | null>(null);
  const [doctrineOpen, setDoctrineOpen] = useState(false);

  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [feedback, setFeedback] = useState('');

  const gongFiredRef = useRef(false);

  const workout = useMemo(
    () => generateMarkLaurenWorkout(focus, method, level),
    [focus, method, level]
  );

  const targetSeconds = workout.targetMinutes * 60;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        if (!gongFiredRef.current && next >= targetSeconds) {
          gongFiredRef.current = true;
          playGentleGong();
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, targetSeconds]);

  const resetTimerAndState = () => {
    setRunning(false);
    setElapsed(0);
    setRounds(0);
    gongFiredRef.current = false;
  };

  const handleSelectFocus = (next: MarkLaurenFocus) => {
    setFocus(next);
    setExpandedExerciseId(null);
    setFeedback('');
  };

  const handleSelectMethod = (next: MarkLaurenMethod) => {
    setMethod(next);
    setExpandedExerciseId(null);
    setFeedback('');
  };

  const handleSelectLevel = (next: MarkLaurenLevel) => {
    setLevel(next);
    setExpandedExerciseId(null);
    setFeedback('');
  };

  const handleCompleteWorkout = () => {
    const durationSeconds = Math.max(1, elapsed);
    const completedRounds = Math.max(1, rounds);
    setRunning(false);
    playGentleGong();
    onLogWorkout({
      date: formatDateIso(),
      focus,
      method,
      level,
      durationSeconds,
      completedRounds,
    });
    setFeedback(
      `Gespeichert: ${workout.focusLabel} · ${workout.methodLabel} (${completedRounds} ${
        completedRounds === 1 ? 'Runde' : 'Runden'
      }, ${formatClock(durationSeconds)}).`
    );
    resetTimerAndState();
  };

  const currentFocusMeta = MARK_LAUREN_FOCUSES.find((f) => f.id === focus);
  const currentLevelMeta = MARK_LAUREN_LEVELS.find((l) => l.id === level);
  const recentLogs = logs.slice(0, 5);
  const reachedTarget = elapsed >= targetSeconds;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Konfigurator */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <span className="pillar-badge pillar-koerper">
              <Dumbbell size={13} aria-hidden="true" />
              Fit ohne Geräte
            </span>
            <h2 className="section-title">Workout-Generator</h2>
            <p className="small-note">
              Kein Fitnessstudio, nur Eigengewicht, Hebelwinkel und optional Stuhl, Tisch oder Handtuch.
            </p>
          </div>
        </div>

        <div className="field">
          <label>Fokus</label>
          <div className="segmented" role="tablist" aria-label="Trainingsfokus">
            {MARK_LAUREN_FOCUSES.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={focus === opt.id}
                className={focus === opt.id ? 'active' : ''}
                onClick={() => handleSelectFocus(opt.id)}
              >
                {opt.shortLabel}
              </button>
            ))}
          </div>
          {currentFocusMeta && <p className="small-note">{currentFocusMeta.description}</p>}
        </div>

        <div className="field">
          <label>Methode</label>
          <div className="segmented" role="tablist" aria-label="Trainingsmethode">
            {MARK_LAUREN_METHODS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={method === opt.id}
                className={method === opt.id ? 'active' : ''}
                onClick={() => handleSelectMethod(opt.id)}
              >
                {opt.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Stufe</label>
          <div className="segmented cols-3" role="tablist" aria-label="Schwierigkeitsstufe">
            {MARK_LAUREN_LEVELS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={level === opt.id}
                className={level === opt.id ? 'active' : ''}
                onClick={() => handleSelectLevel(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {currentLevelMeta && <p className="small-note">{currentLevelMeta.description}</p>}
        </div>
      </section>

      {/* Generiertes Workout */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">{workout.title}</h2>
            <p className="small-note">{workout.summary}</p>
          </div>
          <span className="tag-mini mono">~{workout.targetMinutes} Min.</span>
        </div>

        <div className="banner">
          <div className="banner-text">
            <strong>{workout.workRestHint}</strong>
            <span className="small-note" style={{ color: 'inherit' }}>
              Ziel: {workout.targetRounds} Runden · saubere 2–3-s-Absenkung ohne Schwung
            </span>
          </div>
        </div>

        <div className="check-list">
          {workout.exercises.map((ex, idx) => {
            const expanded = expandedExerciseId === ex.id;
            return (
              <div key={ex.id} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div className="citation-item" style={{ gap: 8 }}>
                  <div className="row-between" style={{ alignItems: 'flex-start' }}>
                    <div style={{ minWidth: 0 }}>
                      <div className="row-wrap" style={{ gap: 6, marginBottom: 4 }}>
                        <span className="tag-mini mono">
                          {idx + 1}. {PATTERN_LABELS[ex.pattern]}
                        </span>
                        <span className="tag-mini">{ex.equipment}</span>
                      </div>
                      <h3 className="card-title">{ex.name}</h3>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-expanded={expanded}
                      aria-label={
                        expanded
                          ? `Hebelanpassung für ${ex.name} schließen`
                          : `Hebelanpassung für ${ex.name} öffnen`
                      }
                      onClick={() => setExpandedExerciseId(expanded ? null : ex.id)}
                    >
                      {expanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                    </button>
                  </div>

                  <p className="small-note" style={{ color: 'var(--text-secondary)' }}>
                    <strong>Cue:</strong> {ex.cue}
                  </p>

                  {expanded && (
                    <div
                      className="contrast-grid"
                      style={{ paddingTop: 4, borderTop: '1px solid var(--border-subtle)' }}
                    >
                      <div className="contrast-block claim">
                        <span className="contrast-label">Leichter (kürzerer Hebel)</span>
                        {ex.easier}
                      </div>
                      <div className="contrast-block reality">
                        <span className="contrast-label">Schwerer (längerer Hebel)</span>
                        {ex.harder}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Timer & Runden-Zähler */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Session-Timer & Runden</h2>
            <p className="small-note">
              Zählt deine Trainingszeit mit und erinnert per Gong bei {workout.targetMinutes} Min.
            </p>
          </div>
          {reachedTarget && <span className="verdict-badge verdict-bestaetigt">Zielzeit erreicht</span>}
        </div>

        <div className="stat-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className="stat-tile">
            <span className="stat-value mono">{formatClock(elapsed)}</span>
            <span className="stat-label">Verstrichene Zeit</span>
          </div>
          <div className="stat-tile">
            <span className="stat-value mono">
              {rounds} / {workout.targetRounds}
            </span>
            <span className="stat-label">Abgeschlossene Runden</span>
          </div>
        </div>

        <div className="row-between" style={{ gap: 8 }}>
          <div className="timer-controls">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setFeedback('');
                setRunning((prev) => !prev);
              }}
            >
              {running ? <Pause size={17} /> : <Play size={17} />}
              {running ? 'Pause' : elapsed > 0 ? 'Weiter' : 'Timer starten'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              aria-label="Timer und Runden zurücksetzen"
              onClick={() => {
                resetTimerAndState();
                setFeedback('');
              }}
            >
              <RotateCcw size={17} />
            </button>
          </div>

          <div className="inline-form" role="group" aria-label="Rundenzähler">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              aria-label="Eine Runde abziehen"
              disabled={rounds <= 0}
              onClick={() => setRounds((r) => Math.max(0, r - 1))}
            >
              <Minus size={15} />
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setRounds((r) => r + 1)}
            >
              <Plus size={15} />1 Runde
            </button>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-warm btn-full"
          onClick={handleCompleteWorkout}
        >
          <CheckCircle2 size={17} />
          Workout abschließen &amp; loggen
        </button>

        {feedback && (
          <div className="banner" role="status">
            <span>{feedback}</span>
          </div>
        )}
      </section>

      {/* Collapsible Doktrin */}
      <section className="card muted-surface">
        <button
          type="button"
          className="row-between"
          style={{ width: '100%', textAlign: 'left' }}
          aria-expanded={doctrineOpen}
          onClick={() => setDoctrineOpen((prev) => !prev)}
        >
          <div>
            <h2 className="section-title" style={{ fontSize: '1rem' }}>
              Mark-Lauren-Doktrin: Warum es ohne Geräte wirkt
            </h2>
            <p className="small-note">Hebelarme, Stabilität, Tempo &amp; 4 Grundbewegungsmuster</p>
          </div>
          {doctrineOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {doctrineOpen && (
          <div className="check-list" style={{ marginTop: 4 }}>
            {MARK_LAUREN_DOCTRINE.map((item) => (
              <div key={item.id} className="citation-item">
                <span className="citation-head">{item.principle}</span>
                <span className="citation-title">{item.title}</span>
                <p className="citation-finding">{item.detail}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Letzte Workouts */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Letzte Mark-Lauren-Einheiten</h2>
            <p className="small-note">
              {logs.length === 0
                ? 'Noch keine Einheit geloggt.'
                : `${logs.length} ${logs.length === 1 ? 'Einheit' : 'Einheiten'} insgesamt`}
            </p>
          </div>
        </div>

        {recentLogs.length > 0 && (
          <div className="check-list">
            {recentLogs.map((entry) => (
              <div key={entry.id} className="citation-item">
                <div className="row-between">
                  <strong style={{ fontSize: '0.88rem' }}>
                    {FOCUS_LABEL_MAP[entry.focus]} · {METHOD_LABEL_MAP[entry.method]}
                  </strong>
                  <span className="tag-mini mono">{entry.date}</span>
                </div>
                <span className="small-note mono">
                  {LEVEL_LABEL_MAP[entry.level]} · {entry.completedRounds}{' '}
                  {entry.completedRounds === 1 ? 'Runde' : 'Runden'} ·{' '}
                  {formatClock(entry.durationSeconds)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
