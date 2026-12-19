import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { VerdictBadge } from '../components/VerdictBadge';
import { CITATIONS } from '../data/citations';
import { MYTH_COMPARISONS } from '../data/factChecks';
import { getVerdictCounts, KNOWLEDGE_MODULES, VERDICT_META } from '../data/knowledge';
import type { VerdictType } from '../types/app';

interface FactCheckViewProps {
  onOpenModule: (moduleId: string) => void;
}

export function FactCheckView({ onOpenModule }: FactCheckViewProps) {
  const [filter, setFilter] = useState<'alle' | VerdictType>('alle');
  const [citQuery, setCitQuery] = useState('');

  const counts = useMemo(() => getVerdictCounts(), []);
  const total = KNOWLEDGE_MODULES.length;

  const filteredMyths = useMemo(
    () => (filter === 'alle' ? MYTH_COMPARISONS : MYTH_COMPARISONS.filter((m) => m.verdict === filter)),
    [filter]
  );

  const filteredCitations = useMemo(() => {
    const q = citQuery.trim().toLowerCase();
    if (!q) return CITATIONS;
    return CITATIONS.filter((c) =>
      [c.authors, String(c.year), c.title, c.journal, c.finding].join(' ').toLowerCase().includes(q)
    );
  }, [citQuery]);

  return (
    <>
      <header className="page-heading">
        <span className="page-eyebrow">Transparenz & Primärquellen</span>
        <h1 className="page-title">Faktencheck</h1>
        <p className="page-lead">
          Jede zentrale Behauptung von @spoonfedstudy wurde gegen Peer-Review-Studien geprüft –
          inklusive Korrektur übertriebener Titel und verbreiteter Mythen.
        </p>
      </header>

      <section className="card">
        <div className="row-between">
          <h2 className="section-title">Evidenz-Verteilung ({total} Module)</h2>
          <span className="small-note mono">{CITATIONS.length} Studien</span>
        </div>

        <div className="stacked-bar" aria-label="Verteilung der Faktencheck-Urteile">
          <div style={{ width: `${(counts.bestaetigt / total) * 100}%`, background: 'var(--verdict-bestaetigt-dot)' }} />
          <div style={{ width: `${(counts.differenziert / total) * 100}%`, background: 'var(--verdict-differenziert-dot)' }} />
          <div style={{ width: `${(counts.praxismodell / total) * 100}%`, background: 'var(--verdict-praxismodell-dot)' }} />
          <div style={{ width: `${(counts.korrigiert / total) * 100}%`, background: 'var(--verdict-korrigiert-dot)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {(['bestaetigt', 'differenziert', 'praxismodell', 'korrigiert'] as VerdictType[]).map((v) => (
            <div key={v} className="citation-item" style={{ padding: 10 }}>
              <div className="row-between">
                <VerdictBadge verdict={v} />
                <span className="mono" style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                  {counts[v]}
                </span>
              </div>
              <p className="small-note" style={{ marginTop: 2 }}>
                {VERDICT_META[v].description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 className="section-title">Mythen & Nuancen im Direktvergleich</h2>
        <div className="chip-scroll">
          {(
            [
              { id: 'alle', label: `Alle (${MYTH_COMPARISONS.length})` },
              { id: 'korrigiert', label: 'Korrigiert' },
              { id: 'differenziert', label: 'Differenziert' },
              { id: 'bestaetigt', label: 'Bestätigt' },
            ] as { id: 'alle' | VerdictType; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filteredMyths.map((myth) => (
          <article key={myth.id} className="card">
            <div className="row-between">
              <span className="small-note mono">{myth.topic}</span>
              <VerdictBadge verdict={myth.verdict} />
            </div>

            <div className="contrast-grid">
              <div className="contrast-block claim">
                <span className="contrast-label">Behauptung / Kurzform</span>
                {myth.claim}
              </div>
              <div className="contrast-block reality">
                <span className="contrast-label">Wissenschaftlicher Stand</span>
                {myth.reality}
              </div>
            </div>

            <p className="muted" style={{ fontSize: '0.84rem' }}>
              <strong>Praxis-Fazit:</strong> {myth.practicalTakeaway}
            </p>

            <div className="row-between">
              <span className="small-note mono">{myth.sourceLabel}</span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onOpenModule(myth.moduleId)}
              >
                Modul <ArrowRight size={13} />
              </button>
            </div>
          </article>
        ))}
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 className="section-title">Literaturverzeichnis ({filteredCitations.length})</h2>
        <div className="search-wrap">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Autor, Jahr oder Thema filtern…"
            value={citQuery}
            onChange={(e) => setCitQuery(e.target.value)}
          />
          {citQuery && (
            <button
              type="button"
              className="search-clear"
              aria-label="Suche leeren"
              onClick={() => setCitQuery('')}
            >
              <X size={15} />
            </button>
          )}
        </div>
        <div className="check-list">
          {filteredCitations.map((c) => (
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
                  style={{ color: 'var(--accent-primary-ink)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  Zur Quelle <ExternalLink size={12} />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
