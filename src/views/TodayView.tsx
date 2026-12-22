import {
  Brain,
  Check,
  ChevronRight,
  Dumbbell,
  Edit3,
  HeartPulse,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { KNOWLEDGE_MODULES, PILLAR_MAP } from '../data/knowledge';
import { getDaysUntil } from '../lib/analytics';
import {
  getChronotypeLabel,
  getCurrentEnergySlot,
  getEnergyAdvice,
  getEnergyProfile,
  sortTasksForEnergy,
} from '../lib/energy';
import { formatDateIso } from '../lib/sm2';
import type {
  Chronotype,
  DailyCheckin,
  ImpactTask,
  KnowledgeModule,
  LinkedTool,
  PillarId,
  Supergoal,
} from '../types/app';

interface TodayViewProps {
  displayName: string;
  chronotype: Chronotype;
  supergoal: Supergoal;
  tasks: ImpactTask[];
  checkin: DailyCheckin;
  focusMinutesToday: number;
  dueCardsCount: number;
  workoutsThisWeek: number;
  yogaDoneThisWeek: number;
  waterGlassesToday: number;
  latestWeightKg: number | null;
  wimHofSessionsCount: number;
  onUpdateSupergoal: (next: Supergoal) => void;
  onAddTask: (title: string, impact: 1 | 2 | 3, energy: 1 | 2 | 3, isVip: boolean) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onUpdateCheckin: (patch: Partial<DailyCheckin>) => void;
  onOpenTool: (tool: LinkedTool) => void;
  onSelectModule: (mod: KnowledgeModule) => void;
  onOpenKnowledge: () => void;
}

interface QuickToolEntry {
  id: string;
  title: string;
  subtitle: string;
  pillar: PillarId | 'wissen';
  keywords: string;
  tool?: LinkedTool;
  isKnowledgeHub?: boolean;
}

const QUICK_TOOLS: QuickToolEntry[] = [
  {
    id: 'tool-mark-lauren',
    title: 'Mark Lauren Fit ohne Geräte',
    subtitle: 'Körper · Eigengewicht mit Leiter, Supersatz & Zirkel',
    pillar: 'koerper',
    keywords: 'mark lauren bodyweight eigengewicht leiter supersatz intervall zirkel kraft training',
    tool: { tab: 'koerper', section: 'mark-lauren', label: 'Mark Lauren Fit ohne Geräte' },
  },
  {
    id: 'tool-10-min-fit',
    title: '10-Min-Fit & Gang-Training',
    subtitle: 'Körper · Pareto-Workout mit 4 Gängen',
    pillar: 'koerper',
    keywords: '10 min fit pareto workout gang kettlebell training ganzkoerper',
    tool: { tab: 'koerper', section: 'pareto', timerMode: 'workout', label: '10-Min-Fit & Gang-Training' },
  },
  {
    id: 'tool-plank',
    title: 'Plank',
    subtitle: 'Körper · +5-Sek.-Protokoll für Rumpfspannung',
    pillar: 'koerper',
    keywords: 'plank unterarmstuetz rumpf core spannung sekunden',
    tool: { tab: 'koerper', section: 'pareto', timerMode: 'plank', label: 'Plank' },
  },
  {
    id: 'tool-rest-yoga',
    title: 'Rest & 12-Min-Yoga',
    subtitle: 'Körper · Wechsel-Flows A/B & Wochen-Check',
    pillar: 'koerper',
    keywords: 'rest 12 min yoga flow beweglichkeit mobilitaet regeneration',
    tool: { tab: 'koerper', section: 'rest', timerMode: 'workout', label: 'Rest & 12-Min-Yoga' },
  },
  {
    id: 'tool-nutrition-water',
    title: 'Ernährung & Wasser',
    subtitle: 'Gesundheit · Protein-Anker, Hydration & Alltagscheck',
    pillar: 'gesundheit',
    keywords: 'ernaehrung wasser glaeser trinken hydration protein gemuese vollkorn koffein',
    tool: { tab: 'gesundheit', section: 'ernaehrung', label: 'Ernährung & Wasser' },
  },
  {
    id: 'tool-weight',
    title: 'Abnehmen & Gewicht',
    subtitle: 'Gesundheit · Energiebilanz, Kalorienbedarf & Verlauf',
    pillar: 'gesundheit',
    keywords: 'abnehmen gewicht kg kalorien defizit energiebilanz neat waage',
    tool: { tab: 'gesundheit', section: 'ernaehrung', label: 'Abnehmen & Gewicht' },
  },
  {
    id: 'tool-wim-hof',
    title: 'Wim Hof Atmung & Kälte',
    subtitle: 'Gesundheit · Geführte Atemrunden, Retention & Kalte Dusche',
    pillar: 'gesundheit',
    keywords: 'wim hof atmung kaelte kalte dusche atempause retention sicherheit',
    tool: { tab: 'gesundheit', section: 'wim-hof', label: 'Wim Hof Atmung & Kälte' },
  },
  {
    id: 'tool-focus-timer',
    title: 'Fokus-Timer',
    subtitle: 'Mental · 25 / 50 / 90 Min. Single-Tasking-Blöcke',
    pillar: 'mental',
    keywords: 'fokus timer pomodoro konzentration block arbeit pause',
    tool: { tab: 'mental', section: 'fokus', timerMode: 'focus', label: 'Fokus-Timer' },
  },
  {
    id: 'tool-urge-surfing',
    title: 'Urge Surfing',
    subtitle: 'Mental · 3-Min.-Impuls-Welle gegen Ablenkung',
    pillar: 'mental',
    keywords: 'urge surfing impuls drang smartphone ablenkung prokrastination',
    tool: { tab: 'mental', section: 'fokus', timerMode: 'urge', label: 'Urge Surfing' },
  },
  {
    id: 'tool-hypnagogic',
    title: 'N1-Hypnagogik',
    subtitle: 'Mental · 8-Min.-Kreativ-Dämmerphase mit Ideen-Notiz',
    pillar: 'mental',
    keywords: 'n1 hypnagogik kreativitaet idee daemmerphase problem',
    tool: { tab: 'mental', section: 'fokus', timerMode: 'hypnagogic', label: 'N1-Hypnagogik' },
  },
  {
    id: 'tool-power-nap',
    title: 'Power-Nap',
    subtitle: 'Mental · 10 / 20 / 90 Min. ohne Tiefschlaf-Trägheit',
    pillar: 'mental',
    keywords: 'power nap mittagsschlaf erholung wachheit 10 min 20 min',
    tool: { tab: 'mental', section: 'erholung', timerMode: 'nap', label: 'Power-Nap' },
  },
  {
    id: 'tool-evening-recovery',
    title: 'Abendroutine & Erholung',
    subtitle: 'Mental · 4 Säulen der Erholung, Brain Dump & Thought Sandwich',
    pillar: 'mental',
    keywords: 'abendroutine erholung 4 saeulen brain dump thought sandwich schlaf dankbarkeit',
    tool: { tab: 'mental', section: 'erholung', label: 'Abendroutine & Erholung' },
  },
  {
    id: 'tool-flashcards',
    title: 'Lernkarten (Active Recall)',
    subtitle: 'Mental · SM-2 Wiederholung & Gedächtnispalast',
    pillar: 'mental',
    keywords: 'lernkarten active recall sm-2 spaced repetition gedaechtnispalast loci',
    tool: { tab: 'mental', section: 'lernen', learnSub: 'recall', label: 'Lernkarten (Active Recall)' },
  },
  {
    id: 'tool-habits',
    title: 'Habits & Büroklammer',
    subtitle: 'Mental · War Log, 66-Tage-Modell & Belohnungsrad',
    pillar: 'mental',
    keywords: 'habits gewohnheiten bueroklammer war log belohnung system',
    tool: { tab: 'mental', section: 'lernen', learnSub: 'habits', label: 'Habits & Büroklammer' },
  },
  {
    id: 'tool-life-weeks',
    title: 'Lebenswochen',
    subtitle: 'Mental · 85-Jahre-Wochenraster für klare Prioritäten',
    pillar: 'mental',
    keywords: 'lebenswochen jahrgang perspektive wochen zeit prioritaet',
    tool: { tab: 'mental', section: 'lernen', learnSub: 'leben', label: 'Lebenswochen' },
  },
  {
    id: 'tool-knowledge-hub',
    title: 'Wissensbibliothek & Faktencheck',
    subtitle: `Alle 3 Säulen · ${KNOWLEDGE_MODULES.length} Module, Primärstudien & Mythen-Check`,
    pillar: 'wissen',
    keywords: 'wissensbibliothek faktencheck studien mythen quiz module bibliothek quellen',
    isKnowledgeHub: true,
  },
];

type QuickFinderResult =
  | {
      kind: 'tool';
      id: string;
      title: string;
      subtitle: string;
      pillar: PillarId | 'wissen';
      entry: QuickToolEntry;
    }
  | {
      kind: 'module';
      id: string;
      title: string;
      subtitle: string;
      pillar: PillarId;
      module: KnowledgeModule;
    };

export function TodayView({
  displayName,
  chronotype,
  supergoal,
  tasks,
  checkin,
  focusMinutesToday,
  dueCardsCount,
  workoutsThisWeek,
  yogaDoneThisWeek,
  waterGlassesToday,
  latestWeightKg,
  wimHofSessionsCount,
  onUpdateSupergoal,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onUpdateCheckin,
  onOpenTool,
  onSelectModule,
  onOpenKnowledge,
}: TodayViewProps) {
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState(supergoal);
  const [showAddTask, setShowAddTask] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [impact, setImpact] = useState<1 | 2 | 3>(2);
  const [energy, setEnergy] = useState<1 | 2 | 3>(2);
  const [isVip, setIsVip] = useState(false);
  const [checkinTab, setCheckinTab] = useState<'morgen' | 'erholung' | 'abend'>('morgen');
  const [finderQuery, setFinderQuery] = useState('');
  const [now] = useState(() => new Date());

  const hour = now.getHours();
  const greeting =
    hour < 11 ? 'Guten Morgen' : hour < 17 ? 'Guten Tag' : 'Guten Abend';
  const nameSuffix = displayName.trim() ? `, ${displayName.trim()}` : '';

  const slots = getEnergyProfile(chronotype);
  const currentSlot = getCurrentEnergySlot(chronotype, hour);
  const advice = getEnergyAdvice(currentSlot.level);
  const sortedTasks = sortTasksForEnergy(tasks, currentSlot.level);
  const daysLeft = getDaysUntil(supergoal.deadlineDate, formatDateIso());

  const finderResults = useMemo<QuickFinderResult[]>(() => {
    const q = finderQuery.trim().toLowerCase();
    if (!q) return [];

    const toolMatches: QuickFinderResult[] = QUICK_TOOLS.filter((item) =>
      [item.title, item.subtitle, item.keywords].join(' ').toLowerCase().includes(q)
    ).map((entry) => ({
      kind: 'tool',
      id: entry.id,
      title: entry.title,
      subtitle: entry.subtitle,
      pillar: entry.pillar,
      entry,
    }));

    const moduleMatches: QuickFinderResult[] = KNOWLEDGE_MODULES.filter((mod) =>
      [mod.title, mod.subtitle, ...mod.keywords].join(' ').toLowerCase().includes(q)
    ).map((mod) => ({
      kind: 'module',
      id: `mod-${mod.id}`,
      title: mod.title,
      subtitle: `Wissensmodul · ${mod.subtitle}`,
      pillar: mod.pillar,
      module: mod,
    }));

    return [...toolMatches, ...moduleMatches].slice(0, 8);
  }, [finderQuery]);

  const saveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSupergoal({ ...goalDraft, updatedAt: new Date().toISOString() });
    setEditingGoal(false);
  };

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAddTask(taskTitle.trim(), impact, energy, isVip);
    setTaskTitle('');
    setImpact(2);
    setEnergy(2);
    setIsVip(false);
    setShowAddTask(false);
  };

  const healthSecondaryStat =
    latestWeightKg !== null
      ? `${latestWeightKg.toFixed(1).replace('.', ',')} kg`
      : `${wimHofSessionsCount} Wim-Hof-Sessions`;

  return (
    <>
      <header className="page-heading">
        <span className="page-eyebrow">
          Zentrale ·{' '}
          {now.toLocaleDateString('de-DE', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </span>
        <h1 className="page-title">
          {greeting}
          {nameSuffix}
        </h1>
        <p className="page-lead">
          {advice.label} ({getChronotypeLabel(chronotype)}): {advice.hint}
        </p>
      </header>

      {/* 3-Säulen-Übersicht */}
      <section className="pillar-grid" aria-label="Die 3 Säulen">
        <button
          type="button"
          className="pillar-card pillar-koerper"
          onClick={() =>
            onOpenTool({ tab: 'koerper', section: 'mark-lauren', label: 'Körper öffnen' })
          }
        >
          <div className="row-between">
            <span className="pillar-badge pillar-koerper">
              <Dumbbell size={12} aria-hidden="true" /> Säule 1 · Körper
            </span>
            <ChevronRight size={16} color="var(--text-muted)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div className="card-title">Kraft, Bewegung & Yoga</div>
            <div className="small-note mono">
              {workoutsThisWeek} Trainings/W. · Yoga {yogaDoneThisWeek}/2
            </div>
          </div>
        </button>

        <button
          type="button"
          className="pillar-card pillar-gesundheit"
          onClick={() =>
            onOpenTool({ tab: 'gesundheit', section: 'ernaehrung', label: 'Gesundheit öffnen' })
          }
        >
          <div className="row-between">
            <span className="pillar-badge pillar-gesundheit">
              <HeartPulse size={12} aria-hidden="true" /> Säule 2 · Gesundheit
            </span>
            <ChevronRight size={16} color="var(--text-muted)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div className="card-title">Ernährung, Atmung & Kälte</div>
            <div className="small-note mono">
              {waterGlassesToday}/8 Gläser · {healthSecondaryStat}
            </div>
          </div>
        </button>

        <button
          type="button"
          className="pillar-card pillar-mental"
          onClick={() =>
            onOpenTool({
              tab: 'mental',
              section: 'fokus',
              timerMode: 'focus',
              label: 'Mental öffnen',
            })
          }
        >
          <div className="row-between">
            <span className="pillar-badge pillar-mental">
              <Brain size={12} aria-hidden="true" /> Säule 3 · Mental
            </span>
            <ChevronRight size={16} color="var(--text-muted)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div className="card-title">Fokus, Erholung & Lernen</div>
            <div className="small-note mono">
              {focusMinutesToday} Min. Fokus · {dueCardsCount} Karten fällig
            </div>
          </div>
        </button>
      </section>

      {/* Schnell-Finder („Was suchst du?“) */}
      <section className="card" aria-label="Schnell-Finder">
        <div className="row-between">
          <h2 className="section-title">Was suchst du?</h2>
          <span className="small-note mono">Tools & Wissen</span>
        </div>
        <div className="search-wrap">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Schnell-Finder (z. B. Yoga, Wim Hof, Plank, Fokus, Dopamin…)"
            aria-label="Schnell-Finder durchsuchen"
            value={finderQuery}
            onChange={(e) => setFinderQuery(e.target.value)}
          />
          {finderQuery && (
            <button
              type="button"
              className="search-clear"
              aria-label="Suche leeren"
              onClick={() => setFinderQuery('')}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {finderQuery.trim().length > 0 && (
          <div className="quick-finder-results">
            {finderResults.length === 0 ? (
              <p className="small-note" style={{ padding: '4px 2px' }}>
                Keine Treffer für „{finderQuery.trim()}“.
              </p>
            ) : (
              finderResults.map((res) => (
                <button
                  key={res.id}
                  type="button"
                  className="quick-finder-item"
                  onClick={() => {
                    if (res.kind === 'module') {
                      onSelectModule(res.module);
                    } else if (res.entry.isKnowledgeHub) {
                      onOpenKnowledge();
                    } else if (res.entry.tool) {
                      onOpenTool(res.entry.tool);
                    }
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, flex: 1 }}>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      {res.pillar === 'wissen' ? (
                        <span className="tag-mini">Wissen</span>
                      ) : (
                        <span className={`pillar-badge pillar-${res.pillar}`}>
                          {PILLAR_MAP[res.pillar].shortName}
                        </span>
                      )}
                      <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                        {res.title}
                      </span>
                    </div>
                    <span className="small-note" style={{ lineHeight: 1.32 }}>
                      {res.subtitle}
                    </span>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                </button>
              ))
            )}
          </div>
        )}
      </section>

      <div className="stat-row">
        <button
          type="button"
          className="stat-tile"
          style={{ textAlign: 'left' }}
          onClick={() =>
            onOpenTool({
              tab: 'mental',
              section: 'fokus',
              timerMode: 'focus',
              label: 'Fokus-Timer',
            })
          }
        >
          <span className="stat-value">{focusMinutesToday} Min.</span>
          <span className="stat-label">Fokus heute</span>
        </button>
        <button
          type="button"
          className="stat-tile"
          style={{ textAlign: 'left' }}
          onClick={() =>
            onOpenTool({
              tab: 'mental',
              section: 'lernen',
              learnSub: 'recall',
              label: 'Lernkarten',
            })
          }
        >
          <span className="stat-value">{dueCardsCount}</span>
          <span className="stat-label">Karten fällig</span>
        </button>
        <div className="stat-tile">
          <span className="stat-value">{daysLeft >= 0 ? `${daysLeft} T.` : 'Fällig'}</span>
          <span className="stat-label">7-Tage-Frist</span>
        </div>
      </div>

      {/* Energie-Kurve nach Chronotyp */}
      <section className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title">Dein Tages-Energiezyklus</h2>
            <p className="small-note">Angepasst an deinen Chronotyp · aktuelle Stunde hervorgehoben</p>
          </div>
          <span className="tag-mini mono">{String(hour).padStart(2, '0')}:00</span>
        </div>
        <div className="energy-bars" aria-label="Tages-Energiekurve">
          {slots.map((s) => {
            const isCurr = s.hour === currentSlot.hour;
            return (
              <div key={s.hour} className="energy-col">
                <div
                  className={`energy-bar ${isCurr ? 'current' : ''}`}
                  style={{ height: `${s.heightPct}%` }}
                  title={`${s.label}:00 – Level ${s.level}/3`}
                />
                <span className={`energy-hour ${isCurr ? 'current' : ''}`}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 90-Tage-Superziel & Silent-Boss-Abgabe */}
      <section className="card">
        <div className="row-between">
          <h2 className="section-title">90-Tage-Superziel & Silent Boss</h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Superziel bearbeiten"
            onClick={() => {
              setGoalDraft(supergoal);
              setEditingGoal((prev) => !prev);
            }}
          >
            <Edit3 size={16} />
          </button>
        </div>

        {!editingGoal ? (
          <>
            <p style={{ fontWeight: 600, fontSize: '0.96rem', lineHeight: 1.38 }}>{supergoal.title}</p>
            <button
              type="button"
              className="check-row"
              onClick={() =>
                onUpdateSupergoal({
                  ...supergoal,
                  completed: !supergoal.completed,
                  updatedAt: new Date().toISOString(),
                })
              }
            >
              <span className={`check-box ${supergoal.completed ? 'checked' : ''}`}>
                {supergoal.completed && <Check size={14} strokeWidth={3} />}
              </span>
              <div className="check-content">
                <div className={`check-title ${supergoal.completed ? 'done' : ''}`}>
                  7-Tage-Abgabe: {supergoal.milestone7d}
                </div>
                <div className="check-meta">
                  <span>Zieldatum: {supergoal.deadlineDate}</span>
                  <span>·</span>
                  <span>{daysLeft >= 0 ? `noch ${daysLeft} Tage` : 'Frist erreicht – neu planen!'}</span>
                </div>
              </div>
            </button>
          </>
        ) : (
          <form onSubmit={saveGoal} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="field">
              <label htmlFor="sg-title">90-Tage-Superziel</label>
              <input
                id="sg-title"
                className="input"
                value={goalDraft.title}
                onChange={(e) => setGoalDraft({ ...goalDraft, title: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="sg-milestone">Konkretes 7-Tage-Ergebnis (Silent Boss)</label>
              <input
                id="sg-milestone"
                className="input"
                value={goalDraft.milestone7d}
                onChange={(e) => setGoalDraft({ ...goalDraft, milestone7d: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="sg-date">Fristdatum</label>
              <input
                id="sg-date"
                type="date"
                className="input"
                value={goalDraft.deadlineDate}
                onChange={(e) => setGoalDraft({ ...goalDraft, deadlineDate: e.target.value })}
              />
            </div>
            <div className="form-row">
              <button type="button" className="btn btn-secondary" onClick={() => setEditingGoal(false)}>
                Abbrechen
              </button>
              <button type="submit" className="btn btn-primary">
                Speichern
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Impact-Energy-Matrix */}
      <section className="card">
        <div className="row-between">
          <div>
            <h2 className="section-title">Impact-Energy-Matrix</h2>
            <p className="small-note">Sortiert passend zu deinem aktuellen Energie-Level</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowAddTask((prev) => !prev)}
          >
            {showAddTask ? <X size={15} /> : <Plus size={15} />}
            {showAddTask ? 'Schließen' : 'Aufgabe'}
          </button>
        </div>

        {showAddTask && (
          <form onSubmit={submitTask} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="field">
              <label htmlFor="task-title">Was steht an?</label>
              <input
                id="task-title"
                className="input"
                placeholder="z. B. 20%-Entwurf für Präsentation schreiben"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
              />
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="task-impact">Wirkung (Impact)</label>
                <select
                  id="task-impact"
                  className="select"
                  value={impact}
                  onChange={(e) => setImpact(Number(e.target.value) as 1 | 2 | 3)}
                >
                  <option value={3}>3 – Hoch</option>
                  <option value={2}>2 – Mittel</option>
                  <option value={1}>1 – Niedrig</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="task-energy">Energiebedarf</label>
                <select
                  id="task-energy"
                  className="select"
                  value={energy}
                  onChange={(e) => setEnergy(Number(e.target.value) as 1 | 2 | 3)}
                >
                  <option value={3}>3 – Intensiv</option>
                  <option value={2}>2 – Normal</option>
                  <option value={1}>1 – Leicht</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              className="check-row"
              onClick={() => setIsVip((prev) => !prev)}
            >
              <span className={`check-box ${isVip ? 'checked' : ''}`}>
                {isVip && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="check-title">Als VIP-Aufgabe #1 markieren</span>
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              In Matrix aufnehmen
            </button>
          </form>
        )}

        <div className="check-list">
          {sortedTasks.length === 0 ? (
            <p className="empty-state">Noch keine Aufgaben eingetragen.</p>
          ) : (
            sortedTasks.map((t, idx) => {
              const recommendedNow = !t.done && idx === 0 && t.energy <= currentSlot.level;
              return (
                <div key={t.id} className="check-row" style={{ alignItems: 'center' }}>
                  <button
                    type="button"
                    style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flex: 1, minWidth: 0, textAlign: 'left' }}
                    onClick={() => onToggleTask(t.id)}
                  >
                    <span className={`check-box ${t.done ? 'checked' : ''}`}>
                      {t.done && <Check size={14} strokeWidth={3} />}
                    </span>
                    <div className="check-content">
                      <div className={`check-title ${t.done ? 'done' : ''}`}>{t.title}</div>
                      <div className="check-meta">
                        {t.isVip && (
                          <span className="tag-mini vip">
                            <Star size={10} style={{ verticalAlign: 'middle', marginRight: 2 }} />
                            VIP #1
                          </span>
                        )}
                        <span className="tag-mini">Impact {t.impact}/3</span>
                        <span className="tag-mini">Energie {t.energy}/3</span>
                        {recommendedNow && (
                          <span className="small-note" style={{ color: 'var(--accent-primary-ink)', fontWeight: 600 }}>
                            <Sparkles size={11} style={{ verticalAlign: 'middle', marginRight: 2 }} />
                            Jetzt optimal
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    className="delete-btn"
                    aria-label="Aufgabe löschen"
                    onClick={() => onDeleteTask(t.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Tages-Check-in (Morgen / Erholung / Abend) */}
      <section className="card">
        <h2 className="section-title">Tages-Check-in & Abendroutine</h2>
        <div className="segmented cols-3" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={checkinTab === 'morgen'}
            className={checkinTab === 'morgen' ? 'active' : ''}
            onClick={() => setCheckinTab('morgen')}
          >
            Morgen
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={checkinTab === 'erholung'}
            className={checkinTab === 'erholung' ? 'active' : ''}
            onClick={() => setCheckinTab('erholung')}
          >
            Erholung
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={checkinTab === 'abend'}
            className={checkinTab === 'abend' ? 'active' : ''}
            onClick={() => setCheckinTab('abend')}
          >
            Abend
          </button>
        </div>

        {checkinTab === 'morgen' && (
          <div className="check-list">
            {[
              { key: 'morningLight' as const, title: 'Tageslicht getankt (ohne Direkt-Scrollen)' },
              { key: 'morningMove' as const, title: 'Kurze Bewegung (3–10 Min.)' },
              { key: 'vipFirst' as const, title: 'VIP-Aufgabe #1 gestartet' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className="check-row"
                onClick={() => onUpdateCheckin({ [item.key]: !checkin[item.key] })}
              >
                <span className={`check-box ${checkin[item.key] ? 'checked' : ''}`}>
                  {checkin[item.key] && <Check size={14} strokeWidth={3} />}
                </span>
                <span className={`check-title ${checkin[item.key] ? 'done' : ''}`}>{item.title}</span>
              </button>
            ))}
          </div>
        )}

        {checkinTab === 'erholung' && (
          <div className="check-list">
            <p className="small-note">
              Die 4 Säulen nach Sonnentag & Fritz (2007) – reines Scrollen zählt nicht als Pause.
            </p>
            {[
              { key: 'recoveryDetachment' as const, title: 'Abschalten (gedanklich frei von Arbeit/Studium)' },
              { key: 'recoveryRelaxation' as const, title: 'Entspannung (Ruhe, Musik, Dehnen, Natur)' },
              { key: 'recoveryMastery' as const, title: 'Mastery (forderndes Hobby mit Wachstum)' },
              { key: 'recoveryControl' as const, title: 'Kontrolle (bewusst selbstbestimmte Freizeit)' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className="check-row"
                onClick={() => onUpdateCheckin({ [item.key]: !checkin[item.key] })}
              >
                <span className={`check-box ${checkin[item.key] ? 'checked' : ''}`}>
                  {checkin[item.key] && <Check size={14} strokeWidth={3} />}
                </span>
                <span className={`check-title ${checkin[item.key] ? 'done' : ''}`}>{item.title}</span>
              </button>
            ))}
          </div>
        )}

        {checkinTab === 'abend' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <div className="field">
              <label htmlFor="brain-dump">5-Min-Brain-Dump für morgen (Scullin et al. 2018)</label>
              <textarea
                id="brain-dump"
                className="textarea"
                placeholder="Konkrete offene Aufgaben für morgen hier auslagern…"
                value={checkin.brainDump}
                onChange={(e) => onUpdateCheckin({ brainDump: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="thought-evening">Thought Sandwich – Letzter Gedanke abends (Dankbarkeit)</label>
              <input
                id="thought-evening"
                className="input"
                placeholder="Wofür bist du heute ehrlich dankbar?"
                value={checkin.thoughtEvening}
                onChange={(e) => onUpdateCheckin({ thoughtEvening: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="thought-morning">Erster Gedanke morgen früh (Vorfreude / Fokus)</label>
              <input
                id="thought-morning"
                className="input"
                placeholder="Worauf möchtest du morgen als Erstes zusteuern?"
                value={checkin.thoughtMorning}
                onChange={(e) => onUpdateCheckin({ thoughtMorning: e.target.value })}
              />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
