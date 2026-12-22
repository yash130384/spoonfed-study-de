import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Lernkompass UI-Integration', () => {
  it('rendert alle 5 Haupt-Tabs und wechselt fehlerfrei', () => {
    render(<App />);
    expect(screen.getByText('Lernkompass')).toBeInTheDocument();
    expect(screen.getByText('90-Tage-Superziel & Silent Boss')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Wissen' }));
    expect(screen.getByText('Wissensbibliothek')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Praxis' }));
    expect(screen.getByText('Praxis-Labor')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Faktencheck' }));
    expect(screen.getByText('Mythen & Nuancen im Direktvergleich')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Profil' }));
    expect(screen.getByText('Profil & Installation')).toBeInTheDocument();
    expect(screen.getByText('Ohne Play Store installieren')).toBeInTheDocument();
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
    const moduleBtn = screen.getByRole('button', { name: /Dopamin-Mythos vs\. echte Reizkontrolle/i });
    expect(moduleBtn).toBeInTheDocument();
    fireEvent.click(moduleBtn);
    expect(screen.getByText('Wissenschaftlicher Faktencheck')).toBeInTheDocument();
    expect(screen.getByText(/Original-Videos/i)).toBeInTheDocument();
  });

  it('deckt im Active-Recall-Labor eine Lernkarte auf und bewertet sie', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Praxis' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Karten' }));
    expect(screen.getByRole('tab', { name: /Karten \(16\)/i })).toBeInTheDocument();

    const flipBtn = screen.getByRole('button', { name: 'Antwort aufdecken' });
    fireEvent.click(flipBtn);
    expect(screen.getByRole('button', { name: /Gut/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Gut/i }));
    expect(screen.getByRole('tab', { name: /Karten \(15\)/i })).toBeInTheDocument();
  });

  it('startet das Faktencheck-Quiz und liefert sofortiges Feedback', () => {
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

    fireEvent.click(screen.getByRole('button', { name: 'Profil' }));
    fireEvent.click(screen.getByRole('button', { name: 'Nacht' }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('wechselt im Praxis-Labor zu Gewohnheiten und Lebenswochen', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Praxis' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Habits' }));
    expect(screen.getByText('War Log & Gewohnheiten')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /\+1 Büroklammer/i }));
    expect(screen.getByText('1')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Leben' }));
    expect(screen.getByText('Dein Leben in Wochen')).toBeInTheDocument();
  });

  it('schaltet im Profil zwischen Android- und iOS-Installationsanleitung um', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Profil' }));
    expect(screen.getByText(/Drei-Punkte-Menü/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /iPhone \/ iPad/i }));
    expect(screen.getByText(/Zum Home-Bildschirm/i)).toBeInTheDocument();
  });

  it('unterstützt den 12-Min-Yoga-Modus mit Wechsel-Flows, 3 Stufen und externem Abhaken', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Praxis' }));
    fireEvent.click(screen.getByRole('tab', { name: '10-Min-Fit' }));
    fireEvent.click(screen.getByRole('button', { name: 'Yoga 12′' }));

    expect(screen.getByText(/12-Minuten Yoga · Tag A: Rücken, Hüfte & Haltung/i)).toBeInTheDocument();
    expect(screen.getByText('2×/Woche Yoga-Ziel: 0 / 2')).toBeInTheDocument();
    expect(screen.getByText('Restzeit gesamt: 12:00')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Stufe 3 · Power/i }));
    expect(screen.getByText(/Prone Y-T-W-Pulls im Wechsel/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Externes Yoga heute abhaken/i }));
    expect(screen.getByText('2×/Woche Yoga-Ziel: 1 / 2')).toBeInTheDocument();
    expect(screen.getByText(/12-Minuten Yoga · Tag B: Kraft-Flow, Core & Balance/i)).toBeInTheDocument();
  });
});
