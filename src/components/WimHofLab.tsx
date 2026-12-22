import {
  AlertTriangle,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  Snowflake,
  Wind,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  COLD_PROGRESSION_PLAN,
  WIM_HOF_COLD_PRESETS,
  WIM_HOF_DEFAULT_BREATHS,
  WIM_HOF_DEFAULT_ROUNDS,
  WIM_HOF_EVIDENCE,
  WIM_HOF_RECOVERY_SECONDS,
  WIM_HOF_SAFETY_RULES,
  WIM_HOF_STEPS,
} from '../data/wimHof';
import { playGentleGong } from '../lib/audio';
import { formatDateIso } from '../lib/sm2';
import type { WimHofSessionEntry } from '../types/app';

interface WimHofLabProps {
  logs: WimHofSessionEntry[];
  onLogSession: (entry: Omit<WimHofSessionEntry, 'id'>) => void;
}

type BreathingPhase =
  | 'ready'
  | 'breathing'
  | 'retention'
  | 'recovery'
  | 'round-done'
  | 'finished';

const INHALE_MS = 1800;
const EXHALE_MS = 1400;
const BREATH_CYCLE_MS = INHALE_MS + EXHALE_MS;

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function WimHofLab({ logs, onLogSession }: WimHofLabProps) {
  // Breathing state machine
  const [targetRounds, setTargetRounds] = useState<3 | 4>(WIM_HOF_DEFAULT_ROUNDS);
  const [phase, setPhase] = useState<BreathingPhase>('ready');
  const [currentRound, setCurrentRound] = useState(1);
  const [breathCount, setBreathCount] = useState(1);
  const [breathStep, setBreathStep] = useState<'inhale' | 'exhale'>('inhale');
  const [retentionSec, setRetentionSec] = useState(0);
  const [recoverySec, setRecoverySec] = useState(WIM_HOF_RECOVERY_SECONDS);
  const [roundRetentions, setRoundRetentions] = useState<number[]>([]);
  const [sessionSaved, setSessionSaved] = useState(false);

  // Cold shower timer state
  const [coldPreset, setColdPreset] = useState<number>(WIM_HOF_COLD_PRESETS[1]);
  const [coldRemaining, setColdRemaining] = useState<number>(WIM_HOF_COLD_PRESETS[1]);
  const [coldRunning, setColdRunning] = useState(false);
  const [completedColdSec, setCompletedColdSec] = useState(0);
  const [coldLoggedMessage, setColdLoggedMessage] = useState(false);

  // Collapsible details
  const [showProtocol, setShowProtocol] = useState(false);

  // High-precision timestamps for timers
  const phaseStartMsRef = useRef<number>(0);
  const coldEndMsRef = useRef<number>(0);

  // Cleanup / drive breathing state machine intervals
  useEffect(() => {
    if (phase !== 'breathing' && phase !== 'retention' && phase !== 'recovery') {
      return;
    }

    const intervalId = window.setInterval(() => {
      const now = Date.now();
      const elapsedMs = Math.max(0, now - phaseStartMsRef.current);

      if (phase === 'breathing') {
        const nextBreath = Math.floor(elapsedMs / BREATH_CYCLE_MS) + 1;
        if (nextBreath > WIM_HOF_DEFAULT_BREATHS) {
          phaseStartMsRef.current = now;
          setRetentionSec(0);
          setPhase('retention');
          return;
        }
        const inCycleMs = elapsedMs % BREATH_CYCLE_MS;
        setBreathCount(nextBreath);
        setBreathStep(inCycleMs < INHALE_MS ? 'inhale' : 'exhale');
      } else if (phase === 'retention') {
        setRetentionSec(Math.floor(elapsedMs / 1000));
      } else if (phase === 'recovery') {
        const remaining = Math.max(
          0,
          WIM_HOF_RECOVERY_SECONDS - Math.floor(elapsedMs / 1000)
        );
        setRecoverySec(remaining);
        if (remaining <= 0) {
          playGentleGong();
          setPhase(currentRound >= targetRounds ? 'finished' : 'round-done');
        }
      }
    }, 150);

    return () => window.clearInterval(intervalId);
  }, [phase, currentRound, targetRounds]);

  // Cold shower countdown interval
  useEffect(() => {
    if (!coldRunning) return;

    const intervalId = window.setInterval(() => {
      const remainingMs = coldEndMsRef.current - Date.now();
      if (remainingMs <= 0) {
        setColdRemaining(0);
        setColdRunning(false);
        setCompletedColdSec(coldPreset);
        setColdLoggedMessage(false);
        playGentleGong();
        return;
      }
      setColdRemaining(Math.ceil(remainingMs / 1000));
    }, 200);

    return () => window.clearInterval(intervalId);
  }, [coldRunning, coldPreset]);

  const startRound = (roundNum: number) => {
    phaseStartMsRef.current = Date.now();
    setCurrentRound(roundNum);
    setBreathCount(1);
    setBreathStep('inhale');
    setRetentionSec(0);
    setRecoverySec(WIM_HOF_RECOVERY_SECONDS);
    setSessionSaved(false);
    setPhase('breathing');
  };

  const enterRetention = () => {
    phaseStartMsRef.current = Date.now();
    setRetentionSec(0);
    setPhase('retention');
  };

  const startRecovery = () => {
    const recordedSec = Math.max(
      0,
      Math.floor((Date.now() - phaseStartMsRef.current) / 1000)
    );
    phaseStartMsRef.current = Date.now();
    setRoundRetentions((prev) => [...prev, recordedSec]);
    setRecoverySec(WIM_HOF_RECOVERY_SECONDS);
    setPhase('recovery');
  };

  const saveBreathingSession = (goToFinished: boolean) => {
    if (sessionSaved) {
      if (goToFinished) setPhase('finished');
      return;
    }
    const best = roundRetentions.length > 0 ? Math.max(...roundRetentions) : 0;
    onLogSession({
      date: formatDateIso(),
      rounds: roundRetentions.length,
      bestRetentionSec: best,
      coldShowerSec: completedColdSec,
      completedAt: new Date().toISOString(),
    });
    setSessionSaved(true);
    if (goToFinished) setPhase('finished');
  };

  const resetBreathing = () => {
    if (sessionSaved) {
      setCompletedColdSec(0);
    }
    setPhase('ready');
    setCurrentRound(1);
    setBreathCount(1);
    setBreathStep('inhale');
    setRetentionSec(0);
    setRecoverySec(WIM_HOF_RECOVERY_SECONDS);
    setRoundRetentions([]);
    setSessionSaved(false);
  };

  const selectColdPreset = (sec: number) => {
    setColdRunning(false);
    setColdPreset(sec);
    setColdRemaining(sec);
    setColdLoggedMessage(false);
  };

  const toggleColdTimer = () => {
    if (coldRunning) {
      const remaining = Math.max(0, Math.ceil((coldEndMsRef.current - Date.now()) / 1000));
      setColdRemaining(remaining);
      setColdRunning(false);
    } else {
      const baseSec = coldRemaining > 0 ? coldRemaining : coldPreset;
      setColdRemaining(baseSec);
      coldEndMsRef.current = Date.now() + baseSec * 1000;
      setColdLoggedMessage(false);
      setColdRunning(true);
    }
  };

  const resetColdTimer = () => {
    setColdRunning(false);
    setColdRemaining(coldPreset);
    setColdLoggedMessage(false);
  };

  const logColdOnly = () => {
    const secToLog = completedColdSec > 0 ? completedColdSec : coldPreset;
    onLogSession({
      date: formatDateIso(),
      rounds: 0,
      bestRetentionSec: 0,
      coldShowerSec: secToLog,
      completedAt: new Date().toISOString(),
    });
    setCompletedColdSec(0);
    setColdLoggedMessage(true);
  };

  const sessionBestRetention =
    roundRetentions.length > 0 ? Math.max(...roundRetentions) : 0;

  const allTimeBestRetention = useMemo(
    () => logs.reduce((max, item) => Math.max(max, item.bestRetentionSec), 0),
    [logs]
  );

  const latestSessions = useMemo(
    () =>
      [...logs]
        .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
        .slice(0, 5),
    [logs]
  );

  const circleModifier =
    phase === 'breathing'
      ? breathStep === 'inhale'
        ? 'inhale'
        : 'exhale'
      : phase === 'retention'
        ? 'hold'
        : phase === 'recovery'
          ? 'inhale'
          : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Prominent Safety Box */}
      <section className="safety-box" role="note" aria-label="Wichtige Sicherheitsregeln">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
          <AlertTriangle size={18} aria-hidden="true" />
          <span>Sicherheitshinweis (unverhandelbar)</span>
        </div>
        <p style={{ fontWeight: 600 }}>
          Niemals im Wasser, beim Autofahren oder im Stehen durchführen. Immer sicher sitzen oder
          liegen.
        </p>
        <ul className="bullet-list" style={{ marginTop: 2 }}>
          {WIM_HOF_SAFETY_RULES.map((rule) => (
            <li key={rule} style={{ fontSize: '0.8rem' }}>
              {rule}
            </li>
          ))}
        </ul>
      </section>

      {/* Interactive Breathing Guide */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Wind size={18} aria-hidden="true" />
              Atem-Guide ({targetRounds} Runden)
            </h2>
            <p className="small-note">
              {WIM_HOF_DEFAULT_BREATHS} tiefe Atemzüge → entspannte Atempause → {WIM_HOF_RECOVERY_SECONDS} s Recovery-Atemzug.
            </p>
          </div>
        </div>

        {phase === 'ready' && (
          <div className="segmented cols-2" role="tablist" aria-label="Anzahl Atemrunden">
            {([3, 4] as const).map((n) => (
              <button
                key={n}
                type="button"
                role="tab"
                aria-selected={targetRounds === n}
                className={targetRounds === n ? 'active' : ''}
                onClick={() => setTargetRounds(n)}
              >
                {n} Runden
              </button>
            ))}
          </div>
        )}

        <div className={`wimhof-circle ${circleModifier}`} aria-live="polite">
          {phase === 'ready' && (
            <>
              <span style={{ fontSize: '0.78rem' }}>Bereit</span>
              <span style={{ fontSize: '1.15rem' }}>{targetRounds} Runden</span>
            </>
          )}

          {phase === 'breathing' && (
            <>
              <span style={{ fontSize: '0.74rem' }}>
                Runde {currentRound}/{targetRounds}
              </span>
              <span style={{ fontSize: '1.05rem' }}>
                {breathStep === 'inhale' ? 'Tief einatmen' : 'Entspannt loslassen'}
              </span>
              <span style={{ fontSize: '0.82rem' }}>
                Atemzug {breathCount} / {WIM_HOF_DEFAULT_BREATHS}
              </span>
            </>
          )}

          {phase === 'retention' && (
            <>
              <span style={{ fontSize: '0.74rem' }}>Atem anhalten</span>
              <span style={{ fontSize: '1.65rem', lineHeight: 1.1 }}>
                {formatClock(retentionSec)}
              </span>
              <span style={{ fontSize: '0.72rem' }}>Runde {currentRound}</span>
            </>
          )}

          {phase === 'recovery' && (
            <>
              <span style={{ fontSize: '0.74rem' }}>Voll einatmen & halten</span>
              <span style={{ fontSize: '1.85rem', lineHeight: 1.1 }}>{recoverySec} s</span>
            </>
          )}

          {phase === 'round-done' && (
            <>
              <span style={{ fontSize: '0.76rem' }}>Runde {currentRound} fertig</span>
              <span style={{ fontSize: '1.15rem' }}>
                {formatClock(roundRetentions[roundRetentions.length - 1] ?? 0)}
              </span>
            </>
          )}

          {phase === 'finished' && (
            <>
              <span style={{ fontSize: '0.76rem' }}>Geschafft</span>
              <span style={{ fontSize: '1.25rem' }}>{formatClock(sessionBestRetention)}</span>
              <span style={{ fontSize: '0.7rem' }}>Bestzeit</span>
            </>
          )}
        </div>

        {/* Phase Controls */}
        {phase === 'ready' && (
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => startRound(1)}
          >
            <Play size={16} /> Atemrunde 1 starten
          </button>
        )}

        {phase === 'breathing' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={enterRetention}
            >
              Jetzt Atem anhalten
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetBreathing}
            >
              <RotateCcw size={14} /> Abbrechen
            </button>
          </div>
        )}

        {phase === 'retention' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={startRecovery}
            >
              Tief einatmen (Recovery)
            </button>
            <p className="small-note" style={{ textAlign: 'center' }}>
              Entspannt halten, bis der natürliche Atemreiz kommt – nicht erzwingen.
            </p>
          </div>
        )}

        {phase === 'recovery' && (
          <p className="small-note" style={{ textAlign: 'center' }}>
            15 Sekunden ruhig oben halten. Danach folgt ein sanfter Gong.
          </p>
        )}

        {phase === 'round-done' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="station-grid">
              {roundRetentions.map((sec, idx) => (
                <div key={idx} className="station-row">
                  <span>Runde {idx + 1}</span>
                  <span className="mono">{formatClock(sec)}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => startRound(currentRound + 1)}
            >
              <Play size={16} /> Nächste Runde starten ({currentRound + 1}/{targetRounds})
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={() => saveBreathingSession(true)}
            >
              <Check size={16} /> Session beenden &amp; speichern
            </button>
          </div>
        )}

        {phase === 'finished' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="station-grid">
              {roundRetentions.map((sec, idx) => (
                <div key={idx} className="station-row">
                  <span>Runde {idx + 1}</span>
                  <span className="mono">{formatClock(sec)}</span>
                </div>
              ))}
            </div>
            <div className="banner">
              <span>
                Bestzeit dieser Session: <strong className="mono">{formatClock(sessionBestRetention)}</strong>
                {completedColdSec > 0 ? ` · Kältedusche: ${completedColdSec} s` : ''}
              </span>
            </div>
            {sessionSaved ? (
              <div className="small-note" style={{ color: 'var(--accent-primary-ink)', fontWeight: 600 }}>
                Session gespeichert. Gut gemacht!
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={() => saveBreathingSession(false)}
              >
                <Check size={16} /> Session speichern
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={resetBreathing}
            >
              <RotateCcw size={16} /> Neu starten
            </button>
          </div>
        )}

        <button
          type="button"
          className="btn btn-outline btn-sm"
          aria-expanded={showProtocol}
          onClick={() => setShowProtocol((v) => !v)}
          style={{ alignSelf: 'flex-start' }}
        >
          {showProtocol ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          Ablauf in 3 Schritten
        </button>

        {showProtocol && (
          <div className="step-list">
            {WIM_HOF_STEPS.map((s) => (
              <div key={s.step} className="step-item">
                <span className="step-num">{s.step}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{s.title}</div>
                  <p className="small-note">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Cold Shower Timer */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Snowflake size={18} aria-hidden="true" />
              Kälteduschen-Timer
            </h2>
            <p className="small-note">
              Am Ende deiner normalen Dusche kalt abdrehen und ruhig weiter ausatmen.
            </p>
          </div>
        </div>

        <div className="chip-scroll" role="tablist" aria-label="Kältedauer wählen">
          {WIM_HOF_COLD_PRESETS.map((sec) => (
            <button
              key={sec}
              type="button"
              role="tab"
              aria-selected={coldPreset === sec}
              className={`chip ${coldPreset === sec ? 'active' : ''}`}
              onClick={() => selectColdPreset(sec)}
            >
              {sec} s
            </button>
          ))}
        </div>

        <div className="row-between" style={{ padding: '6px 0' }}>
          <div>
            <div className="timer-digits" style={{ fontSize: '2rem' }} aria-live="polite">
              {formatClock(coldRemaining)}
            </div>
            <div className="small-note">Ziel: {coldPreset} Sekunden</div>
          </div>
          <div className="timer-controls">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={toggleColdTimer}
            >
              {coldRunning ? <Pause size={15} /> : <Play size={15} />}
              {coldRunning ? 'Pause' : coldRemaining === 0 ? 'Nochmal' : 'Start'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              aria-label="Kältetimer zurücksetzen"
              onClick={resetColdTimer}
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        {completedColdSec > 0 && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={logColdOnly}
          >
            <Check size={15} /> Kälte-Einheit loggen ({completedColdSec} s)
          </button>
        )}

        {coldLoggedMessage && (
          <p className="small-note" style={{ color: 'var(--accent-primary-ink)', fontWeight: 600 }}>
            Kälte-Einheit gespeichert!
          </p>
        )}
      </section>

      {/* 4-Week Progression Plan */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">4-Wochen-Einstieg (Kältedusche)</h2>
            <p className="small-note">Steigerung ohne Überforderung – Fokus auf ruhige Atmung.</p>
          </div>
        </div>
        <div className="check-list">
          {COLD_PROGRESSION_PLAN.map((w) => (
            <div key={w.week} className="station-row" style={{ alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                  {w.week} · <span className="mono">{w.duration}</span>
                </div>
                <div className="small-note">{w.focus}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Evidence Box */}
      <section className="card muted-surface">
        <h2 className="section-title">Faktencheck: Belegt vs. Hype</h2>
        <div className="contrast-grid">
          <div className="contrast-block reality">
            <span className="contrast-label">Was Studien belegen</span>
            <ul className="bullet-list">
              {WIM_HOF_EVIDENCE.belegt.map((item) => (
                <li key={item} style={{ fontSize: '0.82rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="contrast-block claim">
            <span className="contrast-label">Wo Vorsicht &amp; Hype-Filter nötig sind</span>
            <ul className="bullet-list">
              {WIM_HOF_EVIDENCE.hype.map((item) => (
                <li key={item} style={{ fontSize: '0.82rem' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* History & Personal Best */}
      <section className="card">
        <div className="row-between">
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Award size={18} aria-hidden="true" />
            Verlauf &amp; Bestzeit
          </h2>
          <span className="pillar-badge pillar-gesundheit">
            Bestzeit: {allTimeBestRetention > 0 ? formatClock(allTimeBestRetention) : '–'}
          </span>
        </div>

        {latestSessions.length === 0 ? (
          <p className="small-note">
            Noch keine Sessions protokolliert. Starte deine erste Atemrunde oder Kältedusche.
          </p>
        ) : (
          <div className="check-list">
            {latestSessions.map((entry) => (
              <div key={entry.id} className="station-row">
                <span>
                  {new Date(entry.completedAt).toLocaleDateString('de-DE', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}
                </span>
                <span className="mono" style={{ fontSize: '0.78rem' }}>
                  {entry.rounds > 0
                    ? `${entry.rounds} Runden · Best ${formatClock(entry.bestRetentionSec)}`
                    : 'Nur Kälte'}
                  {entry.coldShowerSec > 0 ? ` · ${entry.coldShowerSec} s kalt` : ''}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
