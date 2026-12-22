import { describe, expect, it } from 'vitest';
import { CITATIONS, CITATION_MAP } from '../data/citations';
import { MYTH_COMPARISONS } from '../data/factChecks';
import {
  CATEGORIES,
  CATEGORY_MAP,
  getVerdictCounts,
  KNOWLEDGE_MODULES,
  MODULE_MAP,
  PILLARS,
} from '../data/knowledge';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { createStarterFlashcards } from '../data/starterCards';

describe('Wissensdatenbank & Faktenprüfung Integrität', () => {
  it('enthält 3 Säulen, 8 Kategorien und genau 33 eindeutige Wissensmodule', () => {
    expect(PILLARS).toHaveLength(3);
    expect(CATEGORIES).toHaveLength(8);
    expect(KNOWLEDGE_MODULES).toHaveLength(33);
    const ids = new Set(KNOWLEDGE_MODULES.map((m) => m.id));
    expect(ids.size).toBe(KNOWLEDGE_MODULES.length);
  });

  it('deckt alle 4 Faktencheck-Urteile inkl. korrigierter Mythen ab', () => {
    const counts = getVerdictCounts();
    expect(counts.bestaetigt).toBeGreaterThan(0);
    expect(counts.differenziert).toBeGreaterThan(0);
    expect(counts.praxismodell).toBeGreaterThan(0);
    expect(counts.korrigiert).toBeGreaterThan(0);
    expect(
      counts.bestaetigt + counts.differenziert + counts.praxismodell + counts.korrigiert
    ).toBe(33);
  });

  it('verknüpft jedes Modul mit valider Säule, Kategorie, optionalen YouTube-IDs, Primärquellen und deutschen Texten', () => {
    const validVerdicts = new Set(['bestaetigt', 'differenziert', 'praxismodell', 'korrigiert']);
    const validPillars = new Set(['koerper', 'gesundheit', 'mental']);
    for (const mod of KNOWLEDGE_MODULES) {
      expect(validPillars.has(mod.pillar), `Ungültige Säule in ${mod.id}`).toBe(true);
      expect(CATEGORY_MAP[mod.categoryId], `Ungültige Kategorie in ${mod.id}`).toBeDefined();
      expect(validVerdicts.has(mod.verdict)).toBe(true);
      expect(mod.title.trim().length).toBeGreaterThan(5);
      expect(mod.videoSummary.trim().length).toBeGreaterThan(40);
      expect(mod.factCheckSummary.trim().length).toBeGreaterThan(20);
      expect(mod.factCheckPoints.length).toBeGreaterThanOrEqual(2);
      expect(mod.actionSteps.length).toBeGreaterThanOrEqual(3);
      expect(mod.sourceVideos.length).toBeGreaterThanOrEqual(0);
      for (const vid of mod.sourceVideos) {
        expect(vid.videoId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      }
      expect(mod.citationIds.length).toBeGreaterThanOrEqual(1);
      for (const cid of mod.citationIds) {
        expect(CITATION_MAP[cid], `Fehlende Quelle ${cid} in ${mod.id}`).toBeDefined();
      }
    }
  });

  it('enthält eindeutige Primärquellen und valide Mythen-Vergleiche', () => {
    const citIds = new Set(CITATIONS.map((c) => c.id));
    expect(citIds.size).toBe(CITATIONS.length);
    expect(MYTH_COMPARISONS).toHaveLength(12);
    for (const myth of MYTH_COMPARISONS) {
      expect(MODULE_MAP[myth.moduleId], `Fehlendes Modul ${myth.moduleId}`).toBeDefined();
      expect(myth.claim.length).toBeGreaterThan(10);
      expect(myth.reality.length).toBeGreaterThan(20);
    }
  });

  it('enthält 14 valide Quizfragen und 16 Starter-Karten', () => {
    expect(QUIZ_QUESTIONS).toHaveLength(14);
    for (const q of QUIZ_QUESTIONS) {
      expect(q.options.length).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(15);
      expect(MODULE_MAP[q.moduleId]).toBeDefined();
    }
    const starter = createStarterFlashcards();
    expect(starter).toHaveLength(16);
    expect(new Set(starter.map((c) => c.id)).size).toBe(16);
  });
});
