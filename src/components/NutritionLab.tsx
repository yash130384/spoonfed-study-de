import {
  Check,
  ChevronDown,
  ChevronUp,
  Droplets,
  Minus,
  Plus,
  Utensils,
} from 'lucide-react';
import { useState } from 'react';
import {
  NUTRITION_GLASS_LITERS,
  NUTRITION_GUIDELINES,
  NUTRITION_WATER_MAX_GLASSES,
  NUTRITION_WATER_TARGET_GLASSES,
  QUICK_MEAL_BLOCKS,
} from '../data/nutrition';
import type { FitState, NutritionDay } from '../types/app';
import { WeightLab } from './WeightLab';

interface NutritionLabProps {
  todayNutrition: NutritionDay;
  fit: FitState;
  onUpdateNutrition: (patch: Partial<NutritionDay>) => void;
  onChangeFit: (patch: Partial<FitState>) => void;
}

type NutritionBoolKey =
  | 'proteinAnchor'
  | 'veggies'
  | 'wholeFoods'
  | 'noLateCaffeine';

const CHECK_ITEMS: { key: NutritionBoolKey; label: string; hint: string }[] = [
  {
    key: 'proteinAnchor',
    label: 'Protein-Anker bei jeder Hauptmahlzeit',
    hint: 'Richtwert ca. 1,6–2,2 g/kg Zielgewicht über den Tag verteilt.',
  },
  {
    key: 'veggies',
    label: '2+ Portionen Gemüse oder Obst',
    hint: 'Liefert Volumen, Ballaststoffe und Mikronährstoffe.',
  },
  {
    key: 'wholeFoods',
    label: 'Überwiegend vollwertig (80/20-Regel)',
    hint: '80 % unverarbeitete Basis, 20 % flexibler Spielraum.',
  },
  {
    key: 'noLateCaffeine',
    label: 'Kein Koffein 8 h vor dem Schlaf',
    hint: 'Schützt Tiefschlaf und Erholungsqualität.',
  },
];

export function NutritionLab({
  todayNutrition,
  fit,
  onUpdateNutrition,
  onChangeFit,
}: NutritionLabProps) {
  const [guidesOpen, setGuidesOpen] = useState(false);

  const glasses = Math.max(
    0,
    Math.min(NUTRITION_WATER_MAX_GLASSES, todayNutrition.waterGlasses)
  );
  const litersFormatted = new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(glasses * NUTRITION_GLASS_LITERS);

  const setGlasses = (next: number) => {
    const clamped = Math.max(0, Math.min(NUTRITION_WATER_MAX_GLASSES, next));
    onUpdateNutrition({ waterGlasses: clamped });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Daily Nutrition & Water Check-in */}
      <section className="card">
        <div className="card-header">
          <div className="card-header-left">
            <h2 className="section-title">Täglicher Ernährungs- &amp; Wasser-Check-in</h2>
            <p className="small-note">
              Einfache Alltags-Anker statt komplizierter Diätpläne.
            </p>
          </div>
        </div>

        {/* Water Tracker */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            padding: '10px 12px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-surface-subtle)',
          }}
        >
          <div className="row-between">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 600,
                fontSize: '0.88rem',
              }}
            >
              <Droplets size={16} aria-hidden="true" />
              Wasser (à 250 ml)
            </span>
            <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              {glasses} / {NUTRITION_WATER_TARGET_GLASSES} Gläser ({litersFormatted} L)
            </span>
          </div>

          <div className="row-between" style={{ gap: 8 }}>
            <div className="water-dots" aria-label="Wassergläser heute">
              {Array.from({ length: NUTRITION_WATER_MAX_GLASSES }, (_, i) => {
                const count = i + 1;
                const filled = count <= glasses;
                return (
                  <button
                    key={count}
                    type="button"
                    className={`water-dot ${filled ? 'filled' : ''}`}
                    aria-label={`${count} ${count === 1 ? 'Glas' : 'Gläser'} Wasser markieren`}
                    aria-pressed={filled}
                    onClick={() => setGlasses(filled && glasses === count ? count - 1 : count)}
                  >
                    {count}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              <button
                type="button"
                className="water-btn"
                aria-label="Ein Glas weniger"
                disabled={glasses <= 0}
                onClick={() => setGlasses(glasses - 1)}
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                className="water-btn"
                aria-label="Ein Glas mehr"
                disabled={glasses >= NUTRITION_WATER_MAX_GLASSES}
                onClick={() => setGlasses(glasses + 1)}
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Daily Check Toggles */}
        <div className="check-list">
          {CHECK_ITEMS.map((item) => {
            const checked = todayNutrition[item.key];
            return (
              <button
                key={item.key}
                type="button"
                className="check-row"
                aria-pressed={checked}
                onClick={() => onUpdateNutrition({ [item.key]: !checked })}
              >
                <span className={`check-box ${checked ? 'checked' : ''}`} aria-hidden="true">
                  {checked && <Check size={14} strokeWidth={2.8} />}
                </span>
                <span className="check-content">
                  <span className={`check-title ${checked ? 'done' : ''}`}>{item.label}</span>
                  <span className="check-meta">{item.hint}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Optional Daily Note */}
        <div className="field">
          <label htmlFor="nutrition-note">Kurze Notiz zum Essen heute</label>
          <input
            id="nutrition-note"
            className="input"
            placeholder="z. B. Skyr am Morgen, abends Ofengemüse…"
            value={todayNutrition.note}
            onChange={(e) => onUpdateNutrition({ note: e.target.value })}
          />
        </div>
      </section>

      {/* Collapsible Guidelines & Meal Ideas */}
      <section className="card">
        <button
          type="button"
          className="row-between"
          aria-expanded={guidesOpen}
          onClick={() => setGuidesOpen((v) => !v)}
          style={{ width: '100%', textAlign: 'left' }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: 'var(--font-display)',
              fontSize: '1.12rem',
              fontWeight: 600,
            }}
          >
            <Utensils size={18} aria-hidden="true" />
            Ernährungs-Leitplanken &amp; Baukasten
          </span>
          {guidesOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {!guidesOpen && (
          <p className="small-note">
            6 evidenzbasierte Leitplanken (Protein-Anker, 80/20, Hydration, Koffein-Cutoff) und 5 schnelle Alltags-Kombis.
          </p>
        )}

        {guidesOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="check-list">
              {NUTRITION_GUIDELINES.map((g) => (
                <div key={g.id} className="detail-box fact-box" style={{ padding: 12, gap: 4 }}>
                  <div className="row-between">
                    <strong style={{ fontSize: '0.88rem' }}>{g.title}</strong>
                    <span className="tag-mini">{g.evidenceNote}</span>
                  </div>
                  <p className="small-note" style={{ color: 'var(--text-secondary)' }}>
                    {g.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="divider" />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h3 className="card-title">Schnelle Mahlzeiten-Bausteine (Protein + Gemüse + Vollwert)</h3>
              <div className="check-list">
                {QUICK_MEAL_BLOCKS.map((meal) => (
                  <div key={meal.id} className="station-row" style={{ alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{meal.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                        {meal.components}
                      </div>
                      <div className="small-note">{meal.tip}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Weight & Calorie Calculator */}
      <WeightLab fit={fit} onChange={onChangeFit} />
    </div>
  );
}
