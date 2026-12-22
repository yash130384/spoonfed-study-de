import { CheckCircle2, ChevronRight, Flame, HeartPulse } from 'lucide-react';
import { useState } from 'react';
import { FocusTimerSuite } from '../components/FocusTimerSuite';
import { MarkLaurenLab } from '../components/MarkLaurenLab';
import { TrainingLab } from '../components/TrainingLab';
import { VerdictBadge } from '../components/VerdictBadge';
import { CATEGORY_MAP, KNOWLEDGE_MODULES } from '../data/knowledge';
import { REST_AND_RECOVERY_GUIDE } from '../data/markLauren';
import { getWeeklyYogaStats } from '../data/workoutPlan';
import type {
  AppState,
  BodySection,
  FitState,
  KnowledgeModule,
  MarkLaurenLogEntry,
  ModuleProgress,
  TimerMode,
  WorkoutLogEntry,
} from '../types/app';

interface BodyViewProps {
  section: BodySection;
  timerMode: TimerMode;
  state: AppState;
  progressMap: Record<string, ModuleProgress>;
  onChangeSection: (section: BodySection) => void;
  onLogMarkLauren: (entry: Omit<MarkLaurenLogEntry, 'id'>) => void;
  onChangeFit: (patch: Partial<FitState>) => void;
  onLogWorkout: (entry: Omit<WorkoutLogEntry, 'id'>) => void;
  onCompleteSession: (mode: TimerMode, durationSeconds: number, note?: string) => void;
  onSavePlankBest: (seconds: number) => void;
  onSaveHypnagogicNote: (problem: string, insight: string) => void;
  onSelectModule: (mod: KnowledgeModule) => void;
}

const BODY_MODULES = KNOWLEDGE_MODULES.filter((m) => m.pillar === 'koerper');

export function BodyView({
  section,
  timerMode,
  state,
  progressMap,
  onChangeSection,
  onLogMarkLauren,
  onChangeFit,
  onLogWorkout,
  onCompleteSession,
  onSavePlankBest,
  onSaveHypnagogicNote,
  onSelectModule,
}: BodyViewProps) {
  const [paretoSub, setParetoSub] = useState<'gang' | 'timer'>(() =>
    timerMode === 'plank' || timerMode === 'workout' ? 'timer' : 'gang'
  );
  const [prevTimerMode, setPrevTimerMode] = useState(timerMode);

  if (timerMode !== prevTimerMode) {
    setPrevTimerMode(timerMode);
    if (timerMode === 'plank' || timerMode === 'workout') {
      setParetoSub('timer');
    }
  }

  const weeklyYoga = getWeeklyYogaStats(state.sessions);

  return (
    <>
      <header className="pillar-header pillar-koerper">
        <span className="page-eyebrow">Säule 1 · Körper</span>
        <h1 className="page-title">Körper &amp; Bewegung</h1>
        <p className="page-lead">
          Kraft durch Eigengewicht nach Mark Lauren, 10-Minuten-Pareto-Training und bewusste
          Regeneration.
        </p>
      </header>

      <div className="segmented cols-3" role="tablist" aria-label="Bereiche der Säule Körper">
        {(
          [
            { id: 'mark-lauren', label: 'Fit ohne Geräte' },
            { id: 'pareto', label: '10-Min-Fit & Gänge' },
            { id: 'rest', label: 'Rest & Mobilität' },
          ] as { id: BodySection; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={section === tab.id}
            className={section === tab.id ? 'active' : ''}
            onClick={() => onChangeSection(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {section === 'mark-lauren' && (
        <MarkLaurenLab logs={state.markLaurenLogs} onLogWorkout={onLogMarkLauren} />
      )}

      {section === 'pareto' && (
        <>
          <div className="segmented cols-2" role="tablist" aria-label="Pareto-Trainingsmodus">
            <button
              type="button"
              role="tab"
              aria-selected={paretoSub === 'gang'}
              className={paretoSub === 'gang' ? 'active' : ''}
              onClick={() => setParetoSub('gang')}
            >
              Gang-Training
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={paretoSub === 'timer'}
              className={paretoSub === 'timer' ? 'active' : ''}
              onClick={() => setParetoSub('timer')}
            >
              10-Min-Fit &amp; Plank
            </button>
          </div>

          {paretoSub === 'gang' ? (
            <TrainingLab fit={state.fit} onChange={onChangeFit} onLogWorkout={onLogWorkout} />
          ) : (
            <FocusTimerSuite
              key={timerMode === 'plank' ? 'pareto-plank' : 'pareto-workout'}
              initialMode={timerMode === 'plank' ? 'plank' : 'workout'}
              allowedModes={['workout', 'plank']}
              plankBestSeconds={state.plankBestSeconds}
              hypnagogicNotes={state.hypnagogicNotes}
              sessions={state.sessions}
              onCompleteSession={onCompleteSession}
              onSavePlankBest={onSavePlankBest}
              onSaveHypnagogicNote={onSaveHypnagogicNote}
            />
          )}
        </>
      )}

      {section === 'rest' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* 12-Min-Yoga Wochenziel */}
          <section className="card">
            <div className="yoga-tracker-row">
              <div>
                <div className="row-wrap" style={{ gap: 6, marginBottom: 3 }}>
                  <span className="pillar-badge pillar-koerper">
                    <Flame size={12} aria-hidden="true" />
                    12-Min-Yoga
                  </span>
                  <span className="tag-mini mono">
                    Empfohlen: Tag {weeklyYoga.recommendedVariant}
                  </span>
                </div>
                <p className="yoga-tracker-title">
                  Wochenziel: {weeklyYoga.countThisWeek} / {weeklyYoga.targetPerWeek} Einheiten
                </p>
                <p className="small-note">
                  Tag A (Rücken, Hüfte &amp; Haltung) im Wechsel mit Tag B (Kraft-Flow, Core &amp;
                  Balance).
                </p>
              </div>
              <div className="yoga-week-dots" aria-label="Yoga-Wochenfortschritt">
                {Array.from({ length: weeklyYoga.targetPerWeek }).map((_, idx) => {
                  const done = idx < weeklyYoga.countThisWeek;
                  const label = idx === 0 ? 'A' : 'B';
                  return (
                    <span
                      key={label}
                      className={`yoga-week-dot ${done ? 'done' : ''}`}
                      title={`Tag ${label}`}
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          </section>

          <FocusTimerSuite
            key="yoga-rest"
            initialMode="workout"
            allowedModes={['workout']}
            defaultWorkoutEquipMode="yoga"
            plankBestSeconds={state.plankBestSeconds}
            hypnagogicNotes={state.hypnagogicNotes}
            sessions={state.sessions}
            onCompleteSession={onCompleteSession}
            onSavePlankBest={onSavePlankBest}
            onSaveHypnagogicNote={onSaveHypnagogicNote}
          />

          {/* Rest & Regeneration Guide */}
          <section className="card">
            <div className="card-header">
              <div className="card-header-left">
                <span className="pillar-badge pillar-koerper">
                  <HeartPulse size={13} aria-hidden="true" />
                  Rest &amp; Regeneration
                </span>
                <h2 className="section-title">Belastungssteuerung</h2>
                <p className="small-note">
                  Warum geplante Erholung über Kraftzuwachs und Verletzungsfreiheit entscheidet.
                </p>
              </div>
            </div>

            <div className="check-list">
              {REST_AND_RECOVERY_GUIDE.map((item) => (
                <div key={item.id} className="citation-item" style={{ gap: 6 }}>
                  <div className="row-between">
                    <h3 className="card-title">{item.title}</h3>
                    <span className="tag-mini mono">{item.badge}</span>
                  </div>
                  <p className="citation-finding">{item.summary}</p>
                  <ul className="bullet-list">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Wissensmodule der Säule Körper */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="row-between">
              <h2 className="section-title">Wissensmodule · Körper</h2>
              <span className="small-note mono">{BODY_MODULES.length} Module</span>
            </div>

            {BODY_MODULES.map((mod) => {
              const p = progressMap[mod.id];
              const cat = CATEGORY_MAP[mod.categoryId];
              return (
                <button
                  key={mod.id}
                  type="button"
                  className="card clickable module-card"
                  onClick={() => onSelectModule(mod)}
                >
                  <div className="module-meta">
                    <span>{cat?.shortName ?? 'Körper'}</span>
                    <VerdictBadge verdict={mod.verdict} label={mod.verdictLabel} />
                  </div>
                  <h3 className="card-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                    {mod.title}
                  </h3>
                  <p className="muted">{mod.subtitle}</p>
                  <div className="module-footer">
                    <span className="mono small-note">
                      {mod.readMinutes} Min. · {mod.citationIds.length}{' '}
                      {mod.citationIds.length === 1 ? 'Studie' : 'Studien'}
                    </span>
                    <span className="module-status-icons">
                      {p?.bookmarked && <span className="small-note">Gemerkt</span>}
                      {p?.read && <CheckCircle2 size={15} aria-label="Gelesen" />}
                      <ChevronRight size={16} color="var(--text-muted)" />
                    </span>
                  </div>
                </button>
              );
            })}
          </section>
        </div>
      )}
    </>
  );
}
