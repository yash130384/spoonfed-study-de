import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  RefreshCw,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { exportStateJson, parseImportedState } from '../lib/storage';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { AppState, Chronotype, ThemePreference } from '../types/app';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface ProfileViewProps {
  state: AppState;
  isStandalone: boolean;
  installPrompt: BeforeInstallPromptEvent | null;
  onTriggerInstall: () => void;
  userEmail: string | null;
  syncStatus: string;
  lastSyncedAt: string | null;
  syncing: boolean;
  onSyncNow: () => void;
  onUpdateSettings: (patch: Partial<AppState['settings']>) => void;
  onImportState: (next: AppState) => void;
  onResetAll: () => void;
}

export function ProfileView({
  state,
  isStandalone,
  installPrompt,
  onTriggerInstall,
  userEmail,
  syncStatus,
  lastSyncedAt,
  syncing,
  onSyncNow,
  onUpdateSettings,
  onImportState,
  onResetAll,
}: ProfileViewProps) {
  const [installOs, setInstallOs] = useState<'android' | 'ios'>('android');
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'magic'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMsg, setAuthMsg] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [localGuestActive, setLocalGuestActive] = useState(false);
  const [backupMsg, setBackupMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const formatAuthError = (msg: string): string => {
    const lower = msg.toLowerCase();
    if (lower.includes('invalid login credentials')) {
      return 'E-Mail oder Passwort stimmt nicht.';
    }
    if (lower.includes('email not confirmed')) {
      return 'E-Mail noch nicht bestätigt. Prüfe dein Postfach oder nutze „Direkt anmelden“.';
    }
    if (lower.includes('user already registered')) {
      return 'Diese E-Mail ist bereits registriert. Bitte melde dich an.';
    }
    if (lower.includes('rate limit') || lower.includes('too many requests')) {
      return 'Zu viele E-Mail-Anfragen. Nutze stattdessen „Direkt anmelden“.';
    }
    if (lower.includes('anonymous sign-ins are disabled')) {
      return 'Anonymer Cloud-Login ist deaktiviert – du bist stattdessen lokal angemeldet!';
    }
    return msg;
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setAuthBusy(true);
    setAuthMsg('');
    setNeedsConfirmation(false);
    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        setAuthMsg(error ? formatAuthError(error.message) : 'Erfolgreich angemeldet!');
      } else if (authMode === 'magic') {
        const { error } = await supabase.auth.signInWithOtp({ email });
        setAuthMsg(
          error
            ? formatAuthError(error.message)
            : 'Magic Link gesendet! Prüfe dein E-Mail-Postfach (auch Spam).'
        );
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setAuthMsg(formatAuthError(error.message));
        } else if (data.session) {
          setAuthMsg('Konto erstellt & direkt angemeldet!');
        } else {
          setNeedsConfirmation(true);
          setAuthMsg('Konto angelegt! Bitte bestätige deine E-Mail (auch Spam prüfen).');
        }
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleResendConfirmation = async () => {
    const supabase = getSupabaseClient();
    if (!supabase || !email) return;
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.resend({ type: 'signup', email });
      setAuthMsg(
        error
          ? formatAuthError(error.message)
          : 'Bestätigungs-E-Mail wurde erneut gesendet.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleDirectLogin = async () => {
    setAuthBusy(true);
    setAuthMsg('');
    setNeedsConfirmation(false);
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { error } = await supabase.auth.signInAnonymously();
        if (!error) {
          setAuthMsg('Direkt als Gast in der Cloud angemeldet!');
          return;
        }
      }
      if (!state.settings.displayName.trim()) {
        onUpdateSettings({ displayName: 'Lern-Gast' });
      }
      setLocalGuestActive(true);
      setAuthMsg('Direkt lokal angemeldet! Alle Funktionen sind sofort verfügbar.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setAuthMsg('Abgemeldet – Daten bleiben lokal erhalten.');
  };

  const handleExport = () => {
    const json = exportStateJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lernkompass-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg('Backup als JSON-Datei heruntergeladen.');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = parseImportedState(text);
    if (res.ok) {
      onImportState(res.state);
      setBackupMsg('Backup erfolgreich wiederhergestellt!');
    } else {
      setBackupMsg(res.error);
    }
    e.target.value = '';
  };

  return (
    <>
      <header className="page-heading">
        <span className="page-eyebrow">App & Einstellungen</span>
        <h1 className="page-title">Profil & Installation</h1>
        <p className="page-lead">
          Installiere Lernkompass ohne Play Store direkt auf deinem Handy, sichere deine Daten oder
          verbinde deinen Supabase-Sync.
        </p>
      </header>

      {/* PWA Installation ohne Play Store */}
      <section className="card">
        <div className="row-between">
          <div className="row-wrap" style={{ gap: 8 }}>
            <Smartphone size={20} color="var(--accent-primary)" />
            <h2 className="section-title">Ohne Play Store installieren</h2>
          </div>
          {isStandalone && (
            <span className="verdict-badge verdict-bestaetigt">
              <CheckCircle2 size={12} /> Installiert
            </span>
          )}
        </div>

        {isStandalone ? (
          <p className="muted">
            Stark! Du nutzt Lernkompass bereits als installierte Vollbild-App inkl. Offline-Cache.
          </p>
        ) : (
          <>
            {installPrompt && (
              <button type="button" className="btn btn-primary btn-full" onClick={onTriggerInstall}>
                <Download size={17} /> Jetzt auf dem Homescreen installieren
              </button>
            )}

            <div className="segmented cols-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={installOs === 'android'}
                className={installOs === 'android' ? 'active' : ''}
                onClick={() => setInstallOs('android')}
              >
                Android (Chrome / Edge)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={installOs === 'ios'}
                className={installOs === 'ios' ? 'active' : ''}
                onClick={() => setInstallOs('ios')}
              >
                iPhone / iPad (Safari)
              </button>
            </div>

            {installOs === 'android' ? (
              <div className="step-list">
                <div className="step-item">
                  <span className="step-num">1</span>
                  <p style={{ fontSize: '0.88rem' }}>
                    Öffne die App-URL (z. B. <strong>study.dragonhouse.space</strong>) in Chrome oder Edge.
                  </p>
                </div>
                <div className="step-item">
                  <span className="step-num">2</span>
                  <p style={{ fontSize: '0.88rem' }}>
                    Tippe oben rechts auf das <strong>Drei-Punkte-Menü (⋮)</strong>.
                  </p>
                </div>
                <div className="step-item">
                  <span className="step-num">3</span>
                  <p style={{ fontSize: '0.88rem' }}>
                    Wähle <strong>„App installieren“</strong> oder <strong>„Zum Startbildschirm hinzufügen“</strong> –
                    fertig, komplett ohne Play Store!
                  </p>
                </div>
              </div>
            ) : (
              <div className="step-list">
                <div className="step-item">
                  <span className="step-num">1</span>
                  <p style={{ fontSize: '0.88rem' }}>
                    Öffne die App-URL in <strong>Safari</strong> auf deinem iPhone oder iPad.
                  </p>
                </div>
                <div className="step-item">
                  <span className="step-num">2</span>
                  <p style={{ fontSize: '0.88rem' }}>
                    Tippe unten auf das <strong>Teilen-Symbol</strong> (Quadrat mit Pfeil nach oben).
                  </p>
                </div>
                <div className="step-item">
                  <span className="step-num">3</span>
                  <p style={{ fontSize: '0.88rem' }}>
                    Scrolle zu <strong>„Zum Home-Bildschirm“</strong> und bestätige mit <strong>„Hinzufügen“</strong>.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* Supabase Cloud-Sync */}
      <section className="card">
        <div className="row-between">
          <div className="row-wrap" style={{ gap: 8 }}>
            {isSupabaseConfigured && userEmail ? (
              <Cloud size={20} color="var(--accent-primary)" />
            ) : (
              <CloudOff size={20} color="var(--text-muted)" />
            )}
            <h2 className="section-title">Cloud-Sync (Supabase)</h2>
          </div>
          <span className="tag-mini mono">
            {!isSupabaseConfigured ? 'Lokal' : userEmail ? 'Verbunden' : 'Bereit'}
          </span>
        </div>

        {!isSupabaseConfigured ? (
          <div className="detail-box fact-box">
            <p style={{ fontSize: '0.86rem' }}>
              <strong>Offline-First aktiv:</strong> Alle Fortschritte, Karten, Gewohnheiten und
              Notizen werden direkt und sicher auf diesem Gerät gespeichert. Sobald das
              Cloud-Backend angebunden ist, erscheint hier automatisch die Anmeldung für den
              geräteübergreifenden Sync.
            </p>
            <p className="small-note">
              Einrichtungshinweis: siehe <code>DEPLOYMENT_MCP_GUIDE.md</code> im Repository.
            </p>
          </div>
        ) : userEmail ? (
          <>
            <p className="muted">
              Angemeldet als <strong>{userEmail}</strong>
              {lastSyncedAt
                ? ` · Zuletzt synchronisiert: ${new Date(lastSyncedAt).toLocaleString('de-DE')}`
                : ''}
            </p>
            {syncStatus && <p className="small-note">{syncStatus}</p>}
            <div className="form-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onSyncNow}
                disabled={syncing}
              >
                <RefreshCw size={15} /> {syncing ? 'Läuft…' : 'Jetzt syncen'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleSignOut}>
                Abmelden
              </button>
            </div>
          </>
        ) : localGuestActive ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <p className="muted">
              Direkt angemeldet als <strong>{state.settings.displayName || 'Lern-Gast'}</strong>{' '}
              (Lokal). Alle Funktionen sind sofort nutzbar.
            </p>
            {authMsg && <p className="small-note">{authMsg}</p>}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setLocalGuestActive(false);
                setAuthMsg('');
              }}
            >
              Mit E-Mail / Cloud-Konto anmelden
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={handleDirectLogin}
              disabled={authBusy}
            >
              ⚡ Direkt anmelden (ohne E-Mail)
            </button>

            <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="segmented cols-3">
                <button
                  type="button"
                  className={authMode === 'login' ? 'active' : ''}
                  onClick={() => {
                    setAuthMode('login');
                    setNeedsConfirmation(false);
                  }}
                >
                  Anmelden
                </button>
                <button
                  type="button"
                  className={authMode === 'signup' ? 'active' : ''}
                  onClick={() => {
                    setAuthMode('signup');
                    setNeedsConfirmation(false);
                  }}
                >
                  Registrieren
                </button>
                <button
                  type="button"
                  className={authMode === 'magic' ? 'active' : ''}
                  onClick={() => {
                    setAuthMode('magic');
                    setNeedsConfirmation(false);
                  }}
                >
                  Magic Link
                </button>
              </div>
              <div className="field">
                <label htmlFor="auth-email">E-Mail</label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {authMode !== 'magic' && (
                <div className="field">
                  <label htmlFor="auth-pass">Passwort</label>
                  <input
                    id="auth-pass"
                    type="password"
                    required
                    minLength={6}
                    className="input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              )}
              <button type="submit" className="btn btn-primary btn-full" disabled={authBusy}>
                {authBusy
                  ? 'Bitte warten…'
                  : authMode === 'login'
                    ? 'Anmelden & syncen'
                    : authMode === 'magic'
                      ? 'Magic Link senden'
                      : 'Registrieren'}
              </button>
              {needsConfirmation && (
                <button
                  type="button"
                  className="btn btn-secondary btn-full"
                  onClick={handleResendConfirmation}
                  disabled={authBusy}
                >
                  Bestätigungs-E-Mail erneut senden
                </button>
              )}
              {authMsg && <p className="small-note">{authMsg}</p>}
            </form>
          </div>
        )}
      </section>

      {/* Persönliche Einstellungen */}
      <section className="card">
        <h2 className="section-title">Einstellungen</h2>

        <div className="field">
          <label htmlFor="set-name">Anzeigename (optional)</label>
          <input
            id="set-name"
            className="input"
            placeholder="z. B. Alex"
            value={state.settings.displayName}
            onChange={(e) => onUpdateSettings({ displayName: e.target.value })}
          />
        </div>

        <div className="field">
          <label>Design-Modus</label>
          <div className="segmented cols-3">
            {(
              [
                { id: 'system', label: 'Automatisch' },
                { id: 'light', label: 'Papier Hell' },
                { id: 'dark', label: 'Nacht' },
              ] as { id: ThemePreference; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                className={state.settings.theme === t.id ? 'active' : ''}
                onClick={() => onUpdateSettings({ theme: t.id })}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="set-chrono">Chronotyp (steuert Energie-Kurve)</label>
          <select
            id="set-chrono"
            className="select"
            value={state.settings.chronotype}
            onChange={(e) => onUpdateSettings({ chronotype: e.target.value as Chronotype })}
          >
            <option value="frueh">Frühtyp (Lerche – Peak morgens)</option>
            <option value="normal">Normaltyp (Peak vormittags & 16 Uhr)</option>
            <option value="spaet">Spättyp (Eule – Peak später Nachmittag/Abend)</option>
          </select>
        </div>
      </section>

      {/* Datensouveränität */}
      <section className="card">
        <h2 className="section-title">Datensicherung</h2>
        <div className="form-row">
          <button type="button" className="btn btn-secondary" onClick={handleExport}>
            <Download size={15} /> JSON-Export
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => fileRef.current?.click()}
          >
            <Upload size={15} /> JSON-Import
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="sr-only"
            onChange={handleFileChange}
          />
        </div>
        {backupMsg && <p className="small-note">{backupMsg}</p>}

        {!confirmReset ? (
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => setConfirmReset(true)}
          >
            <Trash2 size={14} /> Lokale Daten zurücksetzen
          </button>
        ) : (
          <div className="detail-box fact-box">
            <p className="small-note">
              Wirklich alle lokalen Aufgaben, Karten, Gewohnheiten und Notizen auf Standardwerte zurücksetzen?
            </p>
            <div className="form-row">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setConfirmReset(false)}
              >
                Abbrechen
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  setBackupMsg('Alle Daten wurden lokal zurückgesetzt.');
                }}
              >
                Ja, zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
