import { Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  getWeeklyYogaStats,
  getWorkoutPlan,
  type KettlebellWeight,
  type WorkoutEquipMode,
  type YogaFlowVariant,
  type YogaLevel,
} from '../data/workoutPlan';
import {
  playCountdownTick,
  playExerciseSwitchCue,
  playGentleGong,
  playRestStartCue,
  playWorkStartCue,
} from '../lib/audio';
import type { StudySession, TimerMode } from '../types/app';
import { WorkoutPosterPanel } from './WorkoutPosterPanel';

interface FocusTimerSuiteProps {
  initialMode: TimerMode;
  allowedModes?: TimerMode[];
  defaultWorkoutEquipMode?: WorkoutEquipMode;
  plankBestSeconds: number;
  hypnagogicNotes: { id: string; problem: string; insight: string; createdAt: string }[];
  sessions?: StudySession[];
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

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const min = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export function FocusTimerSuite({
  initialMode,
  allowedModes,
  defaultWorkoutEquipMode,
  plankBestSeconds,
  hypnagogicNotes,
  sessions = [],
  onCompleteSession,
  onSavePlankBest,
  onSaveHypnagogicNote,
}: FocusTimerSuiteProps) {
  const visibleModes = allowedModes
    ? MODE_LABELS.filter((m) => allowedModes.includes(m.id))
    : MODE_LABELS;
  const resolvedInitialMode: TimerMode =
    allowedModes && !allowedModes.includes(initialMode)
      ? (visibleModes[0]?.id ?? initialMode)
      : initialMode;
  const [mode, setMode] = useState<TimerMode>(resolvedInitialMode);
  const [focusPreset, setFocusPreset] = useState<25 | 50 | 90>(25);
  const [napPreset, setNapPreset] = useState<10 | 20 | 90>(10);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [phase, setPhase] = useState<'work' | 'break'>('work');
  const [statusMessage, setStatusMessage] = useState('');

  // Hypnagogik N1 Eingaben
  const [problem, setProblem] = useState('');
  const [insight, setInsight] = useState('');

  // 10-Min-Fit / 12-Min-Yoga Workout Poster State
  const weeklyYoga = useMemo(() => getWeeklyYogaStats(sessions), [sessions]);
  const [workoutEquipMode, setWorkoutEquipMode] = useState<WorkoutEquipMode>(
    defaultWorkoutEquipMode ?? 'full'
  );
  const [singleKbWeight, setSingleKbWeight] = useState<KettlebellWeight>(16);
  const [yogaLevel, setYogaLevel] = useState<YogaLevel>('flow');
  const [yogaVariantOverride, setYogaVariantOverride] = useState<YogaFlowVariant | null>(null);
  const yogaVariant = yogaVariantOverride ?? weeklyYoga.recommendedVariant;

  const workoutPlan = useMemo(
    () => getWorkoutPlan(workoutEquipMode, singleKbWeight, yogaLevel, yogaVariant),
    [workoutEquipMode, singleKbWeight, yogaLevel, yogaVariant]
  );
  const isYogaMode = workoutEquipMode === 'yoga';
  const totalStations = workoutPlan.stations.length;

  const targetSeconds = (() => {
    if (mode === 'focus') {
      if (phase === 'break') return focusPreset === 25 ? 5 * 60 : focusPreset === 50 ? 10 * 60 : 20 * 60;
      return focusPreset * 60;
    }
    if (mode === 'nap') return napPreset * 60;
    if (mode === 'hypnagogic') return 8 * 60;
    if (mode === 'urge') return 3 * 60;
    if (mode === 'workout') return isYogaMode ? 12 * 60 : 10 * 60;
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
          onCompleteSession(
            mode,
            targetSeconds,
            mode === 'workout' ? workoutPlan.modeLabel : undefined
          );
          setStatusMessage(
            mode === 'hypnagogic'
              ? 'Sanftes Aufwachen! Notiere jetzt sofort deine ersten Bilder oder Ideen unten.'
              : 'Einheit abgeschlossen!'
          );
          return targetSeconds;
        }

        if (mode === 'workout') {
          const stationIdx = Math.min(workoutPlan.stations.length - 1, Math.floor(next / 120));
          const secInBlock = next % 120;
          const switchSec = workoutPlan.stations[stationIdx]?.switchAtSec ?? 35;

          if (secInBlock === 0) {
            playWorkStartCue();
          } else if (secInBlock === switchSec) {
            playExerciseSwitchCue();
          } else if (!isYogaMode && secInBlock === 60) {
            playRestStartCue();
          } else if (
            (!isYogaMode && (secInBlock === 57 || secInBlock === 58 || secInBlock === 59)) ||
            secInBlock === 117 ||
            secInBlock === 118 ||
            secInBlock === 119
          ) {
            playCountdownTick();
          }
        }

        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, phase, targetSeconds, focusPreset, workoutPlan, isYogaMode, onCompleteSession]);

  const switchMode = (nextMode: TimerMode) => {
    setMode(nextMode);
    setRunning(false);
    setElapsed(0);
    setPhase('work');
    setStatusMessage('');
  };

  const currentStationIdx = Math.min(
    totalStations - 1,
    Math.floor(elapsed / 120)
  );
  const workoutSecInBlock = elapsed % 120;
  const workoutIsWork = isYogaMode ? true : workoutSecInBlock < 60;
  const workoutSwitchAt = workoutPlan.stations[currentStationIdx]?.switchAtSec ?? 35;
  const workoutIsSecondEx = workoutIsWork && workoutSecInBlock >= workoutSwitchAt;
  const workoutPhaseRemaining =
    elapsed >= targetSeconds
      ? 0
      : isYogaMode
        ? 60 - (workoutSecInBlock % 60)
        : workoutIsWork
          ? 60 - workoutSecInBlock
          : 120 - workoutSecInBlock;

  const displaySeconds =
    mode === 'plank'
      ? elapsed
      : mode === 'workout'
        ? workoutPhaseRemaining
        : Math.max(0, targetSeconds - elapsed);
  const progressRatio =
    mode === 'workout'
      ? elapsed >= targetSeconds
        ? 1
        : (60 - workoutPhaseRemaining) / 60
      : Math.min(1, elapsed / targetSeconds);
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progressRatio);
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
      {visibleModes.length > 1 && (
        <div className="chip-scroll" role="tablist" aria-label="Timer-Modi">
          {visibleModes.map((m) => (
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
      )}

      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">
              {mode === 'focus' && (phase === 'work' ? 'High-Intensity Focus' : 'Aktive Bewegungspause')}
              {mode === 'nap' && 'Wissenschaftlicher Power-Nap'}
              {mode === 'hypnagogic' && 'Hypnagogik N1-Sitzung'}
              {mode === 'urge' && 'Urge Surfing (Impuls-Welle)'}
              {mode === 'workout' && workoutPlan.title}
              {mode === 'plank' && 'Plank-Protokoll (+5 Sek.)'}
            </h2>
            <p className="small-note">
              {mode === 'focus' && 'Single-Tasking ohne Handy. Danach kurze Bewegung statt Social Media.'}
              {mode === 'nap' && '10 Min. = beste sofortige Wachheit ohne Trägheit (Brooks & Lack 2006).'}
              {mode === 'hypnagogic' && '8 Min. Dämmerphase mit sanftem Offline-Gong (Lacaux et al. 2021).'}
              {mode === 'urge' && '3 Min. Drang beobachten, ohne reflexartig nachzugeben (Marlatt).'}
              {mode === 'workout' &&
                (isYogaMode
                  ? '6 Flow-Stationen à 2 Min. (12 Min.) · Wechselnder Flow A/B in 3 Stufen · 2×/Woche als Ziel.'
                  : '5 Stationen à 2 Min. (60s Arbeit / 60s Pause) · Akustisches Wechsel- & Pausensignal.')}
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
                      ? elapsed >= targetSeconds
                        ? 'Geschafft!'
                        : !running && elapsed === 0
                          ? `Station 1/${totalStations} · Bereit`
                          : isYogaMode
                            ? workoutIsSecondEx
                              ? `Station ${currentStationIdx + 1}/${totalStations} · FLOW B`
                              : `Station ${currentStationIdx + 1}/${totalStations} · FLOW A`
                            : !workoutIsWork
                              ? `Station ${currentStationIdx + 1}/${totalStations} · PAUSE`
                              : workoutIsSecondEx
                                ? currentStationIdx === totalStations - 1
                                  ? `Station ${totalStations}/${totalStations} · ENDSPURT!`
                                  : `Station ${currentStationIdx + 1}/${totalStations} · ÜBUNG B!`
                                : `Station ${currentStationIdx + 1}/${totalStations} · ARBEIT`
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
                if (mode === 'workout' && !running && elapsed === 0) {
                  playWorkStartCue();
                }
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
          <div className="workout-live-cue">
            <span className="mono small-note">
              Restzeit gesamt: {formatClock(Math.max(0, targetSeconds - elapsed))}
            </span>
            <p className="small-note" style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
              {workoutIsWork || elapsed === 0
                ? workoutPlan.stations[currentStationIdx]?.timerCue
                : currentStationIdx < totalStations - 1
                  ? `Durchatmen & wechseln → Gleich folgt: ${workoutPlan.stations[currentStationIdx + 1]?.title}`
                  : 'Letzte Pause – gleich geschafft!'}
            </p>
          </div>
        )}

        {mode === 'workout' && (
          <WorkoutPosterPanel
            mode={workoutEquipMode}
            singleWeight={singleKbWeight}
            yogaLevel={yogaLevel}
            yogaVariant={yogaVariant}
            weeklyYoga={weeklyYoga}
            plan={workoutPlan}
            activeStationIdx={currentStationIdx}
            isTimerActive={running || elapsed > 0}
            onChangeMode={(next) => {
              if ((next === 'yoga') !== isYogaMode) {
                setRunning(false);
                setElapsed(0);
                setStatusMessage('');
              }
              setWorkoutEquipMode(next);
            }}
            onChangeSingleWeight={(w) => setSingleKbWeight(w)}
            onChangeYogaLevel={(lvl) => setYogaLevel(lvl)}
            onChangeYogaVariant={(variant) => setYogaVariantOverride(variant)}
            onLogExternalYoga={() => {
              onCompleteSession('workout', 12 * 60, 'Yoga: Externes Training abgehakt');
              setStatusMessage('Externes Yoga (12+ Min.) für diese Woche abgehakt!');
            }}
            onJumpToStation={(idx) => {
              setElapsed(idx * 120);
              setStatusMessage('');
            }}
          />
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
