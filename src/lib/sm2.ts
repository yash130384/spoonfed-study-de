import type { Flashcard } from '../types/app';

/**
 * Standard-Datum als lokales YYYY-MM-DD
 */
export function formatDateIso(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(baseDate: string, days: number): string {
  const [y, m, d] = baseDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return formatDateIso(dt);
}

/**
 * Echter SM-2 Spaced-Repetition-Algorithmus.
 * quality: 0..5 (UI nutzt typischerweise 1=Nochmal, 3=Schwer, 4=Gut, 5=Leicht)
 */
export function reviewCard(
  card: Flashcard,
  quality: number,
  today: string = formatDateIso()
): Flashcard {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  let { interval, easeFactor, repetitions } = card;

  if (q < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.max(1, Math.round(interval * easeFactor));
    }
    repetitions += 1;
  }

  const nextEase = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  easeFactor = Math.max(1.3, Number(nextEase.toFixed(2)));

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    dueDate: addDaysIso(today, interval),
  };
}

export function isCardDue(card: Flashcard, today: string = formatDateIso()): boolean {
  return card.dueDate <= today;
}

export function getNextIntervalLabel(card: Flashcard, quality: number): string {
  const preview = reviewCard(card, quality);
  if (quality < 3) return 'Morgen';
  if (preview.interval === 1) return '1 Tag';
  if (preview.interval < 30) return `${preview.interval} Tage`;
  const months = Math.round((preview.interval / 30) * 10) / 10;
  return `${months.toString().replace('.', ',')} Mon.`;
}
