import type { AppState } from '../types/app';
import { mergeWithDefaults, SCHEMA_VERSION } from './storage';
import { getSupabaseClient } from './supabase';

export interface SyncResult {
  ok: boolean;
  message: string;
  pulledState?: AppState;
  syncedAt?: string;
}

/**
 * Push des aktuellen App-Zustands nach Supabase (atomarer Snapshot + normalisierte Auswertungstabellen).
 */
export async function pushStateToSupabase(userId: string, state: AppState): Promise<SyncResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, message: 'Supabase ist noch nicht verbunden (Offline-Modus aktiv).' };
  }

  const nowIso = new Date().toISOString();
  const payloadState: AppState = { ...state, updatedAt: nowIso };

  const { error: snapError } = await supabase.from('user_snapshots').upsert(
    {
      user_id: userId,
      schema_version: SCHEMA_VERSION,
      payload: payloadState,
      updated_at: nowIso,
    },
    { onConflict: 'user_id' }
  );

  if (snapError) {
    return { ok: false, message: `Sync-Fehler beim Speichern: ${snapError.message}` };
  }

  // Profil-Stammdaten aktualisieren (nicht blockierend falls Trigger noch läuft)
  await supabase.from('profiles').upsert(
    {
      id: userId,
      display_name: state.settings.displayName,
      chronotype: state.settings.chronotype,
      birth_year: state.settings.birthYear,
      theme: state.settings.theme,
      updated_at: nowIso,
    },
    { onConflict: 'id' }
  );

  // Superziel spiegeln
  await supabase.from('supergoals').upsert(
    {
      id: 'active-supergoal',
      user_id: userId,
      title: state.supergoal.title,
      milestone_7d: state.supergoal.milestone7d,
      deadline_date: state.supergoal.deadlineDate,
      completed: state.supergoal.completed,
      updated_at: state.supergoal.updatedAt || nowIso,
    },
    { onConflict: 'user_id,id' }
  );

  // Wissensfortschritt spiegeln
  const progressRows = Object.entries(state.progress).map(([moduleId, p]) => ({
    user_id: userId,
    module_id: moduleId,
    is_read: p.read,
    is_bookmarked: p.bookmarked,
    note: p.note,
    updated_at: p.updatedAt || nowIso,
  }));
  if (progressRows.length > 0) {
    await supabase.from('knowledge_progress').upsert(progressRows, {
      onConflict: 'user_id,module_id',
    });
  }

  return { ok: true, message: 'Erfolgreich mit Supabase synchronisiert.', syncedAt: nowIso };
}

/**
 * Bidirektionaler LWW-Sync: Holt Cloud-Snapshot und vergleicht updatedAt.
 */
export async function syncWithSupabase(userId: string, localState: AppState): Promise<SyncResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, message: 'Supabase ist noch nicht verbunden (Offline-Modus aktiv).' };
  }

  const { data, error } = await supabase
    .from('user_snapshots')
    .select('payload, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    return { ok: false, message: `Sync-Fehler beim Laden: ${error.message}` };
  }

  if (!data || !data.payload) {
    return pushStateToSupabase(userId, localState);
  }

  const remoteUpdated = new Date(data.updated_at).getTime();
  const localUpdated = new Date(localState.updatedAt).getTime();

  if (remoteUpdated > localUpdated) {
    const merged = mergeWithDefaults(data.payload as Partial<AppState>);
    merged.updatedAt = data.updated_at;
    return {
      ok: true,
      message: 'Neueren Stand aus der Cloud geladen.',
      pulledState: merged,
      syncedAt: data.updated_at,
    };
  }

  return pushStateToSupabase(userId, localState);
}
