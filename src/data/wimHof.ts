export const WIM_HOF_DEFAULT_BREATHS = 30;
export const WIM_HOF_DEFAULT_ROUNDS = 3;
export const WIM_HOF_RECOVERY_SECONDS = 15;
export const WIM_HOF_COLD_PRESETS = [15, 30, 45, 60, 90] as const;

export interface WimHofStep {
  step: number;
  title: string;
  detail: string;
}

export interface ColdProgressionWeek {
  week: string;
  duration: string;
  focus: string;
}

export const WIM_HOF_SAFETY_RULES: string[] = [
  'Immer sicher sitzen oder liegen – niemals im Stehen durchführen.',
  'NIEMALS im Wasser (Badewanne, Pool, See), beim Schwimmen oder beim Autofahren bzw. Radfahren anwenden (Ohnmacht- und Ertrinkungsgefahr durch Hyperventilation).',
  'Nicht übertreiben oder Schwindel erzwingen: Nach jedem tiefen Einatmen passiv und entspannt loslassen.',
  'Bei Herz-Kreislauf-Erkrankungen, Bluthochdruck, Epilepsie, Schwangerschaft oder Kälteunverträglichkeit vorab ärztlich abklären.',
];

export const WIM_HOF_STEPS: WimHofStep[] = [
  {
    step: 1,
    title: 'Power-Atmung (30×)',
    detail:
      'Tief durch Nase oder Mund in Bauch und Brust einatmen und danach entspannt loslassen – nicht aktiv auspressen.',
  },
  {
    step: 2,
    title: 'Retention (Atem anhalten)',
    detail:
      'Nach dem letzten Ausatmen mit entspannter, leerer Lunge anhalten, bis der natürliche Atemimpuls einsetzt.',
  },
  {
    step: 3,
    title: 'Recovery-Atemzug (15 s)',
    detail:
      'Einmal voll einatmen, 15 Sekunden ruhig halten und dann ausatmen. Damit ist eine Runde abgeschlossen.',
  },
];

export const COLD_PROGRESSION_PLAN: ColdProgressionWeek[] = [
  {
    week: 'Woche 1',
    duration: '15 s',
    focus: 'Am Ende der normalen warmen Dusche kurz auf kalt drehen und ruhig weiter ausatmen.',
  },
  {
    week: 'Woche 2',
    duration: '30 s',
    focus: 'Kaltes Wasser zuerst über Arme und Beine, dann über Rumpf und Schultern führen.',
  },
  {
    week: 'Woche 3',
    duration: '45–60 s',
    focus: 'Schultern bewusst locker lassen, langsam ausatmen und den ersten Kälteschock ruhig abfangen.',
  },
  {
    week: 'Woche 4',
    duration: '60–90 s',
    focus: 'Kontrolliert ohne Schnappatmung kalt abduschen; danach natürlich im Warmen aufwärmen.',
  },
];

export const WIM_HOF_EVIDENCE: { belegt: string[]; hype: string[] } = {
  belegt: [
    'Kox et al. (2014, PNAS): Trainierte Teilnehmende konnten über Atemtechnik und Kältereiz willentlich Adrenalin ausschütten und eine akute Endotoxin-Entzündungsreaktion dämpfen.',
    'Buijze et al. (2016, PLOS ONE, n = 3.018): Eine kalte Dusche ab 30 Sekunden am Ende der warmen Dusche senkte selbstberichtete Krankheitstage im Alltag um rund 29 %.',
  ],
  hype: [
    'Kein Allheilmittel und kein Ersatz für ärztliche Diagnostik oder medizinische Therapie.',
    'Einzelne kleine Laborstudien belegen keine „Superkräfte“, dauerhafte Immun-Immunität oder Heilversprechen.',
  ],
};
