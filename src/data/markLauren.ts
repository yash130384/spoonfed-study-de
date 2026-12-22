import type {
  MarkLaurenFocus,
  MarkLaurenLevel,
  MarkLaurenMethod,
} from '../types/app';

export type MovementPattern = 'push' | 'pull' | 'legs' | 'core';

export interface DoctrineCard {
  id: string;
  title: string;
  principle: string;
  detail: string;
}

export interface MarkLaurenFocusOption {
  id: MarkLaurenFocus;
  label: string;
  shortLabel: string;
  description: string;
}

export interface MarkLaurenMethodOption {
  id: MarkLaurenMethod;
  label: string;
  shortLabel: string;
  summary: string;
  workRestHint: string;
  defaultRounds: number;
  targetMinutes: number;
}

export interface MarkLaurenLevelOption {
  id: MarkLaurenLevel;
  label: string;
  description: string;
}

export interface MarkLaurenExercise {
  id: string;
  pattern: MovementPattern;
  name: string;
  equipment: string;
  easier: string;
  harder: string;
  cue: string;
}

export interface GeneratedMarkLaurenWorkout {
  title: string;
  focusLabel: string;
  methodLabel: string;
  levelLabel: string;
  summary: string;
  targetMinutes: number;
  targetRounds: number;
  workRestHint: string;
  exercises: MarkLaurenExercise[];
}

export interface RestRecoverySection {
  id: string;
  title: string;
  badge: string;
  summary: string;
  points: string[];
}

export const PATTERN_LABELS: Record<MovementPattern, string> = {
  push: 'Drücken',
  pull: 'Ziehen',
  legs: 'Beine & Hüfte',
  core: 'Rumpf',
};

export const MARK_LAUREN_DOCTRINE: DoctrineCard[] = [
  {
    id: 'hebelarme',
    title: 'Hebelarme & Winkel statt Hanteln',
    principle: 'Kraft = Last × Hebelarm',
    detail:
      'Du brauchst keine Scheiben: Schon wenige Zentimeter höherer Fußstand, engerer Griff oder tieferer Neigungswinkel vervielfachen den Widerstand durch Schwerkraft und Hebelwirkung.',
  },
  {
    id: 'stabilitaet',
    title: 'Stabilität & Instabilität',
    principle: 'Freie Bahnen fordern Hilfsmuskeln',
    detail:
      'Geführte Geräte nehmen dir die Balance-Arbeit ab. Einbeinige Kniebeugen, Handtuch-Rudern oder Stützvarianten aktivieren tiefe Stabilisatoren und echte Körperspannung.',
  },
  {
    id: 'tempo-tut',
    title: 'Tempo & Time under Tension',
    principle: '2–3 Sekunden ablassen, kein Schwung',
    detail:
      'Kontrollierte exzentrische Phasen (2–3 s absenken), kurze Pause am tiefsten Punkt und explosive, saubere Umkehr ohne Abfälschen maximieren den Trainingsreiz.',
  },
  {
    id: 'bewegungsmuster',
    title: '4 Grundbewegungsmuster',
    principle: 'Drücken · Ziehen · Beine/Hüfte · Rumpf',
    detail:
      'Statt isolierter Einzelmuskeln trainierst du Bewegungen. So bleiben Schultern, Hüfte und Wirbelsäule im Gleichgewicht – überall und in unter 30 Minuten.',
  },
];

export const MARK_LAUREN_FOCUSES: MarkLaurenFocusOption[] = [
  {
    id: 'ganzkoerper',
    label: 'Ganzkörper',
    shortLabel: 'Ganzkörper',
    description: 'Alle 4 Grundmuster (Drücken, Ziehen, Beine/Hüfte, Rumpf) in einem Block.',
  },
  {
    id: 'push',
    label: 'Drücken',
    shortLabel: 'Drücken',
    description: 'Brust, vordere Schulter, Trizeps & vordere Rumpfkette.',
  },
  {
    id: 'pull',
    label: 'Ziehen',
    shortLabel: 'Ziehen',
    description: 'Oberer Rücken, Latissimus, hintere Schulter & Griffkraft.',
  },
  {
    id: 'beine-rumpf',
    label: 'Beine & Rumpf',
    shortLabel: 'Beine & Core',
    description: 'Quadrizeps, Gesäß, Beinrückseite und tiefe Rumpfspannung.',
  },
];

export const MARK_LAUREN_METHODS: MarkLaurenMethodOption[] = [
  {
    id: 'leiter',
    label: 'Leitern',
    shortLabel: 'Leitern',
    summary:
      '1–2–3–4–5… Wdh. bis zum sauberen Technik-Stopp (RIR 1–2), danach wieder absteigen. Pause = Dauer der gerade absolvierten Stufe.',
    workRestHint: 'Stufen 1→5→1 · kurze Atem-Pause ≈ Stufenlänge',
    defaultRounds: 5,
    targetMinutes: 20,
  },
  {
    id: 'intervall',
    label: 'Intervall-Sätze',
    shortLabel: 'Intervall',
    summary:
      'Feste Arbeits- und Pausenblöcke (z. B. 4× 45 s Arbeit / 15 s Pause pro Übung). Hält den Fokus auf gleichmäßiger Ausführungsqualität.',
    workRestHint: '45 s saubere Arbeit / 15 s Wechselpause',
    defaultRounds: 4,
    targetMinutes: 16,
  },
  {
    id: 'supersatz',
    label: 'Super-Sätze',
    shortLabel: 'Super-Sätze',
    summary:
      'Zwei Gegenspieler (z. B. Drücken/Ziehen oder Beine/Rumpf) direkt im Wechsel ohne lange Pause – hohe Trainingsdichte bei voller Erholung pro Muskelgruppe.',
    workRestHint: 'Übung A + B direkt hintereinander · 60 s Satzpause · 4 Runden',
    defaultRounds: 4,
    targetMinutes: 18,
  },
  {
    id: 'zirkel',
    label: 'Zirkel / Stappers',
    shortLabel: 'Zirkel',
    summary:
      '20-Min-Ganzkörper-Durchlauf oder Intervall-Zirkel: Alle Stationen nacheinander mit minimalem Übergang abarbeiten.',
    workRestHint: 'Stationen fließend durchlaufen · 45–60 s Rundenpause',
    defaultRounds: 4,
    targetMinutes: 20,
  },
];

export const MARK_LAUREN_LEVELS: MarkLaurenLevelOption[] = [
  {
    id: 'basis',
    label: 'Einsteiger',
    description: 'Stabile Hebel, erhöhter Winkel & sichere Technikbasis.',
  },
  {
    id: 'standard',
    label: 'Standard',
    description: 'Klassisches Eigengewicht am Boden, an Tischkante oder Tür.',
  },
  {
    id: 'profi',
    label: 'Profi',
    description: 'Verlängerte Hebel, einarmige/einbeinige Progressionen & volle ROM.',
  },
];

export const MARK_LAUREN_EXERCISES: Record<
  MovementPattern,
  Record<MarkLaurenLevel, MarkLaurenExercise[]>
> = {
  push: {
    basis: [
      {
        id: 'push-basis-incline',
        pattern: 'push',
        name: 'Erhöhte Liegestütze (Wand / Tischkante)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Hände höher an der Wand ansetzen und enger stehen.',
        harder: 'Niedrigere Stuhlkante wählen oder 3 s absenken.',
        cue: 'Körper bleibt ein Brett; Ellbogen 45° nach hinten führen, nicht abspreizen.',
      },
      {
        id: 'push-basis-knee',
        pattern: 'push',
        name: 'Knie-Liegestütze mit Schulterblatt-Kontrolle',
        equipment: 'Keines',
        easier: 'Bewegungstiefe halbieren und oben kurz durchstrecken.',
        harder: 'Auf den Zehen ablassen (3 s) und auf den Knien hochdrücken.',
        cue: 'Gesäß leicht anspannen, damit der untere Rücken nicht durchhängt.',
      },
      {
        id: 'push-basis-dip',
        pattern: 'push',
        name: 'Trizeps-Dips an der Stuhlkante (Füße nah)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Fersen nah ans Gesäß stellen und Beine stärker mithelfen lassen.',
        harder: 'Füße weiter nach vorn ausstrecken.',
        cue: 'Schultern weg von den Ohren drücken, Ellbogen zeigen gerade nach hinten.',
      },
    ],
    standard: [
      {
        id: 'push-std-classic',
        pattern: 'push',
        name: 'Klassische Liegestütze (2–3 s Exzentrik)',
        equipment: 'Keines',
        easier: 'Hände auf stabile Stuhl- oder Bettkante erhöhen.',
        harder: 'Füße auf einen Stuhl stellen (Decline) oder 1 s Pause unten.',
        cue: 'Brust berührt fast den Boden, Nacken bleibt in Verlängerung der Wirbelsäule.',
      },
      {
        id: 'push-std-pike',
        pattern: 'push',
        name: 'Pike-Liegestütze (Schulterfokus)',
        equipment: 'Keines',
        easier: 'Knie leicht beugen und Hüfte weniger steil anheben.',
        harder: 'Füße auf eine niedrige Stufe oder Stuhlkante setzen.',
        cue: 'Scheitel zieht schräg vor die Hände in ein Dreieck, nicht zwischen die Hände.',
      },
      {
        id: 'push-std-diamond',
        pattern: 'push',
        name: 'Enge Trizeps-Liegestütze',
        equipment: 'Keines',
        easier: 'Hände schulterbreit statt eng setzen.',
        harder: 'Daumen und Zeigefinger bilden ein enges Dreieck unter dem Brustbein.',
        cue: 'Ellbogen streifen nah am Rippenbogen vorbei; Rumpf fest halten.',
      },
    ],
    profi: [
      {
        id: 'push-pro-dive',
        pattern: 'push',
        name: 'Dive-Bomber / Hindu-Liegestütze',
        equipment: 'Keines',
        easier: 'Nach unten tauchen und den geraden Weg als Plank zurückdrücken.',
        harder: 'Denselben tiefen Bogen rückwärts zurücktauchen (volle Schulter-TUT).',
        cue: 'Fließender Bogen durch Schultern und Brustwirbelsäule ohne Hohlkreuz.',
      },
      {
        id: 'push-pro-elevated-pike',
        pattern: 'push',
        name: 'Erhöhte Pike-Presses (Füße auf Stuhl)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Füße auf dem Boden lassen (klassischer Pike).',
        harder: 'Langsame 3-s-Negative bis kurz vor Bodenkontakt der Stirn.',
        cue: 'Rumpf über den Schultern stapeln, Arme am obersten Punkt aktiv herausdrücken.',
      },
      {
        id: 'push-pro-archer',
        pattern: 'push',
        name: 'Bogenschützen-Liegestütze (Archer Push-ups)',
        equipment: 'Keines',
        easier: 'Unterstützenden Arm näher heranziehen und leicht beugen.',
        harder: 'Gestreckten Arm weiter ausstellen und unten 2 s halten.',
        cue: 'Schultern bleiben parallel zum Boden – keine Rotation im Becken.',
      },
    ],
  },
  pull: {
    basis: [
      {
        id: 'pull-basis-towel',
        pattern: 'pull',
        name: 'Handtuch-Rudern an der Türklinke (aufrecht)',
        equipment: 'Tür / Handtuch',
        easier: 'Füße näher an der Tür platzieren, weniger Rücklage.',
        harder: 'Füße weiter Richtung Türschwelle schieben (flacherer Winkel).',
        cue: 'Handtuch sicher um beide Klinken wickeln; Brust aktiv zwischen die Hände ziehen.',
      },
      {
        id: 'pull-basis-doorframe',
        pattern: 'pull',
        name: 'Einarmiges Türrahmen-Rudern im Wechsel',
        equipment: 'Tür / Handtuch',
        easier: 'Beide Hände gleichzeitig am Rahmen nutzen.',
        harder: 'Füße weiter nach vorn setzen und 2 s am Rahmen halten.',
        cue: 'Schulterblatt zuerst nach hinten-unten ziehen, dann Arm beugen.',
      },
      {
        id: 'pull-basis-angel',
        pattern: 'pull',
        name: 'Schnee-Engel in Bauchlage (Prone Y-W-Pulls)',
        equipment: 'Keines',
        easier: 'Unterarme zwischendurch kurz ablegen.',
        harder: 'Brustbein 3 cm über dem Boden halten und W-Position 2 s pressen.',
        cue: 'Daumen zeigen zur Decke; Schultern weg von den Ohren halten.',
      },
    ],
    standard: [
      {
        id: 'pull-std-table',
        pattern: 'pull',
        name: 'Tischkanten-Rudern (Inverted Row, Knie gebeugt)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Beine stärker anwinkeln und Hüfte stabil unterstützen.',
        harder: 'Beine komplett strecken, nur Fersen auf dem Boden.',
        cue: 'Stabilen Esstisch auf Kippfestigkeit prüfen; Brust zieht zur Kante.',
      },
      {
        id: 'pull-std-towel-deep',
        pattern: 'pull',
        name: 'Tiefes Handtuch-Rudern an der Tür',
        equipment: 'Tür / Handtuch',
        easier: 'Weiter aufrecht stehen.',
        harder: 'Am Zugpunkt 2 s isometrisch halten und 3 s langsam ablassen.',
        cue: 'Handgelenke neutral lassen, Ellbogen nah am Körper nach hinten ziehen.',
      },
      {
        id: 'pull-std-superman-row',
        pattern: 'pull',
        name: 'Bauchlage-Lat-Zug (Superman Pulls)',
        equipment: 'Keines',
        easier: 'Beine am Boden lassen und nur Oberkörper leicht heben.',
        harder: 'Handtuch vor dem Kopf auf Zug auseinanderziehen und zum Kinn führen.',
        cue: 'Langer Nacken, Blick zur Matte – Spannung zwischen den Schulterblättern.',
      },
    ],
    profi: [
      {
        id: 'pull-pro-table-straight',
        pattern: 'pull',
        name: 'Gestrecktes Tisch-Rudern (Füße erhöht)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Fersen auf dem Boden lassen.',
        harder: 'Ein Bein abheben oder 2 s Pause mit Brust an der Tischkante.',
        cue: 'Gesamter Körper bleibt eine starre Linie vom Kopf bis zu den Fersen.',
      },
      {
        id: 'pull-pro-onearm-towel',
        pattern: 'pull',
        name: 'Einarmiges Handtuch-Rudern (Tür)',
        equipment: 'Tür / Handtuch',
        easier: 'Freie Hand als leichte Stütze mit an die Tür legen.',
        harder: 'Sehr tiefer Stand und 3 s kontrolliertes Ablassen gegen Anti-Rotation.',
        cue: 'Becken und Schultern bleiben gerade – nicht seitlich aufdrehen.',
      },
      {
        id: 'pull-pro-towel-curl-row',
        pattern: 'pull',
        name: 'Isometrische Handtuch-Bizeps-Rows',
        equipment: 'Tür / Handtuch',
        easier: 'Mit beiden Armen neutral greifen.',
        harder: 'Untergriff, volle Ausstreckung am Ende und 2 s Peak-Kontraktion.',
        cue: 'Schultern tief fixieren; Zug kommt aus Latissimus und Bizeps, nicht aus dem Nacken.',
      },
    ],
  },
  legs: {
    basis: [
      {
        id: 'legs-basis-boxsquat',
        pattern: 'legs',
        name: 'Kniebeugen mit Stuhl-Kontakt (Box Squats)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Sitzfläche leicht antippen und Arme nach vorn als Gegengewicht.',
        harder: 'Ohne Absetzen 1 s knapp über dem Stuhl schweben.',
        cue: 'Knie folgen der Richtung der Zehenspitzen, Fersen bleiben fest am Boden.',
      },
      {
        id: 'legs-basis-split',
        pattern: 'legs',
        name: 'Statischer Ausfallschritt (Split Squat)',
        equipment: 'Keines',
        easier: 'Leichte Handstütze an Wand oder Stuhllehne nutzen.',
        harder: 'Hinteres Knie kontrolliert bis 2 cm über den Boden senken.',
        cue: 'Oberkörper aufrecht, Gewicht gleichmäßig auf Vorderfuß-Ferse und hinterem Ballen.',
      },
      {
        id: 'legs-basis-bridge',
        pattern: 'legs',
        name: 'Schulterbrücke (Glute Bridge)',
        equipment: 'Keines',
        easier: 'Normale Wiederholungen ohne Haltepause.',
        harder: 'Oben 2 s Gesäß maximal anspannen und auf die Fersen drücken.',
        cue: 'Hüfte über Gesäßkraft strecken, nicht über Hohlkreuz im unteren Rücken.',
      },
    ],
    standard: [
      {
        id: 'legs-std-prisoner',
        pattern: 'legs',
        name: 'Prisoner Squats (Hände am Hinterkopf)',
        equipment: 'Keines',
        easier: 'Arme vor die Brust strecken.',
        harder: '3 s ablassen, 2 s ganz unten halten und sauber aufstehen.',
        cue: 'Ellbogen ziehen nach hinten, Brustkorb bleibt stolz aufgerichtet.',
      },
      {
        id: 'legs-std-reverse-lunge',
        pattern: 'legs',
        name: 'Rückwärtige Ausfallschritte im Wechsel',
        equipment: 'Keines',
        easier: 'Kleineren Schritt nach hinten machen.',
        harder: 'Beim Hochkommen Knie kraftvoll nach vorn ziehen (Balance-Stopp).',
        cue: 'Vorderes Schienbein bleibt möglichst senkrecht, Knie stabil über Fußmitte.',
      },
      {
        id: 'legs-std-sl-bridge',
        pattern: 'legs',
        name: 'Einbeinige Schulterbrücke / Hip Thrust am Stuhl',
        equipment: 'Stuhl / Tischkante',
        easier: 'Beide Füße am Boden lassen und langsam absenken.',
        harder: 'Schultern auf Stuhl-/Sofakante ablegen und einbeinig strecken.',
        cue: 'Becken bleibt waagerecht – keine Seite kippt nach unten weg.',
      },
    ],
    profi: [
      {
        id: 'legs-pro-bulgarian',
        pattern: 'legs',
        name: 'Bulgarische Kniebeugen (Hinterfuß auf Stuhl)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Beide Füße am Boden (Standard Split Squat).',
        harder: '3 s Exzentrik bis tief ins Bein und 1,5er-Wiederholungen unten.',
        cue: 'Vorderer Fuß steht weit genug vorn, sodass die Ferse beim Tiefgehen am Boden bleibt.',
      },
      {
        id: 'legs-pro-skater',
        pattern: 'legs',
        name: 'Skater Squats (freies Hinterbein)',
        equipment: 'Keines',
        easier: 'Stapel Bücher oder Kissen unter das hintere Knie als Zielmarke.',
        harder: 'Hinteres Bein berührt den Boden nie; 3 s kontrolliert absenken.',
        cue: 'Leichte Vorlage für den Schwerpunkt, Knie bleibt sauber in der Spur.',
      },
      {
        id: 'legs-pro-pistol',
        pattern: 'legs',
        name: 'Einbeinige Kniebeugen (Pistol-Progression am Stuhl)',
        equipment: 'Stuhl / Tischkante',
        easier: 'Auf den Stuhl absetzen und mit Schwung-Stopp einbeinig aufstehen.',
        harder: 'Freie tiefe Pistol Squat ohne Stuhlkontakt.',
        cue: 'Standfuß komplett verwurzeln (Großzehe + Ferse), Rumpf unter Spannung.',
      },
    ],
  },
  core: {
    basis: [
      {
        id: 'core-basis-deadbug',
        pattern: 'core',
        name: 'Dead Bug (kontrolliertes Bein-/Armstrecken)',
        equipment: 'Keines',
        easier: 'Nur die Beine abwechselnd tief tippen, Arme senkrecht lassen.',
        harder: 'Arm und Gegenbein bis knapp über den Boden strecken.',
        cue: 'Unterer Rücken bleibt durchgehend flach in den Boden gepresst.',
      },
      {
        id: 'core-basis-elevated-plank',
        pattern: 'core',
        name: 'Erhöhter Unterarm-Stütz (Stuhl / Tisch)',
        equipment: 'Stuhl / Tischkante',
        easier: 'An höherer Tischkante beginnen.',
        harder: 'Auf den Boden wechseln (klassischer Plank).',
        cue: 'Bauchnabel leicht einziehen, Gesäß fest, ruhig durch die Nase atmen.',
      },
      {
        id: 'core-basis-birddog',
        pattern: 'core',
        name: 'Diagonaler Vierfüßler-Streck (Bird Dog)',
        equipment: 'Keines',
        easier: 'Nur ein Bein nach hinten strecken.',
        harder: 'Jede Streckung 3 s stabil halten, ohne dass die Hüfte kippt.',
        cue: 'Ferse schiebt nach hinten, Daumen nach vorn – kein Hohlkreuz.',
      },
    ],
    standard: [
      {
        id: 'core-std-plank-reach',
        pattern: 'core',
        name: 'Unterarm-Plank mit Arm-Streck (Plank Reach)',
        equipment: 'Keines',
        easier: 'Füße etwas breiter als hüftbreit aufstellen.',
        harder: 'Füße zusammenstellen und jede Hand 2 s lang weit nach vorn strecken.',
        cue: 'Becken bleibt wie eingefroren parallel zum Boden.',
      },
      {
        id: 'core-std-sideplank',
        pattern: 'core',
        name: 'Seitstütz mit Hüft-Dip',
        equipment: 'Keines',
        easier: 'Unteres Knie angewinkelt als Stütze ablegen.',
        harder: 'Oberes Bein leicht anheben oder länger halten.',
        cue: 'Ellbogen exakt unter der Schulter; Ohr, Schulter, Hüfte und Fuß bilden eine Linie.',
      },
      {
        id: 'core-std-leglower',
        pattern: 'core',
        name: 'Gestrecktes Beinabsenken in Rückenlage',
        equipment: 'Keines',
        easier: 'Knie leicht beugen, nur so tief absenken wie der Rücken flach bleibt.',
        harder: 'Beine gestreckt 3 s absenken und 5 cm über dem Boden 2 s stoppen.',
        cue: 'Kein Hohlkreuz zulassen – sobald sich die Lende hebt, Umkehrpunkt setzen.',
      },
    ],
    profi: [
      {
        id: 'core-pro-hollow',
        pattern: 'core',
        name: 'Hollow-Body Hold / Wippe',
        equipment: 'Keines',
        easier: 'Arme nach vorn neben die Hüfte nehmen oder ein Knie anziehen.',
        harder: 'Arme hinter dem Kopf strecken und kleine kontrollierte Wippbewegungen ausführen.',
        cue: 'Schultern und Beine schweben, Lendenwirbelsäule klebt fest am Boden.',
      },
      {
        id: 'core-pro-bodysaw',
        pattern: 'core',
        name: 'Body Saw auf Handtuch / Socken',
        equipment: 'Tür / Handtuch',
        easier: 'Kleinen Schubweg nach hinten wählen.',
        harder: 'Maximal weit nach hinten schieben und 2 s in der Streckung halten.',
        cue: 'Unterarme schieben den ganzen Körper als Brett zurück – Hüfte sackt nie ab.',
      },
      {
        id: 'core-pro-vup',
        pattern: 'core',
        name: 'V-Ups (Klappmesser sauber kontrolliert)',
        equipment: 'Keines',
        easier: 'Tuck-Ups (Knie zur Brust anziehen statt gestreckter Beine).',
        harder: '3 s negativ absenken ohne Fersenkontakt zwischen den Wiederholungen.',
        cue: 'Kraft kommt aus dem Einrollen des Brustkorbs zum Becken, nicht aus dem Schwung.',
      },
    ],
  },
};

export const REST_AND_RECOVERY_GUIDE: RestRecoverySection[] = [
  {
    id: '48h-regel',
    title: 'Die 48-Stunden-Regel pro Muskelgruppe',
    badge: '48 h Regeneration',
    summary:
      'Training setzt nur den Reiz – stärker wirst du in der Pause danach. Gib derselben Muskelgruppe nach intensiven Sätzen rund 48 Stunden Erholung.',
    points: [
      'Wechsel-Logik nutzen: Heute Fokus Drücken oder Ganzkörper, morgen leichtes Gehen, Yoga oder Fokus Ziehen.',
      'Muskelkater ist kein Pflichtziel, aber starkes Nachlassen der Spannung zeigt fehlende Erholung an.',
      'Schlaf (7–9 h) und Proteinversorgung (ca. 1,6 g/kg) entscheiden über die tatsächliche Anpassung.',
    ],
  },
  {
    id: 'deload-zeichen',
    title: 'Wann du einen Deload- oder Rest-Tag brauchst',
    badge: 'Warnsignale',
    summary:
      'Disziplin heißt auch rechtzeitig einen Gang herunterzuschalten, bevor Leistung oder Sehnen überlasten.',
    points: [
      'Leistungsabfall in 2 Einheiten hintereinander (weniger saubere Wdh. bei gleicher Übung).',
      'Gelenk- oder Sehnenziehen (Ellbogen, Schulter, Knie) statt normaler Muskelermüdung.',
      'Unruhiger Schlaf, erhöhter Ruhepuls am Morgen oder anhaltende Antriebslosigkeit.',
      'Lösung: 1–2 komplette Pausentage oder 50 % weniger Volumen bei sauberer Technik (Gang 1 / Yoga).',
    ],
  },
  {
    id: 'aktiv-vs-couch',
    title: 'Aktive Erholung vs. passiver Couch-Tag',
    badge: 'Recovery-Praxis',
    summary:
      'Komplettes Herumsitzen macht oft steifer – sanfte Bewegung fördert Durchblutung und Parasympathikus.',
    points: [
      'Aktive Erholung (optimal): 20–40 Min. zügiges Spazieren, 12-Min-Yoga Tag A oder lockere Gelenk-Mobilität.',
      'Passiver Rest-Tag (sinnvoll bei Infekt, Schlafmangel oder Erschöpfung): Schlaf nachholen, kein Leistungsdruck.',
      'Faustregel: Nach aktiver Erholung solltest du dich frischer und beweglicher fühlen als vorher.',
    ],
  },
];

function pick<T>(arr: T[], idx: number): T {
  return arr[idx % arr.length];
}

export function generateMarkLaurenWorkout(
  focus: MarkLaurenFocus,
  method: MarkLaurenMethod,
  level: MarkLaurenLevel
): GeneratedMarkLaurenWorkout {
  const focusInfo = MARK_LAUREN_FOCUSES.find((f) => f.id === focus) ?? MARK_LAUREN_FOCUSES[0];
  const methodInfo = MARK_LAUREN_METHODS.find((m) => m.id === method) ?? MARK_LAUREN_METHODS[0];
  const levelInfo = MARK_LAUREN_LEVELS.find((l) => l.id === level) ?? MARK_LAUREN_LEVELS[1];

  const pushPool = MARK_LAUREN_EXERCISES.push[level];
  const pullPool = MARK_LAUREN_EXERCISES.pull[level];
  const legsPool = MARK_LAUREN_EXERCISES.legs[level];
  const corePool = MARK_LAUREN_EXERCISES.core[level];

  const methodOffset =
    method === 'leiter' ? 0 : method === 'intervall' ? 1 : method === 'supersatz' ? 2 : 0;

  let exercises: MarkLaurenExercise[];

  if (focus === 'ganzkoerper') {
    exercises = [
      pick(pushPool, methodOffset),
      pick(pullPool, methodOffset),
      pick(legsPool, methodOffset),
      pick(corePool, methodOffset),
    ];
  } else if (focus === 'push') {
    exercises =
      method === 'supersatz'
        ? [pushPool[0], corePool[0], pushPool[1], pushPool[2]]
        : [pushPool[0], pushPool[1], pushPool[2], pick(corePool, methodOffset)];
  } else if (focus === 'pull') {
    exercises =
      method === 'supersatz'
        ? [pullPool[0], corePool[1], pullPool[1], pullPool[2]]
        : [pullPool[0], pullPool[1], pullPool[2], pick(corePool, methodOffset)];
  } else {
    // beine-rumpf
    exercises =
      method === 'supersatz'
        ? [legsPool[0], corePool[0], legsPool[1], corePool[1]]
        : [legsPool[0], legsPool[1], corePool[0], corePool[2]];
  }

  return {
    title: `${focusInfo.label} · ${methodInfo.label} (${levelInfo.label})`,
    focusLabel: focusInfo.label,
    methodLabel: methodInfo.label,
    levelLabel: levelInfo.label,
    summary: methodInfo.summary,
    targetMinutes: methodInfo.targetMinutes,
    targetRounds: methodInfo.defaultRounds,
    workRestHint: methodInfo.workRestHint,
    exercises,
  };
}
