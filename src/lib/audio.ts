/**
 * Sanfter Offline-Gong & Intervall-Signale über die Web Audio API
 * (keine externen Audiodateien nötig).
 */
function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  } catch {
    return null;
  }
}

function playSequence(freqs: number[], duration = 0.16, type: OscillatorType = 'sine'): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + i * 0.18);
      gain.gain.setValueAtTime(0.16, now + i * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.18 + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.18);
      osc.stop(now + i * 0.18 + duration);
    });
  } catch {
    // Audio im Browser gesperrt oder nicht verfügbar
  }
}

export function playGentleGong(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(432, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(648, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.5);
    osc2.stop(now + 2.5);
  } catch {
    // Audio im Browser gesperrt oder nicht verfügbar
  }
}

/** Arbeitsbeginn einer Station (2x heller Beep) */
export function playWorkStartCue(): void {
  playSequence([880, 880], 0.18, 'sine');
}

/** Übungswechsel innerhalb der Arbeitsminute (aufsteigender Doppelton) */
export function playExerciseSwitchCue(): void {
  playSequence([660, 990], 0.16, 'triangle');
}

/** Beginn der 60s Pause / Wechselphase (tiefer, absteigender Doppelton) */
export function playRestStartCue(): void {
  playSequence([440, 330], 0.26, 'sine');
}

/** Kurzer Countdown-Tick für die letzten 3 Sekunden */
export function playCountdownTick(): void {
  playSequence([660], 0.08, 'sine');
}
