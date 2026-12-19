import { Check, Edit3, Plus, Sparkles, Star, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { getDaysUntil } from '../lib/analytics';
import {
  getChronotypeLabel,
  getCurrentEnergySlot,
  getEnergyAdvice,
  getEnergyProfile,
  sortTasksForEnergy,
} from '../lib/energy';
import { formatDateIso } from '../lib/sm2';
import type { Chronotype, DailyCheckin, ImpactTask, Supergoal } from '../types/app';

interface TodayViewProps {
  displayName: string;
  chronotype: Chronotype;
  supergoal: Supergoal;
  tasks: ImpactTask[];
  checkin: DailyCheckin;
  focusMinutesToday: number;
  dueCardsCount: number;
  onUpdateSupergoal: (next: Supergoal) => void;
  onAddTask: (title: string, impact: 1 | 2 | 3, energy: 1 | 2 | 3, isVip: boolean) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onUpdateCheckin: (patch: Partial<DailyCheckin>) => void;
  onQuickStartFocus: () => void;
  onQuickStartRecall: () => void;
}

export function TodayView({
  displayName,
  chronotype,
  supergoal,
  tasks,
  checkin,
  focusMinutesToday,
  dueCardsCount,
  onUpdateSupergoal,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onUpdateCheckin,
  onQuickStartFocus,
  onQuickStartRecall,
}: TodayViewProps) {
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState(supergoal);
  const [showAddTask, setShowAddTask] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [impact, setImpact] = useState<1 | 2 | 3>(2);
  const [energy, setEnergy] = useState<1 | 2 | 3>(2);
  const [isVip, setIsVip] = useState(false);
  const [checkinTab, setCheckinTab] = useState<'morgen' | 'erholung' | 'abend'>('morgen');
  const [now] = useState(() => new Date());

  const hour = now.getHours();
  const greeting =
    hour < 11 ? 'Guten Morgen' : hour < 17 ? 'Guten Tag' : 'Guten Abend';
  const nameSuffix = displayName.trim() ? `, ${displayName.trim()}` : '';

  const slots = getEnergyProfile(chronotype);
  const currentSlot = getCurrentEnergySlot(chronotype, hour);
  const advice = getEnergyAdvice(currentSlot.level);
  const sortedTasks = sortTasksForEnergy(tasks, currentSlot.level);
  const daysLeft = getDaysUntil(supergoal.deadlineDate, formatDateIso());

  const saveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSupergoal({ ...goalDraft, updatedAt: new Date().toISOString() });
    setEditingGoal(false);
  };

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAddTask(taskTitle.trim(), impact, energy, isVip);
    setTaskTitle('');
    setImpact(2);
    setEnergy(2);
    setIsVip(false);
    setShowAddTask(false);
  };

  return (
    <>
      <header className="page-heading">
        <span className="page-eyebrow">
          {now.toLocaleDateString('de-DE', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </span>
        <h1 className="page-title">
          {greeting}
          {nameSuffix}
        </h1>
        <p className="page-lead">
          {advice.label} ({getChronotypeLabel(chronotype)}): {advice.hint}
        </p>
      </header>

      <div className="stat-row">
        <button type="button" className="stat-tile" style={{ textAlign: 'left' }} onClick={onQuickStartFocus}>
          <span className="stat-value">{focusMinutesToday} Min.</span>
          <span className="stat-label">Fokus heute</span>
        </button>
        <button type="button" className="stat-tile" style={{ textAlign: 'left' }} onClick={onQuickStartRecall}>
          <span className="stat-value">{dueCardsCount}</span>
          <span className="stat-label">Karten fällig</span>
        </button>
        <div className="stat-tile">
          <span className="stat-value">{daysLeft >= 0 ? `${daysLeft} T.` : 'Fällig'}</span>
          <span className="stat-label">7-Tage-Frist</span>
        </div>
      </div>

      {/* Energie-Kurve nach Chronotyp */}
      <section className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title">Dein Tages-Energiezyklus</h2>
            <p className="small-note">Angepasst an deinen Chronotyp · aktuelle Stunde hervorgehoben</p>
          </div>
          <span className="tag-mini mono">{String(hour).padStart(2, '0')}:00</span>
        </div>
        <div className="energy-bars" aria-label="Tages-Energiekurve">
          {slots.map((s) => {
            const isCurr = s.hour === currentSlot.hour;
            return (
              <div key={s.hour} className="energy-col">
                <div
                  className={`energy-bar ${isCurr ? 'current' : ''}`}
                  style={{ height: `${s.heightPct}%` }}
                  title={`${s.label}:00 – Level ${s.level}/3`}
                />
                <span className={`energy-hour ${isCurr ? 'current' : ''}`}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 90-Tage-Superziel & Silent-Boss-Abgabe */}
      <section className="card">
        <div className="row-between">
          <h2 className="section-title">90-Tage-Superziel & Silent Boss</h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Superziel bearbeiten"
            onClick={() => {
              setGoalDraft(supergoal);
              setEditingGoal((prev) => !prev);
            }}
          >
            <Edit3 size={16} />
          </button>
        </div>

        {!editingGoal ? (
          <>
            <p style={{ fontWeight: 600, fontSize: '0.96rem', lineHeight: 1.38 }}>{supergoal.title}</p>
            <button
              type="button"
              className="check-row"
              onClick={() =>
                onUpdateSupergoal({
                  ...supergoal,
                  completed: !supergoal.completed,
                  updatedAt: new Date().toISOString(),
                })
              }
            >
              <span className={`check-box ${supergoal.completed ? 'checked' : ''}`}>
                {supergoal.completed && <Check size={14} strokeWidth={3} />}
              </span>
              <div className="check-content">
                <div className={`check-title ${supergoal.completed ? 'done' : ''}`}>
                  7-Tage-Abgabe: {supergoal.milestone7d}
                </div>
                <div className="check-meta">
                  <span>Zieldatum: {supergoal.deadlineDate}</span>
                  <span>·</span>
                  <span>{daysLeft >= 0 ? `noch ${daysLeft} Tage` : 'Frist erreicht – neu planen!'}</span>
                </div>
              </div>
            </button>
          </>
        ) : (
          <form onSubmit={saveGoal} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="field">
              <label htmlFor="sg-title">90-Tage-Superziel</label>
              <input
                id="sg-title"
                className="input"
                value={goalDraft.title}
                onChange={(e) => setGoalDraft({ ...goalDraft, title: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="sg-milestone">Konkretes 7-Tage-Ergebnis (Silent Boss)</label>
              <input
                id="sg-milestone"
                className="input"
                value={goalDraft.milestone7d}
                onChange={(e) => setGoalDraft({ ...goalDraft, milestone7d: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="sg-date">Fristdatum</label>
              <input
                id="sg-date"
                type="date"
                className="input"
                value={goalDraft.deadlineDate}
                onChange={(e) => setGoalDraft({ ...goalDraft, deadlineDate: e.target.value })}
              />
            </div>
            <div className="form-row">
              <button type="button" className="btn btn-secondary" onClick={() => setEditingGoal(false)}>
                Abbrechen
              </button>
              <button type="submit" className="btn btn-primary">
                Speichern
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Impact-Energy-Matrix */}
      <section className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title">Impact-Energy-Matrix</h2>
            <p className="small-note">Sortiert passend zu deinem aktuellen Energie-Level</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowAddTask((prev) => !prev)}
          >
            {showAddTask ? <X size={15} /> : <Plus size={15} />}
            {showAddTask ? 'Schließen' : 'Aufgabe'}
          </button>
        </div>

        {showAddTask && (
          <form onSubmit={submitTask} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="field">
              <label htmlFor="task-title">Was steht an?</label>
              <input
                id="task-title"
                className="input"
                placeholder="z. B. 20%-Entwurf für Präsentation schreiben"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
              />
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="task-impact">Wirkung (Impact)</label>
                <select
                  id="task-impact"
                  className="select"
                  value={impact}
                  onChange={(e) => setImpact(Number(e.target.value) as 1 | 2 | 3)}
                >
                  <option value={3}>3 – Hoch</option>
                  <option value={2}>2 – Mittel</option>
                  <option value={1}>1 – Niedrig</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="task-energy">Energiebedarf</label>
                <select
                  id="task-energy"
                  className="select"
                  value={energy}
                  onChange={(e) => setEnergy(Number(e.target.value) as 1 | 2 | 3)}
                >
                  <option value={3}>3 – Intensiv</option>
                  <option value={2}>2 – Normal</option>
                  <option value={1}>1 – Leicht</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              className="check-row"
              onClick={() => setIsVip((prev) => !prev)}
            >
              <span className={`check-box ${isVip ? 'checked' : ''}`}>
                {isVip && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="check-title">Als VIP-Aufgabe #1 markieren</span>
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              In Matrix aufnehmen
            </button>
          </form>
        )}

        <div className="check-list">
          {sortedTasks.length === 0 ? (
            <p className="empty-state">Noch keine Aufgaben eingetragen.</p>
          ) : (
            sortedTasks.map((t, idx) => {
              const recommendedNow = !t.done && idx === 0 && t.energy <= currentSlot.level;
              return (
                <div key={t.id} className="check-row" style={{ alignItems: 'center' }}>
                  <button
                    type="button"
                    style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flex: 1, minWidth: 0, textAlign: 'left' }}
                    onClick={() => onToggleTask(t.id)}
                  >
                    <span className={`check-box ${t.done ? 'checked' : ''}`}>
                      {t.done && <Check size={14} strokeWidth={3} />}
                    </span>
                    <div className="check-content">
                      <div className={`check-title ${t.done ? 'done' : ''}`}>{t.title}</div>
                      <div className="check-meta">
                        {t.isVip && (
                          <span className="tag-mini vip">
                            <Star size={10} style={{ verticalAlign: 'middle', marginRight: 2 }} />
                            VIP #1
                          </span>
                        )}
                        <span className="tag-mini">Impact {t.impact}/3</span>
                        <span className="tag-mini">Energie {t.energy}/3</span>
                        {recommendedNow && (
                          <span className="small-note" style={{ color: 'var(--accent-primary-ink)', fontWeight: 600 }}>
                            <Sparkles size={11} style={{ verticalAlign: 'middle', marginRight: 2 }} />
                            Jetzt optimal
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    className="delete-btn"
                    aria-label="Aufgabe löschen"
                    onClick={() => onDeleteTask(t.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Tages-Check-in (Morgen / Erholung / Abend) */}
      <section className="card">
        <h2 className="section-title">Tages-Check-in & Abendroutine</h2>
        <div className="segmented cols-3" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={checkinTab === 'morgen'}
            className={checkinTab === 'morgen' ? 'active' : ''}
            onClick={() => setCheckinTab('morgen')}
          >
            Morgen
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={checkinTab === 'erholung'}
            className={checkinTab === 'erholung' ? 'active' : ''}
            onClick={() => setCheckinTab('erholung')}
          >
            Erholung
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={checkinTab === 'abend'}
            className={checkinTab === 'abend' ? 'active' : ''}
            onClick={() => setCheckinTab('abend')}
          >
            Abend
          </button>
        </div>

        {checkinTab === 'morgen' && (
          <div className="check-list">
            {[
              { key: 'morningLight' as const, title: 'Tageslicht getankt (ohne Direkt-Scrollen)' },
              { key: 'morningMove' as const, title: 'Kurze Bewegung (3–10 Min.)' },
              { key: 'vipFirst' as const, title: 'VIP-Aufgabe #1 gestartet' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className="check-row"
                onClick={() => onUpdateCheckin({ [item.key]: !checkin[item.key] })}
              >
                <span className={`check-box ${checkin[item.key] ? 'checked' : ''}`}>
                  {checkin[item.key] && <Check size={14} strokeWidth={3} />}
                </span>
                <span className={`check-title ${checkin[item.key] ? 'done' : ''}`}>{item.title}</span>
              </button>
            ))}
          </div>
        )}

        {checkinTab === 'erholung' && (
          <div className="check-list">
            <p className="small-note">
              Die 4 Säulen nach Sonnentag & Fritz (2007) – reines Scrollen zählt nicht als Pause.
            </p>
            {[
              { key: 'recoveryDetachment' as const, title: 'Abschalten (gedanklich frei von Arbeit/Studium)' },
              { key: 'recoveryRelaxation' as const, title: 'Entspannung (Ruhe, Musik, Dehnen, Natur)' },
              { key: 'recoveryMastery' as const, title: 'Mastery (forderndes Hobby mit Wachstum)' },
              { key: 'recoveryControl' as const, title: 'Kontrolle (bewusst selbstbestimmte Freizeit)' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className="check-row"
                onClick={() => onUpdateCheckin({ [item.key]: !checkin[item.key] })}
              >
                <span className={`check-box ${checkin[item.key] ? 'checked' : ''}`}>
                  {checkin[item.key] && <Check size={14} strokeWidth={3} />}
                </span>
                <span className={`check-title ${checkin[item.key] ? 'done' : ''}`}>{item.title}</span>
              </button>
            ))}
          </div>
        )}

        {checkinTab === 'abend' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <div className="field">
              <label htmlFor="brain-dump">5-Min-Brain-Dump für morgen (Scullin et al. 2018)</label>
              <textarea
                id="brain-dump"
                className="textarea"
                placeholder="Konkrete offene Aufgaben für morgen hier auslagern…"
                value={checkin.brainDump}
                onChange={(e) => onUpdateCheckin({ brainDump: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="thought-evening">Thought Sandwich – Letzter Gedanke abends (Dankbarkeit)</label>
              <input
                id="thought-evening"
                className="input"
                placeholder="Wofür bist du heute ehrlich dankbar?"
                value={checkin.thoughtEvening}
                onChange={(e) => onUpdateCheckin({ thoughtEvening: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="thought-morning">Erster Gedanke morgen früh (Vorfreude / Fokus)</label>
              <input
                id="thought-morning"
                className="input"
                placeholder="Worauf möchtest du morgen als Erstes zusteuern?"
                value={checkin.thoughtMorning}
                onChange={(e) => onUpdateCheckin({ thoughtMorning: e.target.value })}
              />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
