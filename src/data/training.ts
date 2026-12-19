import type { TrainingGear } from '../types/app';

export interface TrainingStation {
  id: string;
  name: string;
  /** Eselsbrücke aus dem Video */
  nickname: string;
  muscles: string;
  /** Bewegungsfolge (fließend ineinander übergehen) */
  flow: string[];
  /** Leichtere Variante, falls die Standardübung noch nicht klappt */
  easier: string;
  /** Gear 4: schwerere Variante */
  harder: string;
  /** Gear 3 „Power“: explosive Ausführung */
  power: string;
  /** Equipment */
  equipment: string;
}

export const TRAINING_STATIONS: TrainingStation[] = [
  {
    id: 'jungle-monkey',
    name: 'Klimmzug · Dead Hang · Knieheben',
    nickname: 'Jungle Monkey',
    muscles: 'Rücken (Latissimus), Bizeps, Griffkraft, Schultern, Bauch',
    flow: ['Klimmzug (mind. 3 Wdh. „im Tank“ lassen)', 'Dead Hang (hängen)', 'Knieheben bis zum Bauch'],
    easier: 'Negativ-Klimmzug: hochspringen und langsam ablassen (3–5 s).',
    harder: 'Mehr Wiederholungen, längerer Dead Hang, Beine gestreckt heben (Toes-to-Bar) oder Zusatzgewicht.',
    power: 'Explosiv hochziehen (Brust zur Stange), kontrolliert ablassen.',
    equipment: 'Klimmzugstange oder Ringe',
  },
  {
    id: 'thick-thighs',
    name: 'Ausfallschritt/Split Squat · Mountain Climbers',
    nickname: 'Thick Thighs Matter',
    muscles: 'Oberschenkel, Gesäß, Rumpf, Herz-Kreislauf',
    flow: ['Split Squat (Ausfallschritt)', 'Mountain Climbers (Cardio)'],
    easier: 'Flachere Tiefe, Hand an Wand/Stuhl zum Balancieren; Mountain Climbers langsam.',
    harder: 'Bulgarian Split Squat (hinterer Fuß erhöht), Rucksack mit Gewicht, schnellere Climbers.',
    power: 'Explosiver Sprung aus dem Split Squat (Jump Lunge).',
    equipment: 'Keines (optional Rucksack)',
  },
  {
    id: 'the-dive',
    name: 'Pike-Liegestütz · Seitstütz mit Seestern',
    nickname: 'The Dive',
    muscles: 'Schultern, Trizeps, seitlicher Rumpf, Koordination',
    flow: ['Pike-Liegestütze (Hüfte hoch, Taucher-Bewegung)', 'Seitstütz mit „Seestern“ (oberen Arm/Bein abspreizen)'],
    easier: 'Pike mit erhöhten Händen (Stuhl/Bank), Seitstütz auf dem Knie.',
    harder: 'Füße erhöhen (steilerer Pike), Seitstütz mit Seestern halten und verlängern.',
    power: 'Explosiv nach oben drücken (Hände leicht lösen, wenn sicher).',
    equipment: 'Keines',
  },
  {
    id: 'the-backpack',
    name: 'Horizontales Rudern · Beinbeuger am Boden',
    nickname: 'The Backpack',
    muscles: 'Mittlerer Rücken, Bizeps, Beinbeuger (Hamstrings)',
    flow: ['Horizontales Rudern (Ringe/Stange/Tischkante)', 'Hamstring Curls am Boden'],
    easier: 'Körper steiler stellen (Füße näher zu den Ringen); Bridge-Curls mit beiden Beinen.',
    harder: 'Körper flacher/Füße erhöht; einbeinige Hamstring Curls.',
    power: 'Explosiv heranziehen, ruhig ablassen.',
    equipment: 'Ringe, Stange oder stabiler Tisch',
  },
  {
    id: 'burpees',
    name: 'Burpees',
    nickname: 'Burpee',
    muscles: 'Ganzkörper: Beine, Brust, Schultern, Rumpf, Herz-Kreislauf',
    flow: ['Sprung hoch', 'Hocke, nach hinten in den Liegestütz', 'Zurückspringen — in einer fließenden Bewegung'],
    easier: 'Ohne Sprung und ohne Liegestütz (Step-back), Hände auf erhöhter Fläche.',
    harder: 'Mit Liegestütz am Boden und Strecksprung; Rucksack; mehr Wiederholungen.',
    power: 'Maximal explosiver Strecksprung.',
    equipment: 'Keines',
  },
];

export const STATION_MAP: Record<string, TrainingStation> = Object.fromEntries(
  TRAINING_STATIONS.map((s) => [s.id, s])
);

export interface GearInfo {
  gear: TrainingGear;
  name: string;
  tagline: string;
  /** Anleitung im Wortlaut der App (an Video angelehnt) */
  description: string;
  /** true = fester Timer-Ablauf (Arbeit/Pause), false = nur abhaken */
  timed: boolean;
  defaultWork: number;
  defaultRest: number;
}

export const GEARS: GearInfo[] = [
  {
    gear: 1,
    name: 'Gang 1 · Minimum Viable Habit',
    tagline: 'Für schlechte Tage – Gewohnheit am Leben halten',
    description:
      'Genau 1 Wiederholung pro Station. Fertig in unter einer Minute. Ziel: die Serie nicht reißen lassen.',
    timed: false,
    defaultWork: 0,
    defaultRest: 0,
  },
  {
    gear: 2,
    name: 'Gang 2 · Minimale effektive Dosis',
    tagline: 'Erhält vorhandene Muskeln (Erhaltungsdosis)',
    description:
      'Gerade genug, um Muskeln zu erhalten: 1 kurzer Satz pro Station (Vorschlag: 30 s Arbeit, 15 s Wechsel). Studien zeigen, dass schon ein Neuntel des Trainingsumfangs Muskelmasse/Kraft weitgehend hält (Bickel 2011).',
    timed: true,
    defaultWork: 30,
    defaultRest: 15,
  },
  {
    gear: 3,
    name: 'Gang 3 · Standarddosis',
    tagline: 'Normal oder Power – 2 Min. pro Station',
    description:
      'Pro Station 1 Min. Arbeit + 1 Min. Pause = 10 Minuten für alle 5 Stationen. „Normal“ = klassische Kraft. „Power“ = explosive Wiederholungen für schnelle, reaktive Kraft (z. B. Sturzprävention).',
    timed: true,
    defaultWork: 60,
    defaultRest: 60,
  },
  {
    gear: 4,
    name: 'Gang 4 · Wachstumsdosis',
    tagline: 'Alle ~2 Wochen steigern',
    description:
      'Wenn Gang 3 leichter wird: mehr Wiederholungen, schwerere Varianten oder Zusatzgewicht – das baut Muskel- und Knochenreserve auf (progressive Überlastung). Arbeitszeit lässt sich bis 90 s erhöhen.',
    timed: true,
    defaultWork: 75,
    defaultRest: 45,
  },
];

export const GEAR_MAP: Record<TrainingGear, GearInfo> = {
  1: GEARS[0],
  2: GEARS[1],
  3: GEARS[2],
  4: GEARS[3],
};

export interface DailyBoost {
  title: string;
  text: string;
}

export const DAILY_BOOSTS: DailyBoost[] = [
  {
    title: 'Kinetische Steuer',
    text: 'Gib jeder Alltagshandlung eine kleine Bewegungs-Steuer: 5 Kniebeugen, um den Stuhl „freizuschalten“; 3 Burpees, bevor du snackst.',
  },
  {
    title: 'VILPA (Alltags-Intensität)',
    text: 'Treppen rennen statt gehen, Geschirrspüler zügig ausräumen: kurze intensive Alltagsschübe. Laut einer Beobachtungsstudie reichten ~4,4 Min./Tag bei Nicht-Sportlern für ca. 26–30 % niedrigere Gesamtsterblichkeit (Stamatakis 2022) – ein Zusammenhang, kein bewiesener Kausaleffekt.',
  },
  {
    title: 'Floor is Lava (Waden)',
    text: 'Im Bad auf den Zehenspitzen gehen – kostenlose Wadenarbeit nebenbei.',
  },
  {
    title: 'Hüftbeuge (Hip Hinge) am Morgen',
    text: 'Direkt nach dem Aufstehen ein paar saubere Hüftbeugen (Good Mornings) für Beinrückseite und unteren Rücken.',
  },
];
