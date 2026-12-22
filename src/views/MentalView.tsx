import {
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { FlashcardLab } from '../components/FlashcardLab';
import { FocusTimerSuite } from '../components/FocusTimerSuite';
import { HabitTracker } from '../components/HabitTracker';
import { LifeWeeksView } from '../components/LifeWeeksView';
import { VerdictBadge } from '../components/VerdictBadge';
import { CATEGORY_MAP, KNOWLEDGE_MODULES } from '../data/knowledge';
import type {
  AppState,
  DailyCheckin,
  HabitComplexity,
  KnowledgeModule,
  MentalLearnSub,
  MentalSection,
  ModuleProgress,
  TimerMode,
} from '../types/app';

interface MentalViewProps {
  section: MentalSection;
  learnSub: MentalLearnSub;
  timerMode: TimerMode;
  state: AppState;
  todayCheckin: DailyCheckin;
  progressMap: Record<string, ModuleProgress>;
  onChangeSection: (section: MentalSection) => void;
  onChangeLearnSub: (sub: MentalLearnSub) => void;
  onCompleteSession: (mode: TimerMode, durationSeconds: number, note?: string) => void;
  onSavePlankBest: (seconds: number) => void;
  onSaveHypnagogicNote: (problem: string, insight: string) => void;
  onUpdateCheckin: (patch: Partial<DailyCheckin>) => void;
  onReviewCard: (cardId: string, quality: number) => void;
  onAddCard: (front: string, back: string, deck: string) => void;
  onDeleteCard: (cardId: string) => void;
  onAddPalace: (title: string, description: string) => void;
  onAddAnchor: (palaceId: string, location: string, item: string, imagery: string) => void;
  onDeleteAnchor: (palaceId: string, anchorId: string) => void;
  onToggleHabitToday: (habitId: string) => void;
  onAddHabit: (name: string, cue: string, complexity: HabitComplexity) => void;
  onDeleteHabit: (habitId: string) => void;
  onEarnPaperclip: () => void;
  onAddReward: (label: string) => void;
  onDeleteReward: (id: string) => void;
  onUpdateBirthYear: (year: number) => void;
  onSelectModule: (mod: KnowledgeModule) => void;
}

const SECTION_TABS: { id: MentalSection; label: string }[] = [
  { id: 'fokus', label: 'Fokus' },
  { id: 'erholung', label: 'Erholung' },
  { id: 'lernen', label: 'Lernen & Habits' },
];

const LEARN_SUB_TABS: { id: MentalLearnSub; label: string }[] = [
  { id: 'recall', label: 'Karten' },
  { id: 'habits', label: 'Habits' },
  { id: 'leben', label: 'Leben' },
];

const RECOVERY_PILLARS: {
  key: 'recoveryDetachment' | 'recoveryRelaxation' | 'recoveryMastery' | 'recoveryControl';
  title: string;
}[] = [
  { key: 'recoveryDetachment', title: 'Abschalten (gedanklich frei von Arbeit/Studium)' },
  { key: 'recoveryRelaxation', title: 'Entspannung (Ruhe, Musik, Dehnen, Natur)' },
  { key: 'recoveryMastery', title: 'Mastery (forderndes Hobby mit Wachstum)' },
  { key: 'recoveryControl', title: 'Kontrolle (bewusst selbstbestimmte Freizeit)' },
];

interface ModuleListSectionProps {
  title: string;
  modules: KnowledgeModule[];
  progressMap: Record<string, ModuleProgress>;
  onSelectModule: (mod: KnowledgeModule) => void;
  initialLimit?: number;
}

function MentalModuleList({
  title,
  modules,
  progressMap,
  onSelectModule,
  initialLimit = 6,
}: ModuleListSectionProps) {
  const [expanded, setExpanded] = useState(false);

  if (modules.length === 0) return null;

  const visibleModules = expanded ? modules : modules.slice(0, initialLimit);
  const hasMore = modules.length > initialLimit;

  return (
    <section className="card">
      <div className="row-between">
        <div>
          <h2 className="section-title">{title}</h2>
          <p className="small-note">{modules.length} Module aus der Wissensbibliothek</p>
        </div>
        <span className="pillar-badge pillar-mental">Mental</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {visibleModules.map((mod) => {
          const p = progressMap[mod.id];
          const cat = CATEGORY_MAP[mod.categoryId];
          return (
            <button
              key={mod.id}
              type="button"
              className="quick-finder-item"
              onClick={() => onSelectModule(mod)}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, flex: 1 }}>
                <div className="row-wrap" style={{ gap: 6 }}>
                  <span className="small-note mono">{cat?.shortName}</span>
                  <VerdictBadge verdict={mod.verdict} label={mod.verdictLabel} />
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.32, color: 'var(--text-primary)' }}>
                  {mod.title}
                </div>
                <div className="small-note" style={{ lineHeight: 1.35 }}>
                  {mod.subtitle}
                </div>
              </div>
              <div className="module-status-icons" style={{ flexShrink: 0 }}>
                {p?.bookmarked && <BookmarkCheck size={14} aria-label="Gemerkt" />}
                {p?.read && <CheckCircle2 size={14} aria-label="Gelesen" />}
                <ChevronRight size={16} color="var(--text-muted)" />
              </div>
            </button>
          );
        })}
      </div>

      {hasMore && (
        <button
          type="button"
          className="btn btn-secondary btn-sm btn-full"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          {expanded ? 'Weniger anzeigen' : `Alle ${modules.length} Module anzeigen`}
        </button>
      )}
    </section>
  );
}

export function MentalView({
  section,
  learnSub,
  timerMode,
  state,
  todayCheckin,
  progressMap,
  onChangeSection,
  onChangeLearnSub,
  onCompleteSession,
  onSavePlankBest,
  onSaveHypnagogicNote,
  onUpdateCheckin,
  onReviewCard,
  onAddCard,
  onDeleteCard,
  onAddPalace,
  onAddAnchor,
  onDeleteAnchor,
  onToggleHabitToday,
  onAddHabit,
  onDeleteHabit,
  onEarnPaperclip,
  onAddReward,
  onDeleteReward,
  onUpdateBirthYear,
  onSelectModule,
}: MentalViewProps) {
  const focusModules = useMemo(
    () =>
      KNOWLEDGE_MODULES.filter(
        (m) =>
          m.pillar === 'mental' &&
          (m.categoryId === 'prokrastination' ||
            m.categoryId === 'disziplin' ||
            m.categoryId === 'produktivitaet')
      ),
    []
  );

  const recoveryModules = useMemo(
    () =>
      KNOWLEDGE_MODULES.filter(
        (m) =>
          m.pillar === 'mental' &&
          (m.categoryId === 'schlaf' || m.categoryId === 'mindset')
      ),
    []
  );

  const learnModules = useMemo(
    () =>
      KNOWLEDGE_MODULES.filter(
        (m) =>
          m.pillar === 'mental' &&
          (m.categoryId === 'lernen' || m.categoryId === 'gewohnheiten')
      ),
    []
  );

  const recoveryCompleted = RECOVERY_PILLARS.filter((item) => todayCheckin[item.key]).length;
  const focusInitialMode: TimerMode =
    timerMode === 'urge' || timerMode === 'hypnagogic' ? timerMode : 'focus';

  return (
    <>
      <header className="pillar-header pillar-mental">
        <span className="page-eyebrow" style={{ color: 'var(--pillar-mental-ink)' }}>
          Säule 3 · Mental
        </span>
        <h1 className="page-title">Mental: Fokus & Erholung</h1>
        <p className="page-lead">
          Tiefe Konzentration ohne Reizflut, gezielte Regeneration und langfristiges Lernen mit
          Active Recall & Gewohnheitssystemen.
        </p>
      </header>

      <div className="segmented cols-3" role="tablist" aria-label="Mental-Bereiche">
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

      {section === 'fokus' && (
        <>
          <FocusTimerSuite
            key={focusInitialMode}
            initialMode={focusInitialMode}
            allowedModes={['focus', 'urge', 'hypnagogic']}
            plankBestSeconds={state.plankBestSeconds}
            hypnagogicNotes={state.hypnagogicNotes}
            sessions={state.sessions}
            onCompleteSession={onCompleteSession}
            onSavePlankBest={onSavePlankBest}
            onSaveHypnagogicNote={onSaveHypnagogicNote}
          />
          <MentalModuleList
            title="Wissen zu Fokus, Disziplin & Produktivität"
            modules={focusModules}
            progressMap={progressMap}
            onSelectModule={onSelectModule}
            initialLimit={6}
          />
        </>
      )}

      {section === 'erholung' && (
        <>
          <FocusTimerSuite
            key="mental-nap"
            initialMode="nap"
            allowedModes={['nap']}
            plankBestSeconds={state.plankBestSeconds}
            hypnagogicNotes={state.hypnagogicNotes}
            sessions={state.sessions}
            onCompleteSession={onCompleteSession}
            onSavePlankBest={onSavePlankBest}
            onSaveHypnagogicNote={onSaveHypnagogicNote}
          />

          <section className="card">
            <div className="row-between">
              <div>
                <h2 className="section-title">4 Säulen der Erholung</h2>
                <p className="small-note">
                  Sonnentag & Fritz (2007) – passives Scrollen zählt nicht als echte Pause.
                </p>
              </div>
              <span className="tag-mini mono">{recoveryCompleted}/4</span>
            </div>
            <div className="check-list">
              {RECOVERY_PILLARS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className="check-row"
                  onClick={() => onUpdateCheckin({ [item.key]: !todayCheckin[item.key] })}
                >
                  <span className={`check-box ${todayCheckin[item.key] ? 'checked' : ''}`}>
                    {todayCheckin[item.key] && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span className={`check-title ${todayCheckin[item.key] ? 'done' : ''}`}>
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <div>
              <h2 className="section-title">Abendroutine</h2>
              <p className="small-note">
                Kopf vor dem Schlafen entlasten und den ersten Gedanken für morgen bewusst setzen.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              <div className="field">
                <label htmlFor="mental-brain-dump">
                  5-Min-Brain-Dump für morgen (Scullin et al. 2018)
                </label>
                <textarea
                  id="mental-brain-dump"
                  className="textarea"
                  placeholder="Konkrete offene Aufgaben für morgen hier auslagern…"
                  value={todayCheckin.brainDump}
                  onChange={(e) => onUpdateCheckin({ brainDump: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="mental-thought-evening">
                  Thought Sandwich – Letzter Gedanke abends (Dankbarkeit)
                </label>
                <input
                  id="mental-thought-evening"
                  className="input"
                  placeholder="Wofür bist du heute ehrlich dankbar?"
                  value={todayCheckin.thoughtEvening}
                  onChange={(e) => onUpdateCheckin({ thoughtEvening: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="mental-thought-morning">
                  Erster Gedanke morgen früh (Vorfreude / Fokus)
                </label>
                <input
                  id="mental-thought-morning"
                  className="input"
                  placeholder="Worauf möchtest du morgen als Erstes zusteuern?"
                  value={todayCheckin.thoughtMorning}
                  onChange={(e) => onUpdateCheckin({ thoughtMorning: e.target.value })}
                />
              </div>
            </div>
          </section>

          <MentalModuleList
            title="Wissen zu Schlaf, Erholung & Mindset"
            modules={recoveryModules}
            progressMap={progressMap}
            onSelectModule={onSelectModule}
            initialLimit={6}
          />
        </>
      )}

      {section === 'lernen' && (
        <>
          <div className="segmented cols-3" role="tablist" aria-label="Lernen und Gewohnheiten">
            {LEARN_SUB_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={learnSub === tab.id}
                className={learnSub === tab.id ? 'active' : ''}
                onClick={() => onChangeLearnSub(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {learnSub === 'recall' && (
            <FlashcardLab
              cards={state.cards}
              palaces={state.palaces}
              onReviewCard={onReviewCard}
              onAddCard={onAddCard}
              onDeleteCard={onDeleteCard}
              onAddPalace={onAddPalace}
              onAddAnchor={onAddAnchor}
              onDeleteAnchor={onDeleteAnchor}
            />
          )}

          {learnSub === 'habits' && (
            <HabitTracker
              habits={state.habits}
              paperclips={state.paperclips}
              rewards={state.rewards}
              onToggleHabitToday={onToggleHabitToday}
              onAddHabit={onAddHabit}
              onDeleteHabit={onDeleteHabit}
              onEarnPaperclip={onEarnPaperclip}
              onAddReward={onAddReward}
              onDeleteReward={onDeleteReward}
            />
          )}

          {learnSub === 'leben' && (
            <LifeWeeksView
              birthYear={state.settings.birthYear}
              onUpdateBirthYear={onUpdateBirthYear}
            />
          )}

          <MentalModuleList
            title="Wissen zu Lernen & Gewohnheiten"
            modules={learnModules}
            progressMap={progressMap}
            onSelectModule={onSelectModule}
            initialLimit={6}
          />
        </>
      )}
    </>
  );
}
