import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

function openFit() {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Praxis' }));
  fireEvent.click(screen.getByRole('tab', { name: 'Fit' }));
}

describe('Fit: Training & Abnehmen', () => {
  afterEach(() => vi.useRealTimers());

  it('zeigt Gänge, Stationen und wechselt auf Gang 1', () => {
    openFit();
    expect(screen.getByText('Gang wählen')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: /Jungle Monkey/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Gang 1' }));
    expect(screen.getByText(/1 Wiederholung je Station/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Gang 1 abschließen' })).toBeDisabled();
  });

  it('Timer zählt herunter und lässt sich pausieren', () => {
    vi.useFakeTimers();
    openFit();
    fireEvent.click(screen.getByRole('button', { name: 'Starten' }));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText('00:55')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText('00:55')).toBeInTheDocument();
  });

  it('Abnehm-Rechner zeigt Plan und speichert Gewicht', () => {
    openFit();
    fireEvent.click(screen.getByRole('tab', { name: 'Abnehmen' }));
    expect(screen.getByText('Dein Plan')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Gewicht heute in kg'), { target: { value: '79,6' } });
    fireEvent.click(screen.getByRole('button', { name: 'Eintragen' }));
    expect(screen.getByText(/Aktuell 79,6 kg/)).toBeInTheDocument();
  });
});
