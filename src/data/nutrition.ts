export const NUTRITION_WATER_TARGET_GLASSES = 8;
export const NUTRITION_WATER_MAX_GLASSES = 10;
export const NUTRITION_GLASS_LITERS = 0.25;

export interface NutritionGuideline {
  id: string;
  title: string;
  summary: string;
  evidenceNote: string;
}

export interface QuickMealBlock {
  id: string;
  title: string;
  components: string;
  tip: string;
}

export const NUTRITION_GUIDELINES: NutritionGuideline[] = [
  {
    id: 'energy-balance',
    title: 'Energiebilanz als Fundament',
    summary:
      'Gewichtsverlauf folgt langfristig der Energiebilanz aus Zufuhr und Verbrauch. Ein moderates Defizit von 300–500 kcal pro Tag ist im Alltag meist deutlich nachhaltiger als harte Crash-Diäten.',
    evidenceNote: 'Hall et al. (2011)',
  },
  {
    id: 'protein-anchor',
    title: 'Protein-Anker (1,6–2,2 g/kg Zielgewicht)',
    summary:
      'Jede Hauptmahlzeit bekommt zuerst eine klare Proteinquelle. Das erhöht die Sättigung und schützt beim Training oder im Kaloriendefizit die Muskelmasse.',
    evidenceNote: 'Morton et al. (2018)',
  },
  {
    id: 'eighty-twenty',
    title: '80/20-Vollwert-Prinzip',
    summary:
      'Rund 80 % unverarbeitete, nährstoffreiche Lebensmittel als Basis, 20 % bewusster Spielraum für Genuss und soziale Anlässe – ohne Verbotsstress.',
    evidenceNote: 'Verhaltensnachhaltigkeit',
  },
  {
    id: 'fiber-volume',
    title: 'Ballaststoffe & Essensvolumen',
    summary:
      'Gemüse, Obst, Hülsenfrüchte und Vollkorn liefern viel Volumen und Mikronährstoffe bei moderater Energiedichte – so bleibt man länger satt.',
    evidenceNote: 'Sättigungssteuerung',
  },
  {
    id: 'hydration-anchor',
    title: 'Hydration (ca. 8 Gläser / 2 Liter)',
    summary:
      'Acht Gläser à 250 ml (ca. 2 Liter Wasser oder ungesüßter Tee) sind ein simpler Tagesanker gegen leichte Dehydration, Müdigkeit und Verwechslung von Durst mit Hunger.',
    evidenceNote: 'Praxis-Anker',
  },
  {
    id: 'caffeine-cutoff',
    title: 'Koffein-Cutoff (8–10 h vor dem Schlaf)',
    summary:
      'Koffein hat eine Halbwertszeit von mehreren Stunden und verringert Tiefschlafphasen selbst dann, wenn man abends noch problemlos einschläft.',
    evidenceNote: 'Drake et al. (2013)',
  },
];

export const QUICK_MEAL_BLOCKS: QuickMealBlock[] = [
  {
    id: 'skyr-bowl',
    title: 'Skyr- oder Quark-Bowl',
    components: 'Skyr/Magerquark + Beeren + Haferflocken + 1 TL Leinsamen',
    tip: 'In 2 Minuten fertig; ideal als proteinreiches Frühstück oder Snack.',
  },
  {
    id: 'eggs-wholegrain',
    title: 'Eier-Vollkorn-Teller',
    components: '2–3 Eier (Rührei/gekocht) + Vollkornbrot + Tomaten & Spinat',
    tip: 'Schnelle Kombination aus Protein, Ballaststoffen und Mikronährstoffen.',
  },
  {
    id: 'lentil-feta',
    title: 'Linsen-Feta-Salat',
    components: 'Gekochte Linsen + Feta + Rucola, Gurke & Zitronen-Olivenöl-Dressing',
    tip: 'Funktioniert auch kalt zum Mitnehmen ohne Aufwärmen.',
  },
  {
    id: 'sheet-pan',
    title: 'Ofengemüse mit Protein',
    components: 'Hähnchenbrust oder Tofu + Brokkoli/Paprika vom Blech + Reis oder Kartoffeln',
    tip: 'Gleich für zwei Portionen vorbereiten – spart am nächsten Tag Zeit.',
  },
  {
    id: 'fish-wrap',
    title: 'Lachs- oder Thunfisch-Wrap',
    components: 'Lachs/Thunfisch + Edamame & knackige Rohkost + Vollkornwrap',
    tip: 'Liefert zusätzlich Omega-3-Fettsäuren und bleibt leicht verdaulich.',
  },
];
