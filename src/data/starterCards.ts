import type { Flashcard } from '../types/app';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createStarterFlashcards(): Flashcard[] {
  const due = todayIso();
  const raw: Array<{ id: string; front: string; back: string; deck: string; moduleId: string }> = [
    {
      id: 'fc-1',
      deck: 'Lernen & Gedächtnis',
      front: 'Was sind laut Dunlosky et al. (2013) die 2 wirksamsten Lernmethoden?',
      back: '1) Aktives Abrufen (Practice Testing / Active Recall) und 2) Verteiltes Wiederholen (Spaced Repetition). Markieren und bloßes Wiederlesen schnitten schwach ab.',
      moduleId: 'lernen-physisch-5-schritte',
    },
    {
      id: 'fc-2',
      deck: 'Lernen & Gedächtnis',
      front: 'Wofür eignet sich der Gedächtnispalast (Method of Loci) – und wofür nicht?',
      back: 'Stark für geordnete Fakten, Listen und Vokabeln (Dresler et al. 2017). Ersetzt jedoch kein tiefes konzeptuelles Verständnis – sonst droht auswendig gelerntes Scheinwissen.',
      moduleId: 'gedaechtnispalast-loci',
    },
    {
      id: 'fc-3',
      deck: 'Lernen & Gedächtnis',
      front: 'Warum funktioniert extremes Speed Reading (>1.000 WPM) nicht ohne Verlust?',
      back: 'Das Auge erfasst pro Fixation (200–250 ms) nur ein schmales Fenster. Über ~500–600 WPM wird es zu Skimming mit messbarem Verständnisverlust (Rayner et al. 2016).',
      moduleId: 'aktives-lesen-speed-reading',
    },
    {
      id: 'fc-4',
      deck: 'Schlaf & Erholung',
      front: 'Was sind die 4 Säulen der Erholung nach Sonnentag & Fritz (2007)?',
      back: '1) Psychologisches Abschalten, 2) Entspannung, 3) Mastery (forderndes Hobby mit Skill-Wachstum), 4) Kontrolle über die eigene freie Zeit.',
      moduleId: 'ultra-rest-power-nap',
    },
    {
      id: 'fc-5',
      deck: 'Schlaf & Erholung',
      front: 'Warum schlägt ein 10-Min-Power-Nap oft einen 30-Min-Nap?',
      back: 'Nach 10 Min. bleibt man in leichtem Schlaf und wacht sofort wach auf (Brooks & Lack 2006). Nach 30 Min. droht Tiefschlaf-Trägheit (Sleep Inertia, 5–35 Min.).',
      moduleId: 'ultra-rest-power-nap',
    },
    {
      id: 'fc-6',
      deck: 'Schlaf & Erholung',
      front: 'Was bedeutet „Confidently Impaired“ bei chronischem Schlafmangel?',
      back: 'Nach 14 Tagen mit 6h Schlaf fällt die Leistung wie nach 1–2 Nächten Wachsein, doch die gefühlte Müdigkeit flacht ab – man bemerkt den eigenen Abbau kaum (Van Dongen et al. 2003).',
      moduleId: 'schlafmangel-local-sleep',
    },
    {
      id: 'fc-7',
      deck: 'Schlaf & Erholung',
      front: 'Wie hilft das 5-Min-Abend-Schreiben laut Scullin et al. (2018)?',
      back: 'Konkrete kommende To-Dos aufschreiben entlastet das Arbeitsgedächtnis und verkürzt die Einschlafzeit signifikant (d = 0,63) stärker als das Notieren erledigter Aufgaben.',
      moduleId: 'abendroutine-thought-sandwich',
    },
    {
      id: 'fc-8',
      deck: 'Schlaf & Erholung',
      front: 'Wann ist der optimale Zeitpunkt für eine warme Dusche vor dem Schlafen?',
      back: 'Rund 1–2 Stunden vor dem Bett (~10 Min., 40–42,5 °C). Die Hautgefäße weiten sich und geben Wärme ab, sodass die Körperkerntemperatur sinkt (Haghayegh et al. 2019).',
      moduleId: 'abendroutine-thought-sandwich',
    },
    {
      id: 'fc-9',
      deck: 'Produktivität',
      front: 'Was unterscheidet eine Impact-Energy-Matrix von einer normalen To-Do-Liste?',
      back: 'Jede Aufgabe wird nach Wirkung (Impact) und Energiekosten bewertet – und flexibel auf den eigenen Tages-Energiezyklus gelegt statt bloß linear abgearbeitet.',
      moduleId: 'energie-tank-timeblocking',
    },
    {
      id: 'fc-10',
      deck: 'Produktivität',
      front: 'Was ist der Kern der „20%-Regel“ gegen Perfektionismus?',
      back: 'Statt auf den perfekten Moment zu warten, bewusst einen unsauberen 20%-Entwurf starten. Der Einstieg senkt Reibung; Überarbeitung erfolgt erst im zweiten Schritt.',
      moduleId: 'produktiv-ohne-lust',
    },
    {
      id: 'fc-11',
      deck: 'Prokrastination',
      front: 'Was ist Prokrastination laut Sirois & Pychyl (2013) wirklich?',
      back: 'Vor allem kurzfristige Emotionsregulation: Man meidet ein unangenehmes Gefühl (Langeweile, Unsicherheit) auf Kosten des eigenen Zukunfts-Ichs.',
      moduleId: 'zukunfts-ich-heiliger-deal',
    },
    {
      id: 'fc-12',
      deck: 'Gewohnheiten',
      front: 'Wie schnell bildet sich eine Gewohnheit wirklich – und was passiert bei 1 Fehltag?',
      back: 'Median 66 Tage (18–254 Tage, Lally et al. 2010); komplexe Habits wie Gym eher 4–7 Monate (Buyalskaya 2023). Ein einzelner Aussetzer zerstört die Kurve nicht!',
      moduleId: 'atomic-habits-kritik',
    },
    {
      id: 'fc-13',
      deck: 'Faktencheck',
      front: 'Was stimmt an der „ASTD 65 % / 95 %“-Accountability-Statistik nicht?',
      back: 'Keine überprüfbare Primärstudie vorhanden! Echte Evidenz: Harkin et al. (2016) zeigt reale Vorteile von Fortschritts-Monitoring; 95 % stammten aus einer speziellen Abnehmstudie (Wing & Jeffery 1999).',
      moduleId: 'willenskraft-faktencheck',
    },
    {
      id: 'fc-14',
      deck: 'Faktencheck',
      front: 'Was ist ein „Dopamin-Detox“ neurowissenschaftlich gesehen?',
      back: 'Kein chemischer Reset des Dopamins, sondern verhaltenstherapeutische Reizkontrolle: Überreizende Apps reduzieren, damit weniger grelle Aufgaben wieder attraktiv werden.',
      moduleId: 'dopamin-reizkontrolle',
    },
    {
      id: 'fc-15',
      deck: 'Kreativität & Körper',
      front: 'Warum darf ein Hypnagogik-Nickerchen nicht zu tief werden?',
      back: 'Nur im leichten Übergangsstadium N1 (≥15 Sek.) verdreifachte sich die Regel-Einsicht (83 % vs. 30 %); in tieferem N2-Schlaf verschwand der Effekt (Lacaux et al. 2021).',
      moduleId: 'hypnagogik-dusch-effekt',
    },
    {
      id: 'fc-16',
      deck: 'Mindset',
      front: 'Was beschreibt der Spotlight-Effekt (Gilovich et al. 2000)?',
      back: 'Wir überschätzen stark, wie sehr andere Menschen unsere kleinen Fehler, Kleidung oder Unsicherheiten überhaupt bemerken.',
      moduleId: 'vier-gatekeeper-spotlight',
    },
  ];

  return raw.map((item) => ({
    ...item,
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
    dueDate: due,
    isStarter: true,
  }));
}
