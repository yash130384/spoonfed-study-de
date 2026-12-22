export type VerdictType =
  | 'bestaetigt'
  | 'differenziert'
  | 'praxismodell'
  | 'korrigiert';

export type Chronotype = 'frueh' | 'normal' | 'spaet';
export type ThemePreference = 'system' | 'light' | 'dark';
export type MainTab = 'zentrale' | 'koerper' | 'gesundheit' | 'mental' | 'wissen' | 'profil';
export type PillarId = 'koerper' | 'gesundheit' | 'mental';
export type BodySection = 'mark-lauren' | 'pareto' | 'rest';
export type HealthSection = 'ernaehrung' | 'wim-hof' | 'wissen';
export type MentalSection = 'fokus' | 'erholung' | 'lernen';
export type MentalLearnSub = 'recall' | 'habits' | 'leben';

export type LinkedTool =
  | { tab: 'zentrale'; label: string }
  | { tab: 'koerper'; section: BodySection; timerMode?: TimerMode; label: string }
  | { tab: 'gesundheit'; section: HealthSection; label: string }
  | { tab: 'mental'; section: MentalSection; learnSub?: MentalLearnSub; timerMode?: TimerMode; label: string };

export interface Pillar {
  id: PillarId;
  name: string;
  shortName: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  shortName: string;
  description: string;
  iconName: string;
}

export interface SourceVideo {
  title: string;
  videoId: string;
}

export interface Citation {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  finding: string;
  url?: string;
}

export interface KnowledgeModule {
  id: string;
  pillar: PillarId;
  categoryId: string;
  title: string;
  subtitle: string;
  readMinutes: number;
  verdict: VerdictType;
  verdictLabel: string;
  sourceVideos: SourceVideo[];
  videoSummary: string;
  factCheckSummary: string;
  factCheckPoints: string[];
  actionSteps: string[];
  linkedTool?: LinkedTool;
  citationIds: string[];
  keywords: string[];
}

export interface MythComparison {
  id: string;
  topic: string;
  verdict: VerdictType;
  claim: string;
  reality: string;
  practicalTakeaway: string;
  sourceLabel: string;
  moduleId: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  moduleId: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  deck: string;
  interval: number; // days
  easeFactor: number;
  repetitions: number;
  dueDate: string; // ISO date YYYY-MM-DD
  isStarter?: boolean;
  moduleId?: string;
}

export interface PalaceAnchor {
  id: string;
  position: number;
  location: string;
  item: string;
  imagery: string;
}

export interface MemoryPalace {
  id: string;
  title: string;
  description: string;
  anchors: PalaceAnchor[];
  createdAt: string;
}

export type HabitComplexity = 'einfach' | 'mittel' | 'komplex';

export interface Habit {
  id: string;
  name: string;
  cue: string;
  complexity: HabitComplexity;
  logs: string[]; // YYYY-MM-DD completed dates
  createdAt: string;
}

export interface ImpactTask {
  id: string;
  title: string;
  impact: 1 | 2 | 3;
  energy: 1 | 2 | 3;
  isVip: boolean;
  done: boolean;
  createdAt: string;
}

export interface Supergoal {
  title: string;
  milestone7d: string;
  deadlineDate: string; // YYYY-MM-DD
  completed: boolean;
  updatedAt: string;
}

export interface DailyCheckin {
  date: string; // YYYY-MM-DD
  morningLight: boolean;
  morningMove: boolean;
  vipFirst: boolean;
  recoveryDetachment: boolean;
  recoveryRelaxation: boolean;
  recoveryMastery: boolean;
  recoveryControl: boolean;
  brainDump: string;
  thoughtEvening: string;
  thoughtMorning: string;
}

export type TimerMode = 'focus' | 'nap' | 'hypnagogic' | 'urge' | 'workout' | 'plank';

export interface StudySession {
  id: string;
  mode: TimerMode;
  durationSeconds: number;
  note?: string;
  completedAt: string;
}

export interface RewardOption {
  id: string;
  label: string;
}

export interface EmergencyKit {
  step1: string;
  step2: string;
  step3: string;
  step4: string;
}

export interface ModuleProgress {
  read: boolean;
  bookmarked: boolean;
  note: string;
  updatedAt: string;
}

export interface AppSettings {
  displayName: string;
  theme: ThemePreference;
  chronotype: Chronotype;
  birthYear: number;
  installBannerDismissed: boolean;
}

export type TrainingGear = 1 | 2 | 3 | 4;

export interface BodyProfile {
  sex: 'm' | 'w';
  age: number;
  heightCm: number;
  weightKg: number;
  targetKg: number;
  /** PAL-Faktor (Aktivitätslevel) 1.2–1.9 */
  activity: number;
  /** gewünschtes Tagesdefizit in kcal */
  deficitKcal: number;
}

export interface WeightEntry {
  date: string; // YYYY-MM-DD
  kg: number;
}

export interface WorkoutLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  gear: TrainingGear;
  power: boolean;
  stationIds: string[];
  seconds: number;
}

export interface FitState {
  gear: TrainingGear;
  power: boolean;
  selectedStations: string[];
  workSeconds: number;
  restSeconds: number;
  body: BodyProfile;
  weightLog: WeightEntry[];
  workoutLog: WorkoutLogEntry[];
}

export type MarkLaurenFocus = 'ganzkoerper' | 'push' | 'pull' | 'beine-rumpf';
export type MarkLaurenMethod = 'leiter' | 'intervall' | 'supersatz' | 'zirkel';
export type MarkLaurenLevel = 'basis' | 'standard' | 'profi';

export interface MarkLaurenLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  focus: MarkLaurenFocus;
  method: MarkLaurenMethod;
  level: MarkLaurenLevel;
  durationSeconds: number;
  completedRounds: number;
}

export interface WimHofSessionEntry {
  id: string;
  date: string; // YYYY-MM-DD
  rounds: number;
  bestRetentionSec: number;
  coldShowerSec: number;
  completedAt: string;
}

export interface NutritionDay {
  date: string; // YYYY-MM-DD
  waterGlasses: number;
  proteinAnchor: boolean;
  veggies: boolean;
  wholeFoods: boolean;
  noLateCaffeine: boolean;
  note: string;
}

export interface AppState {
  schemaVersion: number;
  updatedAt: string;
  settings: AppSettings;
  supergoal: Supergoal;
  tasks: ImpactTask[];
  checkins: Record<string, DailyCheckin>;
  progress: Record<string, ModuleProgress>;
  cards: Flashcard[];
  palaces: MemoryPalace[];
  habits: Habit[];
  paperclips: number;
  rewards: RewardOption[];
  sessions: StudySession[];
  emergencyKit: EmergencyKit;
  quizBestScore: number | null;
  plankBestSeconds: number;
  fit: FitState;
  markLaurenLogs: MarkLaurenLogEntry[];
  wimHofLogs: WimHofSessionEntry[];
  nutritionCheckins: Record<string, NutritionDay>;
  hypnagogicNotes: { id: string; problem: string; insight: string; createdAt: string }[];
}
