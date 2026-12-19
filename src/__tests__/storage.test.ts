import { describe, expect, it } from 'vitest';
import {
  createDefaultState,
  exportStateJson,
  loadState,
  parseImportedState,
  saveState,
  STORAGE_KEY,
} from '../lib/storage';

describe('Lokaler Speicher & JSON-Backup', () => {
  it('speichert und lädt den App-Zustand zuverlässig', () => {
    const state = createDefaultState();
    state.settings.displayName = 'Alex';
    state.paperclips = 7;
    saveState(state);

    const loaded = loadState();
    expect(loaded.settings.displayName).toBe('Alex');
    expect(loaded.paperclips).toBe(7);
  });

  it('fällt bei beschädigtem localStorage sauber auf Standardwerte zurück', () => {
    window.localStorage.setItem(STORAGE_KEY, '{kaputtes-json');
    const loaded = loadState();
    expect(loaded.cards.length).toBeGreaterThanOrEqual(16);
    expect(loaded.settings.theme).toBe('system');
  });

  it('validiert JSON-Export und Import und weist Fremd-Dateien ab', () => {
    const state = createDefaultState();
    state.settings.chronotype = 'spaet';
    const json = exportStateJson(state);

    const okRes = parseImportedState(json);
    expect(okRes.ok).toBe(true);
    if (okRes.ok) {
      expect(okRes.state.settings.chronotype).toBe('spaet');
    }

    const badJson = parseImportedState('kein json');
    expect(badJson.ok).toBe(false);

    const wrongObj = parseImportedState('{"foo": 123}');
    expect(wrongObj.ok).toBe(false);
  });
});
