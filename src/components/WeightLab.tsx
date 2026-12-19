import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { buildLossPlan, calcBmi, movingAverage, sortedWeights } from '../lib/fitness';
import { formatDateIso } from '../lib/sm2';
import type { BodyProfile, FitState } from '../types/app';

interface WeightLabProps {
  fit: FitState;
  onChange: (patch: Partial<FitState>) => void;
}

const ACTIVITY_OPTIONS: { value: number; label: string }[] = [
  { value: 1.2, label: 'Kaum Bewegung (Schreibtisch)' },
  { value: 1.375, label: 'Leicht aktiv (1–3 Einheiten/Woche)' },
  { value: 1.55, label: 'Mäßig aktiv (3–5 Einheiten/Woche)' },
  { value: 1.725, label: 'Sehr aktiv (6–7 Einheiten/Woche)' },
];

function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const w = 300;
  const h = 70;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values
    .map((v, i) => `${(i / (values.length - 1)) * w},${h - 6 - ((v - min) / span) * (h - 12)}`)
    .join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} role="img" aria-label="Gewichtsverlauf (Trend)">
      <polyline points={pts} fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function WeightLab({ fit, onChange }: WeightLabProps) {
  const b = fit.body;
  const plan = buildLossPlan(b);
  const [entryKg, setEntryKg] = useState('');
  const sorted = sortedWeights(fit.weightLog);
  const trend = movingAverage(fit.weightLog);
  const latest = sorted[sorted.length - 1];
  const first = sorted[0];

  const setBody = (patch: Partial<BodyProfile>) => onChange({ body: { ...b, ...patch } });
  const numField = (key: keyof BodyProfile, v: string) => {
    const n = Number(v.replace(',', '.'));
    if (Number.isFinite(n)) setBody({ [key]: n } as Partial<BodyProfile>);
  };

  const addWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const kg = Number(entryKg.replace(',', '.'));
    if (!Number.isFinite(kg) || kg < 30 || kg > 300) return;
    const date = formatDateIso();
    const rest = fit.weightLog.filter((w) => w.date !== date);
    onChange({ weightLog: [...rest, { date, kg: Math.round(kg * 10) / 10 }], body: { ...b, weightKg: kg } });
    setEntryKg('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Abnehm-Rechner</h2>
            <p className="small-note">
              Fettabbau entsteht durch ein Kaloriendefizit. Training erhält dabei die Muskeln.
            </p>
          </div>
        </div>

        <div className="segmented cols-2" role="tablist" aria-label="Geschlecht">
          <button type="button" role="tab" aria-selected={b.sex === 'm'} className={b.sex === 'm' ? 'active' : ''} onClick={() => setBody({ sex: 'm' })}>
            Männlich
          </button>
          <button type="button" role="tab" aria-selected={b.sex === 'w'} className={b.sex === 'w' ? 'active' : ''} onClick={() => setBody({ sex: 'w' })}>
            Weiblich
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
          <div className="field">
            <label htmlFor="b-age">Alter</label>
            <input id="b-age" className="input" inputMode="numeric" value={b.age} onChange={(e) => numField('age', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="b-height">Größe (cm)</label>
            <input id="b-height" className="input" inputMode="numeric" value={b.heightCm} onChange={(e) => numField('heightCm', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="b-weight">Gewicht (kg)</label>
            <input id="b-weight" className="input" inputMode="decimal" value={b.weightKg} onChange={(e) => numField('weightKg', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="b-target">Zielgewicht (kg)</label>
            <input id="b-target" className="input" inputMode="decimal" value={b.targetKg} onChange={(e) => numField('targetKg', e.target.value)} />
          </div>
        </div>
        <div className="field" style={{ marginTop: 10 }}>
          <label htmlFor="b-activity">Aktivitätslevel</label>
          <select id="b-activity" className="select" value={b.activity} onChange={(e) => setBody({ activity: Number(e.target.value) })}>
            {ACTIVITY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field" style={{ marginTop: 10 }}>
          <label htmlFor="b-deficit">Tägliches Defizit: {b.deficitKcal} kcal</label>
          <input id="b-deficit" type="range" min={0} max={1000} step={50} value={b.deficitKcal} onChange={(e) => setBody({ deficitKcal: Number(e.target.value) })} />
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Dein Plan</h2>
            <p className="small-note">Schätzwerte (Mifflin-St Jeor) – Individuelle Abweichungen von ±10 % sind normal.</p>
          </div>
        </div>
        <div className="stat-row">
          <div className="stat-tile">
            <span className="stat-value">{plan.tdee}</span>
            <span className="stat-label">Verbrauch kcal/Tag</span>
          </div>
          <div className="stat-tile">
            <span className="stat-value">{plan.targetKcal}</span>
            <span className="stat-label">Ziel kcal/Tag</span>
          </div>
          <div className="stat-tile">
            <span className="stat-value">{plan.proteinGrams} g</span>
            <span className="stat-label">Protein/Tag</span>
          </div>
        </div>
        <p style={{ fontSize: '0.9rem', marginTop: 10 }}>
          Grundumsatz {plan.bmr} kcal · BMI {calcBmi(b.weightKg, b.heightCm)} · erwartet ca. {plan.kgPerWeek.toString().replace('.', ',')} kg/Woche
          {plan.weeksToGoal ? ` · Ziel in ca. ${plan.weeksToGoal} Wochen` : ''}.
        </p>
        {plan.warnings.map((w) => (
          <p key={w} className="small-note" style={{ color: 'var(--accent-secondary-ink)', marginTop: 6 }}>
            Hinweis: {w}
          </p>
        ))}
        <p className="small-note" style={{ marginTop: 8 }}>
          Die „7700 kcal = 1 kg“-Regel ist nur eine Näherung; der Körper passt seinen Verbrauch an, sodass der Verlust über die Zeit
          langsamer wird (Hall et al. 2011). Protein ~1,6 g/kg unterstützt den Muskelerhalt (Morton et al. 2018). Kein Ersatz für ärztliche Beratung –
          bei Vorerkrankungen oder Essstörungen bitte medizinisch begleiten lassen.
        </p>
      </section>

      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Gewichtsverlauf</h2>
            <p className="small-note">Morgens nüchtern wiegen; das 7-Tage-Mittel glättet Wasserschwankungen.</p>
          </div>
        </div>
        <form onSubmit={addWeight} style={{ display: 'flex', gap: 8 }}>
          <input
            className="input"
            inputMode="decimal"
            placeholder="Heute (kg), z. B. 79,6"
            aria-label="Gewicht heute in kg"
            value={entryKg}
            onChange={(e) => setEntryKg(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Eintragen
          </button>
        </form>
        {sorted.length > 0 && latest && first && (
          <>
            <p style={{ marginTop: 10, fontSize: '0.9rem' }}>
              Aktuell {latest.kg.toString().replace('.', ',')} kg · seit Start {(latest.kg - first.kg > 0 ? '+' : '') + (Math.round((latest.kg - first.kg) * 10) / 10).toString().replace('.', ',')} kg
            </p>
            <Sparkline values={trend.map((t) => t.kg)} />
            <div className="check-list" style={{ marginTop: 6 }}>
              {sorted.slice(-5).reverse().map((w) => (
                <div key={w.date} className="station-row">
                  <span>{new Date(w.date).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
                  <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="mono">{w.kg.toString().replace('.', ',')} kg</span>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="Eintrag löschen"
                      onClick={() => onChange({ weightLog: fit.weightLog.filter((x) => x.date !== w.date) })}
                    >
                      <Trash2 size={15} />
                    </button>
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
