import { Brain, Landmark, Plus, RotateCw, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { formatDateIso, getNextIntervalLabel, isCardDue } from '../lib/sm2';
import type { Flashcard, MemoryPalace } from '../types/app';

interface FlashcardLabProps {
  cards: Flashcard[];
  palaces: MemoryPalace[];
  onReviewCard: (cardId: string, quality: number) => void;
  onAddCard: (front: string, back: string, deck: string) => void;
  onDeleteCard: (cardId: string) => void;
  onAddPalace: (title: string, description: string) => void;
  onAddAnchor: (palaceId: string, location: string, item: string, imagery: string) => void;
  onDeleteAnchor: (palaceId: string, anchorId: string) => void;
}

export function FlashcardLab({
  cards,
  palaces,
  onReviewCard,
  onAddCard,
  onDeleteCard,
  onAddPalace,
  onAddAnchor,
  onDeleteAnchor,
}: FlashcardLabProps) {
  const [subMode, setSubMode] = useState<'cards' | 'palace'>('cards');
  const [flipped, setFlipped] = useState(false);
  const [showAddCard, setShowAddCard] = useState(false);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [deck, setDeck] = useState('Eigene Karten');

  // Gedächtnispalast State
  const [selectedPalaceId, setSelectedPalaceId] = useState(palaces[0]?.id ?? '');
  const [quizMode, setQuizMode] = useState(false);
  const [revealedAnchors, setRevealedAnchors] = useState<Record<string, boolean>>({});
  const [newPalaceTitle, setNewPalaceTitle] = useState('');
  const [ancLoc, setAncLoc] = useState('');
  const [ancItem, setAncItem] = useState('');
  const [ancImg, setAncImg] = useState('');

  const today = formatDateIso();
  const dueCards = cards.filter((c) => isCardDue(c, today));
  const masteredCount = cards.filter((c) => c.interval >= 6).length;
  const activeCard = dueCards[0] ?? null;
  const activePalace = palaces.find((p) => p.id === selectedPalaceId) ?? palaces[0] ?? null;

  const submitCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    onAddCard(front.trim(), back.trim(), deck.trim() || 'Eigene Karten');
    setFront('');
    setBack('');
    setShowAddCard(false);
  };

  const submitPalace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPalaceTitle.trim()) return;
    onAddPalace(newPalaceTitle.trim(), 'Eigene räumliche Lernroute');
    setNewPalaceTitle('');
  };

  const submitAnchor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePalace || !ancLoc.trim() || !ancItem.trim()) return;
    onAddAnchor(activePalace.id, ancLoc.trim(), ancItem.trim(), ancImg.trim());
    setAncLoc('');
    setAncItem('');
    setAncImg('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="segmented cols-2" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subMode === 'cards'}
          className={subMode === 'cards' ? 'active' : ''}
          onClick={() => setSubMode('cards')}
        >
          <span className="row-wrap" style={{ justifyContent: 'center', gap: 5 }}>
            <Brain size={14} /> Karten ({dueCards.length})
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subMode === 'palace'}
          className={subMode === 'palace' ? 'active' : ''}
          onClick={() => setSubMode('palace')}
        >
          <span className="row-wrap" style={{ justifyContent: 'center', gap: 5 }}>
            <Landmark size={14} /> Gedächtnispalast
          </span>
        </button>
      </div>

      {subMode === 'cards' ? (
        <>
          <div className="stat-row">
            <div className="stat-tile">
              <span className="stat-value">{dueCards.length}</span>
              <span className="stat-label">Heute fällig</span>
            </div>
            <div className="stat-tile">
              <span className="stat-value">{masteredCount}</span>
              <span className="stat-label">Gefestigt (≥6 T.)</span>
            </div>
            <div className="stat-tile">
              <span className="stat-value">{cards.length}</span>
              <span className="stat-label">Karten gesamt</span>
            </div>
          </div>

          {activeCard ? (
            <section className="card">
              <div className="row-between">
                <span className="tag-mini">{activeCard.deck}</span>
                <span className="small-note mono">
                  EF {activeCard.easeFactor.toFixed(1)} · Intervall {activeCard.interval} T.
                </span>
              </div>

              <button
                type="button"
                className={`flashcard-box ${flipped ? 'flipped' : ''}`}
                onClick={() => setFlipped((prev) => !prev)}
                aria-label={flipped ? 'Zur Frage drehen' : 'Antwort aufdecken'}
              >
                <span className="flashcard-side-label">
                  {flipped ? 'Antwort' : 'Frage · Tippen zum Aufdecken'}
                </span>
                <p className={`flashcard-text ${flipped ? 'answer' : ''}`}>
                  {flipped ? activeCard.back : activeCard.front}
                </p>
                {!flipped && (
                  <span className="small-note row-wrap" style={{ gap: 5 }}>
                    <RotateCw size={13} /> Zuerst im Kopf beantworten
                  </span>
                )}
              </button>

              {flipped && (
                <div className="rating-grid">
                  {[
                    { q: 1, label: 'Nochmal', cls: 'again' },
                    { q: 3, label: 'Schwer', cls: 'hard' },
                    { q: 4, label: 'Gut', cls: 'good' },
                    { q: 5, label: 'Leicht', cls: 'easy' },
                  ].map((btn) => (
                    <button
                      key={btn.q}
                      type="button"
                      className={`rating-btn ${btn.cls}`}
                      onClick={() => {
                        onReviewCard(activeCard.id, btn.q);
                        setFlipped(false);
                      }}
                    >
                      <span>{btn.label}</span>
                      <span className="sub">{getNextIntervalLabel(activeCard, btn.q)}</span>
                    </button>
                  ))}
                </div>
              )}

              {!activeCard.isStarter && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onDeleteCard(activeCard.id);
                    setFlipped(false);
                  }}
                >
                  <Trash2 size={14} /> Diese eigene Karte löschen
                </button>
              )}
            </section>
          ) : (
            <section className="card empty-state">
              <Brain size={32} color="var(--accent-primary)" />
              <h3 className="card-title">Alle fälligen Karten geschafft!</h3>
              <p className="muted">
                Perfekt – SM-2 legt die nächste Wiederholung automatisch genau bevor das Vergessen einsetzt.
              </p>
            </section>
          )}

          <section className="card">
            <div className="row-between">
              <h3 className="card-title">Eigene Active-Recall-Karte</h3>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAddCard((prev) => !prev)}
              >
                <Plus size={15} /> {showAddCard ? 'Schließen' : 'Neue Karte'}
              </button>
            </div>
            {showAddCard && (
              <form onSubmit={submitCard} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="field">
                  <label htmlFor="fc-deck">Stapel / Thema</label>
                  <input
                    id="fc-deck"
                    className="input"
                    value={deck}
                    onChange={(e) => setDeck(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="fc-front">Frage (Vorderseite)</label>
                  <input
                    id="fc-front"
                    className="input"
                    placeholder="z. B. Warum hilft Active Recall besser als Markieren?"
                    value={front}
                    onChange={(e) => setFront(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="fc-back">Antwort (Rückseite)</label>
                  <textarea
                    id="fc-back"
                    className="textarea"
                    placeholder="Kurze, präzise Antwort in eigenen Worten…"
                    value={back}
                    onChange={(e) => setBack(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Karte speichern
                </button>
              </form>
            )}
          </section>
        </>
      ) : (
        <>
          <div className="banner warm">
            <span style={{ fontSize: '0.82rem' }}>
              <strong>Wichtiger Hinweis (Dresler 2017 & George Guo):</strong> Die Loci-Methode ist stark für
              Listen, Fakten und Vorträge – ersetzt aber kein tiefes Verständnis komplexer Zusammenhänge.
            </span>
          </div>

          <section className="card">
            <div className="row-between">
              <h2 className="section-title">Gedächtnispaläste</h2>
              <button
                type="button"
                className={`btn btn-sm ${quizMode ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => {
                  setQuizMode((prev) => !prev);
                  setRevealedAnchors({});
                }}
              >
                {quizMode ? 'Lernmodus' : 'Abruf-Test'}
              </button>
            </div>

            <div className="chip-scroll">
              {palaces.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`chip ${activePalace?.id === p.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedPalaceId(p.id);
                    setRevealedAnchors({});
                  }}
                >
                  {p.title}
                </button>
              ))}
            </div>

            {activePalace && (
              <div className="check-list">
                {activePalace.anchors.map((anc) => {
                  const hidden = quizMode && !revealedAnchors[anc.id];
                  return (
                    <div key={anc.id} className="citation-item">
                      <div className="row-between">
                        <span className="citation-head">
                          Station {anc.position}: {anc.location}
                        </span>
                        {!quizMode && (
                          <button
                            type="button"
                            className="delete-btn"
                            aria-label="Station entfernen"
                            onClick={() => onDeleteAnchor(activePalace.id, anc.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                      {hidden ? (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ marginTop: 4 }}
                          onClick={() =>
                            setRevealedAnchors((prev) => ({ ...prev, [anc.id]: true }))
                          }
                        >
                          Begriff & Merkbild aufdecken
                        </button>
                      ) : (
                        <>
                          <div className="citation-title">{anc.item}</div>
                          {anc.imagery && <p className="citation-finding">{anc.imagery}</p>}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {activePalace && (
              <form onSubmit={submitAnchor} style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                <div className="divider" />
                <h3 className="card-title">Station hinzufügen</h3>
                <div className="form-row">
                  <input
                    className="input"
                    placeholder="Ort (z. B. Sofa)"
                    value={ancLoc}
                    onChange={(e) => setAncLoc(e.target.value)}
                  />
                  <input
                    className="input"
                    placeholder="Begriff / Fakt"
                    value={ancItem}
                    onChange={(e) => setAncItem(e.target.value)}
                  />
                </div>
                <input
                  className="input"
                  placeholder="Lebendiges, skurriles Merkbild (optional)"
                  value={ancImg}
                  onChange={(e) => setAncImg(e.target.value)}
                />
                <button type="submit" className="btn btn-outline btn-sm">
                  <Plus size={14} /> Station ergänzen
                </button>
              </form>
            )}

            <form onSubmit={submitPalace} className="inline-form" style={{ marginTop: 4 }}>
              <input
                className="input"
                placeholder="Neuen Palast anlegen (z. B. Arbeitsweg)"
                value={newPalaceTitle}
                onChange={(e) => setNewPalaceTitle(e.target.value)}
              />
              <button type="submit" className="btn btn-secondary btn-sm">
                <Plus size={15} />
              </button>
            </form>
          </section>
        </>
      )}
    </div>
  );
}
