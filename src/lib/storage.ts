import { createStarterFlashcards } from '../data/starterCards';
import type { AppState, DailyCheckin, NutritionDay } from '../types/app';
import { createDefaultFit, mergeFit } from './fitness';
import { addDaysIso, formatDateIso } from './sm2';

export const STORAGE_KEY = 'lernkompass_state_v1';
export const SCHEMA_VERSION = 1;

export function createEmptyCheckin(date: string = formatDateIso()): DailyCheckin {
  return {
    date,
    morningLight: false,
    morningMove: false,
    vipFirst: false,
    recoveryDetachment: false,
    recoveryRelaxation: false,
    recoveryMastery: false,
    recoveryControl: false,
    brainDump: '',
    thoughtEvening: '',
    thoughtMorning: '',
  };
}

export function createEmptyNutritionDay(date: string = formatDateIso()): NutritionDay {
  return {
    date,
    waterGlasses: 0,
    proteinAnchor: false,
    veggies: false,
    wholeFoods: false,
    noLateCaffeine: false,
    note: '',
  };
}

export function createDefaultState(): AppState {
  const today = formatDateIso();
  return {
    schemaVersion: SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    settings: {
      displayName: '',
      theme: 'system',
      chronotype: 'normal',
      birthYear: 1995,
      installBannerDismissed: false,
    },
    supergoal: {
      title: 'Tiefes Lernen & Fokus zur ruhigen Alltagsroutine machen',
      milestone7d: '5 Fokusblöcke à 25 Min. + täglicher 5-Min-Brain-Dump',
      deadlineDate: addDaysIso(today, 7),
      completed: false,
      updatedAt: new Date().toISOString(),
    },
    tasks: [
      {
        id: 'task-seed-1',
        title: 'VIP-Aufgabe #1 festlegen (20%-Entwurf starten)',
        impact: 3,
        energy: 3,
        isVip: true,
        done: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'task-seed-2',
        title: 'Erstes Wissensmodul inkl. Faktencheck lesen',
        impact: 2,
        energy: 2,
        isVip: false,
        done: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'task-seed-3',
        title: '3 Active-Recall-Karten im Kartenlabor prüfen',
        impact: 2,
        energy: 1,
        isVip: false,
        done: false,
        createdAt: new Date().toISOString(),
      },
    ],
    checkins: {
      [today]: createEmptyCheckin(today),
    },
    progress: {},
    cards: createStarterFlashcards(),
    palaces: [
      {
        id: 'palace-home',
        title: 'Meine Wohnung (Beispiel)',
        description: 'Nutze diese vertraute Route für geordnete Listen oder Prüfungspunkte.',
        createdAt: new Date().toISOString(),
        anchors: [
          {
            id: 'anc-1',
            position: 1,
            location: 'Haustür',
            item: 'Aktives Abrufen',
            imagery: 'An der Klinke hängt ein leuchtendes Fragezeichen, das erst bei einer richtigen Antwort öffnet.',
          },
          {
            id: 'anc-2',
            position: 2,
            location: 'Flur / Garderobe',
            item: 'Verteiltes Lernen',
            imagery: 'Statt einem großen Stapel hängen 5 kleine Kalender-Zettel an den Haken mit wachsendem Abstand.',
          },
          {
            id: 'anc-3',
            position: 3,
            location: 'Küche',
            item: '10-Min-Power-Nap',
            imagery: 'Ein kleiner Küchenwecker klingelt genau auf der 10 und spritzt kühles Wasser ins Gesicht.',
          },
        ],
      },
    ],
    habits: [
      {
        id: 'habit-1',
        name: '15 Min. aktives Lernen (Active Recall)',
        cue: 'Direkt nach dem ersten Kaffee/Tee am Schreibtisch',
        complexity: 'mittel',
        logs: [],
        createdAt: today,
      },
      {
        id: 'habit-2',
        name: 'Abends 5 Min. Brain Dump',
        cue: '1 Stunde vor dem Schlafen, Handy außerhalb des Betts',
        complexity: 'einfach',
        logs: [],
        createdAt: today,
      },
    ],
    paperclips: 0,
    rewards: [
      { id: 'rew-1', label: '10 Min. Lieblingssong & Pause' },
      { id: 'rew-2', label: 'Besonderer Kaffee oder Tee' },
      { id: 'rew-3', label: 'Kurzer Spaziergang draußen' },
      { id: 'rew-4', label: '15 Min. freies Lesen zum Spaß' },
      { id: 'rew-5', label: 'Schulterklopfer & 1 Pause ohne Schuldgefühl' },
    ],
    sessions: [],
    emergencyKit: {
      step1: 'Smartphone für 10 Minuten in ein anderes Zimmer legen.',
      step2: '3 ruhige Atemzüge (4 Sek. ein, 6 Sek. aus) + ein Glas Wasser trinken.',
      step3: 'Eine einzige Aufgabe auf den kleinsten 5-Minuten-Schritt herunterbrechen.',
      step4: 'Bewusst unsauber starten – perfektionieren darf das Zukunfts-Ich.',
    },
    quizBestScore: null,
    plankBestSeconds: 0,
    fit: createDefaultFit(),
    markLaurenLogs: [],
    wimHofLogs: [],
    nutritionCheckins: {
      [today]: createEmptyNutritionDay(today),
    },
    hypnagogicNotes: [],
  };
}

export function loadState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed || typeof parsed !== 'object') return createDefaultState();
    return mergeWithDefaults(parsed);
  } catch {
    return createDefaultState();
  }
}

export function mergeWithDefaults(input: Partial<AppState>): AppState {
  const defaults = createDefaultState();
  return {
    ...defaults,
    ...input,
    schemaVersion: SCHEMA_VERSION,
    settings: {
      ...defaults.settings,
      ...(input.settings ?? {}),
    },
    supergoal: {
      ...defaults.supergoal,
      ...(input.supergoal ?? {}),
    },
    emergencyKit: {
      ...defaults.emergencyKit,
      ...(input.emergencyKit ?? {}),
    },
    tasks: Array.isArray(input.tasks) ? input.tasks : defaults.tasks,
    checkins: input.checkins && typeof input.checkins === 'object' ? input.checkins : defaults.checkins,
    progress: input.progress && typeof input.progress === 'object' ? input.progress : defaults.progress,
    cards: Array.isArray(input.cards) ? input.cards : defaults.cards,
    palaces: Array.isArray(input.palaces) ? input.palaces : defaults.palaces,
    habits: Array.isArray(input.habits) ? input.habits : defaults.habits,
    rewards: Array.isArray(input.rewards) && input.rewards.length > 0 ? input.rewards : defaults.rewards,
    sessions: Array.isArray(input.sessions) ? input.sessions : defaults.sessions,
    hypnagogicNotes: Array.isArray(input.hypnagogicNotes) ? input.hypnagogicNotes : defaults.hypnagogicNotes,
    paperclips: typeof input.paperclips === 'number' && Number.isFinite(input.paperclips) ? input.paperclips : 0,
    plankBestSeconds:
      typeof input.plankBestSeconds === 'number' && Number.isFinite(input.plankBestSeconds)
        ? input.plankBestSeconds
        : 0,
    quizBestScore: typeof input.quizBestScore === 'number' ? input.quizBestScore : null,
    fit: mergeFit(input.fit),
    markLaurenLogs: Array.isArray(input.markLaurenLogs) ? input.markLaurenLogs : defaults.markLaurenLogs,
    wimHofLogs: Array.isArray(input.wimHofLogs) ? input.wimHofLogs : defaults.wimHofLogs,
    nutritionCheckins:
      input.nutritionCheckins && typeof input.nutritionCheckins === 'object'
        ? input.nutritionCheckins
        : defaults.nutritionCheckins,
  };
}

export function saveState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Speicherlimit oder privater Modus – App bleibt lauffähig
  }
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedState(jsonText: string): { ok: true; state: AppState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'Die Datei enthält kein gültiges Backup-Objekt.' };
    }
    const obj = parsed as Partial<AppState>;
    if (!('settings' in obj) && !('tasks' in obj) && !('habits' in obj) && !('cards' in obj)) {
      return { ok: false, error: 'Diese JSON-Datei scheint kein Lernkompass-Backup zu sein.' };
    }
    const merged = mergeWithDefaults(obj);
    merged.updatedAt = new Date().toISOString();
    return { ok: true, state: merged };
  } catch {
    return { ok: false, error: 'Ungültiges JSON-Format. Bitte prüfe die Backup-Datei.' };
  }
}
