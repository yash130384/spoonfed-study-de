import { describe, expect, it } from 'vitest';
import { addDaysIso, getNextIntervalLabel, isCardDue, reviewCard } from '../lib/sm2';
import type { Flashcard } from '../types/app';

const baseCard: Flashcard = {
  id: 'test-1',
  front: 'Frage',
  back: 'Antwort',
  deck: 'Test',
  interval: 0,
  easeFactor: 2.5,
  repetitions: 0,
  dueDate: '2026-12-19',
};

describe('SM-2 Spaced Repetition', () => {
  it('setzt erste erfolgreiche Wiederholung auf 1 Tag und zweite auf 6 Tage', () => {
    const r1 = reviewCard(baseCard, 4, '2026-12-19');
    expect(r1.interval).toBe(1);
    expect(r1.repetitions).toBe(1);
    expect(r1.dueDate).toBe('2026-12-20');

    const r2 = reviewCard(r1, 4, '2026-12-20');
    expect(r2.interval).toBe(6);
    expect(r2.repetitions).toBe(2);
    expect(r2.dueDate).toBe('2026-12-26');
  });

  it('multipliziert ab der 3. Wiederholung mit dem Ease Factor', () => {
    const r1 = reviewCard(baseCard, 4, '2026-12-19');
    const r2 = reviewCard(r1, 4, '2026-12-20');
    const r3 = reviewCard(r2, 4, '2026-12-26');
    expect(r3.interval).toBe(Math.round(6 * r2.easeFactor));
    expect(r3.repetitions).toBe(3);
  });

  it('resettet Wiederholungen und Intervall bei Fehlversuch (quality < 3)', () => {
    const r1 = reviewCard(baseCard, 5, '2026-12-19');
    const r2 = reviewCard(r1, 5, '2026-12-20');
    const fail = reviewCard(r2, 1, '2026-12-26');
    expect(fail.repetitions).toBe(0);
    expect(fail.interval).toBe(1);
    expect(fail.dueDate).toBe('2026-12-27');
  });

  it('unterschreitet niemals den minimalen Ease Factor von 1.3', () => {
    let card = { ...baseCard };
    for (let i = 0; i < 15; i += 1) {
      card = reviewCard(card, 0, '2026-12-19');
    }
    expect(card.easeFactor).toBeGreaterThanOrEqual(1.3);
  });

  it('erkennt fällige Karten und addiert Tage korrekt', () => {
    expect(addDaysIso('2026-12-30', 3)).toBe('2027-01-02');
    expect(isCardDue(baseCard, '2026-12-19')).toBe(true);
    expect(isCardDue({ ...baseCard, dueDate: '2026-12-25' }, '2026-12-19')).toBe(false);
    expect(getNextIntervalLabel(baseCard, 1)).toBe('Morgen');
    expect(getNextIntervalLabel(baseCard, 4)).toBe('1 Tag');
  });
});
