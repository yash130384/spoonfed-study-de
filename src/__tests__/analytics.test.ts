import { describe, expect, it } from 'vitest';
import {
  calculateAutomationProgress,
  calculateLifeWeeks,
  estimateSurvivorsOutOf100k,
  getDaysUntil,
} from '../lib/analytics';
import { getCurrentEnergySlot, sortTasksForEnergy } from '../lib/energy';
import { addDaysIso, formatDateIso } from '../lib/sm2';
import type { Habit, ImpactTask } from '../types/app';

describe('Analytik, Gewohnheiten & Energie-Logik', () => {
  it('bestraft 1 verpassten Tag nicht mit einem Reset auf 0 (Lally et al. 2010)', () => {
    const today = formatDateIso();
    const logs = [
      addDaysIso(today, -6),
      addDaysIso(today, -5),
      addDaysIso(today, -4),
      addDaysIso(today, -3),
      addDaysIso(today, -2),
      // gestern bewusst ausgelassen!
    ];
    const habit: Habit = {
      id: 'h1',
      name: 'Lesen',
      cue: 'Morgens',
      complexity: 'mittel',
      logs,
      createdAt: addDaysIso(today, -10),
    };
    const stats = calculateAutomationProgress(habit);
    expect(stats.completedDays).toBe(5);
    expect(stats.percentage).toBeGreaterThan(15);
    expect(stats.missedOnlyOneRecently).toBe(true);
  });

  it('berechnet unterschiedliche Automatisierungsziele je Komplexität', () => {
    const today = formatDateIso();
    const logs = Array.from({ length: 20 }, (_, i) => addDaysIso(today, -i));
    const simple = calculateAutomationProgress({
      id: 's', name: 'Wasser', cue: 'Aufstehen', complexity: 'einfach', logs, createdAt: today,
    });
    const complex = calculateAutomationProgress({
      id: 'c', name: 'Training', cue: 'Nach Arbeit', complexity: 'komplex', logs, createdAt: today,
    });
    expect(simple.percentage).toBeGreaterThan(complex.percentage);
  });

  it('liefert fallende Durchhaltekurve im „Du vs. 100.000“-Modell', () => {
    const day0 = estimateSurvivorsOutOf100k(0);
    const day30 = estimateSurvivorsOutOf100k(30);
    const day90 = estimateSurvivorsOutOf100k(90);
    expect(day0.remaining).toBe(100000);
    expect(day30.remaining).toBeLessThan(day0.remaining);
    expect(day90.remaining).toBeLessThan(day30.remaining);
  });

  it('berechnet Lebenswochen und Countdown korrekt', () => {
    const now = new Date(2026, 11, 19);
    const life = calculateLifeWeeks(1996, 85, now);
    expect(life.totalWeeks).toBe(4420);
    expect(life.livedWeeks).toBeGreaterThan(1500);
    expect(life.livedWeeks + life.remainingWeeks).toBe(life.totalWeeks);
    expect(getDaysUntil('2026-12-26', '2026-12-19')).toBe(7);
  });

  it('sortiert Aufgaben passend zum Chronotyp & aktuellen Energie-Level', () => {
    const morningEarly = getCurrentEnergySlot('frueh', 8);
    const morningLate = getCurrentEnergySlot('spaet', 8);
    expect(morningEarly.level).toBe(3);
    expect(morningLate.level).toBe(1);

    const tasks: ImpactTask[] = [
      { id: '1', title: 'Schwer', impact: 3, energy: 3, isVip: false, done: false, createdAt: '' },
      { id: '2', title: 'Leicht', impact: 2, energy: 1, isVip: false, done: false, createdAt: '' },
    ];
    const sortedLow = sortTasksForEnergy(tasks, 1);
    expect(sortedLow[0].id).toBe('2');

    const sortedHigh = sortTasksForEnergy(tasks, 3);
    expect(sortedHigh[0].id).toBe('1');
  });
});
