import type { Habit, HabitComplexity } from '../types/app';
import { addDaysIso, formatDateIso } from './sm2';

/**
 * Realistische Automatisierungs-Richtwerte nach:
 * Lally et al. (2010): Median 66 Tage (18–254 Tage)
 * Buyalskaya et al. (2023, PNAS): ~14–40 Tage einfache Routinen, 122–226 Tage komplexe Gym-Habits
 */
export function getTargetDaysForComplexity(complexity: HabitComplexity): number {
  switch (complexity) {
    case 'einfach':
      return 35;
    case 'mittel':
      return 66;
    case 'komplex':
      return 140;
  }
}

export function getComplexityLabel(complexity: HabitComplexity): string {
  switch (complexity) {
    case 'einfach':
      return 'Einfach (~35 Tage)';
    case 'mittel':
      return 'Mittel (~66 Tage)';
    case 'komplex':
      return 'Komplex (~140 Tage)';
  }
}

/**
 * Berechnet den geschätzten Automatisierungsfortschritt (0..100).
 * Wichtig: Folgt Lally et al. (2010) – ein einzelner verpasster Tag setzt NICHT auf 0 zurück.
 */
export function calculateAutomationProgress(habit: Habit): {
  completedDays: number;
  targetDays: number;
  percentage: number;
  currentStreak: number;
  missedOnlyOneRecently: boolean;
} {
  const uniqueLogs = Array.from(new Set(habit.logs)).sort();
  const completedDays = uniqueLogs.length;
  const targetDays = getTargetDaysForComplexity(habit.complexity);

  // Asymptotische Annäherung wie in der Lally-Kurve
  const percentage = Math.min(
    100,
    Math.round((1 - Math.exp((-3 * completedDays) / targetDays)) * 100)
  );

  const logSet = new Set(uniqueLogs);
  const today = formatDateIso();
  const yesterday = addDaysIso(today, -1);

  let cursor = logSet.has(today) ? today : yesterday;
  let currentStreak = 0;
  while (logSet.has(cursor)) {
    currentStreak += 1;
    cursor = addDaysIso(cursor, -1);
  }

  const twoDaysAgo = addDaysIso(today, -2);
  const missedOnlyOneRecently =
    !logSet.has(yesterday) && (logSet.has(twoDaysAgo) || logSet.has(today)) && completedDays > 0;

  return {
    completedDays,
    targetDays,
    percentage,
    currentStreak,
    missedOnlyOneRecently,
  };
}

/**
 * Liefert die letzten N Tage (ältestes zuerst) inkl. erledigt-Status.
 */
export function getRecentDays(habit: Habit, days = 14, today: string = formatDateIso()) {
  const set = new Set(habit.logs);
  const result: { date: string; done: boolean }[] = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    const date = addDaysIso(today, -i);
    result.push({ date, done: set.has(date) });
  }
  return result;
}

/**
 * „Du vs. 100.000“-Durchhalte-Kurve (illustratives Motivationsmodell,
 * inspiriert von @spoonfedstudy – KEINE reale Bevölkerungsstatistik).
 */
export function estimateSurvivorsOutOf100k(completedDays: number): {
  remaining: number;
  droppedOut: number;
  percentileLabel: string;
} {
  const clamped = Math.max(0, completedDays);
  // Realistisch abflachende Aussteigerkurve: nach Tag 7 ~58k, Tag 30 ~22k, Tag 66 ~8k, Tag 90 ~5k
  const remaining = Math.max(120, Math.round(100000 * Math.exp(-0.046 * clamped * 0.72)));
  const droppedOut = Math.max(0, 100000 - remaining);
  const topPercent = Math.max(0.2, Math.round((remaining / 1000) * 10) / 10);
  return {
    remaining,
    droppedOut,
    percentileLabel: `Top ${topPercent.toString().replace('.', ',')} % (Modell)`,
  };
}

/**
 * Lebenswochen-Berechnung auf Basis Geburtsjahr & 85 Jahren Richtwert.
 */
export function calculateLifeWeeks(
  birthYear: number,
  lifeExpectancyYears = 85,
  now: Date = new Date()
): {
  totalWeeks: number;
  livedWeeks: number;
  remainingWeeks: number;
  percentLived: number;
  currentAgeYears: number;
} {
  const safeBirthYear = Math.min(now.getFullYear() - 5, Math.max(1920, Math.round(birthYear)));
  const totalWeeks = lifeExpectancyYears * 52;
  const start = new Date(safeBirthYear, 0, 1).getTime();
  const diffWeeks = Math.floor((now.getTime() - start) / (1000 * 60 * 60 * 24 * 7));
  const livedWeeks = Math.max(0, Math.min(totalWeeks, diffWeeks));
  const remainingWeeks = Math.max(0, totalWeeks - livedWeeks);
  const percentLived = Math.round((livedWeeks / totalWeeks) * 100);
  const currentAgeYears = Math.max(0, now.getFullYear() - safeBirthYear);

  return {
    totalWeeks,
    livedWeeks,
    remainingWeeks,
    percentLived,
    currentAgeYears,
  };
}

export function getDaysUntil(dateIso: string, today: string = formatDateIso()): number {
  const [ty, tm, td] = today.split('-').map(Number);
  const [dy, dm, dd] = dateIso.split('-').map(Number);
  const t = new Date(ty, tm - 1, td).getTime();
  const d = new Date(dy, dm - 1, dd).getTime();
  return Math.round((d - t) / (1000 * 60 * 60 * 24));
}
