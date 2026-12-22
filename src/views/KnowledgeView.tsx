import { BookmarkCheck, CheckCircle2, ChevronRight, GraduationCap, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { VerdictBadge } from '../components/VerdictBadge';
import {
  CATEGORIES,
  CATEGORY_MAP,
  KNOWLEDGE_MODULES,
  MODULE_MAP,
  PILLARS,
  PILLAR_MAP,
} from '../data/knowledge';
import type { KnowledgeModule, ModuleProgress, PillarId, VerdictType } from '../types/app';
import { FactCheckView } from './FactCheckView';

interface KnowledgeViewProps {
  progressMap: Record<string, ModuleProgress>;
  quizBestScore: number | null;
  onSelectModule: (module: KnowledgeModule) => void;
  onOpenQuiz: () => void;
  initialTab?: 'bibliothek' | 'faktencheck';
}

type StatusFilter = 'alle' | VerdictType | 'lesezeichen';

export function KnowledgeView({
  progressMap,
  quizBestScore,
  onSelectModule,
  onOpenQuiz,
  initialTab = 'bibliothek',
}: KnowledgeViewProps) {
  const [activeTab, setActiveTab] = useState<'bibliothek' | 'faktencheck'>(initialTab);
  const [prevInitialTab, setPrevInitialTab] = useState(initialTab);
  const [query, setQuery] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<'alle' | PillarId>('alle');
  const [selectedCategory, setSelectedCategory] = useState<string>('alle');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('alle');

  if (initialTab !== prevInitialTab) {
    setPrevInitialTab(initialTab);
    setActiveTab(initialTab);
  }

  const readCount = KNOWLEDGE_MODULES.filter((m) => progressMap[m.id]?.read).length;
  const pct = Math.round((readCount / KNOWLEDGE_MODULES.length) * 100);

  const availableCategories = useMemo(() => {
    if (selectedPillar === 'alle') return CATEGORIES;
    const catIds = new Set(
      KNOWLEDGE_MODULES.filter((m) => m.pillar === selectedPillar).map((m) => m.categoryId)
    );
    return CATEGORIES.filter((cat) => catIds.has(cat.id));
  }, [selectedPillar]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_MODULES.filter((mod) => {
      if (selectedPillar !== 'alle' && mod.pillar !== selectedPillar) return false;
      if (selectedCategory !== 'alle' && mod.categoryId !== selectedCategory) return false;
      if (statusFilter === 'lesezeichen' && !progressMap[mod.id]?.bookmarked) return false;
      if (
        statusFilter !== 'alle' &&
        statusFilter !== 'lesezeichen' &&
        mod.verdict !== statusFilter
      ) {
        return false;
      }
      if (!q) return true;
      const hay = [
        mod.title,
        mod.subtitle,
        mod.videoSummary,
        mod.factCheckSummary,
        ...mod.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, selectedPillar, selectedCategory, statusFilter, progressMap]);

  const handleSelectPillar = (nextPillar: 'alle' | PillarId) => {
    setSelectedPillar(nextPillar);
    if (nextPillar !== 'alle' && selectedCategory !== 'alle') {
      const stillValid = KNOWLEDGE_MODULES.some(
        (m) => m.pillar === nextPillar && m.categoryId === selectedCategory
      );
      if (!stillValid) {
        setSelectedCategory('alle');
      }
    }
  };

  return (
    <>
      <div className="segmented cols-2" role="tablist" aria-label="Wissen und Faktencheck">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'bibliothek'}
          className={activeTab === 'bibliothek' ? 'active' : ''}
          onClick={() => setActiveTab('bibliothek')}
        >
          Bibliothek
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'faktencheck'}
          className={activeTab === 'faktencheck' ? 'active' : ''}
          onClick={() => setActiveTab('faktencheck')}
        >
          Faktencheck
        </button>
      </div>

      {activeTab === 'faktencheck' ? (
        <FactCheckView
          onOpenModule={(moduleId) => {
            const m = MODULE_MAP[moduleId];
            if (m) onSelectModule(m);
          }}
        />
      ) : (
        <>
          <header className="page-heading">
            <span className="page-eyebrow">3 Säulen · {KNOWLEDGE_MODULES.length} Module</span>
            <h1 className="page-title">Wissensbibliothek</h1>
            <p className="page-lead">
              Das gesamte Kernwissen zu Körper, Gesundheit und Mental – strukturiert auf Deutsch
              und einzeln gegen Primärstudien geprüft.
            </p>
          </header>

          <section className="card">
            <div className="row-between">
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                  {readCount} von {KNOWLEDGE_MODULES.length} Modulen gelesen
                </div>
                <div className="small-note mono">{pct} % abgeschlossen</div>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={onOpenQuiz}>
                <GraduationCap size={16} /> Quiz
                {quizBestScore !== null ? ` (${quizBestScore}/14)` : ''}
              </button>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </section>

          <div className="search-wrap">
            <Search size={17} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              className="input"
              placeholder="Suchen (z. B. Dopamin, Schlaf, Loci…)"
              aria-label="Wissensmodule durchsuchen"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                aria-label="Suche leeren"
                onClick={() => setQuery('')}
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="chip-scroll" aria-label="Nach Säule filtern">
            <button
              type="button"
              className={`chip ${selectedPillar === 'alle' ? 'active' : ''}`}
              onClick={() => handleSelectPillar('alle')}
            >
              Alle Säulen
            </button>
            {PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                className={`chip ${selectedPillar === pillar.id ? 'active' : ''}`}
                onClick={() => handleSelectPillar(pillar.id)}
              >
                {pillar.shortName}
              </button>
            ))}
          </div>

          <div className="chip-scroll" aria-label="Themen-Kategorien">
            <button
              type="button"
              className={`chip ${selectedCategory === 'alle' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('alle')}
            >
              Alle Themen
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          <div className="chip-scroll" aria-label="Nach Evidenz filtern">
            {(
              [
                { id: 'alle', label: 'Alle Urteile' },
                { id: 'bestaetigt', label: 'Stark belegt' },
                { id: 'differenziert', label: 'Differenziert' },
                { id: 'praxismodell', label: 'Praxismodell' },
                { id: 'korrigiert', label: 'Korrigiert' },
                { id: 'lesezeichen', label: 'Lesezeichen' },
              ] as { id: StatusFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                className={`chip ${statusFilter === f.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.length === 0 ? (
              <div className="card empty-state">
                <p>Keine Module passend zu deinem Filter gefunden.</p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setQuery('');
                    setSelectedPillar('alle');
                    setSelectedCategory('alle');
                    setStatusFilter('alle');
                  }}
                >
                  Filter zurücksetzen
                </button>
              </div>
            ) : (
              filtered.map((mod) => {
                const p = progressMap[mod.id];
                const cat = CATEGORY_MAP[mod.categoryId];
                const pillar = PILLAR_MAP[mod.pillar];
                return (
                  <button
                    key={mod.id}
                    type="button"
                    className="card clickable module-card"
                    onClick={() => onSelectModule(mod)}
                  >
                    <div className="module-meta">
                      <span className="row-wrap" style={{ gap: 6 }}>
                        <span className={`pillar-badge pillar-${mod.pillar}`}>
                          {pillar.shortName}
                        </span>
                        <span>{cat?.shortName}</span>
                      </span>
                      <VerdictBadge verdict={mod.verdict} label={mod.verdictLabel} />
                    </div>
                    <h2
                      className="card-title"
                      style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}
                    >
                      {mod.title}
                    </h2>
                    <p className="muted">{mod.subtitle}</p>
                    <div className="module-footer">
                      <span className="mono small-note">
                        {mod.readMinutes} Min. · {mod.sourceVideos.length}{' '}
                        {mod.sourceVideos.length === 1 ? 'Video' : 'Videos'} · {mod.citationIds.length}{' '}
                        {mod.citationIds.length === 1 ? 'Studie' : 'Studien'}
                      </span>
                      <span className="module-status-icons">
                        {p?.bookmarked && <BookmarkCheck size={15} aria-label="Gemerkt" />}
                        {p?.read && <CheckCircle2 size={15} aria-label="Gelesen" />}
                        <ChevronRight size={16} color="var(--text-muted)" />
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </>
      )}
    </>
  );
}
