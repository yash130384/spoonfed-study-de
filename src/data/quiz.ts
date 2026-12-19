import type { QuizQuestion } from '../types/app';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Welche beiden Lernmethoden erhielten im großen Review von Dunlosky et al. (2013) die höchste Wirksamkeitsstufe?',
    options: [
      'Markieren und Zusammenfassungen abschreiben',
      'Aktives Abrufen (Practice Testing) und verteiltes Lernen (Spaced Repetition)',
      'Speed Reading und mehrfaches Durchlesen',
      'Nur nach dem eigenen Lerntyp („visuell/auditiv“) lernen',
    ],
    correctIndex: 1,
    explanation:
      'Nur aktives Abrufen und zeitlich verteiltes Wiederholen schnitten durchweg mit „hohem Nutzen“ ab. Markieren und erneutes Lesen landeten in der niedrigsten Kategorie.',
    moduleId: 'lernen-physisch-5-schritte',
  },
  {
    id: 'q2',
    question: 'Wie lange dauerte es in der Studie von Lally et al. (2010) im Median, bis eine neue Gewohnheit automatisch lief?',
    options: ['21 Tage', '40 Tage', '66 Tage (Spanne: 18–254 Tage)', '180 Tage'],
    correctIndex: 2,
    explanation:
      'Die 21-Tage-Regel ist ein Mythos aus einem Selbsthilfebuch von 1960. Realistisch sind im Median ~66 Tage; komplexe Gewohnheiten wie regelmäßiges Training dauern oft 4–7 Monate (Buyalskaya et al. 2023).',
    moduleId: 'atomic-habits-kritik',
  },
  {
    id: 'q3',
    question: 'Welche Power-Nap-Dauer brachte bei Brooks & Lack (2006) die beste sofortige Wachheit ohne Schlafträgheit?',
    options: ['5 Minuten', '10 Minuten', '30 Minuten', '45 Minuten'],
    correctIndex: 1,
    explanation:
      'Der 10-Minuten-Schlaf schnitt am besten ab und wirkte bis zu 155 Minuten nach. Bei 30 Minuten geraten Viele bereits in den Tiefschlaf und wachen benommen auf (Sleep Inertia).',
    moduleId: 'ultra-rest-power-nap',
  },
  {
    id: 'q4',
    question: 'Was stimmt über die oft zitierte „ASTD-Studie“ (65 % mit Partner, 95 % mit Kontrolltermin)?',
    options: [
      'Sie erschien 2019 in Nature',
      'Sie wurde an 50.000 Studierenden repliziert',
      'Für diese exakten Zahlen existiert keine überprüfbare Primärstudie',
      'Sie gilt nur für Lernkarten',
    ],
    correctIndex: 2,
    explanation:
      'Trotz tausendfacher Verbreitung fehlt jeder Primärnachweis für die ASTD-Prozentzahlen. Belegt ist hingegen (Harkin et al. 2016), dass schriftliches Tracking und Teilen real helfen – nur ohne 95-%-Garantie.',
    moduleId: 'willenskraft-faktencheck',
  },
  {
    id: 'q5',
    question: 'Was zeigte die Studie von Scullin et al. (2018) im Schlaflabor über 5 Minuten Schreiben vor dem Schlafen?',
    options: [
      'Eine Liste erledigter Dinge ließ schneller einschlafen',
      'Eine konkrete To-Do-Liste für kommende Aufgaben verkürzte die Einschlafzeit signifikant',
      'Schreiben vor dem Bett verhinderte das Einschlafen immer',
      'Es gab keinen messbaren Unterschied',
    ],
    correctIndex: 1,
    explanation:
      'Das Auslagern konkreter anstehender Aufgaben auf Papier entlastete das Arbeitsgedächtnis und verkürzte die Einschlafzeit deutlich (Effektstärke d = 0,63).',
    moduleId: 'abendroutine-thought-sandwich',
  },
  {
    id: 'q6',
    question: 'Was fand die N1-Schlafstudie von Lacaux et al. (2021) in Science Advances wirklich heraus?',
    options: [
      'Jede Art von Kreativität steigt im Tiefschlaf um 300 %',
      '≥15 Sek. im leichten N1-Übergang verdreifachten das Finden einer versteckten Mathe-Regel (83 % vs. 30 %)',
      'Man sollte 30 Minuten lang tief schlafen, um Ideen zu bekommen',
      'Kaffee ersetzt den N1-Zustand vollständig',
    ],
    correctIndex: 1,
    explanation:
      'Der Effekt trat spezifisch in der kurzen Dämmerphase N1 auf und verschwand, sobald die Teilnehmenden in das tiefere N2-Stadium glitten.',
    moduleId: 'hypnagogik-dusch-effekt',
  },
  {
    id: 'q7',
    question: 'Wie beeinflusst ein „Dopamin-Detox“ das Gehirn tatsächlich?',
    options: [
      'Er spült überschüssiges „schlechtes Dopamin“ aus dem Blut',
      'Er verdoppelt die Anzahl der Dopamin-Rezeptoren über Nacht',
      'Er senkt Dopamin nicht buchstäblich, wirkt aber als sinnvolle CBT-Reizkontrolle gegen Überreizung',
      'Es gibt zwei chemisch getrennte Dopamin-Arten',
    ],
    correctIndex: 2,
    explanation:
      'Es gibt nur ein Dopamin-Molekül. Der praktische Kern ist Verhaltenstherapie: Wenn laute Kurzreize wegfallen, gewinnen ruhigere Aufgaben wieder an Attraktivität.',
    moduleId: 'dopamin-reizkontrolle',
  },
  {
    id: 'q8',
    question: 'Was zeigte die 3.018-Personen-Studie von Buijze et al. (2016) zu kalten Duschen?',
    options: [
      '90 Sekunden kalt wirkten dreimal so stark wie 30 Sekunden',
      'Die Teilnehmenden fühlten sich überhaupt nicht mehr krank',
      '29 % weniger Krankmeldungen (30 s = 90 s), aber gleich viele gefühlte Krankheitstage',
      'Nur Eisbaden unter 4 °C zeigte Wirkung',
    ],
    correctIndex: 2,
    explanation:
      'Bereits 30 Sekunden reichten für den Effekt auf die Fehltage; ein echter Schutz vor Infekten (weniger Krankheitstage insgesamt) zeigte sich nicht.',
    moduleId: 'morgenroutine-kalte-dusche',
  },
  {
    id: 'q9',
    question: 'Warum schnitt in Van Dongen et al. (2003) die 6-Stunden-Schlafgruppe so gefährlich ab?',
    options: [
      'Die Teilnehmenden wurden extrem müde und schliefen sofort ein',
      'Ihre objektive Leistung fiel wie nach 1–2 durchwachten Nächten, obwohl die gefühlte Müdigkeit stagnierte',
      '6 Stunden Schlaf waren genauso gut wie 8 Stunden',
      'Nur die sportliche Ausdauer litt darunter',
    ],
    correctIndex: 1,
    explanation:
      'Genau das macht chronischen Schlafmangel tückisch: Man fühlt sich „eigentlich fit“ („confidently impaired“), obwohl Aufmerksamkeit und Urteilsfähigkeit stark abbauen.',
    moduleId: 'schlafmangel-local-sleep',
  },
  {
    id: 'q10',
    question: 'Wie viel mehr Energie verbrennt Stehen im Schnitt gegenüber Sitzen (Saeidifard et al. 2018)?',
    options: [
      'Rund 150 kcal pro Stunde',
      'Rund 60 kcal pro Stunde',
      'Nur rund 9 kcal pro Stunde (~0,15 kcal/Min.)',
      'Exakt doppelt so viel wie Gehen',
    ],
    correctIndex: 2,
    explanation:
      'Stehen ist gesund gegen Dauersitzen, aber kein großer Kalorienverbrenner. Für Gewichtsverlust bleibt die Gesamt-Energiebilanz maßgeblich.',
    moduleId: 'pareto-workout-neat',
  },
  {
    id: 'q11',
    question: 'Wie stark war der Nutzen des Graustufen-Modus auf dem Smartphone in objektiven Studien?',
    options: [
      '99 % weniger Bildschirmzeit',
      'Gar kein messbarer Effekt',
      'Etwa 20 bis 38 Minuten weniger Bildschirmzeit pro Tag',
      'Nur wirksam bei E-Mail-Apps',
    ],
    correctIndex: 2,
    explanation:
      'Holte & Ferraro (2020) fanden −37,9 Min./Tag, Dekker & Baumgartner (2023) −20 Min./Tag: Man entsperrt ähnlich oft, legt das Handy aber rascher wieder weg.',
    moduleId: 'smartphone-diaet-graustufen',
  },
  {
    id: 'q12',
    question: 'Wo liegt laut Rayner et al. (2016) ungefähr die physiologische Obergrenze für echtes Leseverständnis?',
    options: ['Ca. 200 Wörter/Min.', 'Ca. 500–600 Wörter/Min.', 'Ca. 1.500 Wörter/Min.', 'Ca. 3.000 Wörter/Min.'],
    correctIndex: 1,
    explanation:
      'Darüber hinaus handelt es sich um selektives Überfliegen (Skimming), bei dem Details und Zusammenhänge verloren gehen.',
    moduleId: 'aktives-lesen-speed-reading',
  },
  {
    id: 'q13',
    question: 'Was erklärte im Review von Macnamara et al. (2014) gezieltes Üben (Deliberate Practice) in Bildung & Berufen?',
    options: [
      'Über 90 % aller Leistungsunterschiede',
      'Etwa 4 % in der Bildung und unter 1 % in Berufen',
      'Exakt 10.000 Stunden bei jedem Menschen',
      'Mehr als 50 % in jedem Berufsfeld',
    ],
    correctIndex: 1,
    explanation:
      'In Spielen (26 %), Musik (21 %) und Sport (18 %) ist der Effekt hoch – in offenen Feldern spielen Vorwissen, Umfeld, Strategie und Feedback eine noch größere Rolle.',
    moduleId: '24h-skill-deliberate-practice',
  },
  {
    id: 'q14',
    question: 'Welche vierte Erholungssäule (Sonnentag & Fritz 2007) fehlt den meisten Menschen am Wochenende?',
    options: [
      'Ausschlafen bis mittags',
      'Passives Serienschauen',
      'Mastery – ein forderndes Hobby, das spürbares Wachstum schenkt',
      'E-Mails schon am Sonntag vorarbeiten',
    ],
    correctIndex: 2,
    explanation:
      'Reines Abschalten mindert zwar Erschöpfung, steigert aber kaum Lebenszufriedenheit oder Energie am Montag. Aktive Mastery-Erlebnisse füllen beide Speicher.',
    moduleId: 'ultra-rest-power-nap',
  },
];
