export type WorkoutEquipMode = 'bw' | 'one' | 'full' | 'yoga';
export type KettlebellWeight = 8 | 16 | 24;
export type YogaLevel = 'basis' | 'flow' | 'power';
export type YogaFlowVariant = 'A' | 'B';
export type ExerciseIllustrationId =
  | 'row'
  | 'squat'
  | 'press'
  | 'pushup'
  | 'hinge'
  | 'bridge'
  | 'swing'
  | 'burpee'
  | 'yoga_spine'
  | 'yoga_dog'
  | 'yoga_warrior'
  | 'yoga_core';

export const YOGA_NOTE_PREFIX = 'Yoga:';
export const YOGA_WEEKLY_TARGET = 2;

export interface WorkoutStation {
  title: string;
  subtitle: string;
  badge: string;
  illustration: ExerciseIllustrationId;
  exA: [string, string];
  exB: [string, string] | null;
  cue: string;
  timerCue: string;
  switchAtSec: number;
}

export interface WorkoutPlanData {
  modeLabel: string;
  title: string;
  equipment: string[];
  showScale: boolean;
  isYoga?: boolean;
  gears: [string, string, string];
  stations: WorkoutStation[];
}

export interface WeeklyYogaStats {
  countThisWeek: number;
  targetPerWeek: number;
  completedToday: boolean;
  recommendedVariant: YogaFlowVariant;
}

function toLocalIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getWeekStartIso(reference: Date = new Date()): string {
  const d = new Date(reference.getFullYear(), reference.getMonth(), reference.getDate());
  const day = d.getDay(); // 0 = So, 1 = Mo, ...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  return toLocalIsoDate(d);
}

export function isYogaSession(session: { note?: string }): boolean {
  return Boolean(session.note?.startsWith(YOGA_NOTE_PREFIX));
}

export function getWeeklyYogaStats(
  sessions: { note?: string; completedAt: string }[],
  reference: Date = new Date()
): WeeklyYogaStats {
  const weekStartIso = getWeekStartIso(reference);
  const todayIso = toLocalIsoDate(reference);
  let countThisWeek = 0;
  let completedToday = false;

  for (const s of sessions) {
    if (!isYogaSession(s)) continue;
    const dateIso = toLocalIsoDate(new Date(s.completedAt));
    if (dateIso >= weekStartIso && dateIso <= todayIso) {
      countThisWeek += 1;
      if (dateIso === todayIso) {
        completedToday = true;
      }
    }
  }

  return {
    countThisWeek,
    targetPerWeek: YOGA_WEEKLY_TARGET,
    completedToday,
    recommendedVariant: countThisWeek % 2 === 0 ? 'A' : 'B',
  };
}

export interface KettlebellScaleTier {
  weightLabel: string;
  tag: string;
  highlight?: boolean;
  benchmarks: string[];
  usage: string;
}

export const KETTLEBELL_SCALE: KettlebellScaleTier[] = [
  {
    weightLabel: '1× 8 kg',
    tag: 'Technik & Mobilität',
    benchmarks: [
      '15+ tiefe Goblet Squats',
      '8+ Halos je Richtung (stabiler Rumpf)',
      'Sauberer Overhead Lockout',
    ],
    usage: 'Halo, Side Plank, Overhead Press (Einstieg), Gang 1.',
  },
  {
    weightLabel: '1× 16 kg',
    tag: 'Basis-Arbeitstier',
    benchmarks: [
      '15+ explosive Two-Hand Swings',
      '10+ tiefe Goblet Squats',
      '5+ saubere Strict Presses pro Arm',
    ],
    usage: 'Swings (Einstieg), Overhead Press, einarmiges Rudern.',
  },
  {
    weightLabel: '2× 16 kg (32 kg)',
    tag: 'Kraft & Muskelaufbau',
    benchmarks: [
      '8+ Double Front Squats (aufrecht)',
      '8+ Gorilla Rows je Seite',
      '8+ kontrollierte Floor Presses',
    ],
    usage: 'Gorilla Rows, Double Front Squats, Floor Press, RDL.',
  },
  {
    weightLabel: '1× 24 kg',
    tag: 'Power-Modus',
    highlight: true,
    benchmarks: [
      '12+ knackige Swings (kein Hohlkreuz)',
      '10+ Romanian Deadlifts (gerader Rücken)',
      '8+ schwere Goblet Squats / Rows',
    ],
    usage: 'Finisher-Swings, schwere RDL, Heavy Goblet Squat.',
  },
];

function getYogaPlan(level: YogaLevel, variant: YogaFlowVariant): WorkoutPlanData {
  const levelLabel =
    level === 'basis'
      ? 'Stufe 1 · Basis & Mobilisation'
      : level === 'flow'
        ? 'Stufe 2 · Ziel-Flow (Standard)'
        : 'Stufe 3 · Power-Yoga (VILPA)';
  const flowTitle =
    variant === 'A'
      ? 'Tag A: Rücken, Hüfte & Haltung'
      : 'Tag B: Kraft-Flow, Core & Balance';

  const gears: [string, string, string] = [
    'Stufe 1 (Basis): Sanft & gelenkschonend, Knie/Blöcke nutzen, Fokus auf Atem & Brustwirbelsäule.',
    'Stufe 2 (Standard): Fließender 12-Min.-Vinyasa-Flow mit aktivem Rückenstrecker als Pull-Ausgleich.',
    'Stufe 3 (Power): Zügige Übergänge ohne Pause, Chaturanga & tiefe Holds – bringt den Puls spürbar hoch.',
  ];

  if (variant === 'A') {
    return {
      modeLabel: `${YOGA_NOTE_PREFIX} ${flowTitle} (${levelLabel})`,
      title: `12-Minuten Yoga · ${flowTitle}`,
      equipment: ['Trainingsmatte', '0 Gewichte', '2×/Woche'],
      showScale: false,
      isYoga: true,
      gears,
      stations: [
        {
          title: '1. Wirbelsäule & Atem-Anker',
          subtitle: 'Brustwirbelsäule mobilisieren & ankommen',
          badge: '0:00–2:00',
          illustration: 'yoga_spine',
          exA: [
            '0:00–1:00',
            level === 'basis'
              ? 'Katze-Kuh im Vierfüßler: Langsam mit dem Atem ein- und ausrollen, Schultern weg von den Ohren.'
              : level === 'flow'
                ? 'Katze-Kuh mit Schulterkreisen & Thread-the-Needle (30s/Seite) für die Brustwirbelsäule.'
                : 'Dynamische Katze-Kuh → schwebender Vierfüßler (Knie 2 cm über Matte) mit Schulter-Taps.',
          ],
          exB: [
            '1:00–2:00',
            level === 'basis'
              ? 'Child’s Pose mit gestreckten Armen: Tief in die Flanken atmen, unterer Rücken entspannt.'
              : level === 'flow'
                ? 'Puppy Pose (Schmelzendes Herz): Hüfte über Knien, Brust sinkt Richtung Matte.'
                : 'Scapula Push-ups im Vierfüßler / Stütz: Schulterblätter aktiv pro- und retrahieren.',
          ],
          cue: 'Form-Cue: Langer Nacken, Ausatmung bewusst etwas länger als die Einatmung.',
          timerCue: '0:00–1:00 Katze-Kuh / BWS → 1:00–2:00 Öffnung & Schulterblatt-Kontrolle',
          switchAtSec: 60,
        },
        {
          title: '2. Sonnengruß-Flow (Warm-up)',
          subtitle: 'Schultern, Rückseite & Kreislauf wecken',
          badge: '2:00–4:00',
          illustration: 'yoga_dog',
          exA: [
            '2:00–3:00',
            level === 'basis'
              ? 'Herabschauender Hund (Knie gebeugt, Fersen abwechselnd treten) → sanft in die stehende Vorbeuge.'
              : level === 'flow'
                ? 'Sonnengruß A fließend: Vorbeuge → halbe Vorbeuge → Plank → Knie-Brust-Kinn / Kobra → Hund.'
                : 'Zügiger Sonnengruß A mit Chaturanga & Upward Dog (3–4 saubere Runden ohne Pause).',
          ],
          exB: [
            '3:00–4:00',
            level === 'basis'
              ? 'Halbe Vorbeuge (Hände an Schienbeinen): Rücken lang ziehen, Brustbein nach vorn.'
              : level === 'flow'
                ? 'Gedrehte Vorbeuge (je 30s/Seite): Ein Knie beugen, gegenüberliegenden Arm zur Decke öffnen.'
                : 'Plank-to-Down-Dog-Flow mit abwechselndem Toe-Tap (Diagonal Hand zum Knöchel).',
          ],
          cue: 'Form-Cue: Finger weit auffächern, Gewicht aus den Handgelenken in die Fingerballen.',
          timerCue: '2:00–3:00 Sonnengruß-Flow → 3:00–4:00 Vorbeuge / Rotation',
          switchAtSec: 60,
        },
        {
          title: '3. Hüftöffner & Ausfallschritt',
          subtitle: 'Hüftbeuger lösen & Beinkraft aktivieren',
          badge: '4:00–6:00',
          illustration: 'yoga_warrior',
          exA: [
            '4:00–5:00',
            level === 'basis'
              ? 'Low Lunge Rechts (hinteres Knie auf Matte): Hüfte sanft sinken lassen, Arme heben.'
              : level === 'flow'
                ? 'High Lunge → Krieger II (Rechts): Vorderes Knie 90°, hinteres Bein gestreckt, Brust offen.'
                : 'High Lunge Rechts mit 5 langsamen Split-Squat-Dips → Krieger II Hold.',
          ],
          exB: [
            '5:00–6:00',
            level === 'basis'
              ? 'Low Lunge Links (hinteres Knie auf Matte): Gleicher ruhiger Zug im Hüftbeuger.'
              : level === 'flow'
                ? 'High Lunge → Krieger II (Links): Gleiche Kraft & Weite auf der linken Seite.'
                : 'High Lunge Links mit 5 langsamen Split-Squat-Dips → Krieger II Hold.',
          ],
          cue: 'Form-Cue: Vorderes Knie bleibt stabil über dem Sprunggelenk, nicht nach innen kippen.',
          timerCue: '4:00–5:00 Lunge/Krieger Rechts → 5:00–6:00 Lunge/Krieger Links',
          switchAtSec: 60,
        },
        {
          title: '4. Pull-Ausgleich: Rückenstrecker',
          subtitle: 'Oberer Rücken & Haltung (Gegengewicht zum Drücken)',
          badge: '6:00–8:00',
          illustration: 'yoga_spine',
          exA: [
            '6:00–7:00',
            level === 'basis'
              ? 'Baby Kobra (Bauchlage): Hände leicht neben der Brust, Rückenmuskeln heben den Oberkörper.'
              : level === 'flow'
                ? 'Heuschrecke (Salabhasana) + Prone W-Pulls: Brust & Beine leicht heben, Schulterblätter ziehen nach hinten.'
                : 'Prone Y-T-W-Pulls im Wechsel + Heuschrecke-Hold: Maximale Spannung im oberen Rücken.',
          ],
          exB: [
            '7:00–8:00',
            level === 'basis'
              ? 'Sphinx-Position: Unterarme aufsetzen, Brustbein sanft nach vorn-oben schieben.'
              : level === 'flow'
                ? 'Schulterbrücke (Setu Bandhasana): Hüfte hoch, Hände unter dem Rücken verschränken.'
                : 'Schulterbrücke mit abwechselndem Beinheben (30s/Seite): Gesäß & Rückseite brennen.',
          ],
          cue: 'Warum wichtig? Yoga drückt viel – diese Station gleicht mit echtem Rücken-Zug aus.',
          timerCue: '6:00–7:00 Kobra / Heuschrecke (Rücken-Zug) → 7:00–8:00 Sphinx / Schulterbrücke',
          switchAtSec: 60,
        },
        {
          title: '5. Twist & Core-Stabilität',
          subtitle: 'Rumpfspannung & Rotation der Wirbelsäule',
          badge: '8:00–10:00',
          illustration: 'yoga_core',
          exA: [
            '8:00–9:00',
            level === 'basis'
              ? 'Sitzender Drehsitz (30s/Seite): Wirbelsäule erst lang strecken, dann sanft rotieren.'
              : level === 'flow'
                ? 'Stuhl-Position mit Twist (Parivrtta Utkatasana, 30s/Seite): Knie parallel, Brust aufdrehen.'
                : 'Chair Pose Hold (30s) → Twisted Chair (15s/Seite) – Oberschenkel & Core arbeiten voll.',
          ],
          exB: [
            '9:00–10:00',
            level === 'basis'
              ? 'Unterarm-Plank (gerne auf den Knien): Bauchnabel sanft nach innen ziehen.'
              : level === 'flow'
                ? 'Boot-Position (Navasana, Schienbeine parallel): Rücken gerade, ruhig atmen.'
                : 'Low Boat → High Boat (Hollow-to-Boat-Reps): Kontrolliert zwischen Tief- und Hochboot wechseln.',
          ],
          cue: 'Form-Cue: Brustbein stolz halten, nicht im unteren Rücken einrunden.',
          timerCue: '8:00–9:00 Twist / Chair → 9:00–10:00 Plank / Boot',
          switchAtSec: 60,
        },
        {
          title: '6. Hüft-Stretch & Reset',
          subtitle: 'Nervensystem runterfahren & abschließen',
          badge: '10:00–12:00',
          illustration: 'yoga_core',
          exA: [
            '10:00–11:00',
            level === 'basis'
              ? 'Nadelöhr-Dehnung im Liegen (30s/Seite): Knöchel aufs Knie, Bein sanft heranziehen.'
              : level === 'flow'
                ? 'Taube (Pigeon Pose, 30s/Seite): Hüfte parallel zur Matte ausrichten, tief ausatmen.'
                : 'Aktive Taube (30s/Seite): Erst 10s leicht in die Matte drücken, dann 20s tief loslassen.',
          ],
          exB: [
            '11:00–12:00',
            'Liegender Twist (20s/Seite) → Savasana (20s): 3 tiefe 4-6-Atemzüge zum Abschluss.',
          ],
          cue: 'Geschafft! Direkt nach dem Gong kurz nachspüren – dein Kopf ist spürbar klarer.',
          timerCue: '10:00–11:00 Nadelöhr / Taube → 11:00–12:00 Liegender Twist & Atem-Reset',
          switchAtSec: 60,
        },
      ],
    };
  }

  // Variant B: Kraft-Flow, Core & Balance
  return {
    modeLabel: `${YOGA_NOTE_PREFIX} ${flowTitle} (${levelLabel})`,
    title: `12-Minuten Yoga · ${flowTitle}`,
    equipment: ['Trainingsmatte', '0 Gewichte', '2×/Woche'],
    showScale: false,
    isYoga: true,
    gears,
    stations: [
      {
        title: '1. Gelenk-Check & Plank-Prep',
        subtitle: 'Handgelenke, Schultern & Rumpf aktivieren',
        badge: '0:00–2:00',
        illustration: 'yoga_spine',
        exA: [
          '0:00–1:00',
          level === 'basis'
            ? 'Handgelenk-Kreisen im Vierfüßler + sanfte Katze-Kuh im Atemrhythmus.'
            : level === 'flow'
              ? 'Bird-Dog-Flow (30s/Seite): Gegenüberliegenden Arm & Bein strecken, Knie & Ellbogen unterm Bauch zusammenführen.'
              : 'Bird-Dog Crunch → Plank-Hold mit kontrolliertem Schulter-Tap.',
        ],
        exB: [
          '1:00–2:00',
          level === 'basis'
            ? 'Herabschauender Hund (ruhig atmen) → in die tiefe Hocke (Malasana) wandern.'
            : level === 'flow'
              ? 'Malasana (Tiefe Yoga-Hocke): Ellbogen drücken sanft die Knie auf, Brust aufrecht.'
              : 'Malasana → Squat-to-Stand-Flow: Aus der tiefen Hocke in die Vorbeuge strecken und zurück.',
        ],
        cue: 'Form-Cue: Rumpf stabil, Blick ruhig nach vorn-unten.',
        timerCue: '0:00–1:00 Vierfüßler / Bird-Dog → 1:00–2:00 Hund / Tiefe Hocke',
        switchAtSec: 60,
      },
      {
        title: '2. Kraft-Vinyasa (Beine & Druck)',
        subtitle: 'Fließende Kraft ohne lange Pausen',
        badge: '2:00–4:00',
        illustration: 'yoga_dog',
        exA: [
          '2:00–3:00',
          level === 'basis'
            ? 'Stuhl-Position (Utkatasana) → halbe Vorbeuge → zurück in den herabschauenden Hund.'
            : level === 'flow'
              ? 'Chair Pose → Chaturanga (oder Knie-Liegestütz) → Kobra → Herabschauender Hund (2–3 Runden).'
              : 'Zügiger Vinyasa-Flow mit Jump-Back in Plank & Chaturanga Push-ups (hoher Puls!).',
        ],
        exB: [
          '3:00–4:00',
          level === 'basis'
            ? 'Dreibeiniger Hund (leichtes Beinheben, 30s/Seite) für Gesäß & Schultern.'
            : level === 'flow'
              ? 'Three-Legged Dog → Knie-zur-Nase-Crunch (30s/Seite): Aktiv aus dem Core ziehen.'
              : 'Three-Legged Dog → Knie zu Ellbogen rechts/links → durchsteigen in den Ausfallschritt.',
        ],
        cue: 'Form-Cue: Beim Absenken in Chaturanga bleiben die Ellbogen eng am Körper.',
        timerCue: '2:00–3:00 Vinyasa-Runden → 3:00–4:00 Dreibeiniger Hund & Core-Crunch',
        switchAtSec: 60,
      },
      {
        title: '3. Krieger-Sequenz & Balance',
        subtitle: 'Beinachse, Hüftstabilität & Fokus',
        badge: '4:00–6:00',
        illustration: 'yoga_warrior',
        exA: [
          '4:00–5:00',
          level === 'basis'
            ? 'Krieger I Rechts → Friedlicher Krieger (sanfte Seitneigung).'
            : level === 'flow'
              ? 'Krieger II Rechts → Seitlicher Winkel (Side Angle) → Friedlicher Krieger im Fluss.'
              : 'Krieger II Rechts → Krieger III (Standwaage, 30s) – maximale Balance & Gesäßspannung.',
        ],
        exB: [
          '5:00–6:00',
          level === 'basis'
            ? 'Krieger I Links → Friedlicher Krieger (sanfte Seitneigung).'
            : level === 'flow'
              ? 'Krieger II Links → Seitlicher Winkel (Side Angle) → Friedlicher Krieger im Fluss.'
              : 'Krieger II Links → Krieger III (Standwaage, 30s) – maximale Balance & Gesäßspannung.',
        ],
        cue: 'Form-Cue: Standbein leicht gebeugt halten, Hüfte bleibt geschlossen in Krieger III.',
        timerCue: '4:00–5:00 Krieger-Flow Rechts → 5:00–6:00 Krieger-Flow Links',
        switchAtSec: 60,
      },
      {
        title: '4. Seitstütz & Rücken-Zug',
        subtitle: 'Seitlicher Core + oberer Rücken als Ausgleich',
        badge: '6:00–8:00',
        illustration: 'yoga_core',
        exA: [
          '6:00–7:00',
          level === 'basis'
            ? 'Side Plank auf dem unteren Knie (30s/Seite): Hüfte hoch, oberer Arm zieht lang über den Kopf.'
            : level === 'flow'
              ? 'Side Plank (Vasisthasana, 30s/Seite): Füße übereinander oder versetzt, Rumpf fest.'
              : 'Side Plank mit Hüft-Dips oder oberem Beinheben (Starfish, 30s/Seite).',
        ],
        exB: [
          '7:00–8:00',
          level === 'basis'
            ? 'Bauchlage: Schwimmer-Arme langsam vor und zurück führen (Pull-Fokus).'
            : level === 'flow'
              ? 'Bogen-Vorbereitung / Heuschrecke mit verschränkten Händen: Brust weit öffnen.'
              : 'Dynamic Locust Pulls: Arme kraftvoll aus der Streckung in W-Position nach hinten rudern.',
        ],
        cue: 'Form-Cue: Schultern aktiv weg von den Ohren, Zuggefühl zwischen den Schulterblättern.',
        timerCue: '6:00–7:00 Side Plank (30s/Seite) → 7:00–8:00 Rücken-Zug / Heuschrecke',
        switchAtSec: 60,
      },
      {
        title: '5. Core-Finisher & Gleichgewicht',
        subtitle: 'Bauchspannung & mentale Ruhe unter Last',
        badge: '8:00–10:00',
        illustration: 'yoga_warrior',
        exA: [
          '8:00–9:00',
          level === 'basis'
            ? 'Baum-Position (Vrksasana, 30s/Seite): Fuß an Wade oder Oberschenkel, Blick auf einen ruhigen Punkt.'
            : level === 'flow'
              ? 'Adler-Position (Garudasana, 30s/Seite): Beine & Arme verkreuzen, tief sitzen.'
              : 'Single-Leg Chair (Knöchel aufs Knie, 30s/Seite): Balance + tiefe Hüft-Dehnung unter Last.',
        ],
        exB: [
          '9:00–10:00',
          level === 'basis'
            ? 'Dead Bug / Knie-zur-Brust-Wechsel in Rückenlage: Unterer Rücken bleibt am Boden.'
            : level === 'flow'
              ? 'Boot-Position (Navasana) mit langsamen Bein-Tipps im Wechsel.'
              : 'Dolphin Plank / Forearm Plank mit Mountain-Climber-Zügen (20s Gas → 10s Hold → 30s).',
        ],
        cue: 'Form-Cue: Ruhig durch die Nase atmen, auch wenn die Muskeln arbeiten.',
        timerCue: '8:00–9:00 Balance (Baum/Adler) → 9:00–10:00 Core-Finisher',
        switchAtSec: 60,
      },
      {
        title: '6. Rückseite lösen & Cool-down',
        subtitle: 'Beinrückseite dehnen & Puls senken',
        badge: '10:00–12:00',
        illustration: 'yoga_core',
        exA: [
          '10:00–11:00',
          level === 'basis'
            ? 'Sitzende Vorbeuge (Paschimottanasana) mit leicht gebeugten Knien: Rücken lang.'
            : level === 'flow'
              ? 'Halbe Grätsche (Janu Sirsasana, 30s/Seite): Über das gestreckte Bein nach vorn atmen.'
              : 'Pyramiden-Stretch im Stand (30s/Seite) → tiefe Vorbeuge mit verschränkten Händen.',
        ],
        exB: [
          '11:00–12:00',
          'Happy Baby Pose (30s) → Savasana / 4-6-Atmung (30s): Schultern schwer in die Matte sinken lassen.',
        ],
        cue: '2/2-Ziel im Blick: Starkes Gleichgewicht aus Kraft, Mobilität und Erholung.',
        timerCue: '10:00–11:00 Rückseiten-Stretch → 11:00–12:00 Happy Baby & Atem-Reset',
        switchAtSec: 60,
      },
    ],
  };
}

export function getWorkoutPlan(
  mode: WorkoutEquipMode,
  singleWeight: KettlebellWeight,
  yogaLevel: YogaLevel = 'flow',
  yogaVariant: YogaFlowVariant = 'A'
): WorkoutPlanData {
  if (mode === 'yoga') {
    return getYogaPlan(yogaLevel, yogaVariant);
  }

  if (mode === 'bw') {
    return {
      modeLabel: 'Modus: Bodyweight (Ohne Gewichte)',
      title: '10-Minuten Bodyweight-Poster',
      equipment: ['Nur Trainingsmatte', '0 Kettlebells'],
      showScale: false,
      gears: [
        'Pro Station nur 2–4 ruhige Wiederholungen machen. Dauert 3–5 Min. – hält die Gewohnheit am Leben.',
        '60/60-Sek.-Timing im kontrollierten Tempo. Immer 2–3 Wdh. im Tank lassen.',
        'Explosive Liegestütze, tiefe Lunges & hohes Tempo bei Mountain Climbers / Burpees.',
      ],
      stations: [
        {
          title: '1. Rücken & Core',
          subtitle: 'Oberer Rücken, Haltung & Bauch',
          badge: 'Matte',
          illustration: 'bridge',
          exA: ['0:00–0:35', 'Prone Y-T-W / Superman Pulls (Matte): Bauchlage, Brust leicht anheben, Schulterblätter zusammenziehen.'],
          exB: ['0:35–1:00', 'Hollow Hold / Dead Bug (Matte): Unteren Rücken fest auf die Matte drücken, Beine & Schultern leicht anheben.'],
          cue: 'Form-Cue: Nacken lang lassen, aktiv zwischen den Schulterblättern arbeiten.',
          timerCue: '0:00–0:35 Superman Pulls → 0:35–1:00 Hollow Hold / Dead Bug',
          switchAtSec: 35,
        },
        {
          title: '2. Bein-Motor',
          subtitle: 'Oberschenkel, Gesäß & Puls',
          badge: 'Matte',
          illustration: 'squat',
          exA: ['0:00–0:40', 'Split Squats / Alternating Lunges: Saubere Ausfallschritte im Wechsel, Oberkörper aufrecht.'],
          exB: ['0:40–1:00', 'Mountain Climbers (Matte): In die Liegestütz-Position und 20 Sek. zügig die Knie zur Brust ziehen.'],
          cue: 'Form-Cue: Knie stabil in Richtung Fußspitzen führen, nicht nach innen kippen.',
          timerCue: '0:00–0:40 Split Squats / Lunges → 0:40–1:00 Mountain Climbers',
          switchAtSec: 40,
        },
        {
          title: '3. Drücken & Rumpf',
          subtitle: 'Brust, Schultern & seitlicher Core',
          badge: 'Matte',
          illustration: 'pushup',
          exA: ['0:00–0:35', 'Liegestütze oder Pike Push-ups: Körper als festes Brett (oder Hüfte hoch für Schulterfokus), Ellbogen 45°.'],
          exB: ['0:35–1:00', 'Side Plank (Matte): Je ~12 Sek. pro Seite. Optional mit Beinheben (Starfish) für mehr Intensität.'],
          cue: 'Form-Cue: Rumpf fest anspannen, Gesäß hängt beim Liegestütz nicht durch.',
          timerCue: '0:00–0:35 Liegestütze / Pike Push-ups → 0:35–1:00 Side Plank (je 12s/Seite)',
          switchAtSec: 35,
        },
        {
          title: '4. Hüft-Kraft & Haltung',
          subtitle: 'Beinrückseite, Gesäß & Stabilität',
          badge: 'Matte',
          illustration: 'bridge',
          exA: ['0:00–0:35', 'Single-Leg Glute Bridge (Matte): Ein Bein aufstellen, Hüfte explosiv hochdrücken. Nach Hälfte Seite wechseln.'],
          exB: ['0:35–1:00', 'Shoulder Taps / Bird-Dog (Matte): Aus dem Stütz oder Vierfüßler abwechselnd Schulter tippen ohne Hüftwackeln.'],
          cue: 'Form-Cue: Hüfte gerade halten, Spannung im Gesäß statt im unteren Rücken.',
          timerCue: '0:00–0:35 Einbeinige Glute Bridges → 0:35–1:00 Shoulder Taps / Bird-Dog',
          switchAtSec: 35,
        },
        {
          title: '5. Finisher: Burpees / Cardio',
          subtitle: 'Herz-Kreislauf & Ganzkörper-Power',
          badge: 'Ohne Gewicht',
          illustration: 'burpee',
          exA: ['0:00–1:00', 'Burpees (oder Jumping Jacks / High Knees): 20 Sek. volle Power → 10 Sek. atmen → 20–30 Sek. Endspurt.'],
          exB: null,
          cue: 'Gelenkschonend: Auf Sprung/Liegestütz verzichten (Step-back Burpees oder schnelle Jumping Jacks).',
          timerCue: 'Finisher: Burpees oder Jumping Jacks (20s Gas → 10s atmen → Endspurt!)',
          switchAtSec: 30,
        },
      ],
    };
  }

  if (mode === 'one') {
    const w = singleWeight;
    const isLight = w === 8;
    const isHeavy = w === 24;
    return {
      modeLabel: `Modus: 1 Kettlebell (${w} kg)`,
      title: `10-Minuten 1-Kettlebell-Poster (${w} kg)`,
      equipment: [`1× ${w} kg Kettlebell`, 'Trainingsmatte'],
      showScale: true,
      gears: [
        `Mit der ${w} kg Kugel pro Station nur 2–4 ruhige Wdh. machen. Dauert 3–5 Min. – hält die Gewohnheit am Leben.`,
        `60/60-Sek.-Timing mit der ${w} kg Kugel. Immer 2–3 Wdh. im Tank lassen.`,
        `Explosive Ausführung bei Rows, Squats und Swings mit der ${w} kg Kugel – maximale Körperspannung.`,
      ],
      stations: [
        {
          title: '1. Einarmiger Gorilla',
          subtitle: 'Rücken, Griffkraft & Core',
          badge: `${w} kg + Matte`,
          illustration: 'row',
          exA: ['0:00–0:35', `One-Arm Bent-Over Row (${w} kg): Ausfallschritt, freie Hand auf Oberschenkel. ${isLight ? 'Langsam ablassen & oben 2s halten.' : 'Explosiv zur Hüfte rudern.'} Nach Hälfte Arm wechseln.`],
          exB: ['0:35–1:00', `Hollow Hold / Dead Bug (Matte): Unteren Rücken fest auf die Matte drücken${isLight ? ', 8 kg KB über der Brust halten.' : '.'}`],
          cue: 'Form-Cue: Rumpf gegen Verdrehen stabil halten, Schulterblatt sauber zurückziehen.',
          timerCue: `0:00–0:35 One-Arm Row (${w} kg, Armwechsel) → 0:35–1:00 Hollow Hold`,
          switchAtSec: 35,
        },
        {
          title: '2. Bein-Motor',
          subtitle: 'Oberschenkel, Gesäß & Puls',
          badge: `${w} kg + Matte`,
          illustration: 'squat',
          exA: ['0:00–0:40', `${isLight ? 'Tempo Goblet Squat / Lunges (8 kg)' : `Goblet Squat (${w} kg)`}: Kugel vor der Brust halten. ${isLight ? '3 Sek. langsam runter, explosiv hoch.' : 'Tief & aufrecht beugen, kraftvoll hochdrücken.'}`],
          exB: ['0:40–1:00', 'Mountain Climbers (Matte): In die Liegestütz-Position und 20 Sek. zügig die Knie zur Brust ziehen.'],
          cue: 'Form-Cue: Fersen fest am Boden, Ellbogen zeigen zwischen die Knie.',
          timerCue: `0:00–0:40 Goblet Squat (${w} kg) → 0:40–1:00 Mountain Climbers`,
          switchAtSec: 40,
        },
        {
          title: '3. Drücken & Rumpf',
          subtitle: 'Brust, Schultern & seitlicher Core',
          badge: `${w} kg + Matte`,
          illustration: 'press',
          exA: ['0:00–0:35', `${isHeavy ? 'One-Arm Floor Press (24 kg, Matte)' : `One-Arm Floor- oder Overhead Press (${w} kg)`}: ${isHeavy ? 'Sicher vom Boden drücken, nach Hälfte Arm wechseln.' : 'Sauber hochdrücken, nach Hälfte Arm wechseln.'}`],
          exB: ['0:35–1:00', `Side Plank (Matte): Je ~12 Sek. pro Seite.${isLight ? ' Optional 8 kg KB im oberen Arm gestreckt halten.' : ''}`],
          cue: 'Form-Cue: Handgelenk gerade lassen, Rumpf fest anspannen.',
          timerCue: `0:00–0:35 One-Arm Press (${w} kg) → 0:35–1:00 Side Plank`,
          switchAtSec: 35,
        },
        {
          title: '4. Hüft-Kraft & Haltung',
          subtitle: 'Beinrückseite, Gesäß & Mobilität',
          badge: `${w} kg + Matte`,
          illustration: 'hinge',
          exA: ['0:00–0:35', `${isLight ? 'Einbeiniger Romanian Deadlift (8 kg)' : `Romanian Deadlift (${w} kg)`}: ${isLight ? 'Auf einem Bein balancieren für maximalen Reiz,' : 'Knie weich, Hüfte weit nach hinten schieben,'} gerader Rücken.`],
          exB: ['0:35–1:00', `${isLight ? 'Kettlebell Halo (8 kg)' : `Glute Bridge (Matte${w === 16 ? ' oder Halo 16 kg' : ` mit ${w} kg auf Hüfte`})`}: Kontrolle und Haltung aktivieren.`],
          cue: 'Form-Cue: Bewegung kommt aus der Hüfte, nicht aus der Lendenwirbelsäule.',
          timerCue: `0:00–0:35 ${isLight ? 'Single-Leg RDL' : 'Romanian Deadlift'} (${w} kg) → 0:35–1:00 ${isLight ? 'Halo' : 'Glute Bridge'}`,
          switchAtSec: 35,
        },
        {
          title: '5. Finisher: Kettlebell Swings',
          subtitle: 'Herz-Kreislauf & Hüft-Explosion',
          badge: `${w} kg`,
          illustration: 'swing',
          exA: ['0:00–1:00', `${isLight ? 'One-Arm Swings (8 kg, Handwechsel)' : `Two-Handed Hardstyle Swings (${w} kg)`}: 20 Sek. volle Hüft-Explosion → 10 Sek. atmen → 20–30 Sek. Endspurt.`],
          exB: null,
          cue: 'Swings sind kein Kniebeugen: Die Arme führen nur, die Hüfte katapultiert die Kugel nach vorn.',
          timerCue: `Finisher: ${isLight ? 'One-Arm Swings' : 'Hardstyle Swings'} (${w} kg)`,
          switchAtSec: 30,
        },
      ],
    };
  }

  return {
    modeLabel: 'Modus: Full KB',
    title: '10-Minuten Kettlebell-Poster',
    equipment: ['1× 8 kg', '2× 16 kg', '1× 24 kg', 'Trainingsmatte'],
    showScale: true,
    gears: [
      'Nur 8 kg nutzen, pro Station 3–5 saubere Wiederholungen machen. Dauert 3–5 Min. – hält die Gewohnheit am Leben.',
      '60/60-Sek.-Timing mit 16 kg / 2× 16 kg. Immer 2–3 Wdh. im Tank lassen – du gehst frischer raus als rein.',
      'Schwere Lasten (2× 16 kg & 24 kg) und maximale Explosivität bei Rows, Squats und Swings.',
    ],
    stations: [
      {
        title: '1. Der Gorilla',
        subtitle: 'Oberer Rücken, Griffkraft & Rumpf',
        badge: '2× 16 kg / 24 kg + Matte',
        illustration: 'row',
        exA: ['0:00–0:35', 'Gorilla Rows (2× 16 kg): Breit stehen, Hüfte nach hinten, abwechselnd explosiv zur Hüfte rudern. (Alt.: einarmig 24 kg).'],
        exB: ['0:35–1:00', 'Hollow Hold / Dead Bug (Matte): Unteren Rücken fest auf die Matte drücken, Beine & Schultern leicht anheben (opt. 8 kg halten).'],
        cue: 'Form-Cue: Schulterblätter nach hinten-unten ziehen, Rücken bleibt gerade.',
        timerCue: '0:00–0:35 Gorilla Rows (2× 16 kg / 24 kg) → 0:35–1:00 Hollow Hold / Dead Bug',
        switchAtSec: 35,
      },
      {
        title: '2. Bein-Motor',
        subtitle: 'Oberschenkel, Gesäß & Puls',
        badge: '2× 16 kg / 24 kg + Matte',
        illustration: 'squat',
        exA: ['0:00–0:40', 'Double Front Squat (2× 16 kg) oder Goblet Squat (24 kg): Kugeln im Rack vor der Brust, tief & aufrecht beugen.'],
        exB: ['0:40–1:00', 'Mountain Climbers (Matte): In die Liegestütz-Position und 20 Sek. zügig die Knie zur Brust ziehen.'],
        cue: 'Form-Cue: Fersen fest am Boden, Knie zeigen in Richtung der Fußspitzen.',
        timerCue: '0:00–0:40 Double Front Squat (2× 16 kg) / Goblet Squat (24 kg) → 0:40–1:00 Mountain Climbers',
        switchAtSec: 40,
      },
      {
        title: '3. Drücken & Rumpf',
        subtitle: 'Brust, Schultern & seitlicher Core',
        badge: '2× 16 kg / 8 kg + Matte',
        illustration: 'press',
        exA: ['0:00–0:35', 'Double Floor Press (2× 16 kg, Matte): Rückenlage, Ellbogen im 45°-Winkel, sauber nach oben drücken. (Alt.: Overhead Press 8/16 kg).'],
        exB: ['0:35–1:00', 'Side Plank (Matte): Je ~12 Sek. pro Seite. Optional mit der 8 kg KB im gestreckten oberen Arm.'],
        cue: 'Form-Cue: Handgelenke gerade lassen (Knöchel zur Decke), Schultern weg von den Ohren.',
        timerCue: '0:00–0:35 Double Floor Press (2× 16 kg) → 0:35–1:00 Side Plank (opt. 8 kg)',
        switchAtSec: 35,
      },
      {
        title: '4. Hüft-Kraft & Haltung',
        subtitle: 'Beinrückseite, Gesäß & Mobilität',
        badge: '24 kg / 2× 16 kg + 8 kg',
        illustration: 'hinge',
        exA: ['0:00–0:35', 'Romanian Deadlift (24 kg / 2× 16 kg): Knie leicht gebeugt, Hüfte weit nach hinten schieben bis die Rückseite spannt.'],
        exB: ['0:35–1:00', 'Kettlebell Halo (8 kg): Kugel eng um den Kopf kreisen (Richtung wechseln), Bauch fest. (Alt.: Glute Bridge).'],
        cue: 'Form-Cue: Bewegung kommt nur aus der Hüfte, nicht aus dem unteren Rücken.',
        timerCue: '0:00–0:35 Romanian Deadlift (24 kg / 2× 16 kg) → 0:35–1:00 Kettlebell Halo (8 kg)',
        switchAtSec: 35,
      },
      {
        title: '5. Finisher: Kettlebell Swings',
        subtitle: 'Herz-Kreislauf & Ganzkörper-Power',
        badge: '24 kg (oder 16 kg)',
        illustration: 'swing',
        exA: ['0:00–1:00', 'Beidhändige Hardstyle Swings (24 kg oder 16 kg): 20 Sek. volle Hüft-Explosion → 10 Sek. atmen → 20–30 Sek. Endspurt. (Alt.: Double Clean & Press 2× 16 kg).'],
        exB: null,
        cue: 'Warum Swings statt Burpees? Gleicher VILPA-Herz-Kreislauf-Reiz bei deutlich weniger Gelenkbelastung.',
        timerCue: 'Explosive Hardstyle Swings (24 kg / 16 kg): 20s Gas → 10s atmen → Endspurt!',
        switchAtSec: 30,
      },
    ],
  };
}
