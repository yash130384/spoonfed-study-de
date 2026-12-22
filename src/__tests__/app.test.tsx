import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Lernkompass 3-Säulen UI-Integration', () => {
  it('rendert alle 5 Bottom-Tabs plus Header-Profil-Button und wechselt fehlerfrei', () => {
    render(<App />);
    expect(screen.getByText('Lernkompass')).toBeInTheDocument();
    expect(screen.getByText('Körper · Gesundheit · Mental')).toBeInTheDocument();
    expect(screen.getByText('90-Tage-Superziel & Silent Boss')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Körper' }));
    expect(screen.getByText('Körper & Bewegung')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Gesundheit' }));
    expect(screen.getByText('Gesundheit & Vitalität')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Mental' }));
    expect(screen.getByText('Mental: Fokus & Erholung')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Wissen' }));
    expect(screen.getByText('Wissensbibliothek')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Faktencheck' }));
    expect(screen.getByText('Mythen & Nuancen im Direktvergleich')).toBeInTheDocument();

    const profileBtn = screen.getByRole('button', { name: 'Profil & Einstellungen' });
    fireEvent.click(profileBtn);
    expect(profileBtn).toHaveClass('header-icon-active');
    expect(screen.getByText('Profil & Installation')).toBeInTheDocument();
    expect(screen.getByText('Ohne Play Store installieren')).toBeInTheDocument();
  });

  it('zeigt auf der Zentrale die 3 Säulen und springt über den Schnell-Finder direkt ins Wim-Hof-Labor', () => {
    render(<App />);
    expect(screen.getByText('Säule 1 · Körper')).toBeInTheDocument();
    expect(screen.getByText('Säule 2 · Gesundheit')).toBeInTheDocument();
    expect(screen.getByText('Säule 3 · Mental')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Schnell-Finder durchsuchen'), {
      target: { value: 'Wim Hof' },
    });
    const wimHofMatch = screen.getByRole('button', { name: /Wim Hof Atmung & Kälte/i });
    fireEvent.click(wimHofMatch);
    expect(screen.getByText('Sicherheitshinweis (unverhandelbar)')).toBeInTheDocument();
  });

  it('fügt eine neue Aufgabe in die Impact-Energy-Matrix ein', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Aufgabe' }));
    fireEvent.change(screen.getByLabelText('Was steht an?'), {
      target: { value: 'Prüfungstest schreiben' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'In Matrix aufnehmen' }));
    expect(screen.getByText('Prüfungstest schreiben')).toBeInTheDocument();
  });

  it('filtert Wissensmodule und öffnet ein Modul mit Primärquellen', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Wissen' }));
    fireEvent.change(screen.getByLabelText('Wissensmodule durchsuchen'), {
      target: { value: 'Dopamin' },
    });
    const moduleBtn = screen.getByRole('button', {
      name: /Dopamin-Mythos vs\. echte Reizkontrolle/i,
    });
    expect(moduleBtn).toBeInTheDocument();
    fireEvent.click(moduleBtn);
    expect(screen.getByText('Wissenschaftlicher Faktencheck')).toBeInTheDocument();
    expect(screen.getByText(/Original-Videos/i)).toBeInTheDocument();
  });

  it('deckt im Active-Recall-Labor unter Mental → Lernen & Habits eine Lernkarte auf und bewertet sie', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Mental' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Lernen & Habits' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Karten' }));
    expect(screen.getByRole('tab', { name: /Karten \(16\)/i })).toBeInTheDocument();

    const flipBtn = screen.getByRole('button', { name: 'Antwort aufdecken' });
    fireEvent.click(flipBtn);
    expect(screen.getByRole('button', { name: /Gut/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Gut/i }));
    expect(screen.getByRole('tab', { name: /Karten \(15\)/i })).toBeInTheDocument();
  });

  it('startet das Faktencheck-Quiz unter Wissen und liefert sofortiges Feedback', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Wissen' }));
    fireEvent.click(screen.getByRole('button', { name: /Quiz/i }));
    expect(screen.getByText('Faktencheck-Quiz')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', {
        name: /Aktives Abrufen \(Practice Testing\) und verteiltes Lernen/i,
      })
    );
    expect(screen.getByText('Richtig!')).toBeInTheDocument();
  });

  it('öffnet das Notfall-Kit und schaltet das Design im Profil um', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Notfall-Kit öffnen' }));
    expect(screen.getByText('Notfall-Kit bei Überforderung')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Schließen' }));

    fireEvent.click(screen.getByRole('button', { name: 'Profil & Einstellungen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nacht' }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('wechselt unter Mental → Lernen & Habits zu Gewohnheiten und Lebenswochen', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Mental' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Lernen & Habits' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Habits' }));
    expect(screen.getByText('War Log & Gewohnheiten')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /\+1 Büroklammer/i }));
    expect(screen.getByText('1')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Leben' }));
    expect(screen.getByText('Dein Leben in Wochen')).toBeInTheDocument();
  });

  it('schaltet im Profil zwischen Android- und iOS-Installationsanleitung um', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Profil & Einstellungen' }));
    expect(screen.getByText(/Drei-Punkte-Menü/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /iPhone \/ iPad/i }));
    expect(screen.getByText(/Zum Home-Bildschirm/i)).toBeInTheDocument();
  });

  it('unterstützt den 12-Min-Yoga-Modus unter Körper → Rest & Mobilität mit Wechsel-Flows, 3 Stufen und externem Abhaken', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Körper' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Rest & Mobilität' }));

    expect(screen.getByText(/12-Minuten Yoga · Tag A: Rücken, Hüfte & Haltung/i)).toBeInTheDocument();
    expect(screen.getByText('2×/Woche Yoga-Ziel: 0 / 2')).toBeInTheDocument();
    expect(screen.getByText('Restzeit gesamt: 12:00')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Stufe 3 · Power/i }));
    expect(screen.getByText(/Prone Y-T-W-Pulls im Wechsel/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Externes Yoga heute abhaken/i }));
    expect(screen.getByText('2×/Woche Yoga-Ziel: 1 / 2')).toBeInTheDocument();
    expect(screen.getByText(/12-Minuten Yoga · Tag B: Kraft-Flow, Core & Balance/i)).toBeInTheDocument();
  });

  it('wechselt im Mark-Lauren-Labor Fokus und Methode und loggt ein Workout', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Körper' }));

    fireEvent.click(screen.getByRole('tab', { name: 'Drücken' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Zirkel' }));
    expect(screen.getByText(/Drücken · Zirkel \/ Stappers/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '1 Runde' }));
    fireEvent.click(screen.getByRole('button', { name: /Workout abschließen & loggen/i }));
    expect(screen.getByText(/Gespeichert: Drücken · Zirkel \/ Stappers/i)).toBeInTheDocument();
  });

  it('zeigt im Wim-Hof-Labor unter Gesundheit den Sicherheitshinweis und startet Runde 1', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Gesundheit' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Wim Hof' }));

    expect(screen.getByText('Sicherheitshinweis (unverhandelbar)')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Atemrunde 1 starten/i }));
    expect(screen.getByText(/Runde 1\/3/i)).toBeInTheDocument();
    expect(screen.getByText(/Atemzug 1 \/ 30/i)).toBeInTheDocument();
  });

  it('erhöht im Ernährungs- & Wasser-Tracker unter Gesundheit die Wassergläser', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Gesundheit' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Ernährung' }));

    expect(screen.getByText(/0 \/ 8 Gläser/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ein Glas mehr' }));
    expect(screen.getByText(/1 \/ 8 Gläser/i)).toBeInTheDocument();
  });

  it('zeigt unter Mental → Erholung den Power-Nap-Timer und die 4 Säulen der Erholung', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Mental' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Erholung' }));

    expect(screen.getByText('Wissenschaftlicher Power-Nap')).toBeInTheDocument();
    expect(screen.getByText('4 Säulen der Erholung')).toBeInTheDocument();
  });
});
