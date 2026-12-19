import { ShieldAlert, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { EmergencyKit } from '../types/app';

interface EmergencyKitModalProps {
  kit: EmergencyKit;
  onChange: (kit: EmergencyKit) => void;
  onClose: () => void;
}

export function EmergencyKitModal({ kit, onChange, onClose }: EmergencyKitModalProps) {
  const [editing, setEditing] = useState(false);
  const [breathActive, setBreathActive] = useState(false);
  const [breathSeconds, setBreathSeconds] = useState(0);
  const [draft, setDraft] = useState<EmergencyKit>(kit);

  useEffect(() => {
    if (!breathActive) return;
    const id = window.setInterval(() => {
      setBreathSeconds((prev) => {
        if (prev >= 59) {
          setBreathActive(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathActive]);

  // 4 Sek. ein, 6 Sek. aus (10-Sek-Zyklus)
  const phaseSec = breathSeconds % 10;
  const inhaling = breathActive && phaseSec < 4;

  const saveDraft = () => {
    onChange(draft);
    setEditing(false);
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sos-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-header">
          <div className="row-wrap" style={{ gap: 8 }}>
            <ShieldAlert size={20} color="var(--accent-secondary)" />
            <h2 id="sos-title" className="section-title">
              Notfall-Kit bei Überforderung
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Schließen">
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          <p className="muted">
            „Im Notfall Scheibe einschlagen“: Folge bei Stress, Aufschiebe-Spiralen oder Blockade
            ruhig diesen 4 Schritten statt alles neu zu planen.
          </p>

          <div className="card muted-surface" style={{ alignItems: 'center', textAlign: 'center' }}>
            <div className={`breath-circle ${inhaling ? 'expand' : ''}`}>
              {!breathActive ? '60 Sek.' : inhaling ? 'Einatmen' : 'Ausatmen'}
            </div>
            <p className="small-note">
              {breathActive
                ? `Noch ${60 - breathSeconds} Sekunden (4 Sek. ein · 6 Sek. aus)`
                : 'Kurzer Atem-Reset zur Beruhigung des Nervensystems.'}
            </p>
            <button
              type="button"
              className={`btn btn-sm ${breathActive ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => {
                if (breathActive) {
                  setBreathActive(false);
                  setBreathSeconds(0);
                } else {
                  setBreathSeconds(0);
                  setBreathActive(true);
                }
              }}
            >
              {breathActive ? 'Reset stoppen' : 'Atem-Reset starten'}
            </button>
          </div>

          {!editing ? (
            <>
              <div className="step-list">
                {[kit.step1, kit.step2, kit.step3, kit.step4].map((step, i) => (
                  <div key={i} className="step-item">
                    <span className="step-num">{i + 1}</span>
                    <p style={{ fontSize: '0.92rem', paddingTop: 2 }}>{step}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-outline btn-full"
                onClick={() => {
                  setDraft(kit);
                  setEditing(true);
                }}
              >
                Schritte persönlich anpassen
              </button>
            </>
          ) : (
            <div className="detail-section">
              {(['step1', 'step2', 'step3', 'step4'] as const).map((key, idx) => (
                <div key={key} className="field">
                  <label htmlFor={`sos-${key}`}>Schritt {idx + 1}</label>
                  <input
                    id={`sos-${key}`}
                    className="input"
                    value={draft[key]}
                    onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                  />
                </div>
              ))}
              <div className="form-row" style={{ marginTop: 4 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
                  Abbrechen
                </button>
                <button type="button" className="btn btn-primary" onClick={saveDraft}>
                  Speichern
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
