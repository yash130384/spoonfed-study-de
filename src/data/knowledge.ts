import type { Category, KnowledgeModule, Pillar, PillarId, VerdictType } from '../types/app';
import { KNOWLEDGE_PART_1 } from './knowledgePart1';
import { KNOWLEDGE_PART_2 } from './knowledgePart2';

export const PILLARS: Pillar[] = [
  {
    id: 'koerper',
    name: 'Körper',
    shortName: 'Körper',
    description: 'Bodyweight-Training nach Mark Lauren, 10-Min-Pareto-Workouts und bewusste Belastungssteuerung.',
  },
  {
    id: 'gesundheit',
    name: 'Gesundheit',
    shortName: 'Gesundheit',
    description: 'Alltagstaugliche Ernährung, Hydration, Wim-Hof-Atmung & Kältereize sowie Schlafphysiologie.',
  },
  {
    id: 'mental',
    name: 'Mental',
    shortName: 'Mental',
    description: 'Fokus, Active Recall, Spaced Repetition, Gewohnheiten, Erholung und produktive Systeme.',
  },
];

export const PILLAR_MAP: Record<PillarId, Pillar> = Object.fromEntries(
  PILLARS.map((p) => [p.id, p])
) as Record<PillarId, Pillar>;

export const CATEGORIES: Category[] = [
  {
    id: 'lernen',
    name: 'Lernen & Gedächtnis',
    shortName: 'Lernen',
    description: 'Active Recall, Spaced Repetition, Gedächtnispalast, aktives Lesen und Fokuszyklen.',
    iconName: 'BookOpen',
  },
  {
    id: 'schlaf',
    name: 'Schlaf, Energie & Erholung',
    shortName: 'Schlaf',
    description: 'Ultra-Rest, Power-Naps, Schlafschuld, Abendroutine und individueller Energiezyklus.',
    iconName: 'Moon',
  },
  {
    id: 'produktivitaet',
    name: 'Produktivität & 90-Tage-System',
    shortName: 'Produktivität',
    description: 'Superziel, Silent Boss, 7-Tage-Fristen, Build the Cloud und der 20%-Start.',
    iconName: 'Target',
  },
  {
    id: 'prokrastination',
    name: 'Prokrastination & Zukunfts-Ich',
    shortName: 'Fokus',
    description: 'Emotionsregulation, Der Heilige Deal, War Log und Smartphone-Reizreduktion.',
    iconName: 'Compass',
  },
  {
    id: 'gewohnheiten',
    name: 'Gewohnheiten & Systeme',
    shortName: 'Gewohnheiten',
    description: '66 statt 21 Tage, System 5.0, Choice Architecture und Büroklammer-Gamification.',
    iconName: 'Repeat',
  },
  {
    id: 'disziplin',
    name: 'Willenskraft, Disziplin & Dopamin',
    shortName: 'Disziplin',
    description: 'Situationskontrolle, Urge Surfing sowie strenge Faktenchecks zu ASTD, aMCC & Dopamin.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'koerper',
    name: 'Kreativität, Körper & Routinen',
    shortName: 'Körper',
    description: 'Hypnagogik (N1), Duscheffekt, 10-Min-Pareto-Workout, NEAT und kalte Duschen.',
    iconName: 'Sparkles',
  },
  {
    id: 'mindset',
    name: 'Mindset, Charisma & Lebenssinn',
    shortName: 'Mindset',
    description: '4 Gatekeeper, Spotlight-Effekt, aktives Zuhören und echte soziale Verbundenheit.',
    iconName: 'HeartHandshake',
  },
];

export const KNOWLEDGE_MODULES: KnowledgeModule[] = [
  ...KNOWLEDGE_PART_1,
  ...KNOWLEDGE_PART_2,
];

export const MODULE_MAP: Record<string, KnowledgeModule> = Object.fromEntries(
  KNOWLEDGE_MODULES.map((m) => [m.id, m])
);

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);

export const VERDICT_META: Record<
  VerdictType,
  { label: string; shortLabel: string; description: string }
> = {
  bestaetigt: {
    label: 'Stark belegt',
    shortLabel: 'Stark belegt',
    description: 'Kernaussage deckt sich direkt mit robuster Peer-Review-Forschung.',
  },
  differenziert: {
    label: 'Differenziert',
    shortLabel: 'Differenziert',
    description: 'Kernidee sinnvoll, einzelne Zahlen oder Übertreibungen wurden präzisiert.',
  },
  praxismodell: {
    label: 'Praxismodell',
    shortLabel: 'Praxismodell',
    description: 'Eigenständiges Framework, gestützt von seriösen psychologischen Prinzipien.',
  },
  korrigiert: {
    label: 'Korrigiert',
    shortLabel: 'Korrigiert',
    description: 'Verbreitete Behauptung hält der Primärquellen-Prüfung nicht stand und wurde korrigiert.',
  },
};

export function getVerdictCounts(): Record<VerdictType, number> {
  const counts: Record<VerdictType, number> = {
    bestaetigt: 0,
    differenziert: 0,
    praxismodell: 0,
    korrigiert: 0,
  };
  for (const mod of KNOWLEDGE_MODULES) {
    counts[mod.verdict] += 1;
  }
  return counts;
}
