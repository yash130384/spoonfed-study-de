import { describe, expect, it } from 'vitest';
import {
  buildLossPlan,
  buildSchedule,
  calcBmr,
  createDefaultFit,
  locateSegment,
  mergeFit,
  movingAverage,
  totalSeconds,
} from '../lib/fitness';
import { GEARS, TRAINING_STATIONS } from '../data/training';

const ALL = TRAINING_STATIONS.map((s) => s.id);

describe('Training: Ablauf', () => {
  it('hat 5 Stationen und 4 Gänge', () => {
    expect(TRAINING_STATIONS).toHaveLength(5);
    expect(GEARS.map((g) => g.gear)).toEqual([1, 2, 3, 4]);
  });

  it('Gang 3 mit 60/60 ergibt 10 Minuten abzüglich der letzten Pause (9 Min.)', () => {
    const seg = buildSchedule(3, ALL, 60, 60);
    expect(seg).toHaveLength(9);
    expect(totalSeconds(seg)).toBe(9 * 60);
    expect(seg[seg.length - 1].kind).toBe('work');
  });

  it('Gang 1 hat keinen Timer', () => {
    expect(buildSchedule(1, ALL, 60, 60)).toEqual([]);
  });

  it('berücksichtigt nur ausgewählte Stationen in fester Reihenfolge', () => {
    const seg = buildSchedule(2, ['burpees', 'jungle-monkey'], 30, 15);
    expect(seg.filter((s) => s.kind === 'work').map((s) => s.stationId)).toEqual(['jungle-monkey', 'burpees']);
  });

  it('locateSegment findet Segment und Restzeit', () => {
    const seg = buildSchedule(3, ALL, 60, 60);
    expect(locateSegment(seg, 0)).toEqual({ index: 0, remaining: 60 });
    expect(locateSegment(seg, 61)).toEqual({ index: 1, remaining: 59 });
    expect(locateSegment(seg, totalSeconds(seg))).toBeNull();
  });
});

describe('Abnehmen', () => {
  it('berechnet den Grundumsatz nach Mifflin-St Jeor', () => {
    // 80 kg, 180 cm, 30 J., männlich: 800 + 1125 - 150 + 5 = 1780
    expect(calcBmr({ sex: 'm', age: 30, heightCm: 180, weightKg: 80 })).toBe(1780);
    // Frau, 60 kg, 165 cm, 30 J.: 600 + 1031.25 - 150 - 161 = 1320 (gerundet)
    expect(calcBmr({ sex: 'w', age: 30, heightCm: 165, weightKg: 60 })).toBe(1320);
  });

  it('begrenzt zu hohes Defizit und Mindestkalorien', () => {
    const base = createDefaultFit().body;
    const plan = buildLossPlan({ ...base, sex: 'w', weightKg: 55, heightCm: 160, age: 40, activity: 1.2, deficitKcal: 1500, targetKg: 50 });
    expect(plan.targetKcal).toBeGreaterThanOrEqual(1200);
    expect(plan.warnings.length).toBeGreaterThan(0);
  });

  it('schätzt kg pro Woche und Dauer', () => {
    const base = createDefaultFit().body;
    const plan = buildLossPlan({ ...base, deficitKcal: 550, weightKg: 90, targetKg: 80 });
    expect(plan.kgPerWeek).toBeCloseTo(0.5, 1);
    expect(plan.weeksToGoal).toBe(20);
    expect(plan.proteinGrams).toBe(144);
  });

  it('glättet den Gewichtsverlauf', () => {
    const avg = movingAverage([
      { date: '2026-01-01', kg: 80 },
      { date: '2026-01-02', kg: 82 },
    ]);
    expect(avg[1].kg).toBe(81);
  });

  it('mergeFit repariert ungültige Daten', () => {
    const m = mergeFit({ gear: 9 as never, selectedStations: ['x'], workSeconds: 9999 });
    expect(m.gear).toBe(3);
    expect(m.selectedStations).toHaveLength(5);
    expect(m.workSeconds).toBe(120);
  });
});
