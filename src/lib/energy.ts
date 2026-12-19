import type { Chronotype, ImpactTask } from '../types/app';

export interface EnergySlot {
  hour: number;
  label: string;
  level: 1 | 2 | 3; // 1 = niedrig, 2 = mittel, 3 = hoch
  heightPct: number;
}

const ENERGY_PROFILES: Record<Chronotype, EnergySlot[]> = {
  frueh: [
    { hour: 7, label: '07', level: 3, heightPct: 92 },
    { hour: 9, label: '09', level: 3, heightPct: 100 },
    { hour: 11, label: '11', level: 2, heightPct: 72 },
    { hour: 13, label: '13', level: 1, heightPct: 38 },
    { hour: 15, label: '15', level: 2, heightPct: 68 },
    { hour: 17, label: '17', level: 2, heightPct: 56 },
    { hour: 19, label: '19', level: 1, heightPct: 38 },
    { hour: 21, label: '21', level: 1, heightPct: 24 },
  ],
  normal: [
    { hour: 8, label: '08', level: 2, heightPct: 70 },
    { hour: 10, label: '10', level: 3, heightPct: 98 },
    { hour: 12, label: '12', level: 2, heightPct: 66 },
    { hour: 14, label: '14', level: 1, heightPct: 40 },
    { hour: 16, label: '16', level: 3, heightPct: 86 },
    { hour: 18, label: '18', level: 2, heightPct: 62 },
    { hour: 20, label: '20', level: 1, heightPct: 42 },
    { hour: 22, label: '22', level: 1, heightPct: 26 },
  ],
  spaet: [
    { hour: 9, label: '09', level: 1, heightPct: 36 },
    { hour: 11, label: '11', level: 2, heightPct: 68 },
    { hour: 13, label: '13', level: 2, heightPct: 58 },
    { hour: 15, label: '15', level: 2, heightPct: 76 },
    { hour: 17, label: '17', level: 3, heightPct: 98 },
    { hour: 19, label: '19', level: 3, heightPct: 92 },
    { hour: 21, label: '21', level: 2, heightPct: 66 },
    { hour: 23, label: '23', level: 1, heightPct: 32 },
  ],
};

export function getEnergyProfile(chronotype: Chronotype): EnergySlot[] {
  return ENERGY_PROFILES[chronotype];
}

export function getCurrentEnergySlot(chronotype: Chronotype, hour: number = new Date().getHours()): EnergySlot {
  const slots = ENERGY_PROFILES[chronotype];
  let best = slots[0];
  let minDist = Math.abs(hour - slots[0].hour);
  for (const slot of slots) {
    const dist = Math.abs(hour - slot.hour);
    if (dist < minDist) {
      minDist = dist;
      best = slot;
    }
  }
  return best;
}

export function getEnergyAdvice(level: 1 | 2 | 3): { label: string; hint: string } {
  switch (level) {
    case 3:
      return {
        label: 'Energie-Hoch',
        hint: 'Ideal für schwierige Aufgaben mit hoher Wirkung (VIP-Block).',
      };
    case 2:
      return {
        label: 'Stabile Energie',
        hint: 'Gut geeignet für strukturierte Umsetzung, Active Recall oder Planung.',
      };
    case 1:
      return {
        label: 'Erholungs-Phase',
        hint: 'Besser Routine, Bewegung, Power-Nap (10 Min.) oder Abend-Abschluss.',
      };
  }
}

/**
 * Empfiehlt offene Aufgaben passend zum aktuellen Energie-Level (Impact zuerst,
 * Energiekosten möglichst ≤ aktuelles Level).
 */
export function sortTasksForEnergy(tasks: ImpactTask[], energyLevel: 1 | 2 | 3): ImpactTask[] {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (a.isVip !== b.isVip) return a.isVip ? -1 : 1;

    const aFits = a.energy <= energyLevel ? 1 : 0;
    const bFits = b.energy <= energyLevel ? 1 : 0;
    if (aFits !== bFits) return bFits - aFits;

    if (a.impact !== b.impact) return b.impact - a.impact;
    return b.energy - a.energy;
  });
}

export function getChronotypeLabel(chronotype: Chronotype): string {
  switch (chronotype) {
    case 'frueh':
      return 'Frühtyp (Lerche)';
    case 'normal':
      return 'Normaltyp';
    case 'spaet':
      return 'Spättyp (Eule)';
  }
}
