# Lernkompass – SpoonFedStudy · Wissenschaftlich geprüft

Eine 100 % deutschsprachige, offline-fähige **Mobile-First Progressive Web App (PWA)**, die das Kernwissen des YouTube-Kanals **[@spoonfedstudy](https://www.youtube.com/@spoonfedstudy)** (George Guo) bündelt, gegen Peer-Review-Primärquellen faktenprüft und als sofort nutzbare Alltags-Werkzeuge bereitstellt – **ohne Play Store oder App Store direkt auf Android & iOS installierbar**.

## Enthaltene Funktionen (5 Tabs)

1. **Heute**:
   - Individueller Tages-Energiezyklus (Chronotyp: Frühtyp / Normaltyp / Spättyp)
   - **90-Tage-Superziel** & **7-Tage-Silent-Boss-Abgabe**
   - **Impact-Energy-Matrix** mit VIP-Aufgabe #1 und Energie-Empfehlung
   - **Tages-Check-in**: Morgen-Domino, 4 Säulen der Erholung (Sonnentag & Fritz 2007), **5-Min-Brain-Dump** (Scullin et al. 2018) & Thought Sandwich
   - **Notfall-Kit** (Header-Button): 4 anpassbare Schritte + 60-Sek-Atemreset
2. **Wissen** (8 Säulen · **29 Module**):
   - Live-Suche, Kategorie-Chips & Filter nach Faktencheck-Urteil (`Stark belegt`, `Differenziert`, `Praxismodell`, `Korrigiert`, `Lesezeichen`)
   - Jedes Modul zeigt: Zusammenfassung + Original-YouTube-Links, wissenschaftlichen Faktencheck, konkrete Umsetzungsschritte, Primärquellen & persönliche Notiz
   - **Faktencheck-Quiz** (14 Fragen mit sofortiger Erklärung nach jeder Antwort)
3. **Praxis-Labor**:
   - **Timer-Suite** mit sanftem Offline-Gong (Web Audio API): High-Intensity Focus (25/5, 50/10, 90/20), Power-Nap (10/20/90 Min. – bewusst ohne 30 Min.), Hypnagogik N1 (8 Min. + Ideen-Notizbuch), Urge Surfing (3 Min.), 10-Min-Pareto-Workout (5 Stationen) & Plank-Protokoll (+5 Sek.)
   - **Active-Recall-Labor (SM-2)** mit 16 Starter-Karten + eigenen Karten
   - **Gedächtnispalast-Builder** (Loci-Methode mit Abruf-Test & ehrlicher Anwendungsgrenze)
   - **War Log & Gewohnheiten** nach Lally (2010) / Buyalskaya (2023) + Büroklammer-Belohnungsrad
   - **Leben in Wochen** (85 Jahre × 52 Wochen)
4. **Faktencheck**:
   - Transparenz-Übersicht der Evidenz-Verteilung
   - **12 Mythen & Nuancen im Direktvergleich** (Behauptung vs. Studienlage)
   - Vollständig durchsuchbares Literaturverzeichnis
5. **Profil & Installation**:
   - **Schritt-für-Schritt-Anleitung für Android & iOS** (ohne Play Store installieren) + nativer Install-Button bei Browser-Unterstützung
   - **Supabase Cloud-Sync** (E-Mail/Passwort, bidirektionaler Offline-First-Sync)
   - Design-Modus (`Automatisch`, `Papier Hell`, `Nacht`), Chronotyp, JSON-Backup Export & Import

## Lokale Entwicklung & Tests

```bash
npm install
npm run dev          # Lokaler Entwicklungsserver
npx tsc --noEmit     # Strenge Typprüfung
npm test -- --run    # Alle Vitest Unit- & UI-Tests
npm run build        # Produktions-Build + PWA Service Worker in dist/
```

## Deployment über lokale MCPs

Die fertigen Datenbank-Migrationen (`supabase/migrations/20261219_001_initial_schema.sql`), Vercel-Konfiguration (`vercel.json`) und die exakte Schritt-für-Schritt-Anleitung für **Supabase MCP, Vercel MCP und Cloudflare MCP** (`study.dragonhouse.space`) stehen in **[DEPLOYMENT_MCP_GUIDE.md](./DEPLOYMENT_MCP_GUIDE.md)**.

## Hinweis

Dieses Projekt ist eine unabhängige deutschsprachige Wissens- und Faktenprüfungs-App auf Basis öffentlich zugänglicher Videos von @spoonfedstudy und wissenschaftlicher Primärliteratur. Es steht in keiner geschäftlichen Verbindung zu George Guo / SpoonFedStudy. Alle gesundheitlichen Hinweise ersetzen keine ärztliche Beratung.
