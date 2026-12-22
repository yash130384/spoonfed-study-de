import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  ExternalLink,
  FlaskConical,
  PlayCircle,
  X,
} from 'lucide-react';
import { CITATION_MAP } from '../data/citations';
import { CATEGORY_MAP, PILLAR_MAP } from '../data/knowledge';
import type { KnowledgeModule, LinkedTool, ModuleProgress } from '../types/app';
import { VerdictBadge } from './VerdictBadge';

interface ModuleDetailModalProps {
  module: KnowledgeModule;
  progress: ModuleProgress;
  onToggleRead: () => void;
  onToggleBookmark: () => void;
  onUpdateNote: (note: string) => void;
  onOpenTool: (tool: LinkedTool) => void;
  onClose: () => void;
}

export function ModuleDetailModal({
  module,
  progress,
  onToggleRead,
  onToggleBookmark,
  onUpdateNote,
  onOpenTool,
  onClose,
}: ModuleDetailModalProps) {
  const category = CATEGORY_MAP[module.categoryId];
  const citations = module.citationIds
    .map((id) => CITATION_MAP[id])
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-header">
          <div className="row-wrap" style={{ gap: 8, minWidth: 0 }}>
            <VerdictBadge verdict={module.verdict} label={module.verdictLabel} />
            <span className="small-note mono">{module.readMinutes} Min.</span>
          </div>
          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleBookmark}
              aria-label={progress.bookmarked ? 'Lesezeichen entfernen' : 'Lesezeichen setzen'}
            >
              {progress.bookmarked ? (
                <BookmarkCheck size={18} color="var(--accent-primary)" />
              ) : (
                <Bookmark size={18} />
              )}
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Schließen">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="page-heading">
            <div className="row-wrap" style={{ gap: 8 }}>
              <span className={`pillar-badge pillar-${module.pillar}`}>
                {PILLAR_MAP[module.pillar].shortName}
              </span>
              <span className="page-eyebrow">{category?.name ?? 'Wissen'}</span>
            </div>
            <h2 id="module-detail-title" className="page-title" style={{ fontSize: '1.42rem', fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>
              {module.title}
            </h2>
            <p className="page-lead">{module.subtitle}</p>
          </div>

          <section className="detail-section">
            <h3 className="card-title">Was @spoonfedstudy vermittelt</h3>
            <div className="detail-box">
              <p>{module.videoSummary}</p>
            </div>
          </section>

          <section className="detail-section">
            <div className="row-wrap" style={{ gap: 6 }}>
              <FlaskConical size={16} color="var(--accent-primary)" />
              <h3 className="card-title">Wissenschaftlicher Faktencheck</h3>
            </div>
            <div className="detail-box fact-box">
              <p style={{ fontWeight: 500 }}>{module.factCheckSummary}</p>
              <ul className="bullet-list">
                {module.factCheckPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="detail-section">
            <h3 className="card-title">Konkrete Umsetzung für deinen Alltag</h3>
            <div className="step-list">
              {module.actionSteps.map((step, i) => (
                <div key={i} className="step-item">
                  <span className="step-num">{i + 1}</span>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.48, paddingTop: 2 }}>{step}</p>
                </div>
              ))}
            </div>
            {module.linkedTool && (
              <button
                type="button"
                className="btn btn-primary btn-full"
                style={{ marginTop: 6 }}
                onClick={() => {
                  onOpenTool(module.linkedTool!);
                  onClose();
                }}
              >
                {module.linkedTool.label}
                <ArrowRight size={16} />
              </button>
            )}
          </section>

          {module.sourceVideos.length > 0 && (
            <section className="detail-section">
              <h3 className="card-title">Original-Videos (@spoonfedstudy)</h3>
              <div className="check-list">
                {module.sourceVideos.map((vid) => (
                  <a
                    key={vid.videoId}
                    href={`https://www.youtube.com/watch?v=${vid.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="video-link-row"
                  >
                    <span className="row-wrap" style={{ gap: 8, flexWrap: 'nowrap', minWidth: 0 }}>
                      <PlayCircle size={18} color="var(--accent-secondary)" style={{ flexShrink: 0 }} />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{vid.title}</span>
                    </span>
                    <ExternalLink size={15} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className="detail-section">
            <h3 className="card-title">Geprüfte Primärquellen ({citations.length})</h3>
            <div className="check-list">
              {citations.map((c) => (
                <article key={c.id} className="citation-item">
                  <span className="citation-head">
                    {c.authors} ({c.year})
                  </span>
                  <div className="citation-title">{c.title}</div>
                  <div className="small-note">{c.journal}</div>
                  <p className="citation-finding">{c.finding}</p>
                  {c.url && (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="small-note"
                      style={{ color: 'var(--accent-primary-ink)', display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 2 }}
                    >
                      Studie öffnen <ExternalLink size={12} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <div className="field">
              <label htmlFor="module-note">Eigene Notiz zu diesem Modul</label>
              <textarea
                id="module-note"
                className="textarea"
                placeholder="Was möchtest du konkret ausprobieren?"
                value={progress.note}
                onChange={(e) => onUpdateNote(e.target.value)}
              />
            </div>
          </section>

          <button
            type="button"
            className={`btn btn-full ${progress.read ? 'btn-secondary' : 'btn-primary'}`}
            onClick={onToggleRead}
          >
            {progress.read ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            {progress.read ? 'Als gelesen markiert' : 'Modul als gelesen abhaken'}
          </button>
        </div>
      </div>
    </div>
  );
}
