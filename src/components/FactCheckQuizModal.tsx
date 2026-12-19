import { Award, CheckCircle2, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quiz';

interface FactCheckQuizModalProps {
  bestScore: number | null;
  onFinish: (score: number) => void;
  onOpenModule: (moduleId: string) => void;
  onClose: () => void;
}

export function FactCheckQuizModal({
  bestScore,
  onFinish,
  onOpenModule,
  onClose,
}: FactCheckQuizModalProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[index];
  const total = QUIZ_QUESTIONS.length;

  const choose = (optIndex: number) => {
    if (selected !== null) return;
    setSelected(optIndex);
    if (optIndex === q.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const next = () => {
    if (index + 1 >= total) {
      setFinished(true);
      onFinish(score);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-header">
          <div>
            <h2 id="quiz-title" className="section-title">
              Faktencheck-Quiz
            </h2>
            {!finished && (
              <span className="small-note mono">
                Frage {index + 1} von {total}
              </span>
            )}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Schließen">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {!finished ? (
            <>
              <div className="progress-track" aria-hidden="true">
                <div
                  className="progress-fill"
                  style={{ width: `${((index + (selected !== null ? 1 : 0)) / total) * 100}%` }}
                />
              </div>

              <h3 className="card-title" style={{ fontSize: '1.08rem', fontFamily: 'var(--font-display)', lineHeight: 1.35 }}>
                {q.question}
              </h3>

              <div className="check-list">
                {q.options.map((opt, optIdx) => {
                  let cls = 'quiz-option';
                  if (selected !== null) {
                    if (optIdx === q.correctIndex) cls += ' correct';
                    else if (optIdx === selected) cls += ' wrong';
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      className={cls}
                      disabled={selected !== null}
                      onClick={() => choose(optIdx)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="detail-box fact-box">
                  <div className="row-wrap" style={{ gap: 6 }}>
                    <CheckCircle2
                      size={16}
                      color={
                        selected === q.correctIndex
                          ? 'var(--verdict-bestaetigt-dot)'
                          : 'var(--verdict-korrigiert-dot)'
                      }
                    />
                    <strong style={{ fontSize: '0.88rem' }}>
                      {selected === q.correctIndex ? 'Richtig!' : 'Nicht ganz – gut zu wissen:'}
                    </strong>
                  </div>
                  <p style={{ fontSize: '0.86rem' }}>{q.explanation}</p>
                  <div className="row-between" style={{ marginTop: 4 }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        onOpenModule(q.moduleId);
                        onClose();
                      }}
                    >
                      Modul lesen
                    </button>
                    <button type="button" className="btn btn-primary btn-sm" onClick={next}>
                      {index + 1 >= total ? 'Auswertung anzeigen' : 'Nächste Frage'}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="card" style={{ alignItems: 'center', textAlign: 'center', padding: 24 }}>
              <Award size={40} color="var(--accent-primary)" />
              <h3 className="page-title" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>
                {score} / {total} richtig
              </h3>
              <p className="muted">
                {score >= 12
                  ? 'Stark! Du durchschaust Produktivitäts-Mythen und Studienlage souverän.'
                  : score >= 8
                    ? 'Solide Basis! Schau bei den offenen Punkten kurz ins jeweilige Modul.'
                    : 'Guter Start – genau durch sofortiges Feedback prägen sich Fakten am schnellsten ein.'}
              </p>
              {bestScore !== null && (
                <span className="tag-mini">
                  Bester Wert bisher: {Math.max(bestScore, score)} / {total}
                </span>
              )}
              <div className="form-row" style={{ width: '100%', marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={restart}>
                  <RotateCcw size={16} /> Nochmal
                </button>
                <button type="button" className="btn btn-primary" onClick={onClose}>
                  Fertig
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
