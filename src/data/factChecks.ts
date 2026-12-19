import type { MythComparison } from '../types/app';

export const MYTH_COMPARISONS: MythComparison[] = [
  {
    id: 'myth-astd',
    topic: 'Verbindlichkeit & Partner',
    verdict: 'korrigiert',
    claim: '„Laut einer ASTD-Studie liegt deine Erfolgschance bei 65 % mit Partner und bei 95 % mit festem Kontrolltermin.“',
    reality:
      'Für diese oft zitierte „ASTD 65 % / 95 %“-Leiter existiert keine überprüfbare Primärstudie (weder Autoren noch Stichprobe noch Methodik). Der echte Effekt stammt aus Harkin et al. (2016) sowie einem speziellen Abnehmprogramm (Wing & Jeffery 1999: 95 % schlossen ab).',
    practicalTakeaway:
      'Schriftliches Tracking und regelmäßige Rückmeldung wirken real und deutlich – aber ohne magische 95-%-Garantie. Wähle unterstützende statt beschämende Partner.',
    sourceLabel: 'Harkin et al. 2016 · Wing & Jeffery 1999',
    moduleId: 'willenskraft-faktencheck',
  },
  {
    id: 'myth-dopamin',
    topic: 'Dopamin & Detox',
    verdict: 'korrigiert',
    claim: '„Es gibt zwei Sorten Dopamin – durch Dopamin-Detox setzt du deinen Dopaminspiegel auf null zurück.“',
    reality:
      'Chemisch existiert nur ein Dopamin-Molekül, und „Detox“ senkt den Botenstoff nicht. Dopamin kodiert Lern-Vorhersagefehler und Antrieb („Wanting“), nicht bloßes Glücksgefühl. Erfinder Cameron Sepah nennt es selbst eine Metapher für CBT-Reizkontrolle.',
    practicalTakeaway:
      'Nutz das Prinzip als Verhaltens-Filter: Reduziere Reiz-Apps und schnelle Endlosschleifen, dann gewinnen ruhigere, lohnende Aufgaben wieder an Zugkraft.',
    sourceLabel: 'Harvard Health 2020 · Berridge & Robinson 2016',
    moduleId: 'dopamin-reizkontrolle',
  },
  {
    id: 'myth-21-tage',
    topic: 'Gewohnheiten',
    verdict: 'korrigiert',
    claim: '„Eine Gewohnheit bildet sich in 21 Tagen – ein verpasster Tag macht alles kaputt.“',
    reality:
      'Die 21-Tage-Regel stammt aus einem Selbsthilfebuch von 1960 ohne Gewohnheitsstudie. Im Schnitt dauert es ~66 Tage (Spanne 18–254), komplexe Gym-Gewohnheiten brauchen 4–7 Monate. Ein einzelner Aussetzer schadet dem Aufbau kaum.',
    practicalTakeaway:
      'Plane in Quartalen statt Wochen und akzeptiere einzelne Pausen ruhig – Hauptsache, du steigst beim nächsten Auslöser sofort wieder ein.',
    sourceLabel: 'Lally et al. 2010 · Buyalskaya et al. 2023 (PNAS)',
    moduleId: 'atomic-habits-kritik',
  },
  {
    id: 'myth-20-lbs',
    topic: 'Stehpult & Abnehmen',
    verdict: 'korrigiert',
    claim: '„Verliere 9 kg (20 lbs), indem du praktisch nichts tust – einfach stehen und kurz bewegen.“',
    reality:
      'Reines Stehen verbrennt nur rund 0,15 kcal/Min. mehr als Sitzen (~9 kcal pro Stunde). Für nachhaltigen Fettabbau bleibt ein moderates Kaloriendefizit entscheidend; Bewegung & Protein schützen Muskulatur und Gesundheit.',
    practicalTakeaway:
      'Kombiniere Stehphasen mit kurzen Bewegungshappen („Exercise Snacks“) und proteinreichen Mahlzeiten – für Fokus und Stoffwechsel, nicht als Abnehm-Wunder.',
    sourceLabel: 'Saeidifard et al. 2018 · Levine 1999 · WHO 2020',
    moduleId: 'pareto-workout-neat',
  },
  {
    id: 'myth-n1-kreativitaet',
    topic: 'Hypnagogik (N1)',
    verdict: 'differenziert',
    claim: '„Dieser 5-Minuten-Trick verdreifacht pauschal deine Kreativität.“',
    reality:
      'In der Studie von Lacaux et al. (2021) verdreifachte ≥15 Sek. N1-Schlaf das Finden einer versteckten Mathe-Regel (83 % vs. 30 % wach). Sobald Probanden tiefer in N2 abglitten, verschwand der Vorteil. Das gilt spezifisch für Einsichtsprobleme, nicht für jede Kreativitätsform.',
    practicalTakeaway:
      'Nutze einen 8-Min-Dämmer-Timer mit klarem Problem vorab und halte Notizzettel bereit, damit die Idee nicht verfliegt.',
    sourceLabel: 'Lacaux et al. 2021 (Science Advances)',
    moduleId: 'hypnagogik-dusch-effekt',
  },
  {
    id: 'myth-brain-drain',
    topic: 'Handy auf dem Tisch',
    verdict: 'differenziert',
    claim: '„Ein ausgeschaltetes Handy in Sichtweite macht dich sofort deutlich dümmer.“',
    reality:
      'Ward et al. (2017) fanden einen Effekt, doch präregistrierte Replikationen fanden teils keinen Effekt, und eine 2024-Meta-Analyse (33 Studien) lag im Schnitt nahe null (d = −0,02). Echte Push-Nachrichten stören die Konzentration hingegen zuverlässig.',
    practicalTakeaway:
      'Nicht in Panik verfallen wegen des ausgeschalteten Geräts – entscheidend sind Flugmodus/Bitte-nicht-stören, Graustufen (−20 bis −38 Min./Tag) und feste App-Grenzen.',
    sourceLabel: 'Ward 2017 · Meta-Analyse 2024 · Holte & Ferraro 2020',
    moduleId: 'smartphone-diaet-graustufen',
  },
  {
    id: 'myth-willpower-mindset',
    topic: 'Unbegrenzte Willenskraft',
    verdict: 'korrigiert',
    claim: '„Wer einfach glaubt, Willenskraft sei unendlich, hat nie wieder Erschöpfung.“',
    reality:
      'Die bekannte Studie von Job, Dweck & Walton (2010) ließ sich in neueren präregistrierten Replikationen (2023) nicht stabil bestätigen. Schlaf, Blutzucker, Stress und Motivation beeinflussen Selbstkontrolle real.',
    practicalTakeaway:
      'Verlasse dich nicht auf Motivations-Mantras allein – baue deine Umgebung so um, dass du weniger Willenskraft verbrauchst.',
    sourceLabel: 'Francis et al. 2023 (PLOS ONE) · Duckworth et al. 2016',
    moduleId: 'willenskraft-faktencheck',
  },
  {
    id: 'myth-amcc',
    topic: 'Gehirnareal aMCC',
    verdict: 'differenziert',
    claim: '„Unangenehme Aufgaben lassen deinen aMCC physisch wie einen Muskel wachsen und machen dich unbesiegbar.“',
    reality:
      'Der anteriore mittlere zinguläre Kortex (aMCC) ist belegt als Knotenpunkt für Ausdauer und Kosten-Nutzen-Abwägung. Dass freiwilliges Unangenehmes ihn bei Gesunden kausal vergrößert, ist aber bisher überwiegend korrelativ diskutiert.',
    practicalTakeaway:
      'Kleine dosierte Herausforderungen stärken deine Selbstwirksamkeit – übertreibe aber weder Schmerz noch Erschöpfung.',
    sourceLabel: 'Touroutoglou et al. 2020 (Cortex) · Bandura 1977',
    moduleId: 'willenskraft-faktencheck',
  },
  {
    id: 'myth-kalte-dusche',
    topic: 'Kalte Duschen',
    verdict: 'differenziert',
    claim: '„Eisiges Duschen härtet dein Immunsystem ab, sodass du fast nie mehr krank wirst.“',
    reality:
      'In der großen Studie von Buijze et al. (2016, N = 3.018) meldeten sich Kaltduscher 29 % seltener krank (egal ob 30 s oder 90 s). Die Anzahl der Tage, an denen sie sich krank fühlten, war jedoch gleich hoch.',
    practicalTakeaway:
      '30 Sekunden kalt am Ende reichen völlig für den Wach-Effekt. Bei Herz-Kreislauf-Vorerkrankungen zuerst ärztlich abklären.',
    sourceLabel: 'Buijze et al. 2016 (PLOS ONE)',
    moduleId: 'morgenroutine-kalte-dusche',
  },
  {
    id: 'myth-speed-reading',
    topic: 'Speed Reading',
    verdict: 'bestaetigt',
    claim: '„Mit Speed-Reading-Tricks liest du 2.000 Wörter/Min. bei vollem Verständnis.“ (von SpoonFedStudy selbst kritisiert)',
    reality:
      'Genau hier liegt George richtig: Das Auge erfasst pro Fixation nur ein schmales Fenster. Über ~500–600 WPM verliert man spürbar Detailverständnis; echtes schnelleres Lernen gelingt über Vorwissen und Struktur.',
    practicalTakeaway:
      'Erst Struktur überfliegen („The Map“), gezielt Fragen stellen und Schlüsselstellen aktiv wiedergeben statt blindes Zeilen-Rasen.',
    sourceLabel: 'Rayner et al. 2016 (PSPI)',
    moduleId: 'aktives-lesen-speed-reading',
  },
  {
    id: 'myth-10x-lernen',
    topic: '10× schneller lernen',
    verdict: 'differenziert',
    claim: '„Lerne alles 10× schneller – in weniger als 24 Stunden zur Meisterschaft.“',
    reality:
      'Die Methoden (Active Recall, Spaced Repetition, Chunking, schnelles Feedback) sind Goldstandard. Der Faktor „10×“ und „24h“ ist jedoch YouTube-Hyperbel: 24 Stunden fokussierte Übung bringen solide Grundlagen, keine Expertenstufe.',
    practicalTakeaway:
      'Erwarte realistische Sprünge durch tägliches Abrufen und verteiltes Wiederholen statt passivem Markieren.',
    sourceLabel: 'Dunlosky et al. 2013 · Macnamara et al. 2014',
    moduleId: 'lernen-physisch-5-schritte',
  },
  {
    id: 'myth-wochenend-schlaf',
    topic: 'Schlaf nachholen',
    verdict: 'bestaetigt',
    claim: '„Am Wochenende hole ich das Schlafdefizit der Woche einfach wieder auf.“ (von SpoonFedStudy widerlegt)',
    reality:
      'Hier stimmt die Warnung: Nach 5 kurzen Nächten holt freies Ausschlafen im Schnitt nur ca. 66 Minuten auf, und das Hin- und Herspringen verschlechtert sogar Blutzuckerregulation und Rhythmus („sozialer Jetlag“).',
    practicalTakeaway:
      'Regelmäßige Schlaf- und Aufstehzeiten sind wichtiger als einzelne Rettungswochenenden.',
    sourceLabel: 'Depner et al. 2019 · Van Dongen et al. 2003',
    moduleId: 'schlafmangel-local-sleep',
  },
];
