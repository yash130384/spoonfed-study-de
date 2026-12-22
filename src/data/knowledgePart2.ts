import type { KnowledgeModule } from '../types/app';

export const KNOWLEDGE_PART_2: KnowledgeModule[] = [
  // ===== SÄULE 5: GEWOHNHEITEN & SYSTEME =====
  {
    id: 'atomic-habits-kritik',
    pillar: 'mental',
    categoryId: 'gewohnheiten',
    title: 'Atomic-Habits-Kritik: Warum 1 %/Tag mathematisch hinkt',
    subtitle: 'Abnehmender Grenznutzen, 66 Tage statt 21 – und warum Durchbrüche oft durch Methodenwechsel kommen.',
    readMinutes: 5,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: "Atomic Habits doesn't make any sense.", videoId: 'pYrYoMq8XJk' },
    ],
    videoSummary:
      'George zerlegt das berühmte Versprechen „1 % besser pro Tag = 38× besser pro Jahr“: In der Realität greift das Gesetz des abnehmenden Grenznutzens – irgendwann kostet jedes weitere Prozent enorme Mühe. Er setzt vier Regeln dagegen: niedrig hängende Früchte zuerst, Upgrades nicht überstürzen, „10.000 Experimente“ (z. B. Fosbury Flop statt stures Optimieren alter Technik) sowie Geduld und Fokus.',
    factCheckSummary:
      'Eine der treffsichersten Einordnungen auf dem Kanal: Lineare oder exponentielle Selbstoptimierung prallt an Biologie und Realität ab – und auch die populäre 21-Tage-Regel ist empirisch falsch.',
    factCheckPoints: [
      'Stark belegt: Lally et al. (2010) fanden im Median 66 Tage (Spanne 18–254 Tage) bis zur Automatisierung. Ein einzelner ausgelassener Tag schadete der Kurve kaum.',
      'Stark belegt: Buyalskaya et al. (2023, PNAS, >52 Mio. Datenpunkte) – Händewaschen festigte sich in ~2 Wochen, regelmäßiges Fitnesstraining dauerte 4–7 Monate (122–226 Tage).',
      'Stark belegt: Singh et al. (2024, Review über 20 Studien): Mediane 59–66 Tage, Spanne 4–335 Tage. Die „21-Tage-Regel“ stammt aus Maxwell Maltz (1960) ohne Gewohnheitsstudie.',
    ],
    actionSteps: [
      'Wähle immer zuerst die einfachste Veränderung mit dem größten Nutzen („Low-Hanging Fruit“).',
      'Erwarte für eine komplexe Gewohnheit 2–6 Monate Geduld – nicht 21 Tage.',
      'Wenn du einmal aussetzt: streiche jede Schuldspirale und kehre beim nächsten Auslöser ruhig zurück.',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'habits', label: 'Realistische Gewohnheit anlegen' },
    citationIds: ['lally-2010', 'buyalskaya-2023', 'singh-2024'],
    keywords: ['atomic habits', '1 prozent', '21 tage', '66 tage', 'grenznutzen', 'fosbury', 'gewohnheit'],
  },
  {
    id: 'system-5-forever-lifeboard',
    pillar: 'mental',
    categoryId: 'gewohnheiten',
    title: 'System 1.0 bis 5.0 („Forever System“) & Lifeboard',
    subtitle: 'Vom anstrengenden Vorsatz zur stabilen Identität.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'Success Is Hard Until You Build Systems Like This', videoId: 'Vyc8VwwLz9k' },
      { title: "It's stupidly easy to create habits that stick around FOREVER.", videoId: '9WFKzS2Bu4s' },
      { title: 'The simple system that makes you unstoppable.', videoId: 'fesslaSxdqs' },
    ],
    videoSummary:
      'George unterscheidet fünf Ausbaustufen von Systemen bis zu „System 5.0“: Auf der höchsten Ebene zwingt man sich nicht mehr per Willenskraft, sondern die Handlung wird Teil der eigenen Identität („Es fühlt sich falsch an, es nicht zu tun“). Mit einem schlichten visuellen „Lifeboard“ feiert er das reine Auftauchen unabhängig vom Tagesergebnis.',
    factCheckSummary:
      'Die Kopplung von stabilen Kontextreizen und Selbstidentität gilt in der Gewohnheitsforschung als besonders robust – auch nach Rückfällen.',
    factCheckPoints: [
      'Belegt: Identitätsverknüpfte Gewohnheiten sind stabiler und widerstehen Stressphasen besser (Verplanken & Sui 2019).',
      'Stark belegt: Rund 43 % unseres Alltags laufen kontextgesteuert auf Autopilot (Wood & Rünger 2016) – feste Auslöser sind daher entscheidend.',
      'Hinweis: Vorsicht vor Starrheit – auch gesunde Identität erlaubt Ruhe- und Krankheitstage.',
    ],
    actionSteps: [
      'Formuliere deine Zielgewohnheit als Identitätssatz (z. B. „Ich bin jemand, der täglich 15 Min. aktiv lernt“).',
      'Verankere sie an einen festen Alltags-Auslöser (Zeit + Ort + vorherige Handlung).',
      'Bewerte gute Tage nicht nach Perfektion, sondern nach dem simplen Erscheinen („Lifeboard“).',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'habits', label: 'Identitäts-Habit im Tracker starten' },
    citationIds: ['verplanken-2019', 'wood-2016'],
    keywords: ['system 5', 'forever system', 'identität', 'lifeboard', 'systeme', 'kontext'],
  },
  {
    id: '8-regeln-zeigarnik',
    pillar: 'mental',
    categoryId: 'gewohnheiten',
    title: '8 Regeln für mühelose Gewohnheiten & Zeigarnik-Effekt',
    subtitle: 'Entscheidungen vereinfachen, offene Schleifen nutzen und Reibung umdrehen.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: '8 simple rules that make life effortless.', videoId: '7gPCb8YD6cU' },
      { title: 'You can change your life in just 5-minutes.', videoId: '849iG_GkEbw' },
    ],
    videoSummary:
      'George spart kognitive Energie mit pragmatischen Regeln: die gute Wahl zur einzigen Wahl machen, Dinge vereinfachen (gleiche Socken/Shirts), Habit Stacking („Hitchhikers“: beim Zähneputzen Kniebeugen oder Wandsitz) sowie „Make it weird“ – etwa ein Buch aufgeschlagen auf den Tisch legen, um den Zeigarnik-Effekt (offene geistige Schleife) auszulösen.',
    factCheckSummary:
      'Choice Architecture, Reibungsreduktion und Habit Stacking sind exzellent. Beim Zeigarnik-Effekt ist die Datenlage gemischter als in populären Büchern oft dargestellt.',
    factCheckPoints: [
      'Stark belegt: Umgebungsdesign („Choice Architecture“) verändert Verhalten ohne ständige Selbstkontrolle (Wood & Rünger 2016; Duckworth et al. 2016).',
      'Differenziert: Der klassische Zeigarnik-Effekt ließ sich nicht in jedem Labor gleich stark replizieren – wohl aber zeigt Masicampo & Baumeister (2011), dass ein konkreter Plan die innere Unruhe offener Aufgaben wirksam auflöst.',
      'Belegt: Ein sichtbarer physischer Hinweis (aufgeschlagenes Buch) funktioniert zuverlässig als Kontext-Auslöser.',
    ],
    actionSteps: [
      'Lege den Gegenstand für deine gewünschte Gewohnheit direkt in deine Sichtlinie (und verstaue Ablenker weg).',
      'Hänge eine kleine 2-Minuten-Gewohnheit an etwas an, das du sowieso täglich tust (Zähneputzen, Kaffee kochen).',
      'Automatisiere triviale Alltagsentscheidungen, die dir gar nicht wichtig sind.',
    ],
    citationIds: ['wood-2016', 'duckworth-2016', 'masicampo-2011'],
    keywords: ['8 regeln', 'zeigarnik', 'habit stacking', 'mühelos', 'umgebung', 'friction', 'hitchhiker'],
  },
  {
    id: 'gamification-casino-system',
    pillar: 'mental',
    categoryId: 'gewohnheiten',
    title: 'Gamification & Casino-Gewohnheitssystem',
    subtitle: 'Warum ein Büroklammer-Zähler und ein Belohnungsrad kurzfristig ziehen – und wann sie schaden.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'I built a habit system as addicting as a casino', videoId: 'Qji8_5XgMW4' },
    ],
    videoSummary:
      'George zerlegt Ziele in winzige, vollständig kontrollierbare Aktionen („1 Video posten“, „1 Focus-Block schaffen“). Jede Aktion gibt 1 Büroklammer plus einen Dreh an einem variablen Belohnungsrad – bewusst angelehnt an die psychologische Sogwirkung von Spielautomaten.',
    factCheckSummary:
      'Variable Belohnungen wirken tatsächlich sehr stark – doch als Dauerlösung für Dinge, die dir eigentlich Freude machen, bergen sie das Risiko des Overjustification-Effekts.',
    factCheckPoints: [
      'Belegt: Variable Verstärkung erzeugt besonders hartnäckige Wiederholung (Ferster & Skinner 1957).',
      'Wichtige Einschränkung: Die Meta-Analyse von Deci, Koestner & Ryan (1999) zeigt, dass erwartete äußere Belohnungen innere Freude und Eigenmotivation schwächen können (Overjustification-Effekt).',
      'Beste Nutzung: Als zeitlich begrenzte Starthilfe für zähe, lästige Einstiegsphasen – danach langsam ausschleichen.',
    ],
    actionSteps: [
      'Zähle im Büroklammer-Zähler ausschließlich Handlungen, die 100 % in deiner Kontrolle liegen.',
      'Nutze das Belohnungsrad nur für Aufgaben, vor denen dir der Einstieg schwerfällt – nicht für Hobbys, die du schon liebst.',
      'Wähle gesunde Mini-Belohnungen (Kaffee, Musikstück, kurzer Spaziergang) statt impulsiver Ablenkung.',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'habits', label: 'Büroklammer-Rad testen' },
    citationIds: ['ferster-1957', 'deci-1999'],
    keywords: ['gamification', 'casino', 'büroklammer', 'belohnungsrad', 'variable belohnung', 'overjustification'],
  },

  // ===== SÄULE 6: WILLENSKRAFT, DISZIPLIN & DOPAMIN =====
  {
    id: '5-stufen-disziplin-urge-surfing',
    pillar: 'mental',
    categoryId: 'disziplin',
    title: '5 Stufen der Disziplin, Urge Surfing & Situationskontrolle',
    subtitle: 'Warum der stärkste Mensch das Schlachtfeld verlässt statt ständig zu kämpfen.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: '5 Levels of Discipline (most stop at level 1)', videoId: 'y7e3VLr1hgI' },
      { title: 'My 5-minute system will give you UNLIMITED discipline', videoId: 'TdAb1yqSk1g' },
    ],
    videoSummary:
      'Anstatt auf der untersten Stufe ständig gegen Versuchungen anzukämpfen, baut George fünf Ebenen auf – bis zur höchsten: „Remove the battlefield“ (den Auslöser gar nicht erst entstehen lassen). Für akute Impulse nutzt er „Urge Surfing“ nach Alan Marlatt: den Drang nicht blind ausführen, sondern als vorübergehende Welle beobachten, bis er wieder abebbt.',
    factCheckSummary:
      'Sowohl situative Selbstkontrolle als auch Urge Surfing zählen zu den bestvalidierten Strategien der klinischen und Verhaltenspsychologie.',
    factCheckPoints: [
      'Stark belegt: Duckworth, Gendler & Gross (2016) zeigen, dass vorbeugende Situationskontrolle zuverlässiger wirkt als akutes Impuls-Niederringen.',
      'Stark belegt: Urge Surfing ist ein klinisch erprobter Baustein achtsamkeitsbasierter Rückfallprävention (Bowen/Marlatt et al. 2009).',
      'Pragmatische Einordnung: Auch wenn ein Drang oft schon nach wenigen Minuten schwächer wird (manchmal 20–30 Min.), entscheidet das Nicht-Reagieren im ersten Moment.',
    ],
    actionSteps: [
      'Entferne heute einen typischen Stör-Auslöser aus deiner direkten Umgebung (z. B. Süßigkeiten, Handy, offener Tab).',
      'Starte beim nächsten starken Ablenkungsdrang den 3-Minuten-Urge-Surfing-Timer im Tab „Praxis“.',
      'Beobachte körperlich (Atmung, Anspannung), ohne zu bewerten – und entscheide erst nach dem Timer.',
    ],
    linkedTool: { tab: 'mental', section: 'fokus', timerMode: 'urge', label: 'Urge-Surfing-Timer (3 Min.)' },
    citationIds: ['duckworth-2016', 'marlatt-2009'],
    keywords: ['disziplin', '5 stufen', 'urge surfing', 'marlatt', 'impuls', 'selbstkontrolle', 'umgebung'],
  },
  {
    id: 'willenskraft-faktencheck',
    pillar: 'mental',
    categoryId: 'disziplin',
    title: 'Willenskraft-Faktencheck: ASTD 65 %/95 %, Ego-Depletion & aMCC',
    subtitle: 'Drei weit verbreitete Behauptungen streng gegen die Primärquellen geprüft.',
    readMinutes: 5,
    verdict: 'korrigiert',
    verdictLabel: 'Korrigiert',
    sourceVideos: [
      { title: "ANYONE can have insane willpower. It's easy.", videoId: '4_bQIMvpIGQ' },
      { title: 'My 5-minute system will give you UNLIMITED discipline', videoId: 'TdAb1yqSk1g' },
    ],
    videoSummary:
      'In diesen Videos nennt George drei populäre Argumente: (1) Eine Studie zeige 65 % Zielerreichung durch soziale Normalisierung bzw. bis zu 95 % durch feste Accountability-Termine; (2) der Glaube an unbegrenzte Willenskraft mache sie unerschöpflich (Job, Dweck & Walton); (3) unangenehme Dinge trainierten und vergrößerten den anterioren mittleren zingulären Kortex (aMCC).',
    factCheckSummary:
      'Hier müssen wir ehrlich korrigieren: Alle drei Aussagen werden auf YouTube deutlich stärker und sicherer präsentiert, als es die echte Studienlage trägt.',
    factCheckPoints: [
      'Korrigiert (ASTD 65 % / 95 %): Es existiert keine überprüfbare Primärstudie mit Titel, Autoren oder Stichprobe! Echte Belege: Harkin et al. (2016) finden reale, aber moderatere Effekte; 95 % tauchten in einem speziellen Abnehmprogramm mit Freunden auf (Wing & Jeffery 1999).',
      'Korrigiert (Unbegrenzte Willenskraft): Präregistrierte Replikationen von Job, Dweck & Walton (2010) im Jahr 2023 (PLOS ONE / Frontiers) fanden nur schwache bis fehlende Effekte des Willenskraft-Mindsets.',
      'Differenziert (aMCC): Touroutoglou et al. (2020, Cortex) belegen den aMCC als Knotenpunkt für Kosten-Nutzen-Abwägung und Ausdauer. Ein gezieltes „Wachsenlassen wie ein Muskel“ bei Gesunden ist daraus aber nicht kausal nachgewiesen.',
    ],
    actionSteps: [
      'Glaube keiner runden „95-%-Erfolgsgarantie“ ohne genannte Primärstudie – schaue immer auf Methodik und Kontext.',
      'Nutze soziale Rückmeldung als ehrlichen Rückenwind, nicht als magisches Wundermittel.',
      'Baue Ausdauer über machbare Schritte, ausreichend Schlaf und gute Planung auf statt über reine Härte-Mythen.',
    ],
    citationIds: ['harkin-2016', 'wing-1999', 'job-replication-2023', 'touroutoglou-2020'],
    keywords: ['astd', '65%', '95%', 'willenskraft', 'ego depletion', 'amcc', 'dweck', 'mythos', 'korrigiert'],
  },
  {
    id: 'dopamin-reizkontrolle',
    pillar: 'mental',
    categoryId: 'disziplin',
    title: 'Dopamin-Mythos vs. echte Reizkontrolle',
    subtitle: 'Warum es keine „zwei Dopamin-Sorten“ gibt – und das Verhalten dahinter trotzdem wirkt.',
    readMinutes: 5,
    verdict: 'korrigiert',
    verdictLabel: 'Korrigiert',
    sourceVideos: [
      { title: 'How to reprogram your dopamine to crave hard work', videoId: '1BUWmoh4nSo' },
      { title: 'How to fix your addicted brain, permanently (science-based)', videoId: 'RhNiwwSWkiM' },
      { title: 'How to hack your brain to crave doing hard things.', videoId: 'BbhKTFXu7dc' },
    ],
    videoSummary:
      'George unterscheidet populär zwischen „einfachem/billigem Dopamin“ (TikTok, Kurzvideos) und „aufgebautem Dopamin“ („Dopamin-Pumpen“ wie echte Fähigkeiten, Projekte, Gemeinschaft). Er nutzt einen „1-Minuten-Test“ und rät, die Reizschwelle wieder zu senken, damit anstrengende Arbeit wieder lohnend wirkt.',
    factCheckSummary:
      'Die neurochemische Erklärung („zwei Dopamin-Sorten“, „Dopamin-Detox/Reset“) ist falsch. Die dahinterliegende Verhaltensstrategie gegen Überreizung ist jedoch ausdrücklich sinnvoll.',
    factCheckPoints: [
      'Korrigiert: Es gibt chemisch nur ein einziges Dopamin-Molekül – und ein „Dopamin-Detox“ senkt oder resettet Dopamin im Gehirn nicht (Harvard Health 2020).',
      'Wissenschaftlicher Stand: Dopamin signalisiert vor allem Antrieb/Suchen („Wanting“) und Lern-Vorhersagefehler, nicht reines Wohlgefühl („Liking“, Berridge & Robinson 2016).',
      'Praxisstark: Selbst Psychologe Cameron Sepah stellte klar, dass „Dopamine Fasting“ nur ein griffiger Titel für klassische CBT-Reizkontrolle ist – und genau die senkt zwanghaftes Scrollen wirksam.',
    ],
    actionSteps: [
      'Ersetze den Begriff „Dopamin-Detox“ gedanklich durch „Reizkontrolle“: Was triggert dich zu automatischem Konsum?',
      'Lege vor den Start in schwierige Aufgaben keine 10 Minuten Kurzvideo-Scrollen.',
      'Investiere regelmäßig in Projekte mit sichtbarem Fortschritt – Kompetenzerleben trägt langfristig.',
    ],
    citationIds: ['harvard-dopamine-2020', 'berridge-2016'],
    keywords: ['dopamin', 'detox', 'fasting', 'zwei sorten', 'wanting', 'liking', 'reizkontrolle', 'sucht'],
  },
  {
    id: 'mentale-haerte-plank-cookie-jar',
    pillar: 'mental',
    categoryId: 'disziplin',
    title: 'Mentale Härte: Plank-Protokoll, Naked Plank & Cookie Jar',
    subtitle: 'Dosierter Widerstand, Selbstwirksamkeit und das „+5 Sekunden“-Prinzip.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: "ANYONE can be mentally tough. It's easy.", videoId: 'Ea0fUDES1Hc' },
      { title: 'How to reprogram your mind to have infinite resilience.', videoId: '4h5NnHzBS1M' },
      { title: 'It’s actually pretty easy to get ahead of 99% of people.', videoId: 'lzEl6_GXPuw' },
    ],
    videoSummary:
      'In seinem meistgesehenen Video (2,4 Mio. Aufrufe) hält George fast 15 Minuten lang eine Plank und erklärt sein Aufbau-System: (1) Täglich nur +5–10 Sekunden länger als gestern, (2) in der ersten Hälfte „Naked Plank“ ohne Ablenkung, um das Unbehagen ruhig wahrzunehmen statt zu fliehen, (3) in der zweiten Hälfte gezielte Kopplung mit etwas Spannendem, (4) das „Cookie Jar“ (gesammelte Beweise früherer Erfolge).',
    factCheckSummary:
      'Kleine gesteigerte Erfolgserlebnisse und Temptation Bundling sind sehr gut belegt. Versprechen wie „unbegrenzte Resilienz“ oder blindes Durchziehen trotz Schmerzsignalen sollten jedoch gebremst werden.',
    factCheckPoints: [
      'Stark belegt: Eigene geschaffte Herausforderungen („Mastery Experiences“) sind laut Bandura (1977) die stärkste Quelle für Selbstwirksamkeit.',
      'Stark belegt: Das Koppeln von Anstrengung mit angenehmen Reizen („Temptation Bundling“, Milkman et al. 2014) steigert die Trainingshäufigkeit deutlich.',
      'Gesundheitsgrenze: Muskelschmerz beim Zittern ≠ scharfer Gelenk- oder Rückenschmerz! Saubere Technik und Regeneration sind Pflicht.',
    ],
    actionSteps: [
      'Starte den Plank-Timer im Tab „Praxis“ mit deiner realistischen Basiszeit (z. B. 30–60 Sek.).',
      'Steigere dich pro Woche ruhig um +5 Sekunden statt zu übertreiben.',
      'Notiere 3 echte harte Situationen, die du schon gemeistert hast („Cookie Jar“).',
    ],
    linkedTool: { tab: 'koerper', section: 'pareto', timerMode: 'plank', label: 'Plank-Protokoll starten' },
    citationIds: ['bandura-1977', 'milkman-2014'],
    keywords: ['plank', 'naked plank', 'mentale härte', 'resilienz', 'cookie jar', 'goggins', 'bannister'],
  },

  // ===== SÄULE 7: KREATIVITÄT, KÖRPER & ROUTINEN =====
  {
    id: 'hypnagogik-dusch-effekt',
    pillar: 'mental',
    categoryId: 'koerper',
    title: 'Hypnagogik (N1-Schlaf) & Der Duscheffekt',
    subtitle: 'Warum gute Ideen oft im Dämmerzustand oder beim Spazierengehen kommen.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'the simple 5-minute trick that triples your creativity', videoId: 'u-Q7dgA11lY' },
      { title: 'Force your brain to think like a genius (evidence-backed)', videoId: 'HxFtdUtAngU' },
    ],
    videoSummary:
      'George verbindet zwei Wege zu frischen Einsichten: (1) Den hypnagogischen Übergang (N1) zwischen Wachsein und Schlaf – bekannt durch Edison und Dalí (Gegenstand in der Hand, der beim Einnicken fällt) sowie den MIT-Dormio-Handschuh. (2) Den „Duscheffekt“: Nach intensiver Vorarbeit leicht ablenkende Routine-Aufgaben (Duschen, Autofahren, Gehen) statt weiter auf das Problem zu starren.',
    factCheckSummary:
      'Beide Phänomene sind durch faszinierende, echte Forschung untermauert – nur die Schlagzeile „verdreifacht pauschal deine Kreativität“ muss auf den spezifischen Labortyp begrenzt werden.',
    factCheckPoints: [
      'Differenziert: Lacaux et al. (2021, Science Advances, N = 103) – ≥15 Sek. im leichten N1-Stadium verdreifachten das Finden einer versteckten Mathe-Regel (83 % vs. 30 % wach). Sobald Probanden in N2 glitten, verschwand der Effekt!',
      'Belegt: Gezielte Themenhinweise beim Einschlafen förderten in einer MIT-Studie (Horowitz et al. 2023, Scientific Reports) themenbezogene kreative Ideen.',
      'Belegt: Leicht beschäftigende Tätigkeiten (z. B. Duschen) fördern produktives Gedankenwandern und Inkubation besser als völlige Langeweile oder Überforderung (Irving et al. 2022).',
    ],
    actionSteps: [
      'Recherchiere zuerst intensiv – Inkubation funktioniert nur, wenn Material im Kopf liegt.',
      'Teste den 8-Minuten-Hypnagogik-Timer im Tab „Praxis“: 1 Problem formulieren → Augen schließen → nach dem sanften Gong sofort notieren.',
      'Mach bei Denkblockaden einen 15-minütigen Spaziergang komplett ohne Podcast.',
    ],
    linkedTool: { tab: 'mental', section: 'fokus', timerMode: 'hypnagogic', label: 'N1-Hypnagogik-Timer starten' },
    citationIds: ['lacaux-2021', 'horowitz-2023', 'irving-2022'],
    keywords: ['hypnagogik', 'n1', 'kreativität', 'edison', 'dormio', 'duscheffekt', 'inkubation', 'genie'],
  },
  {
    id: 'pareto-workout-neat',
    pillar: 'gesundheit',
    categoryId: 'koerper',
    title: 'Abnehmen & NEAT im Alltag („20 lbs durch Nichtstun“)',
    subtitle: 'Warum kurze Ganzkörper-Einheiten großartig sind – und „20 lbs durch Nichtstun“ Clickbait.',
    readMinutes: 5,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'You can lose 20 lbs doing basically NOTHING', videoId: 'kYcHoH9Yh3Y' },
    ],
    videoSummary:
      'Im Dezember-2026-Video stellt George ein kompaktes 10-Minuten-Workout aus 5 Stationen mit progressivem 4-Gänge-Prinzip vor (alle ~2 Wochen Wiederholungen, Variante oder Gewicht steigern), um Kraftreserve und Gleichgewicht fürs Alter aufzubauen. Im älteren Video kombiniert er Stehpult, kurze 5-Minuten-Gehpausen, Squats/Burpees in Fokus-Pausen und viel Protein am Morgen.',
    factCheckSummary:
      'Das 10-Min-Workout und „Exercise Snacks“ sind fantastisch für den Einstieg. Die Behauptung „9 kg abnehmen durch praktisch nichts tun“ ist jedoch irreführendes Clickbait.',
    factCheckPoints: [
      'Stark belegt: Kurze intensive Bewegungshappen (Exercise Snacks, Islam et al. 2022) sowie Alltagsbewegung (NEAT, Levine et al. 1999) verbessern Fitness und Stoffwechsel messbar.',
      'Korrigiert („20 lbs durch Nichtstun“): Stehen verbrennt im Schnitt nur ~0,15 kcal/Min. mehr als Sitzen (~9 kcal/Std., Saeidifard et al. 2018). Nachhaltige Abnahme erfordert ein Kaloriendefizit.',
      'WHO-Empfehlung (2020): 10 Min./Tag sind ein wertvoller Start (~70 Min./Woche) – das Optimum für Erwachsene liegt bei 150–300 Min. moderat oder 75–150 Min. intensiv plus 2× Krafttraining/Woche.',
    ],
    actionSteps: [
      'Nutze das 5-Stationen-Workout (je 2 Min.) im Tab „Praxis“ als niedrigschwellige Basis – ohne Geräte.',
      'Steigere alle 2 Wochen eine Station behutsam (saubere Technik geht vor Tempo).',
      'Kombiniere es über die Woche mit zügigem Gehen oder Radfahren, um die WHO-Empfehlungen zu erreichen.',
    ],
    linkedTool: { tab: 'gesundheit', section: 'ernaehrung', label: 'Abnehm-Rechner & Ernährung öffnen' },
    citationIds: ['islam-2022', 'levine-1999', 'saeidifard-2018', 'who-2020'],
    keywords: ['workout', '10 minuten', 'pareto', 'neat', 'stehpult', 'abnehmen', '20 lbs', 'exercise snacks', 'who'],
  },
  {
    id: 'pareto-10min-training',
    pillar: 'koerper',
    categoryId: 'koerper',
    title: 'Das 10-Minuten-Pareto-Workout & das Gang-System',
    subtitle: '5 Stationen, 4 Gänge, 4 Mythen – was an dem Video stimmt und wo es Grenzen gibt.',
    readMinutes: 7,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [{ title: 'The Science-Based 10-min Workout That Fixes Everything', videoId: 'fjFi72HDEh8' }],
    videoSummary:
      'George räumt zuerst vier Trainingsmythen ab (viel Zeit nötig, „No pain, no gain“, Dehnen nötig, Muskeln gehen sofort verloren). Dann stellt er die „kinetische Steuer“ (kleine Bewegungsregeln im Alltag, VILPA) vor und baut ein 10-Minuten-Workout aus 5 Stationen: Jungle Monkey (Klimmzug, Dead Hang, Knieheben), Thick Thighs Matter (Split Squat, Mountain Climbers), The Dive (Pike-Liegestütz, Seitstütz mit Seestern), The Backpack (horizontales Rudern, Hamstring Curls) und Burpees. Je Station 1 Min. Arbeit + 1 Min. Pause. Das Gang-System macht es durchhaltbar: Gang 1 = 1 Wdh. je Station, Gang 2 = Erhaltungsdosis, Gang 3 = Standard (normal oder Power), Gang 4 = Wachstumsdosis (alle ~2 Wochen steigern).',
    factCheckSummary:
      'Die Kernideen sind gut gestützt: kurze, regelmäßige Ganzkörper-Einheiten, Muskelerhalt mit kleiner Dosis und progressive Steigerung. Einzelne Zahlen im Video sind Beobachtungsdaten oder stammen aus Studien, die ich nicht alle im Original prüfen konnte.',
    factCheckPoints: [
      'Bestätigt (Erhaltungsdosis): In Bickel et al. (2011) hielten junge und ältere Erwachsene ihre Trainingsanpassungen auch bei nur einem Neuntel des Trainingsumfangs weitgehend. Das gilt für den Erhalt – für Aufbau braucht es weiterhin Steigerung (Gang 4).',
      'Bestätigt (Muskelkater ≠ Wachstum): In einer 8-Wochen-Untersuchung (Flann et al. 2011) zeigte die Gruppe mit schrittweisem Einstieg kaum Muskelschäden und gewann trotzdem ähnlich viel Kraft/Größe. Muskelkater ist kein Qualitätsmerkmal.',
      'Differenziert (VILPA): Stamatakis et al. (2022, Nature Medicine) fanden bei ~25.000 Nicht-Sportlern mit Aktivitätsarmband ca. 26–30 % geringere Gesamtsterblichkeit ab ~4,4 Min. intensiver Alltagsbewegung pro Tag. Das ist eine Beobachtungsstudie (Zusammenhang, kein Beweis für Ursache und Wirkung).',
      'Nicht eigenständig geprüft: Die im Video genannte Meta-Analyse 2023 (55 Studien, >2.700 Personen), wonach Krafttraining die Beweglichkeit ähnlich gut verbessert wie separates Dehnen, konnte ich nicht im Original verifizieren. Plausibel, aber bitte nicht als Gewissheit werten.',
      'Praxismodell: Die Namen der Stationen und das Gang-System sind Georges eigenes Konzept, keine Studienprotokolle. Die Zeitvorgaben für Gang 2 und Gang 4 in dieser App sind Vorschläge von uns und anpassbar.',
      'Einordnung: 10 Min. sind ein guter Start, ersetzen aber nicht die WHO-Empfehlung (150–300 Min. moderate Aktivität/Woche plus 2× Krafttraining). Als Abnehm-Methode allein reicht das Workout nicht – entscheidend ist ein Kaloriendefizit (siehe Abnehm-Rechner).',
    ],
    actionSteps: [
      'Öffne Praxis → Fit → Training, wähle deinen Gang für heute und die Stationen, die du mit deinem Equipment machen kannst.',
      'Starte den Timer: 5 Stationen mit Arbeit/Pause (anpassbar). An schlechten Tagen reicht Gang 1 (1 Wiederholung je Station).',
      'Prüfe alle ~2 Wochen, ob Gang 3 leichter geworden ist, und wechsle dann zu Gang 4 (mehr Wdh., schwerere Variante, Gewicht).',
      'Nutze die kinetische Steuer im Alltag: z. B. 5 Kniebeugen, bevor du dich setzt.',
    ],
    linkedTool: { tab: 'koerper', section: 'pareto', label: 'Gang-Training & Timer öffnen' },
    citationIds: ['bickel-2011', 'flann-2011', 'stamatakis-2022', 'islam-2022', 'who-2020'],
    keywords: ['workout', 'pareto', 'gang', 'gear', 'klimmzug', 'burpee', 'vilpa', 'muskelkater', 'dehnen', 'kraft', 'training', 'jungle monkey'],
  },
  {
    id: 'morgenroutine-kalte-dusche',
    pillar: 'gesundheit',
    categoryId: 'koerper',
    title: 'Morgenroutine (Domino-System) & Kalte Duschen',
    subtitle: 'Welche Bausteine wissenschaftlich tragen – und was die 3.018-Personen-Studie wirklich fand.',
    readMinutes: 4,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [
      { title: 'This morning routine is scientifically proven to make you limitless.', videoId: '9pLk3OU6bOs' },
    ],
    videoSummary:
      'Georges „Domino-System“ verkettet feste Auslöser am Morgen: zuverlässiges Aufstehen, kurzes HIIT, kalte Dusche, „The Sacred 5“ (Dankbarkeit/Achtsamkeit/Planung) und bewusste Pflege von Körper, Geist und Haltung – ohne direkt am Smartphone zu hängen.',
    factCheckSummary:
      'Frühes Tageslicht, Bewegung und ein ruhiger Start ohne Handy-Hektik sind hervorragend belegt. Die Wirkung kalter Duschen auf die Gesundheit wird im Netz jedoch oft zu breit dargestellt.',
    factCheckPoints: [
      'Differenziert (Kalte Dusche): Buijze et al. (2016, PLOS ONE, N = 3.018) fanden 29 % weniger Krankmeldungen bei 30, 60 oder 90 Sek. kalt (kein Vorteil über 30 Sek. hinaus). Die Zahl der Tage, an denen man sich krank fühlte, sank jedoch nicht!',
      'Medizinischer Hinweis: Bei Herz-Kreislauf-Erkrankungen, unkontrolliertem Bluthochdruck oder Raynaud-Syndrom Kaltreize vorab ärztlich abklären.',
      'Belegt: Ein ruhiger, handyfreier Morgen-Ablauf mit Bewegung verbessert Wachheit und Rhythmus deutlich – „limitless“ bleibt Werbung.',
    ],
    actionSteps: [
      'Nutze eine Mini-Kette aus 3 Dominosteinen: Aufstehen & Licht → 3–5 Min. Bewegung → VIP-Aufgabe #1.',
      'Falls du kalt duschst: 30 Sekunden am Ende der warmen Dusche reichen laut Studienlage völlig aus.',
      'Hake dein Morgen-Domino täglich im Tab „Heute“ ab.',
    ],
    linkedTool: { tab: 'zentrale', label: 'Morgen-Domino abhaken' },
    citationIds: ['buijze-2016', 'roenneberg-2007'],
    keywords: ['morgenroutine', 'domino', 'kalte dusche', 'hiit', 'tageslicht', 'sacred 5'],
  },

  // ===== SÄULE 8: MINDSET, CHARISMA & LEBENSSINN =====
  {
    id: 'vier-gatekeeper-spotlight',
    pillar: 'mental',
    categoryId: 'mindset',
    title: '4 Gatekeeper, Platons Höhle & Spotlight-Effekt',
    subtitle: 'Warum dich andere viel seltener beobachten als du befürchtest.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'How to make your dreams basically inevitable.', videoId: 'oHeO6t55ko0' },
      { title: 'how to never waste another day ever again.', videoId: '2pJAQwx_hZ4' },
      { title: 'How to never be insecure ever again.', videoId: 'HfjS3QaJ_r8' },
      { title: 'How to get EVERYTHING you want in life (3 Laws of Success)', videoId: 'a3qfRe9-Fas' },
      { title: 'How to make your life as painful and meaningless as possible.', videoId: 'XuqRrp-1SZs' },
      { title: 'the most important book in your entire life', videoId: 'w_gohJgxBlU' },
      { title: 'The unspoken secret nobody talks about (and what to do about it)', videoId: 'ttchhcslwSk' },
    ],
    videoSummary:
      'In seinen Mindset-Videos verknüpft George Philosophie und Alltagspsychologie: (1) Die 4 Gatekeeper (Anfangen, Dranbleiben nach dem ersten Monat, Ego ablegen, am Wendepunkt nicht zurückzucken); (2) Platons Höhle als Bild für selbst gesetzte Denkgrenzen; (3) Gegen Unsicherheit drei nüchterne Fragen und das Verhältnis von Selbst- zu Fremdfokus („Ratio of Self-Obsession“).',
    factCheckSummary:
      'Die psychologischen Kernelemente – vor allem der Spotlight-Effekt und die Entkatastrophisierung – sind sehr gut belegt. Die „4 Gatekeeper“ funktionieren als einprägsames Reflexionsmodell.',
    factCheckPoints: [
      'Stark belegt: Menschen überschätzen drastisch, wie stark Fremde kleine Fehler oder Peinlichkeiten bemerken („Spotlight-Effekt“, Gilovich, Medvec & Savitsky 2000).',
      'Plausibel & stark: Das Wechseln der Aufmerksamkeit weg von eigener Befangenheit hin zum Gegenüber senkt soziale Angst spürbar.',
      'Hinweis: Die 4 Gatekeeper sind ein erzählerisches Praxismodell – keine feste statistische Hürde.',
    ],
    actionSteps: [
      'Prüfe bei Scham oder Angst vor Blamage: „Wie sehr werde ich selbst in 1 Woche noch daran denken – und andere?“',
      'Verbringe in einem Gespräch bewusst 80 % deiner Aufmerksamkeit beim Gegenüber statt bei deinem eigenen Auftritt.',
      'Reflektiere in der Lebenswochen-Ansicht (Tab Praxis → Leben), was wirklich zählt.',
    ],
    linkedTool: { tab: 'mental', section: 'lernen', learnSub: 'leben', label: 'Zur Lebenswochen-Perspektive' },
    citationIds: ['gilovich-2000'],
    keywords: ['gatekeeper', 'platon', 'höhle', 'spotlight effekt', 'unsicherheit', 'ego', 'sinn', 'selbstbewusstsein'],
  },
  {
    id: 'charisma-neugier-verbundenheit',
    pillar: 'mental',
    categoryId: 'mindset',
    title: 'Charisma durch Neugier, aktives Zuhören & Verbundenheit',
    subtitle: 'Warum echte Beziehungen ein unterschätzter Gesundheitsfaktor sind.',
    readMinutes: 4,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [
      { title: 'this strange habit SKYROCKETS your charisma.', videoId: 'Em_jfpIFGQ8' },
      { title: 'The cure for loneliness only 1% of people know.', videoId: 'juw_e8Pm4Qk' },
    ],
    videoSummary:
      'George greift Dale Carnegies Grundsatz auf („Um interessant zu sein, sei interessiert“) und verbindet ihn mit einer geringeren Reizüberflutung: Wer nicht völlig abgestumpft ist, stellt echte Fragen, hört wirklich zu und gibt anderen das Gefühl, gesehen zu werden. Einsamkeit löst man laut ihm vor allem durch den mutigen ersten Schritt auf echte Begegnungen hin.',
    factCheckSummary:
      'Sowohl der soziale Nutzen aktiven Zuhörens als auch die enorme gesundheitliche Bedeutung tragfähiger Beziehungen sind wissenschaftlich exzellent belegt.',
    factCheckPoints: [
      'Stark belegt: Aktives Zuhören (Nachfragen, kurzes Paraphrasieren, echtes Interesse) steigert erlebte Wertschätzung und Sympathie deutlich (Weger et al. 2014).',
      'Stark belegt: Holt-Lunstad et al. (2010, PLOS Medicine, 148 Studien, N > 300.000) – gute soziale Beziehungen senken das Sterblichkeitsrisiko in einer Größenordnung bekannter Gesundheitsfaktoren.',
      'Hinweis: Anekdoten im Video („wurde plötzlich berühmt“) sind motivierende Einzelfälle, kein typischer Verlauf.',
    ],
    actionSteps: [
      'Stelle in deinem nächsten Gespräch mindestens 2 offene Vertiefungsfragen („Wie war das für dich?“) ohne sofort eigene Geschichten einzubauen.',
      'Lege dein Smartphone während gemeinsamer Gespräche komplett außer Sicht.',
      'Melde dich heute kurz bei einer Person, die dir wichtig ist – echte Nähe beginnt oft mit einer kleinen Nachricht.',
    ],
    citationIds: ['weger-2014', 'holt-lunstad-2010'],
    keywords: ['charisma', 'zuhören', 'neugier', 'einsamkeit', 'beziehungen', 'sozial', 'carnegie'],
  },
  // ===== NEUE SÄULEN-MODULE (KÖRPER & GESUNDHEIT) =====
  {
    id: 'mark-lauren-bodyweight-doktrin',
    pillar: 'koerper',
    categoryId: 'koerper',
    title: 'Mark Lauren: Eigengewichtstraining mit Stufenleitern & Supersätzen',
    subtitle: 'Warum Kraft, Körperspannung und Progression ohne Fitnessstudio funktionieren.',
    readMinutes: 5,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [],
    videoSummary:
      'Mark Laurens Trainingsdoktrin („Fit ohne Geräte“) nutzt den eigenen Körper als fein dosierbares Trainingsgerät über Hebeländerungen, Winkel und Tempo statt Hanteln. Strukturierte Protokolle wie Stufenleiter (1–2–3–…–max–…–1 mit knappen Pausen), Tabata-/Intervalle, Supersätze und Zirkel trainieren Druck, Zug, Beine und Rumpf in 20–35 Minuten hochdicht – bei sauberer Technik und progressiver Schwierigkeit (Basis → Standard → Profi).',
    factCheckSummary:
      'Kraft- und Muskelaufbau hängt primär von mechanischer Spannung nahe der Ermüdung und progressiver Überlastung ab – nicht davon, ob der Widerstand aus Eisen oder dem eigenen Körpergewicht besteht.',
    factCheckPoints: [
      'Stark belegt: Eine Meta-Analyse über 21 Studien (Schoenfeld et al. 2017) zeigt, dass geringere Lasten bei Training nahe der muskulären Ausbelastung vergleichbare Hypertrophie wie schwere Gewichte erzielen (Maximalkraft profitiert weiter stärker von hohen Lasten).',
      'Belegt: Bereits kleine regelmäßige Erhaltungs- und Aufbaudosen sichern Kraft über lange Zeiträume, wenn Intensität und Technik stimmen (Bickel et al. 2011).',
      'WHO-Einordnung (2020): 2–3 strukturierte Ganzkörper-Einheiten pro Woche erfüllen das empfohlene Krafttrainingsziel vollständig – entscheidend sind sichere Progression und saubere Gelenkführung.',
    ],
    actionSteps: [
      'Wähle einen Schwerpunkt (Ganzkörper, Push, Pull oder Beine & Rumpf) und ein Level, bei dem jede Wiederholung kontrolliert bleibt.',
      'Nutze die Stufenleiter oder den 36-Minuten-Intervall-Timer im Körper-Tab für planbare Dichte ohne Überforderung.',
      'Steigere zuerst Tempo-Kontrolle und Hebelwinkel (z. B. Liegestütz-Neigung), bevor du in die nächste Schwierigkeitsstufe wechselst.',
    ],
    linkedTool: { tab: 'koerper', section: 'mark-lauren', label: 'Mark-Lauren-Workout starten' },
    citationIds: ['schoenfeld2017', 'bickel-2011', 'who-2020'],
    keywords: ['mark lauren', 'fit ohne geräte', 'eigengewicht', 'bodyweight', 'stufenleiter', 'supersatz', 'push', 'pull'],
  },
  {
    id: 'wim-hof-atmung-kaelte-faktencheck',
    pillar: 'gesundheit',
    categoryId: 'koerper',
    title: 'Wim Hof: Zyklisches Atmen, Atempause & Kältereiz im Faktencheck',
    subtitle: 'Was Adrenalin-Studien wirklich belegen – und welche Sicherheitsregeln zwingend gelten.',
    readMinutes: 5,
    verdict: 'differenziert',
    verdictLabel: 'Differenziert',
    sourceVideos: [],
    videoSummary:
      'Die Wim-Hof-Methode kombiniert drei Bausteine: (1) 3–4 Runden von je 30–40 tiefen Atemzügen gefolgt von einer ruhigen Atempause nach dem Ausatmen („Retention“) und 15 Sekunden Erholungsatemzug, (2) schrittweise Kälteexposition (z. B. 30–90 Sekunden kalt abduschen) sowie (3) bewusste Fokus- und Entspannungssteuerung ohne Krampf.',
    factCheckSummary:
      'Gezielte Atmung plus Kältereiz beeinflusst das autonome Nervensystem und akute Stress- bzw. Entzündungsmarker messbar. Versprechen über universelle Krankheitsheilung gehen jedoch weit über die Studienlage hinaus – und im Wasser besteht akute Ertrinkungsgefahr.',
    factCheckPoints: [
      'Belegt (Kox et al. 2014, PNAS, N = 24): Trainierte Teilnehmer zeigten nach gezielter Hyperventilation, Atempause und Kälte einen starken Adrenalinanstieg sowie eine abgeschwächte akute Entzündungsreaktion auf Endotoxin. Kleine Studie an gesunden jungen Männern – kein Allheilmittel.',
      'Differenziert (Buijze et al. 2016, PLOS ONE, N = 3.018): 30 Sek. kalt duschen am Ende reduzierte Krankmeldungen um 29 %, längeres Duschen (60–90 Sek.) brachte keinen Zusatznutzen.',
      'Zwingende Sicherheit: Atemübungen ausschließlich im Sitzen oder Liegen an Land durchführen – niemals im Wasser, beim Autofahren oder im Stehen (Ohnmachtsrisiko durch hypocapniebedingten Bewusstseinsverlust)! Bei Herz-Kreislauf-Erkrankungen, Bluthochdruck, Epilepsie oder Schwangerschaft vorher ärztlich abklären.',
    ],
    actionSteps: [
      'Führe die Atemrunden immer bequem sitzend oder liegend durch – nie in der Badewanne, im Pool oder beim Stehen.',
      'Beginne im Wim-Hof-Labor mit 2–3 ruhigen Runden ohne Ehrgeiz auf maximale Haltezeit.',
      'Kombiniere die Atmung optional mit 30 Sekunden kaltem Wasser am Ende deiner normalen Dusche.',
    ],
    linkedTool: { tab: 'gesundheit', section: 'wim-hof', label: 'Wim-Hof-Labor öffnen' },
    citationIds: ['kox2014', 'buijze-2016'],
    keywords: ['wim hof', 'atmung', 'retention', 'kälte', 'kalte dusche', 'adrenalin', 'immunsystem', 'sicherheit'],
  },
  {
    id: 'ernaehrung-alltag-protein-energiebilanz',
    pillar: 'gesundheit',
    categoryId: 'koerper',
    title: 'Alltagsernährung: Protein-Anker, Energiebilanz & Hydration',
    subtitle: 'Warum einfache Leitplanken im Alltag jede komplexe Diät schlagen.',
    readMinutes: 5,
    verdict: 'bestaetigt',
    verdictLabel: 'Stark belegt',
    sourceVideos: [],
    videoSummary:
      'Statt Mikromanagement oder Verboten setzt das Ernährungs-Praxismodell auf fünf alltagstaugliche Leitplanken: (1) eine realistische Energiebilanz ohne starre Hunger-Mythen, (2) einen klaren Protein-Anker pro Hauptmahlzeit für Sättigung und Muskelerhalt, (3) viel Volumen über Gemüse und Ballaststoffe, (4) überwiegend wenig verarbeitete Lebensmittel sowie (5) ausreichend Wasser und Koffein-Stopp am Nachmittag zum Schlafschutz.',
    factCheckSummary:
      'Proteinzufuhr rund um 1,6 g/kg bei Krafttraining und eine realistische, stoffwechselbewusste Einordnung des Kaloriendefizits gehören zu den am besten abgesicherten Säulen der Ernährungsforschung.',
    factCheckPoints: [
      'Stark belegt (Morton et al. 2018, Br J Sports Med): Der zusätzliche Nutzen höherer Proteinzufuhr für Muskelmasse und -kraft flacht bei rund 1,6 g/kg Körpergewicht pro Tag ab; im Defizit schützt ausreichend Protein vor Muskelabbau.',
      'Stark belegt (Hall et al. 2011, The Lancet): Die starre „7.700 kcal = 1 kg“-Faustregel überschätzt den langfristigen Gewichtsverlust, da sich der Energieverbrauch bei sinkendem Gewicht dynamisch anpasst.',
      'Praxisregel: Konstante Basisgewohnheiten (Wasser, Gemüse, Protein, Schlafhygiene) sind langfristig verlässlicher als perfekte 100-%-Wochen mit anschließendem Jo-Jo-Effekt.',
    ],
    actionSteps: [
      'Nutze den täglichen Ernährungs- & Hydrations-Check-in im Gesundheits-Tab als ruhige Erinnerung ohne Kalorienzähl-Zwang.',
      'Berechne deinen groben Energie- und Proteinrahmen im integrierten Abnehm-Labor und justiere nach 2–3 Wochen Trend statt nach Tagesgewicht.',
      'Plane zu jeder Hauptmahlzeit zuerst Protein- und Gemüseanteil ein.',
    ],
    linkedTool: { tab: 'gesundheit', section: 'ernaehrung', label: 'Ernährungs- & Abnehm-Labor öffnen' },
    citationIds: ['morton-2018', 'hall-2011'],
    keywords: ['ernährung', 'protein', 'kaloriendefizit', 'energiebilanz', 'hydration', 'wasser', 'abnehmen'],
  },
];
