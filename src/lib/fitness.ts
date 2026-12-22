import type { BodyProfile, FitState, TrainingGear, WeightEntry } from '../types/app';
import { GEAR_MAP, TRAINING_STATIONS } from '../data/training';

/* ---------- Workout-Ablauf ---------- */

export interface WorkoutSegment {
  kind: 'work' | 'rest';
  stationId: string;
  seconds: number;
}

/**
 * Baut den Timer-Ablauf: je Station Arbeit + Pause (nach der letzten Station keine Pause).
 * Gang 1 hat keinen Timer (nur Abhaken) und liefert eine leere Liste.
 */
export function buildSchedule(
  gear: TrainingGear,
  stationIds: string[],
  workSeconds: number,
  restSeconds: number
): WorkoutSegment[] {
  if (!GEAR_MAP[gear].timed) return [];
  const valid = TRAINING_STATIONS.map((s) => s.id).filter((id) => stationIds.includes(id));
  const work = Math.max(5, Math.round(workSeconds));
  const rest = Math.max(0, Math.round(restSeconds));
  const segments: WorkoutSegment[] = [];
  valid.forEach((id, idx) => {
    segments.push({ kind: 'work', stationId: id, seconds: work });
    if (rest > 0 && idx < valid.length - 1) {
      segments.push({ kind: 'rest', stationId: id, seconds: rest });
    }
  });
  return segments;
}

export function totalSeconds(segments: WorkoutSegment[]): number {
  return segments.reduce((sum, s) => sum + s.seconds, 0);
}

/** Findet das aktive Segment und die Restzeit darin für eine verstrichene Zeit. */
export function locateSegment(
  segments: WorkoutSegment[],
  elapsed: number
): { index: number; remaining: number } | null {
  let acc = 0;
  for (let i = 0; i < segments.length; i++) {
    const end = acc + segments[i].seconds;
    if (elapsed < end) return { index: i, remaining: end - elapsed };
    acc = end;
  }
  return null;
}

export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/* ---------- Körper & Abnehmen ---------- */

/** Grundumsatz nach Mifflin-St Jeor (1990), kcal/Tag. */
export function calcBmr(p: Pick<BodyProfile, 'sex' | 'age' | 'heightCm' | 'weightKg'>): number {
  const base = 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age;
  return Math.round(base + (p.sex === 'm' ? 5 : -161));
}

export function calcTdee(p: BodyProfile): number {
  return Math.round(calcBmr(p) * p.activity);
}

export function calcBmi(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  return m > 0 ? Math.round((weightKg / (m * m)) * 10) / 10 : 0;
}

export interface LossPlan {
  bmr: number;
  tdee: number;
  targetKcal: number;
  /** tatsächlich verwendetes Defizit (nach Sicherheitsgrenzen) */
  deficit: number;
  /** erwarteter Verlust in kg/Woche (Faustregel ≈ 7700 kcal/kg, nur Näherung) */
  kgPerWeek: number;
  weeksToGoal: number | null;
  proteinGrams: number;
  warnings: string[];
}

export const MIN_KCAL = { m: 1500, w: 1200 } as const;

export function buildLossPlan(p: BodyProfile): LossPlan {
  const bmr = calcBmr(p);
  const tdee = calcTdee(p);
  const warnings: string[] = [];
  let deficit = Math.max(0, Math.round(p.deficitKcal));

  const maxByRate = Math.round(((p.weightKg * 0.01) * 7700) / 7); // max. ~1 % Körpergewicht/Woche
  if (deficit > maxByRate) {
    deficit = maxByRate;
    warnings.push('Defizit auf ca. 1 % Körpergewicht pro Woche begrenzt – schnellerer Verlust erhöht das Risiko für Muskelabbau.');
  }
  let targetKcal = tdee - deficit;
  const floor = MIN_KCAL[p.sex];
  if (targetKcal < floor) {
    targetKcal = floor;
    deficit = Math.max(0, tdee - floor);
    warnings.push(`Unter ${floor} kcal/Tag nicht ohne ärztliche Begleitung – Ziel wurde angehoben.`);
  }
  if (p.targetKg >= p.weightKg) {
    warnings.push('Zielgewicht liegt nicht unter dem aktuellen Gewicht – kein Defizit nötig.');
  }
  const kgPerWeek = Math.round(((deficit * 7) / 7700) * 100) / 100;
  const toLose = p.weightKg - p.targetKg;
  const weeksToGoal = toLose > 0 && kgPerWeek > 0 ? Math.ceil(toLose / kgPerWeek) : null;
  // Evidenz (Morton 2018): Plateau des Muskelzuwachses bei ~1,6 g/kg; im Defizit bis 2,2 g/kg sinnvoll.
  const proteinGrams = Math.round(p.weightKg * 1.6);
  return { bmr, tdee, targetKcal, deficit, kgPerWeek, weeksToGoal, proteinGrams, warnings };
}

export function sortedWeights(log: WeightEntry[]): WeightEntry[] {
  return [...log].sort((a, b) => a.date.localeCompare(b.date));
}

/** Gleitender Durchschnitt über bis zu 7 Einträge (glättet Wasserschwankungen). */
export function movingAverage(log: WeightEntry[], window = 7): { date: string; kg: number }[] {
  const sorted = sortedWeights(log);
  return sorted.map((e, i) => {
    const slice = sorted.slice(Math.max(0, i - window + 1), i + 1);
    const avg = slice.reduce((sum, x) => sum + x.kg, 0) / slice.length;
    return { date: e.date, kg: Math.round(avg * 10) / 10 };
  });
}

/* ---------- Defaults ---------- */

export function createDefaultFit(): FitState {
  return {
    gear: 3,
    power: false,
    selectedStations: TRAINING_STATIONS.map((s) => s.id),
    workSeconds: GEAR_MAP[3].defaultWork,
    restSeconds: GEAR_MAP[3].defaultRest,
    body: {
      sex: 'm',
      age: 35,
      heightCm: 175,
      weightKg: 80,
      targetKg: 75,
      activity: 1.375,
      deficitKcal: 400,
    },
    weightLog: [],
    workoutLog: [],
  };
}

function num(v: unknown, fallback: number, min: number, max: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}

export function mergeFit(input: Partial<FitState> | undefined): FitState {
  const d = createDefaultFit();
  if (!input || typeof input !== 'object') return d;
  const b = (input.body ?? {}) as Partial<BodyProfile>;
  const validIds = TRAINING_STATIONS.map((s) => s.id);
  const stations = Array.isArray(input.selectedStations)
    ? input.selectedStations.filter((id) => validIds.includes(id))
    : d.selectedStations;
  const gear = [1, 2, 3, 4].includes(input.gear as number) ? (input.gear as TrainingGear) : d.gear;
  return {
    gear,
    power: input.power === true,
    selectedStations: stations.length > 0 ? stations : d.selectedStations,
    workSeconds: num(input.workSeconds, d.workSeconds, 10, 120),
    restSeconds: num(input.restSeconds, d.restSeconds, 0, 120),
    body: {
      sex: b.sex === 'w' ? 'w' : 'm',
      age: num(b.age, d.body.age, 14, 100),
      heightCm: num(b.heightCm, d.body.heightCm, 120, 230),
      weightKg: num(b.weightKg, d.body.weightKg, 30, 300),
      targetKg: num(b.targetKg, d.body.targetKg, 30, 300),
      activity: num(b.activity, d.body.activity, 1.2, 1.9),
      deficitKcal: num(b.deficitKcal, d.body.deficitKcal, 0, 1500),
    },
    weightLog: Array.isArray(input.weightLog)
      ? input.weightLog.filter((e) => e && typeof e.date === 'string' && typeof e.kg === 'number')
      : d.weightLog,
    workoutLog: Array.isArray(input.workoutLog) ? input.workoutLog : d.workoutLog,
  };
}
