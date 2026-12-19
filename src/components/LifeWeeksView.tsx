import { useMemo } from 'react';
import { calculateLifeWeeks } from '../lib/analytics';

interface LifeWeeksViewProps {
  birthYear: number;
  onUpdateBirthYear: (year: number) => void;
}

export function LifeWeeksView({ birthYear, onUpdateBirthYear }: LifeWeeksViewProps) {
  const stats = useMemo(() => calculateLifeWeeks(birthYear, 85), [birthYear]);

  // Kompakt: 85 Reihen à 52 Wochen = 4.420 kleine Felder
  const cells = useMemo(() => {
    const arr: string[] = [];
    for (let i = 0; i < stats.totalWeeks; i += 1) {
      if (i < stats.livedWeeks) arr.push('lived');
      else if (i === stats.livedWeeks) arr.push('current');
      else arr.push('');
    }
    return arr;
  }, [stats.totalWeeks, stats.livedWeeks]);

  return (
    <section className="card">
      <div className="row-between">
        <div>
          <h2 className="section-title">Dein Leben in Wochen</h2>
          <p className="small-note">
            Richtwert: 85 Jahre ({stats.totalWeeks.toLocaleString('de-DE')} Wochen) – als ruhige Perspektive
            für echte Prioritäten.
          </p>
        </div>
        <div className="field" style={{ width: 116, flexShrink: 0 }}>
          <label htmlFor="life-birth-year">Jahrgang</label>
          <input
            id="life-birth-year"
            type="number"
            inputMode="numeric"
            min={1925}
            max={2020}
            className="input mono"
            style={{ padding: '7px 10px', textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}
            value={birthYear}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (Number.isFinite(v) && v >= 1920 && v <= 2020) {
                onUpdateBirthYear(v);
              }
            }}
          />
        </div>
      </div>

      <div className="stat-row">
        <div className="stat-tile">
          <span className="stat-value">{stats.livedWeeks.toLocaleString('de-DE')}</span>
          <span className="stat-label">Gelebt ({stats.percentLived} %)</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{stats.remainingWeeks.toLocaleString('de-DE')}</span>
          <span className="stat-label">Offen (Richtwert)</span>
        </div>
        <div className="stat-tile">
          <span className="stat-value">{stats.currentAgeYears}</span>
          <span className="stat-label">Jahre alt</span>
        </div>
      </div>

      <div className="life-weeks-wrap" aria-label="Raster aller 4.420 Lebenswochen">
        <div className="life-weeks-grid">
          {cells.map((cls, idx) => (
            <span key={idx} className={`life-week-cell ${cls}`} />
          ))}
        </div>
      </div>

      <div className="row-wrap small-note" style={{ gap: 12 }}>
        <span>● Grün = gelebte Wochen</span>
        <span style={{ color: 'var(--accent-secondary-ink)' }}>● Terrakotta = diese Woche</span>
        <span>● Hell = offene Wochen</span>
      </div>

      <div className="detail-box fact-box">
        <strong style={{ fontSize: '0.88rem' }}>Reflexionsfrage für diese Woche</strong>
        <p className="muted">
          Wenn nur eine einzige Sache in dieser Woche wirklich zählen würde – was wäre es?
        </p>
      </div>
    </section>
  );
}
