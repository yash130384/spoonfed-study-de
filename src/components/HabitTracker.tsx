import { Check, Dices, Paperclip, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import {
  calculateAutomationProgress,
  estimateSurvivorsOutOf100k,
  getComplexityLabel,
  getRecentDays,
} from '../lib/analytics';
import { formatDateIso } from '../lib/sm2';
import type { Habit, HabitComplexity, RewardOption } from '../types/app';

interface HabitTrackerProps {
  habits: Habit[];
  paperclips: number;
  rewards: RewardOption[];
  onToggleHabitToday: (habitId: string) => void;
  onAddHabit: (name: string, cue: string, complexity: HabitComplexity) => void;
  onDeleteHabit: (habitId: string) => void;
  onEarnPaperclip: () => void;
  onAddReward: (label: string) => void;
  onDeleteReward: (id: string) => void;
}

export function HabitTracker({
  habits,
  paperclips,
  rewards,
  onToggleHabitToday,
  onAddHabit,
  onDeleteHabit,
  onEarnPaperclip,
  onAddReward,
  onDeleteReward,
}: HabitTrackerProps) {
  const [name, setName] = useState('');
  const [cue, setCue] = useState('');
  const [complexity, setComplexity] = useState<HabitComplexity>('mittel');
  const [showForm, setShowForm] = useState(false);

  const [newReward, setNewReward] = useState('');
  const [spinning, setSpinning] = useState(false);
  const [spunReward, setSpunReward] = useState<string | null>(null);

  const today = formatDateIso();

  const submitHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddHabit(name.trim(), cue.trim() || 'Fester Alltags-Auslöser', complexity);
    setName('');
    setCue('');
    setComplexity('mittel');
    setShowForm(false);
  };

  const spinWheel = () => {
    if (spinning || rewards.length === 0) return;
    setSpinning(true);
    setSpunReward(null);
    window.setTimeout(() => {
      const pick = rewards[Math.floor(Math.random() * rewards.length)];
      setSpunReward(pick.label);
      setSpinning(false);
    }, 550);
  };

  const handleRewardAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReward.trim()) return;
    onAddReward(newReward.trim());
    setNewReward('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <section className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title">War Log & Gewohnheiten</h2>
            <p className="small-note">
              Realistisches Modell nach Lally (2010) & Buyalskaya (2023): 1 Aussetzer zerstört deinen
              Fortschritt nicht.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowForm((prev) => !prev)}
          >
            {showForm ? <X size={15} /> : <Plus size={15} />}
            {showForm ? 'Schließen' : 'Neu'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={submitHabit} style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <div className="field">
              <label htmlFor="hab-name">Gewohnheit</label>
              <input
                id="hab-name"
                className="input"
                placeholder="z. B. 10 Min. Spaziergang nach Mittagessen"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="hab-cue">Fester Auslöser (Cue)</label>
              <input
                id="hab-cue"
                className="input"
                placeholder="Wann & wo genau?"
                value={cue}
                onChange={(e) => setCue(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="hab-comp">Komplexität (bestimmt Automatisierungsziel)</label>
              <select
                id="hab-comp"
                className="select"
                value={complexity}
                onChange={(e) => setComplexity(e.target.value as HabitComplexity)}
              >
                <option value="einfach">Einfach (~35 Tage, z. B. Glas Wasser / Notiz)</option>
                <option value="mittel">Mittel (~66 Tage, Lally-Median)</option>
                <option value="komplex">Komplex (~140 Tage, z. B. Sport / Sprache)</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Gewohnheit anlegen
            </button>
          </form>
        )}

        <div className="check-list">
          {habits.map((h) => {
            const stats = calculateAutomationProgress(h);
            const doneToday = h.logs.includes(today);
            const recent = getRecentDays(h, 14, today);
            const model = estimateSurvivorsOutOf100k(stats.completedDays);

            return (
              <article key={h.id} className="citation-item" style={{ gap: 9 }}>
                <div className="row-between" style={{ alignItems: 'flex-start' }}>
                  <button
                    type="button"
                    style={{ display: 'flex', gap: 10, alignItems: 'flex-start', textAlign: 'left', flex: 1, minWidth: 0 }}
                    onClick={() => onToggleHabitToday(h.id)}
                  >
                    <span className={`check-box ${doneToday ? 'checked' : ''}`} aria-hidden="true">
                      {doneToday && <Check size={14} strokeWidth={3} />}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="check-title">{h.name}</div>
                      <div className="small-note">{h.cue}</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    className="delete-btn"
                    aria-label="Gewohnheit löschen"
                    onClick={() => onDeleteHabit(h.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="row-between small-note">
                  <span>{getComplexityLabel(h.complexity)}</span>
                  <span className="mono">
                    {stats.completedDays} Tage · {stats.percentage}% automatisch
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${stats.percentage}%` }} />
                </div>

                <div className="habit-dots" aria-label="Verlauf der letzten 14 Tage">
                  {recent.map((day) => (
                    <span
                      key={day.date}
                      className={`habit-dot ${day.done ? 'done' : ''}`}
                      title={`${day.date}: ${day.done ? 'Erledigt' : 'Offen'}`}
                    />
                  ))}
                </div>

                <div className="row-between small-note">
                  <span>Du vs. 100.000: noch ~{model.remaining.toLocaleString('de-DE')} dabei</span>
                  <span className="tag-mini">{model.percentileLabel}</span>
                </div>

                {stats.missedOnlyOneRecently && (
                  <p className="small-note" style={{ color: 'var(--accent-primary-ink)' }}>
                    Ein einzelner fehlender Tag setzt deine Automatisierung nicht zurück – einfach heute ruhig weiter!
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title">Büroklammer-Zähler & Belohnungsrad</h2>
            <p className="small-note">
              Sinnvoll als Starthilfe für zähe Aufgaben. Wegen des Overjustification-Effekts (Deci 1999)
              nicht blind auf geliebte Hobbys anwenden.
            </p>
          </div>
          <span className="tag-mini vip mono">
            <Paperclip size={12} style={{ verticalAlign: 'middle', marginRight: 3 }} />
            {paperclips}
          </span>
        </div>

        <div className="form-row">
          <button type="button" className="btn btn-primary" onClick={onEarnPaperclip}>
            <Paperclip size={16} /> +1 Büroklammer
          </button>
          <button type="button" className="btn btn-warm" onClick={spinWheel} disabled={spinning}>
            <Dices size={16} /> {spinning ? 'Dreht…' : 'Rad drehen'}
          </button>
        </div>

        {spunReward && (
          <div className="wheel-result" aria-live="polite">
            Belohnung: {spunReward}
          </div>
        )}

        <div className="check-list">
          {rewards.map((r) => (
            <div key={r.id} className="station-row">
              <span>{r.label}</span>
              <button
                type="button"
                className="delete-btn"
                aria-label="Belohnung entfernen"
                onClick={() => onDeleteReward(r.id)}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleRewardAdd} className="inline-form">
          <input
            className="input"
            placeholder="Neue Mini-Belohnung ergänzen"
            value={newReward}
            onChange={(e) => setNewReward(e.target.value)}
          />
          <button type="submit" className="btn btn-secondary btn-sm">
            <Plus size={15} />
          </button>
        </form>
      </section>
    </div>
  );
}
