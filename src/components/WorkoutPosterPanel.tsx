import { Check, Printer } from 'lucide-react';
import {
  KETTLEBELL_SCALE,
  type ExerciseIllustrationId,
  type KettlebellWeight,
  type WeeklyYogaStats,
  type WorkoutEquipMode,
  type WorkoutPlanData,
  type YogaFlowVariant,
  type YogaLevel,
} from '../data/workoutPlan';

interface WorkoutPosterPanelProps {
  mode: WorkoutEquipMode;
  singleWeight: KettlebellWeight;
  yogaLevel: YogaLevel;
  yogaVariant: YogaFlowVariant;
  weeklyYoga: WeeklyYogaStats;
  plan: WorkoutPlanData;
  activeStationIdx: number;
  isTimerActive: boolean;
  onChangeMode: (mode: WorkoutEquipMode) => void;
  onChangeSingleWeight: (weight: KettlebellWeight) => void;
  onChangeYogaLevel: (level: YogaLevel) => void;
  onChangeYogaVariant: (variant: YogaFlowVariant) => void;
  onLogExternalYoga: () => void;
  onJumpToStation: (stationIdx: number) => void;
}

function ExerciseSvg({ id }: { id: ExerciseIllustrationId }) {
  switch (id) {
    case 'row':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="62" cy="28" r="8" />
          <line x1="56" y1="35" x2="32" y2="52" />
          <polyline points="32,52 24,72 22,88" />
          <polyline points="32,52 46,72 48,88" />
          <polyline points="52,38 44,50 48,58" />
          <line x1="52" y1="38" x2="64" y2="74" />
          <path d="M44,58 h8 v3 a6,6 0 1,1 -8,0 z" fill="var(--accent-primary)" stroke="var(--accent-primary)" />
          <path d="M60,74 h8 v3 a6,6 0 1,1 -8,0 z" fill="currentColor" />
          <path d="M36,64 L36,48 M32,52 L36,48 L40,52" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'squat':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="52" cy="24" r="8" />
          <line x1="50" y1="32" x2="42" y2="58" />
          <polyline points="42,58 66,58 62,88" />
          <polyline points="42,58 58,64 52,88" />
          <polyline points="49,38 64,44 58,36" />
          <circle cx="60" cy="40" r="6" fill="var(--accent-primary)" stroke="var(--accent-primary)" />
          <path d="M24,42 L24,62 M20,58 L24,62 L28,58" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'press':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="10" y1="84" x2="90" y2="84" strokeWidth="2.5" opacity="0.45" />
          <circle cx="24" cy="74" r="7" />
          <line x1="31" y1="76" x2="58" y2="76" />
          <polyline points="58,76 72,56 82,78" />
          <line x1="38" y1="74" x2="38" y2="38" />
          <circle cx="38" cy="31" r="7" fill="var(--accent-primary)" stroke="var(--accent-primary)" />
          <path d="M54,54 L54,34 M50,38 L54,34 L58,38" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'pushup':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="10" y1="82" x2="90" y2="82" strokeWidth="2.5" opacity="0.45" />
          <circle cx="76" cy="46" r="7" />
          <line x1="70" y1="50" x2="20" y2="76" />
          <line x1="66" y1="52" x2="66" y2="80" />
          <path d="M50,36 L50,52 M46,48 L50,52 L54,48" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'hinge':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="68" cy="34" r="7.5" />
          <line x1="62" y1="39" x2="34" y2="48" />
          <polyline points="34,48 38,68 38,88" />
          <line x1="56" y1="42" x2="56" y2="68" />
          <path d="M50,68 h12 v4 a8,8 0 1,1 -12,0 z" fill="var(--accent-primary)" stroke="var(--accent-primary)" />
          <path d="M28,44 L16,44 M20,40 L16,44 L20,48" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'bridge':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="10" y1="82" x2="90" y2="82" strokeWidth="2.5" opacity="0.45" />
          <circle cx="22" cy="74" r="6.5" />
          <line x1="28" y1="76" x2="54" y2="54" />
          <polyline points="54,54 70,58 74,80" />
          <path d="M52,44 L52,30 M48,34 L52,30 L56,34" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'swing':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="38" cy="24" r="7.5" />
          <line x1="38" y1="32" x2="38" y2="58" />
          <line x1="38" y1="58" x2="32" y2="88" />
          <line x1="38" y1="58" x2="46" y2="88" />
          <line x1="38" y1="38" x2="72" y2="42" />
          <circle cx="79" cy="43" r="7.5" fill="var(--accent-primary)" stroke="var(--accent-primary)" />
          <path d="M52,72 Q72,66 78,52" stroke="var(--accent-primary)" strokeWidth="2.6" strokeDasharray="4 3" />
        </svg>
      );
    case 'burpee':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="50" cy="22" r="7.5" />
          <line x1="50" y1="30" x2="50" y2="56" />
          <polyline points="50,36 32,20" />
          <polyline points="50,36 68,20" />
          <polyline points="50,56 42,76 40,88" />
          <polyline points="50,56 58,76 60,88" />
          <path d="M22,52 L22,28 M18,32 L22,28 L26,32" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'yoga_spine':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="10" y1="82" x2="90" y2="82" strokeWidth="2.5" opacity="0.45" />
          <circle cx="72" cy="42" r="6.5" />
          <path d="M66,47 Q46,36 28,50" />
          <line x1="60" y1="48" x2="64" y2="80" />
          <polyline points="28,50 28,80 16,80" />
          <path d="M46,28 Q52,20 58,28" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'yoga_dog':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="10" y1="84" x2="90" y2="84" strokeWidth="2.5" opacity="0.45" />
          <circle cx="34" cy="60" r="6" />
          <polyline points="20,82 48,30 78,82" />
          <path d="M48,18 L48,26 M44,22 L48,18 L52,22" stroke="var(--accent-primary)" strokeWidth="2.6" />
        </svg>
      );
    case 'yoga_warrior':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="10" y1="86" x2="90" y2="86" strokeWidth="2.5" opacity="0.45" />
          <circle cx="50" cy="22" r="7" />
          <line x1="50" y1="29" x2="50" y2="54" />
          <line x1="22" y1="38" x2="78" y2="38" stroke="var(--accent-primary)" />
          <polyline points="50,54 32,64 28,84" />
          <polyline points="50,54 68,70 76,84" />
        </svg>
      );
    case 'yoga_core':
      return (
        <svg viewBox="0 0 100 100" className="kb-svg" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="10" y1="84" x2="90" y2="84" strokeWidth="2.5" opacity="0.45" />
          <circle cx="28" cy="36" r="6.5" />
          <line x1="32" y1="42" x2="48" y2="76" />
          <line x1="48" y1="76" x2="78" y2="42" />
          <line x1="38" y1="54" x2="64" y2="50" stroke="var(--accent-primary)" />
        </svg>
      );
  }
}

export function WorkoutPosterPanel({
  mode,
  singleWeight,
  yogaLevel,
  yogaVariant,
  weeklyYoga,
  plan,
  activeStationIdx,
  isTimerActive,
  onChangeMode,
  onChangeSingleWeight,
  onChangeYogaLevel,
  onChangeYogaVariant,
  onLogExternalYoga,
  onJumpToStation,
}: WorkoutPosterPanelProps) {
  const yogaWeekDots = Array.from({ length: weeklyYoga.targetPerWeek }, (_, i) => i < weeklyYoga.countThisWeek);

  return (
    <div className="workout-poster">
      {/* Mode Switcher & Print Bar */}
      <div className="workout-toolbar no-print">
        <div className="segmented" role="group" aria-label="Trainings-Modus">
          {(
            [
              { id: 'bw', label: 'Bodyweight' },
              { id: 'one', label: '1 KB' },
              { id: 'full', label: 'Full KB' },
              { id: 'yoga', label: 'Yoga 12′' },
            ] as { id: WorkoutEquipMode; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              className={mode === item.id ? 'active' : ''}
              onClick={() => onChangeMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {mode === 'one' && (
          <div className="segmented cols-3" role="group" aria-label="Kugelgewicht wählen">
            {([8, 16, 24] as KettlebellWeight[]).map((w) => (
              <button
                key={w}
                type="button"
                className={singleWeight === w ? 'active' : ''}
                onClick={() => onChangeSingleWeight(w)}
              >
                {w} kg
              </button>
            ))}
          </div>
        )}

        {mode === 'yoga' && (
          <>
            <div className="workout-subcard yoga-tracker-card">
              <div className="yoga-tracker-row">
                <div>
                  <div className="yoga-tracker-title">
                    2×/Woche Yoga-Ziel: {weeklyYoga.countThisWeek} / {weeklyYoga.targetPerWeek}
                  </div>
                  <p className="small-note">
                    {weeklyYoga.countThisWeek >= weeklyYoga.targetPerWeek
                      ? 'Wochenziel erreicht! Jede weitere Einheit ist Bonus für Mobilität & Fokus.'
                      : 'Ideal als Ausgleich zu 4–5× Kettlebell/Bodyweight. Extern oder direkt hier per 12-Min.-Flow.'}
                  </p>
                </div>
                <div className="yoga-week-dots" aria-label={`${weeklyYoga.countThisWeek} von ${weeklyYoga.targetPerWeek} Yoga-Einheiten diese Woche`}>
                  {yogaWeekDots.map((filled, idx) => (
                    <span
                      key={idx}
                      className={`yoga-week-dot ${filled ? 'done' : ''}`}
                      title={filled ? 'Erledigt' : 'Offen'}
                    >
                      {filled ? <Check size={13} /> : idx + 1}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className={`btn btn-sm ${weeklyYoga.completedToday ? 'btn-secondary' : 'btn-primary'}`}
                onClick={onLogExternalYoga}
              >
                <Check size={15} />
                {weeklyYoga.completedToday
                  ? 'Heute schon gezählt · Weiteres externes Yoga abhaken'
                  : 'Externes Yoga heute abhaken (12+ Min.)'}
              </button>
            </div>

            <div className="segmented cols-2" role="group" aria-label="Wechselnden Yoga-Flow wählen">
              {(
                [
                  { id: 'A', label: 'Flow A: Rücken & Hüfte' },
                  { id: 'B', label: 'Flow B: Kraft & Core' },
                ] as { id: YogaFlowVariant; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={yogaVariant === item.id ? 'active' : ''}
                  onClick={() => onChangeYogaVariant(item.id)}
                >
                  {item.label}
                  {weeklyYoga.recommendedVariant === item.id ? ' ★' : ''}
                </button>
              ))}
            </div>

            <div className="segmented cols-3" role="group" aria-label="Yoga-Leistungsstufe wählen">
              {(
                [
                  { id: 'basis', label: 'Stufe 1 · Basis' },
                  { id: 'flow', label: 'Stufe 2 · Flow' },
                  { id: 'power', label: 'Stufe 3 · Power' },
                ] as { id: YogaLevel; label: string }[]
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  className={yogaLevel === lvl.id ? 'active' : ''}
                  onClick={() => onChangeYogaLevel(lvl.id)}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="workout-toolbar-meta">
          <div className="workout-equip-chips">
            {plan.equipment.map((eq) => (
              <span key={eq} className="workout-chip">
                {eq}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => window.print()}
            title="Trainingsposter drucken oder als PDF speichern"
          >
            <Printer size={15} />
            Poster drucken
          </button>
        </div>
      </div>

      {/* 5 Stations */}
      <div className="workout-stations">
        {plan.stations.map((st, idx) => {
          const isActive = isTimerActive && idx === activeStationIdx;
          return (
            <div
              key={st.title}
              className={`workout-station-card ${isActive ? 'active' : ''}`}
            >
              <div className="workout-station-head">
                <button
                  type="button"
                  className="workout-station-jump no-print"
                  onClick={() => onJumpToStation(idx)}
                  title={`Zu Station ${idx + 1} springen`}
                >
                  Station {idx + 1} &bull; 2:00
                </button>
                <span className="workout-station-badge">{st.badge}</span>
              </div>

              <div className="workout-station-body">
                <div className="workout-svg-box">
                  <ExerciseSvg id={st.illustration} />
                </div>
                <div className="workout-station-text">
                  <div className="workout-station-title">{st.title}</div>
                  <div className="small-note">{st.subtitle}</div>
                </div>
              </div>

              <div className="workout-ex-list">
                <div className="workout-ex-row">
                  <span className="mono workout-ex-time">{st.exA[0]}</span>
                  <span>{st.exA[1]}</span>
                </div>
                {st.exB && (
                  <div className="workout-ex-row">
                    <span className="mono workout-ex-time">{st.exB[0]}</span>
                    <span>{st.exB[1]}</span>
                  </div>
                )}
              </div>

              <div className="workout-station-cue">{st.cue}</div>
            </div>
          );
        })}
      </div>

      {/* Kugel-Skala (Leistungs-Check) */}
      {plan.showScale && (
        <div className="workout-subcard">
          <div className="workout-subcard-head">
            <div>
              <h3>Welche Kugel wofür? Die Kugel-Skala</h3>
              <p className="small-note">
                Steige erst hoch, wenn alle Benchmarks mit absolut sauberer Technik sitzen.
              </p>
            </div>
          </div>
          <div className="workout-scale-grid">
            {KETTLEBELL_SCALE.map((tier) => (
              <div
                key={tier.weightLabel}
                className={`workout-scale-item ${tier.highlight ? 'highlight' : ''}`}
              >
                <div className="workout-scale-top">
                  <strong>{tier.weightLabel}</strong>
                  <span className="workout-chip">{tier.tag}</span>
                </div>
                <ul className="workout-scale-list">
                  {tier.benchmarks.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="small-note" style={{ marginTop: 4 }}>
                  <strong>Einsatz:</strong> {tier.usage}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3-Gang-System / Leistungsstufen */}
      <div className="workout-subcard">
        <div className="workout-subcard-head">
          <h3>{plan.isYoga ? '3 Leistungsstufen (Tagesform)' : 'Das 3-Gang-System (Tagesform)'}</h3>
        </div>
        <div className="workout-gear-grid">
          <div className="workout-gear-item">
            <strong>{plan.isYoga ? 'Stufe 1: Basis & Mobilisation' : 'Gang 1: Minimal-Tag'}</strong>
            <p className="small-note">{plan.gears[0]}</p>
          </div>
          <div className="workout-gear-item">
            <strong>{plan.isYoga ? 'Stufe 2: Ziel-Flow (Standard)' : 'Gang 2: Standard'}</strong>
            <p className="small-note">{plan.gears[1]}</p>
          </div>
          <div className="workout-gear-item">
            <strong>{plan.isYoga ? 'Stufe 3: Power-Yoga (VILPA)' : 'Gang 3: Power-Modus'}</strong>
            <p className="small-note">{plan.gears[2]}</p>
          </div>
        </div>
      </div>

      <p className="small-note">
        {plan.isYoga
          ? 'Hinweis: 2×/Woche 12 Min. Yoga ergänzen Kraft & VILPA um Mobilität, Rücken-Ausgleich (Pull) und Nervensystem-Erholung.'
          : 'Hinweis: 10 Min./Tag (60s Arbeit / 60s Pause) sind ein starker VILPA- & Gewohnheits-Anker; fürs Abnehmen entscheidend bleiben Alltags-Schritte (NEAT) und Ernährung.'}
      </p>
    </div>
  );
}
