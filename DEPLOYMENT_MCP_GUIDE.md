# Lokale MCP-Deployment-Anleitung (Supabase · Vercel · Cloudflare)

Diese App ist vollständig gebaut, faktengeprüft und getestet. In deiner **lokalen Antigravity-Session** (mit aktiven MCP-Servern für Supabase, Vercel und Cloudflare) kannst du sie in wenigen Minuten live unter **`https://study.dragonhouse.space`** ausrollen.

> **Wichtiger Sicherheitshinweis für `dragonhouse.space`:**
> Auf der Hauptdomain `https://dragonhouse.space` läuft aktuell bereits dein **LCARS Access Authorization Terminal**. Lege daher unbedingt eine **Subdomain** an (empfohlen: **`study.dragonhouse.space`**) und überschreibe **nicht** die Root-Domain (`@` / `dragonhouse.space`)!

---

## Schritt 1: Supabase einrichten (Supabase MCP)

1. **Neues Projekt anlegen** (oder bestehendes wählen):
   - Name: `lernkompass-spoonfed`
   - Region: `eu-central-1` (Frankfurt, DSGVO-nah & schnell in Deutschland)
2. **Migration ausführen**:
   - Den gesamten Inhalt von [`supabase/migrations/20261219_001_initial_schema.sql`](./supabase/migrations/20261219_001_initial_schema.sql) per Supabase MCP (`execute_sql` / `apply_migration`) ausführen.
   - Das Skript ist **idempotent** und richtet ein:
     - `public.profiles`
     - `public.user_snapshots` (atomarer Offline-First-Sync)
     - `public.supergoals`, `public.study_sessions`, `public.habit_logs`, `public.knowledge_progress`
     - Trigger (`set_updated_at`, `handle_new_user`)
     - **Row Level Security (RLS)** + strikte `auth.uid()`-Policies auf **jeder** Tabelle.
3. **Auth-URLs konfigurieren**:
   - Site URL: `https://study.dragonhouse.space`
   - Redirect URLs ergänzen: `https://study.dragonhouse.space/**` und `http://localhost:5173/**`
4. **Zugangsdaten auslesen**:
   - `SUPABASE_URL` (z. B. `https://xxxx.supabase.co`)
   - `SUPABASE_ANON_KEY` (öffentlicher Anon-/Publishable-Key — **niemals** den `service_role`-Key im Frontend verwenden!)

---

## Schritt 2: Vercel verbinden & deployen (Vercel MCP)

1. **GitHub-Repository importieren**: `yash130384/spoonfed-study-de` (Branch: `main`)
2. **Build-Einstellungen** (werden auch automatisch aus `vercel.json` übernommen):
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. **Environment Variables setzen** (Production & Preview):
   - `VITE_SUPABASE_URL` = `<deine Supabase URL>`
   - `VITE_SUPABASE_ANON_KEY` = `<dein Supabase Anon Key>`
   - `VITE_APP_URL` = `https://study.dragonhouse.space`
4. **Production Deployment starten** und sicherstellen, dass `manifest.webmanifest` und `sw.js` ohne 404 ausgeliefert werden.
5. **Custom Domain hinzufügen**:
   - `study.dragonhouse.space` im Vercel-Projekt hinterlegen (Vercel zeigt dir ggf. das genaue CNAME-Ziel, üblicherweise `cname.vercel-dns.com`).

---

## Schritt 3: Subdomain in Cloudflare setzen (Cloudflare MCP)

1. In der DNS-Zone **`dragonhouse.space`** einen neuen Record anlegen:
   - **Type:** `CNAME`
   - **Name:** `study`
   - **Target:** `cname.vercel-dns.com` (oder das exakte Ziel aus Schritt 2.5)
   - **Proxy status:** zunächst **`DNS only` (graue Wolke)**, bis Vercel das TLS-Zertifikat erfolgreich ausgestellt hat (optional danach auf `Proxied` umstellen mit SSL-Modus `Full (strict)`).
2. **Prüfen:** Den bestehenden Apex-Record für `dragonhouse.space` (LCARS-Terminal) unverändert lassen!

---

## Schritt 4: Endabnahme nach Live-Schaltung

1. Öffne **`https://study.dragonhouse.space`** auf deinem Smartphone.
2. Prüfe:
   - `https://study.dragonhouse.space/manifest.webmanifest` liefert HTTP 200 & `application/manifest+json`.
   - `https://study.dragonhouse.space/sw.js` liefert HTTP 200 & `Cache-Control: no-cache`.
   - Unter **Profil → Cloud-Sync (Supabase)** erscheint nun das Login-/Registrierungsformular (Status „Bereit“ statt „Lokal“).
   - Teste Registrierung → Aufgabe anlegen → Seite auf zweitem Gerät öffnen → Sync prüfen.
   - Installiere die App ohne Play Store:
     - **Android (Chrome/Edge):** Menü `⋮` → *„App installieren“*
     - **iPhone/iPad (Safari):** *Teilen* → *„Zum Home-Bildschirm“*

---

## Prompt-Vorlage für deine lokale Antigravity-Session

```text
Verbinde das GitHub-Repository yash130384/spoonfed-study-de mit meinen lokalen MCPs gemäß DEPLOYMENT_MCP_GUIDE.md:
1. Supabase MCP: Projekt "lernkompass-spoonfed" (eu-central-1) anlegen/nutzen und supabase/migrations/20261219_001_initial_schema.sql ausführen.
2. Vercel MCP: Repo importieren, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY und VITE_APP_URL setzen, deployen und Domain study.dragonhouse.space hinzufügen.
3. Cloudflare MCP: CNAME "study" -> cname.vercel-dns.com (DNS only) anlegen, ohne den Apex dragonhouse.space (LCARS-Terminal) anzufassen.
4. Anschließend die Live-URL, manifest.webmanifest, sw.js und Supabase-Auth kurz prüfen.
```

## E-Mail-Bestätigung abschalten (Supabase)

Lokal ist sie in `supabase/config.toml` bereits aus (`[auth.email] enable_confirmations = false`).
Für das **gehostete** Supabase-Projekt muss die Einstellung zusätzlich im Dashboard gesetzt werden
(Authentication → Providers → Email → „Confirm email“ **aus**) bzw. per Supabase-MCP / Management-API
(`mailer_autoconfirm: true`). Bereits angelegte, unbestätigte Nutzer können im Dashboard unter
Authentication → Users manuell bestätigt werden.
