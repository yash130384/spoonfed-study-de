import { BookmarkCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { NutritionLab } from '../components/NutritionLab';
import { VerdictBadge } from '../components/VerdictBadge';
import { WimHofLab } from '../components/WimHofLab';
import { CATEGORY_MAP, KNOWLEDGE_MODULES } from '../data/knowledge';
import { formatDateIso } from '../lib/sm2';
import { createEmptyNutritionDay } from '../lib/storage';
import type {
  AppState,
  FitState,
  HealthSection,
  KnowledgeModule,
  ModuleProgress,
  NutritionDay,
  WimHofSessionEntry,
} from '../types/app';

interface HealthViewProps {
  section: HealthSection;
  state: AppState;
  progressMap: Record<string, ModuleProgress>;
  onChangeSection: (section: HealthSection) => void;
  onUpdateNutrition: (patch: Partial<NutritionDay>) => void;
  onLogWimHof: (entry: Omit<WimHofSessionEntry, 'id'>) => void;
  onChangeFit: (patch: Partial<FitState>) => void;
  onSelectModule: (mod: KnowledgeModule) => void;
}

const SECTION_TABS: { id: HealthSection; label: string }[] = [
  { id: 'ernaehrung', label: 'Ernährung' },
  { id: 'wim-hof', label: 'Wim Hof' },
  { id: 'wissen', label: 'Wissen' },
];

export function HealthView({
  section,
  state,
  progressMap,
  onChangeSection,
  onUpdateNutrition,
  onLogWimHof,
  onChangeFit,
  onSelectModule,
}: HealthViewProps) {
  const today = formatDateIso();
  const todayNutrition =
    state.nutritionCheckins[today] ?? createEmptyNutritionDay(today);

  const healthModules = KNOWLEDGE_MODULES.filter(
    (m) => m.pillar === 'gesundheit'
  );

  return (
    <>
      <header className="pillar-header pillar-gesundheit">
        <span className="page-eyebrow">Säule 2 · Gesundheit</span>
        <h1 className="page-title">Gesundheit &amp; Vitalität</h1>
        <p className="page-lead">
          Alltagstaugliche Ernährung &amp; Hydration, Wim-Hof-Atem- und Kältepraxis sowie
          evidenzgeprüfte Gesundheitsmodule.
        </p>
      </header>

      <div
        className="segmented cols-3"
        role="tablist"
        aria-label="Bereiche der Säule Gesundheit"
      >
        {SECTION_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={section === tab.id}
            className={section === tab.id ? 'active' : ''}
            onClick={() => onChangeSection(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {section === 'ernaehrung' && (
        <NutritionLab
          todayNutrition={todayNutrition}
          fit={state.fit}
          onUpdateNutrition={onUpdateNutrition}
          onChangeFit={onChangeFit}
        />
      )}

      {section === 'wim-hof' && (
        <WimHofLab logs={state.wimHofLogs} onLogSession={onLogWimHof} />
      )}

      {section === 'wissen' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {healthModules.map((mod) => {
            const p = progressMap[mod.id];
            const cat = CATEGORY_MAP[mod.categoryId];
            return (
              <button
                key={mod.id}
                type="button"
                className="card clickable module-card"
                onClick={() => onSelectModule(mod)}
              >
                <div className="module-meta">
                  <span>{cat?.shortName}</span>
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
          })}
        </div>
      )}
    </>
  );
}
