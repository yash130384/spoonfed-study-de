import type { KnowledgeModule } from '../types/app';

export const KNOWLEDGE_PART_1: KnowledgeModule[] = [
  // ===== SÄULE 1: LERNEN & GEDÄCHTNIS =====
  {
    id: 'lernen-physisch-5-schritte',
    pillar: 'mental',
    categoryId: 'lernen',
    title: 'Lernen als physischer Prozess & 5-Schritte-System',
    subtitle: 'Warum Markieren scheitert – und wie Neuronen wirklich umgebaut werden.',
    readMinutes: 5,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'The concept that changes how you learn forever.', videoId: 'FITESP_nZhc' },
      { title: 'The simple way to learn anything 10x faster', videoId: '-kBFfNwlHBA' },
    ],
    videoSummary:
      'George Guo beschreibt Lernen nicht als passives Abspeichern, sondern als körperlichen Umbau synaptischer Verbindungen – ähnlich wie Muskelaufbau. Sein 5-Schritte-System kombiniert: (1) Verstehen statt Auswendiglernen, (2) in einfachen Worten erklären (Feynman-Prinzip), (3) Chunking gegen die engen Grenzen des Arbeitsgedächtnisses, (4) Wechsel zwischen fokussiertem und diffusem Modus sowie (5) Spaced Repetition mit schnellem Feedback.',
    factCheckSummary:
      'Die fünf Kernprinzipien gehören zu den bestbelegten Erkenntnissen der Lernforschung. Nur das Marketing-Versprechen „10× schneller“ ist eine rhetorische Übertreibung.',
    factCheckPoints: [
      'Stark belegt: Aktives Abrufen (Active Recall) und verteiltes Wiederholen (Spaced Repetition) erhielten im Dunlosky-Review (2013) als einzige Methoden die Bestnote.',
      'Belegt: Das Arbeitsgedächtnis hält im Fokus nur ca. 4 (±1) Einheiten zugleich (Cowan 2001) – Chunking entlastet spürbar.',
      'Belegt: Lernen fühlt sich oft anstrengender an, wenn es wirklich wirkt („erwünschte Schwierigkeiten“, Bjork & Bjork 1994).',
      'Einordnung: Ein realistischer Faktor liegt eher bei deutlich besserem Langzeitbehalten (z. B. nach 1 Woche) als bei wörtlich „10× schnellerem“ Lernen.',
    ],
    actionSteps: [
      'Schließe nach jedem Abschnitt Buch oder Tab und schreibe 3 Kernaussagen frei aus dem Gedächtnis auf.',
      'Erkläre das Konzept in Alltagssprache – jede Stelle, an der du stockst, zeigt eine echte Wissenslücke.',
      'Bündele Einzeldetails zu logischen Gruppen (Chunks) statt isolierte Fakten zu sammeln.',
      'Wiederhole wichtige Inhalte mit wachsendem Abstand über das integrierte SM-2-Kartenlabor.',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'recall', label: 'Zum Active-Recall-Labor' },
    citationIds: ['dunlosky-2013', 'roediger-2006', 'adesope-2017', 'cowan-2001', 'bjork-1994'],
    keywords: ['lernen', 'feynman', 'chunking', 'spaced repetition', 'active recall', '10x', 'synapsen'],
  },
  {
    id: '24h-skill-deliberate-practice',
    pillar: 'mental',
    categoryId: 'lernen',
    title: '24-Stunden-Skill-Sprint & Deliberate Practice',
    subtitle: 'Warum die 10.000-Stunden-Regel irreführt und sofortiges Feedback alles beschleunigt.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'How to learn ANYTHING so fast it feels ILLEGAL', videoId: 'TGIF12opfbg' },
    ],
    videoSummary:
      'Anstelle von bloßem Stunden-Sammeln setzt George auf konzentriertes Üben (mind. 90 Min. am Tag für ein Sprint-Projekt), Zerlegung in eine Fähigkeits-Hierarchie, die „40/20-Regel“ gegen das Okay-Plateau sowie extrem kurze Feedback-Schleifen (bei Prüfungsfragen: 1 Frage lösen → sofort prüfen statt 50 am Stück).',
    factCheckSummary:
      'Dass Qualität und Feedback wichtiger sind als sture Stundenzahlen, stimmt vollständig. „Jede Fähigkeit in unter 24 Stunden lernen“ gilt jedoch nur für solide Anfänger-Grundlagen.',
    factCheckPoints: [
      'Belegt: Selbst Anders Ericsson – Urheber der Violinisten-Studie – betonte, dass es nichts Magisches an 10.000 Stunden gibt (Ericsson & Pool 2016).',
      'Wichtige Einschränkung: Die Meta-Analyse von Macnamara et al. (2014) zeigte, dass gezieltes Üben in Spielen (26 %), Musik (21 %) und Sport (18 %) stark wirkt, in Bildung (~4 %) und Berufen (<1 %) aber deutlich weniger Varianz erklärt.',
      'Sehr stark: Sofortige Rückmeldung nach jeder Übungsaufgabe verhindert das Einprägen falscher Muster.',
    ],
    actionSteps: [
      'Definiere vor dem Üben die 3 wichtigsten Teilfähigkeiten (Hierarchie-Baum) statt wahllos zu starten.',
      'Nutze Einzelfragen-Feedback: eine Aufgabe bearbeiten, sofort korrigieren, erst dann die nächste.',
      'Plane für den Einstieg realistische 20–25 Stunden für funktionierende Grundlagen ein – nicht Meisterschaft.',
    ],
    linkedTool: { tab: 'mental', section: 'fokus', timerMode: 'focus', label: '90-Min-Fokusblock starten' },
    citationIds: ['ericsson-2016', 'macnamara-2014'],
    keywords: ['deliberate practice', '10000 stunden', '24 stunden', 'feedback', 'okay plateau', 'skill'],
  },
  {
    id: 'gedaechtnispalast-loci',
    pillar: 'mental',
    categoryId: 'lernen',
    title: 'Gedächtnispalast (Method of Loci) & seine Grenzen',
    subtitle: 'Warum räumliche Merkbilder funktionieren – und vor welcher Falle selbst der Arzt warnt.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'My system for memorizing everything INSTANTLY.', videoId: 'NpRhWPcxfSk' },
    ],
    videoSummary:
      'George beschreibt, wie er mit der antiken Loci-Methode (bekannte Räume + absurde, lebendige Merkbilder) enorme Mengen medizinischen Prüfungsstoffs abrufen konnte. Entscheidend ist seine ausdrückliche Warnung am Ende: Er merkte im Klinikalltag, dass der Palast nur eine Krücke war – echte Flüssigkeit entstand erst durch Verständnis und Anwendung.',
    factCheckSummary:
      'Die Loci-Methode gehört zu den am besten belegten Gedächtnistechniken der Neurowissenschaft. Auch die Warnung vor bloßem Auswendiglernen ist goldrichtig.',
    factCheckPoints: [
      'Stark belegt: Dresler et al. (2017, Neuron) zeigten im fMRT, dass schon 6 Wochen Loci-Training bei Anfängern ähnliche Hirnnetzwerke formten wie bei Gedächtnisweltmeistern.',
      'Nachhaltig: Die verbesserte Merkleistung war auch 4 Monate nach Trainingsende noch nachweisbar.',
      'Richtige Grenze: Für Listen, Vorträge, Kennzahlen und Vokabeln ideal – für komplexe Zusammenhänge immer mit Verstehen und Anwenden kombinieren.',
    ],
    actionSteps: [
      'Wähle eine Route, die du blind kennst (z. B. Eingang → Flur → Küche → Wohnzimmer → Schlafzimmer).',
      'Lege genau 1 klares, leicht skurriles Bild pro Ankerpunkt ab – Bewegung und Sinneseindrücke erhöhen die Haftung.',
      'Nutze den Palast für Prüfungslisten oder Reden, aber erkläre das Warum dahinter immer frei ohne Bilder.',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'recall', label: 'Gedächtnispalast bauen' },
    citationIds: ['dresler-2017'],
    keywords: ['gedächtnispalast', 'memory palace', 'loci', 'auswendiglernen', 'merkbilder', 'medizin'],
  },
  {
    id: 'aktives-lesen-speed-reading',
    pillar: 'mental',
    categoryId: 'lernen',
    title: 'Aktives Lesen statt Speed-Reading-Mythos',
    subtitle: '„The Map“, „The Purpose“ und 4 Übungen für echtes Textverständnis.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: "You've been reading wrong all your life.", videoId: 'DpIrzA2ohcg' },
    ],
    videoSummary:
      'Statt Zeilen mit dem Finger zu durchrasen, schlägt George aktives, zielgerichtetes Lesen vor: Zuerst eine mentale Karte erstellen („The Map“: Überschriften, Fragen, Fazit), den eigenen Lesezweck klären („The Purpose“) und danach vier kurze Übungen nutzen: Review (Zusammenfassung), Debate (Gegenargumente), Professor (laut erklären) und Future You (Umsetzung in 1 Satz).',
    factCheckSummary:
      'Die Kritik an klassischen Speed-Reading-Versprechen ist wissenschaftlich ein Volltreffer – und die vier Nachbereitungsübungen nutzen direkt das Prinzip des aktiven Abrufs.',
    factCheckPoints: [
      'Stark belegt: Rayner et al. (2016) weisen nach, dass physiologische Grenzen des Auges echtes Leseverständnis bei ca. 500–600 Wörtern/Min. begrenzen.',
      'Alles über 1.000 WPM ist selektives Überfliegen (Skimming) – hilfreich für „The Map“, aber verlustreich bei Details.',
      'Stark belegt: Vorstrukturieren, Fragen stellen und eigenes Wiedergeben steigern Behalten und Transfer deutlich gegenüber passivem Notiz-Abschreiben.',
    ],
    actionSteps: [
      'Scanne vor jedem Fachbuchkapitel 2 Minuten lang Überschriften, Grafiken und Zusammenfassung („The Map“).',
      'Schreibe auf, welche eine Frage das Kapitel für dich beantworten soll.',
      'Beende jede Leseeinheit mit 3 Sätzen aus dem Kopf: Kernidee, ein Kritikpunkt, ein nächster Schritt.',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'recall', label: 'Lesenotizen als Karte sichern' },
    citationIds: ['rayner-2016', 'dunlosky-2013'],
    keywords: ['lesen', 'speed reading', 'wpm', 'the map', 'notizen', 'buch', 'textverständnis'],
  },
  {
    id: 'focus-cycle-brain-blocks',
    pillar: 'mental',
    categoryId: 'lernen',
    title: 'High-Intensity Focus Cycle & Brain Blocks',
    subtitle: 'Single-Tasking, Themenwechsel statt Dauer-Ermüdung und aktive Pausen.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'How to focus and unleash max brain power', videoId: 'Pe-iBysIb7o' },
      { title: 'Having insane focus is basically a superpower.', videoId: 'DW03xPgGAgk' },
      { title: '5 simple brain hacks that make you smarter... IMMEDIATELY', videoId: 'kFPYUcmSIFc' },
    ],
    videoSummary:
      'Statt 8 Stunden am Stück dieselbe Art von Kopfarbeit zu erzwingen, kombiniert George drei Bausteine: kompromissloses Single-Tasking, „Brain Blocks“ (Wechsel zwischen kognitiv unterschiedlichen Tätigkeiten wie Schreiben, Zeichnen und Sprechen, damit beanspruchte Areale sich erholen) sowie den High-Intensity-Focus-Cycle aus Fokus → kurzer intensiver Bewegung → echter Freude/Erholung.',
    factCheckSummary:
      'Die hohen Kosten des Multitaskings sowie die leistungsfördernde Wirkung kurzer Bewegungspausen sind robust belegt. Auch Modalitätswechsel senkt subjektive Eintönigkeit sinnvoll.',
    factCheckPoints: [
      'Stark belegt: Aufgabenwechsel (Task Switching) kosten nach Rubinstein et al. (2001) messbar Zeit und Genauigkeit – besonders bei komplexen Aufgaben.',
      'Belegt: Kurze intensive Bewegungspausen verbessern Durchblutung, Wachheit und exekutive Kontrolle (Islam et al. 2022).',
      'Wichtiges Korrektiv: „Brain Blocks“ schalten keine Hirnregion komplett ab, aber der Wechsel zwischen verbal, visuell und motorisch hält die Aufmerksamkeit spürbar länger frisch.',
    ],
    actionSteps: [
      'Schließe vor einem Fokusblock alle nicht benötigten Tabs und deaktiviere Push-Nachrichten.',
      'Plane 2–3 unterschiedliche Block-Typen pro Tag (z. B. Schreiben → Analysieren → Üben/Sprechen).',
      'Nutze die Pause zwischen zwei Blöcken für 3 Minuten Bewegung oder Wasser statt Social Media.',
    ],
    linkedTool: { tab: 'mental', section: 'fokus', timerMode: 'focus', label: 'Focus-Cycle-Timer öffnen' },
    citationIds: ['rubinstein-2001', 'islam-2022'],
    keywords: ['fokus', 'multitasking', 'single tasking', 'brain blocks', 'konzentration', 'pause'],
  },

  // ===== SÄULE 2: SCHLAF, ENERGIE & ERHOLUNG =====
  {
    id: 'ultra-rest-power-nap',
    pillar: 'mental',
    categoryId: 'schlaf',
    title: 'Ultra-Rest: 4 Säulen der Erholung & 10-Min-Power-Nap',
    subtitle: 'Warum Scrollen keine Pause ist und warum 30 Minuten Schlaf dich benommen machen.',
    readMinutes: 5,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'How to rest so well you never feel exhausted', videoId: 'ez5mft1FqYo' },
    ],
    videoSummary:
      'George zeigt, warum das Smartphone in der Pause (sozialer Vergleich, Statusreize) weiter Energie saugt statt erholt. Für echte Regeneration nutzt er vier Säulen (Abschalten, Entspannung, Mastery-Hobby, Kontrolle) – und unterscheidet klar zwischen einem 10-Minuten-Power-Nap für sofortige Wachheit und einem 90-Minuten-Vollzyklus für tiefere Erholung.',
    factCheckSummary:
      'Eines der wissenschaftlich saubersten Videos des Kanals: Sowohl das 4-Säulen-Modell der Erholung als auch die 10-Minuten-Empfehlung für den kurzen Mittagsschlaf sind direkt aus Top-Studien gedeckt.',
    factCheckPoints: [
      'Stark belegt: Sonnentag & Fritz (2007) – und die große deutsche BAuA-Normstudie (N = 9.365) – zeigen, dass reines Abschalten allein nicht reicht; fordernde Mastery-Hobbys erhöhen Lebenszufriedenheit und Energie deutlich.',
      'Stark belegt: Brooks & Lack (2006, Sleep) verglichen 5, 10, 20 und 30 Min. – 10 Min. brachten die beste sofortige Wachheit ohne Trägheit (bis zu 155 Min. Effekt).',
      'Belegt: 30-Min-Naps führen häufig in den Tiefschlaf und erzeugen 5–35 Min. Benommenheit (Sleep Inertia); 90 Min. decken einen vollen Zyklus ab (Mednick et al. 2003).',
    ],
    actionSteps: [
      'Ersetze die nächste Handy-Pause durch 5 Minuten Blick in die Ferne, Gehen oder ruhiges Tagträumen.',
      'Plane für das Wochenende mindestens einen Block für ein aktives Lern-Hobby ein (Sport, Musik, Handwerk, Schach).',
      'Stelle beim Power-Nap 12–15 Minuten Timer ein (für ca. 10 Min. echten Schlaf) – vermeide 30 Minuten.',
    ],
    linkedTool: { tab: 'mental', section: 'erholung', timerMode: 'nap', label: '10-Min-Power-Nap starten' },
    citationIds: ['sonnentag-2007', 'baua-2023', 'brooks-2006', 'mednick-2003'],
    keywords: ['erholung', 'ultra rest', 'power nap', '10 minuten', 'mastery', 'wochenende', 'sonnentag'],
  },
  {
    id: 'schlafmangel-local-sleep',
    pillar: 'gesundheit',
    categoryId: 'schlaf',
    title: 'Schlafmangel, „Confidently Impaired“ & Local Sleep',
    subtitle: 'Warum 6 Stunden Schlaf trügen und Ausschlafen am Wochenende nicht heilt.',
    readMinutes: 5,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'Neuroscience confirms: This simple habit rewires your brain', videoId: 'E_yzHOFrabo' },
    ],
    videoSummary:
      'George räumt mit drei Denkfehlern auf: (1) Chronisch 6 Stunden schlafen macht dich objektiv massiv langsamer, während dein Müdigkeitsgefühl abstumpft („confidently impaired“). (2) Wochenend-Aufholschlaf füllt den „sinkenden Tank“ kaum wieder auf. (3) Konzentrationsaussetzer („Brain Farts“) hängen real mit lokalem Mini-Schlaf überforderter Hirnareale zusammen.',
    factCheckSummary:
      'Die drei Hauptaussagen sind aus anerkannten Schlafstudien hervorragend belegt. Schlaf ist einer der stärksten Hebel für Fokus, Gedächtnis und Impulskontrolle.',
    factCheckPoints: [
      'Stark belegt: Van Dongen et al. (2003, Sleep): 14 Tage mit 6 h Schlaf erzeugten Reaktions- und Aufmerksamkeitsdefizite ähnlich wie 1–2 schlaflose Nächte – bei trügerisch stabiler Selbsteinschätzung.',
      'Stark belegt: Depner et al. (2019, Current Biology): Am Wochenende ausschlafen brachte im Schnitt nur ~66 Min. Extra-Schlaf und verschlechterte teils die Insulinsensitivität (−9 bis −27 %).',
      'Stark belegt: Andrillon et al. (2021, Nature Comm.): Schlafähnliche langsame Wellen im Wachzustand („Local Sleep“) gehen direkt mit Aufmerksamkeitslücken einher.',
    ],
    actionSteps: [
      'Peile 7–9 Stunden Schlafzeit zu möglichst festen Aufsteh- und Zubettgehzeiten an – auch am Wochenende.',
      'Prüfe dich ehrlich: Kaffee kaschiert Müdigkeit, behebt aber nicht die Reaktions- und Gedächtniseinbußen.',
      'Wenn Konzentration trotz Ruhe wegbricht, schalte um auf leichtere Arbeit statt dich mit Gewalt durchzupressen.',
    ],
    linkedTool: { tab: 'zentrale', label: 'Zum Tages- & Schlaf-Check-in' },
    citationIds: ['vandongen-2003', 'depner-2019', 'andrillon-2021'],
    keywords: ['schlaf', 'schlafmangel', 'local sleep', 'aufholschlaf', 'wochenende', 'confidently impaired'],
  },
  {
    id: 'abendroutine-thought-sandwich',
    pillar: 'mental',
    categoryId: 'schlaf',
    title: 'Abendroutine, Brain Dump & Thought Sandwich',
    subtitle: 'Wissenschaftlich wirksame Einschlafhilfen – und wo Metaphern beginnen.',
    readMinutes: 5,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'the scientifically proven best night routine ever', videoId: 'XdB3cmcBGJ4' },
      { title: 'do this every night and watch your life change', videoId: 'Bsfzem4-Qyw' },
    ],
    videoSummary:
      'Georges Abendroutine umfasst abgedunkeltes warmes Licht, Handy ab 22 Uhr in einem anderen Raum, eine warme Dusche 1–2 Stunden vor dem Bett, progressive Muskelentspannung sowie den 5-Minuten-„Brain Dump“ (alle offenen Aufgaben aufschreiben). Im neueren Video ergänzt er das „Thought Sandwich“: bewusst Dankbarkeit als letzten Gedanken und Vorfreude/Fokus als ersten Morgengedanken.',
    factCheckSummary:
      'Brain Dump, warme Dusche und ruhige Abendhygiene sind sehr gut belegt. Nuancieren muss man zwei Punkte: Blaulicht ist allein schwächer als Handy-Aufregung, und das „Steuern des Unterbewusstseins“ ist eher eine hilfreiche Achtsamkeits-Metapher.',
    factCheckPoints: [
      'Stark belegt: Scullin et al. (2018): 5 Min. konkrete To-Do-Liste vor dem Schlafen verkürzten die Einschlafzeit signifikant (d = 0,63).',
      'Stark belegt: Haghayegh et al. (2019, Sleep Med. Rev.): Eine warme Dusche (40–42,5 °C, ~10 Min.) 1–2 h vor dem Bett half, rund 10 Min. schneller einzuschlafen.',
      'Differenziert: Neuere Reviews (Bauducco et al. 2024) zeigen, dass der Bildschirm-Blaulicht-Effekt kleiner ist als oft behauptet – entscheidend ist die mentale Aktivierung durch Apps.',
      'Einordnung: Das „Thought Sandwich“ beruhigt abendliches Grübeln nachweislich, „lenkt“ aber nicht buchstäblich 8 Stunden unbewusste Gedanken.',
    ],
    actionSteps: [
      'Starte 1–2 Stunden vor dem Schlafen mit einer warmen Dusche und gedimmtem Licht.',
      'Nutze abends den integrierten 5-Minuten-Brain-Dump in „Heute“, damit offene Aufgaben aus dem Kopf sind.',
      'Lade dein Smartphone außerhalb des Schlafzimmers und schließe mit einem ruhigen Dankbarkeits-Satz ab.',
    ],
    linkedTool: { tab: 'mental', section: 'erholung', label: 'Abendroutine & Brain Dump öffnen' },
    citationIds: ['scullin-2018', 'haghayegh-2019', 'bauducco-2024'],
    keywords: ['abendroutine', 'brain dump', 'blaulicht', 'warme dusche', 'thought sandwich', 'einschlafen'],
  },
  {
    id: 'energie-tank-timeblocking',
    pillar: 'mental',
    categoryId: 'schlaf',
    title: 'Energie-Tank & Adaptives Timeblocking',
    subtitle: 'Warum To-Do-Listen ausbrennen – und Aufgaben nach Wirkung & Energie gehören.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'I built a system that makes work feel easy', videoId: '3fDeyzZtwDU' },
      { title: 'I learned a system to never be tired again', videoId: '1UhPYndEgX0' },
    ],
    videoSummary:
      'Statt langer To-Do-Listen bewertet George jede Aufgabe nach Impact (Wirkung) und Energiekosten in seiner „Impact-Energy-Matrix“. Zusätzlich stoppt er „Energie-Lecks“ (ständiges Grübeln, Unterbrechungen) und legt schwierige Blöcke flexibel in die persönlichen Energie-Hochs („Adaptable Timeblocking“ statt starrer Minutenpläne).',
    factCheckSummary:
      'Aufgaben nach Energiebedarf statt bloßer Länge zu ordnen ist ausgesprochen praxisnah. Die exakten Uhrzeiten (z. B. Peak frühmorgens, zweiter Peak 15 Uhr) hängen aber stark vom individuellen Chronotyp ab.',
    factCheckPoints: [
      'Stark belegt: Roenneberg et al. (2007) zeigen biologisch stabile Unterschiede zwischen Frühtypen („Lerchen“), Normaltypen und Spättypen („Eulen“).',
      'Praxisnah: Flexibles Timeblocking fängt ungeplante Störungen deutlich besser ab als ein starrer Stundenplan, der nach 1 Verzögerung zusammenbricht.',
      'Hinweis: „Nie wieder müde“ ist ein Video-Titel; Müdigkeit ist ein wichtiges biologisches Schutzsignal für Erholungsbedarf.',
    ],
    actionSteps: [
      'Stelle deinen Chronotyp im Tab „Profil“ ein, damit deine Energie-Kurve realistisch angezeigt wird.',
      'Vergib für jede neue Aufgabe Impact (1–3) und Energiebedarf (1–3) in deiner Tages-Matrix.',
      'Lege die anspruchsvollste VIP-Aufgabe genau in dein persönliches Hoch – und leichte Routine in das Tief.',
    ],
    linkedTool: { tab: 'zentrale', label: 'Impact-Energy-Matrix öffnen' },
    citationIds: ['roenneberg-2007'],
    keywords: ['energie', 'timeblocking', 'impact energy matrix', 'chronotyp', 'to-do-liste', 'müdigkeit'],
  },

  // ===== SÄULE 3: PRODUKTIVITÄT & 90-TAGE-SYSTEM =====
  {
    id: 'superziel-silent-boss-7tage',
    pillar: 'mental',
    categoryId: 'produktivitaet',
    title: '90-Tage-Superziel, Silent Boss & 7-Tage-Fristen',
    subtitle: 'Warum vier Wochen zu lang wirken und sieben Tage sofortige Klarheit schaffen.',
    readMinutes: 5,
    verdict: 'praxismodell',
    verdictLabel: 'Praxismodell',
    sourceVideos: [
      { title: 'How to do more in 90 days than most do in their entire lives.', videoId: 'EkifXx9I_tg' },
      { title: "I'm begging you to manage your time", videoId: '2n9wTd-7ScI' },
      { title: 'This simple time management system will make you a millionaire.', videoId: 's-9M93Xj54M' },
    ],
    videoSummary:
      'George strukturiert das Jahr in Quartale mit genau einem „Superziel“. Er dreht die Planung um (Reverse Goal-Setting) und setzt sich 7-Tage-Zwischenfristen, weil kurze Fristen Dringlichkeit und Kontrolle verbinden. Die „Silent-Boss-Technik“ imaginiert einen stillen Vorgesetzten, dem man abends echte Ergebnisse statt Beschäftigung vorlegt. Morgens steht die VIP-Aufgabe #1 vor dem Handy, ergänzt um ein wöchentliches Zeitwert-Audit.',
    factCheckSummary:
      'Das System ist ein kluges, eigenständiges Praxismodell – gestützt von seriöser Zielsetzungs- und Fristenforschung, auch wenn „mehr in 90 Tagen als im ganzen Leben“ natürlich motivierende Zuspitzung ist.',
    factCheckPoints: [
      'Belegt: Klare, anspruchsvolle Nahziele mit Rückmeldung steigern Leistung konsistent (Locke & Latham 2002).',
      'Belegt: Selbstgesetzte Zwischenfristen reduzieren Aufschieben gegenüber einer einzigen späten Deadline (Ariely & Wertenbroch 2002).',
      'Warnung: Zu enge Dauerfristen ohne Erholung erhöhen Burnout-Risiko – das 7-Tage-Raster braucht bewusste freie Tage.',
    ],
    actionSteps: [
      'Wähle ein einziges 90-Tage-Superziel – alles andere wird bewusst nachrangig.',
      'Brich es in ein konkretes, prüfbares 7-Tage-Ergebnis herunter („Silent Boss“-Abgabe).',
      'Starte den Tag mit deiner VIP-Aufgabe #1, bevor Nachrichten oder Feeds geöffnet werden.',
    ],
    linkedTool: { tab: 'zentrale', label: 'Superziel & 7-Tage-Frist setzen' },
    citationIds: ['locke-2002', 'ariely-2002'],
    keywords: ['90 tage', 'superziel', 'silent boss', '7 tage', 'deadline', 'vip', 'zeitwert'],
  },
  {
    id: '4-quadranten-build-the-cloud',
    pillar: 'mental',
    categoryId: 'produktivitaet',
    title: '4-Quadranten-System, „Build the Cloud“ & Notfall-Kit',
    subtitle: 'Große Träume bis auf einzelne Regentropfen herunterbrechen.',
    readMinutes: 4,
    verdict: 'praxismodell',
    verdictLabel: 'Praxismodell',
    sourceVideos: [
      { title: 'How to plan and structure your life to achieve literally anything.', videoId: 'QGB_jCIk8IA' },
      { title: 'This simple productivity system got me into Harvard and Yale', videoId: '_7vM5wEUz_s' },
    ],
    videoSummary:
      'Auf Basis der Eisenhower-Logik rückt George Quadrant 2 (wichtig, aber nicht dringend) ins Zentrum – dort entstehen echte Lebensprojekte. Mit „Build the Cloud“ zerlegt er ein Fernziel schrittweise in immer kleinere „Regentropfen“ (Mikro-Aktionen), priorisiert nach der Umgekehrten Pyramide (Top 1–3) und hält ein persönliches „Notfall-Kit“ für überfordernde Tage bereit.',
    factCheckSummary:
      'Klassisches, bewährtes Planungsmodell. Besonders stark ist der Übergang von vagen Zielen hin zu sofort ausführbaren Wenn-Dann-Schritten.',
    factCheckPoints: [
      'Stark belegt: Konkrete Ausführungspläne (Implementation Intentions: Wann, wo, welcher erste Schritt) erhöhen die Umsetzung deutlich (Gollwitzer & Sheeran 2006, d = 0,65).',
      'Hilfreich: Ein vorab formuliertes Notfall-Protokoll verhindert impulsives Aufgeben in Stressphasen.',
      'Hinweis: Die Story „got me into Harvard“ beschreibt Georges individuellen Weg – der Nutzen des Systems gilt allgemein, ist aber keine Garantie für bestimmte Abschlüsse.',
    ],
    actionSteps: [
      'Wähle eine Quadrant-2-Aufgabe (z. B. Gesundheit, Lernen, Projekt), die diese Woche sonst liegen bliebe.',
      'Zerlege sie so weit, bis der allererste „Regentropfen“ in unter 10 Minuten erledigbar ist.',
      'Passe oben rechts im Header dein persönliches 4-Schritte-Notfall-Kit an.',
    ],
    linkedTool: { tab: 'zentrale', label: 'VIP-Aufgaben & Notfall-Kit öffnen' },
    citationIds: ['gollwitzer-2006', 'locke-2002'],
    keywords: ['quadrant', 'eisenhower', 'build the cloud', 'regentropfen', 'umgekehrte pyramide', 'notfall kit'],
  },
  {
    id: 'produktiv-ohne-lust',
    pillar: 'mental',
    categoryId: 'produktivitaet',
    title: 'Produktiv ohne Lust: Mentaler Minimalismus & 20%-Start',
    subtitle: 'Streichen, Delegieren, Einplanen – und den Perfektionismus austricksen.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: "How to be productive even when you don't feel like it.", videoId: 'BsBJ50QHTv4' },
    ],
    videoSummary:
      'Wenn die Motivation fehlt, wendet George vier klare Filter an: (1) radikal streichen, was keinen echten Hebel hat, (2) delegieren oder automatisieren, (3) konkret in den Kalender einplanen und (4) bewusst nur eine „20-%-Aufgabe“ erledigen – also den hässlichen ersten Entwurf. So bricht er die Falle des Perfektionismus und nutzt ein knappes Zeitlimit gegen das Parkinson-Gesetz.',
    factCheckSummary:
      'Verhaltenspsychologisch hervorragend begründet: Handeln erzeugt oft erst Motivation – nicht umgekehrt. Und die Reduktion der Einstiegshürde senkt emotionale Vermeidung sofort.',
    factCheckPoints: [
      'Stark belegt: Aufgaben beginnen mit einem kleinen, fehlerfreundlichen Ziel reduziert Aufschieben als Emotionsvermeidung (Sirois & Pychyl 2013).',
      'Belegt: Konkrete Terminierung („Wann & Wo“) übertrifft bloße To-Do-Listen deutlich (Gollwitzer & Sheeran 2006).',
      'Pragmatische Grenze: Bei sicherheitskritischer oder medizinischer Arbeit gilt die 20-%-Regel natürlich nur für den ersten Entwurf, niemals für die finale Prüfung.',
    ],
    actionSteps: [
      'Streiche heute bewusst eine unwichtige Aufgabe ersatzlos von deiner Liste.',
      'Starte eine aufgeschobene Aufgabe ausdrücklich als „schlechten 20-%-Entwurf“ für genau 15 Minuten.',
      'Setze ein bewusst knappes Zeitlimit, damit dich Details nicht in die Länge ziehen.',
    ],
    linkedTool: { tab: 'mental', section: 'fokus', timerMode: 'focus', label: '15–25 Min. 20%-Start' },
    citationIds: ['sirois-2013', 'gollwitzer-2006'],
    keywords: ['motivation', 'perfektionismus', '20 prozent', 'parkinson', 'minimalismus', 'delegieren'],
  },
  {
    id: 'ki-zeitalter-erfolgsformel',
    pillar: 'mental',
    categoryId: 'produktivitaet',
    title: 'Vorsprung im KI-Zeitalter & langfristige Erfolgsformel',
    subtitle: 'Warum Handlungsvolumen und Lerngeschwindigkeit einzelne Perfekt-Versuche schlagen.',
    readMinutes: 3,
    verdict: 'praxismodell',
    verdictLabel: 'Praxismodell',
    sourceVideos: [
      { title: "It's actually easy to beat 99% of people in the AI era", videoId: '3Ag-qeixBdM' },
      { title: 'The secret formula that guarantees success (according to science)', videoId: 'lweapG-zQ0g' },
    ],
    videoSummary:
      'In beiden Videos verschiebt George den Blick vom kurzfristigen Ergebnis auf den Prozess: Entscheidend seien nicht Perfektion oder Glück an einem Tag, sondern (1) wie viele echte Versuche man startet, (2) wie schnell man iteriert und (3) wie konsequent man aus jedem Versuch lernt. Im KI-Zeitalter zählt daher besonders eigenes Urteilsvermögen, tiefes Lernen und reale Umsetzung statt passivem Konsum.',
    factCheckSummary:
      'Als strategisches Denkmodell sehr stimmig – gerade in Kombination mit Feedback-Lernen. „Garantiert Erfolg“ oder „99 % schlagen“ sind jedoch typische YouTube-Titelzuspitzungen.',
    factCheckPoints: [
      'Praxisstark: Iterative Versuche mit schnellem Feedback fördern Kompetenz und Zufallschancen deutlich stärker als langes Grübeln.',
      'Ehrliche Einordnung: Glück, Startbedingungen, Gesundheit und Umfeld bleiben reale Einflussgrößen – es gibt keine mathematische Erfolgsgarantie.',
      'Gute Warnung: Wer KI blind abschreibt statt selbst zu denken, baut keine eigenen neuronalen Netzwerke auf.',
    ],
    actionSteps: [
      'Miss diese Woche nicht nur das Endergebnis, sondern die Zahl deiner abgeschlossenen Versuche.',
      'Nutze KI als Sparringspartner für Active Recall und Gegenfragen – nicht zum Überspringen des Denkens.',
      'Notiere nach jedem Fehlschlag genau eine konkrete Verbesserung für den nächsten Durchgang.',
    ],
    citationIds: ['ericsson-2016', 'dunlosky-2013'],
    keywords: ['ki', 'ai', 'erfolgsformel', 'iteration', 'volumen', 'lerngeschwindigkeit'],
  },

  // ===== SÄULE 4: PROKRASTINATION & ZUKUNFTS-ICH =====
  {
    id: 'zukunfts-ich-heiliger-deal',
    pillar: 'mental',
    categoryId: 'prokrastination',
    title: 'Zukunfts-Ich, Allmende-Dilemma & Der Heilige Deal',
    subtitle: 'Warum Aufschieben kein Faulheitsproblem ist, sondern ein Gefühls-Deal.',
    readMinutes: 5,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'This odd mindset shift cured my procrastination forever.', videoId: 'FC4jcrB4RHc' },
      { title: 'The secret to outworking EVERYONE', videoId: '4jzK_w9wKgw' },
    ],
    videoSummary:
      'George stellt jedes tägliche Ich als eigenen „Stammesangehörigen“ dar („You Die Every Day“). Prokrastination funktioniert wie das Allmende-Dilemma: Das heutige Ich nutzt die Weide aus und lässt das morgige Ich die Folgen tragen. Mit dem „Heiligen Deal“ drehst du den Spieß um: Du tust heute deinem morgigen Ich einen Gefallen. Ergänzt wird das durch das „Council of You’s“ – das lebhafte Vorstellen des eigenen Zukunfts-Ichs.',
    factCheckSummary:
      'Die psychologische Grundlage – Prokrastination als Stimmungsregulation und mangelnde Verbindung zum Zukunfts-Ich – zählt zu den am solidesten belegten Modellen der Motivationspsychologie.',
    factCheckPoints: [
      'Stark belegt: Sirois & Pychyl (2013) zeigen, dass Aufschieben kurzfristig negative Gefühle (Überforderung, Langeweile) reguliert – auf Kosten des späteren Ichs.',
      'Stark belegt: Höhere gedankliche Verbundenheit mit dem Zukunfts-Ich („Future Self-Continuity“, Ersner-Hershfield et al. 2009) fördert nachhaltige Entscheidungen.',
      'Hinweis: Das „Heilige-Deal“-Bild ist eine brillante Übersetzung echter Forschung in ein alltagstaugliches Mentalmodell.',
    ],
    actionSteps: [
      'Frage dich beim Aufschieben: „Welches unangenehme Gefühl will ich gerade wegschieben?“',
      'Erledige eine kleine Sache ausdrücklich als Geschenk für dein morgiges Ich (z. B. Schreibtisch aufräumen, erster Absatz).',
      'Schreibe in 2 Sätzen, worauf dein Ich in 3 Monaten wirklich stolz wäre.',
    ],
    linkedTool: { tab: 'zentrale', label: 'Gedanken im Tages-Check-in sichern' },
    citationIds: ['sirois-2013', 'hershfield-2009'],
    keywords: ['prokrastination', 'zukunfts-ich', 'heiliger deal', 'allmende', 'council', 'aufschieben'],
  },
  {
    id: 'war-log-hot-seat-beobachtung',
    pillar: 'mental',
    categoryId: 'prokrastination',
    title: 'Lebenspunkte (War Log), Hot Seat & Beobachtungseffekte',
    subtitle: 'Warum Fortschritts-Tracking stark wirkt – und zwei Psychologie-Klassiker korrigiert werden müssen.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'the secret hack that makes procrastination impossible.', videoId: '_ic1jc91RO8' },
      { title: "If you're ambitious but stuck, watch this video.", videoId: 'BIXKTNgkkmg' },
    ],
    videoSummary:
      'George verwandelt Selbstdisziplin in ein klares Protokoll („War Log“ / „Life Score“) und einen „You vs. 100.000“-Tracker, der sichtbar macht, wie viele Menschen typischerweise unterwegs aufgeben. Zusätzlich empfiehlt er tägliche Kurz-Updates an einen Accountability-Partner (optional mit kleinem Einsatz).',
    factCheckSummary:
      'Schriftliches Tracking und verbindliche Rückmeldung sind gut belegt. Zwei im Video genannte Psychologie-Klassiker müssen jedoch differenzierter eingeordnet werden.',
    factCheckPoints: [
      'Stark belegt: Harkin et al. (2016, 138 Studien, N = 19.951) – Fortschrittsmessung wirkt spürbar, besonders öffentlich oder mit festem Partner.',
      'Differenziert: Der klassische Hawthorne-Effekt („Allein Beobachtung verdoppelt Leistung“) fällt in systematischen Reviews deutlich schwächer und uneinheitlicher aus (McCambridge et al. 2014).',
      'Differenziert: Die berühmten Langzeiteffekte des Marshmallow-Tests schrumpfen stark, sobald man familiäre Ressourcen und Sicherheit berücksichtigt (Watts, Duncan & Quan 2018).',
      'Warnung: Geldstrafen oder Beschämung können nach hinten losgehen und zum Verheimlichen von Rückschlägen führen.',
    ],
    actionSteps: [
      'Tracke 1–3 Kerngewohnheiten ehrlich im integrierten „War Log“ (Tab Praxis → Gewohnheiten).',
      'Suche dir bei großen Zielen einen wohlwollenden, ehrlichen Partner mit wöchentlichem 5-Minuten-Check-in.',
      'Nutze „Du vs. 100.000“ spielerisch als Motivationsbild – nicht als reale Bevölkerungsstatistik.',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'habits', label: 'Zum War Log & Gewohnheitstracker' },
    citationIds: ['harkin-2016', 'mccambridge-2014', 'watts-2018'],
    keywords: ['war log', 'life score', '100000', 'hawthorne', 'marshmallow', 'accountability', 'hot seat'],
  },
  {
    id: 'smartphone-diaet-graustufen',
    pillar: 'mental',
    categoryId: 'prokrastination',
    title: 'Smartphone-Diät, Graustufen & Sichtbarkeits-Regel',
    subtitle: 'Was wirklich die Bildschirmzeit senkt – und warum „99 % weniger“ übertrieben ist.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'This simple system reduces phone usage by 99%', videoId: 'V2S1DumeWDc' },
    ],
    videoSummary:
      'Ausgehend von über 4,5 Stunden täglicher Handynutzung baut George Reibung ein: Unsichtbarkeits-Regel (App-Badges aus, Handy außer Reichweite), 15-Minuten-Verzögerung bei Nachrichten, unbequeme Nutzung (stehend statt auf dem Sofa), feste „Phone Zone“, ein möglichst langweiliges „Arbeits-Handy“-Layout sowie Graustufen-Modus.',
    factCheckSummary:
      'Umgebungs-Reibung und Graustufen helfen objektiv messbar. Der Titel „99 % weniger“ ist jedoch starke Hyperbel – und der populäre „Brain-Drain“-Effekt durch bloße Sichtbarkeit ist wissenschaftlich umstritten.',
    factCheckPoints: [
      'Stark belegt: Graustufen senkte die gemessene Bildschirmzeit um ca. 37,9 Min./Tag (Holte & Ferraro 2020) bzw. ~20 Min./Tag (Dekker & Baumgartner 2023) – man legte das Handy schneller weg.',
      'Differenziert: Ward et al. (2017) berichteten Leistungseinbußen durch ein Handy auf dem Tisch, doch eine 2024-Meta-Analyse (33 Studien, N = 4.368) fand im Schnitt nur d = −0,02 (nahe null).',
      'Sicher belegt: Aktive Push-Benachrichtigungen unterbrechen tiefe Konzentration zuverlässig.',
    ],
    actionSteps: [
      'Schalte sofort nicht-menschliche Push-Benachrichtigungen aus (Apps, News, Shops).',
      'Teste 7 Tage lang den Graustufen-Modus (iOS: Bedienungshilfen → Farbfilter · Android: Digital Wellbeing → Schlafenszeit/Farbkorrektur).',
      'Definiere eine feste Lade-Ecke außerhalb des Schlafzimmers und abseits deines Arbeitsplatzes.',
    ],
    citationIds: ['holte-2020', 'dekker-2023', 'ward-2017', 'brain-drain-meta-2024', 'duckworth-2016'],
    keywords: ['smartphone', 'handy', 'graustufen', 'screen time', 'brain drain', 'benachrichtigungen', '99 prozent'],
  },
];
