import {
  BookOpen,
  Brain,
  Cloud,
  Download,
  Dumbbell,
  HeartPulse,
  Home,
  RefreshCw,
  ShieldAlert,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { EmergencyKitModal } from './components/EmergencyKitModal';
import { FactCheckQuizModal } from './components/FactCheckQuizModal';
import { ModuleDetailModal } from './components/ModuleDetailModal';
import { MODULE_MAP } from './data/knowledge';
import { getWeeklyYogaStats, getWeekStartIso } from './data/workoutPlan';
import { sortedWeights } from './lib/fitness';
import { formatDateIso, isCardDue, reviewCard } from './lib/sm2';
import {
  createDefaultState,
  createEmptyCheckin,
  createEmptyNutritionDay,
  loadState,
  saveState,
} from './lib/storage';
import { getSupabaseClient, isSupabaseConfigured } from './lib/supabase';
import { pushStateToSupabase, syncWithSupabase } from './lib/sync';
import type {
  AppState,
  BodySection,
  DailyCheckin,
  HabitComplexity,
  HealthSection,
  KnowledgeModule,
  LinkedTool,
  MainTab,
  MarkLaurenLogEntry,
  MentalLearnSub,
  MentalSection,
  ModuleProgress,
  NutritionDay,
  TimerMode,
  WimHofSessionEntry,
} from './types/app';
import { BodyView } from './views/BodyView';
import { HealthView } from './views/HealthView';
import { KnowledgeView } from './views/KnowledgeView';
import { MentalView } from './views/MentalView';
import { ProfileView } from './views/ProfileView';
import { TodayView } from './views/TodayView';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface AppProps {
  needRefresh?: boolean;
  onUpdateApp?: () => void;
}

const NAV_ITEMS: { id: MainTab; label: string; icon: typeof Home }[] = [
  { id: 'zentrale', label: 'Zentrale', icon: Home },
  { id: 'koerper', label: 'Körper', icon: Dumbbell },
  { id: 'gesundheit', label: 'Gesundheit', icon: HeartPulse },
  { id: 'mental', label: 'Mental', icon: Brain },
  { id: 'wissen', label: 'Wissen', icon: BookOpen },
];

export function App({ needRefresh = false, onUpdateApp }: AppProps) {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<MainTab>('zentrale');
  const [bodySection, setBodySection] = useState<BodySection>('mark-lauren');
  const [healthSection, setHealthSection] = useState<HealthSection>('ernaehrung');
  const [mentalSection, setMentalSection] = useState<MentalSection>('fokus');
  const [mentalLearnSub, setMentalLearnSub] = useState<MentalLearnSub>('recall');
  const [timerMode, setTimerMode] = useState<TimerMode>('focus');
  const [selectedModule, setSelectedModule] = useState<KnowledgeModule | null>(null);
  const [showSos, setShowSos] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  // PWA Installation State
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    );
  });

  // Supabase Auth & Sync State
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const today = formatDateIso();

  // Persist locally on every change
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply light/dark theme token
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.settings.theme);
  }, [state.settings.theme]);

  // PWA install prompt listener
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsStandalone(true);
      setInstallPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  // Supabase session listener
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user ?? null;
      setUserId(user?.id ?? null);
      setUserEmail(user?.email ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      setUserId(user?.id ?? null);
      setUserEmail(user?.email ?? null);
    });
    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleSyncNow = useCallback(async () => {
    if (!userId || syncing) return;
    setSyncing(true);
    try {
      const res = await syncWithSupabase(userId, state);
      setSyncStatus(res.message);
      if (res.pulledState) {
        setState(res.pulledState);
      }
      if (res.syncedAt) setLastSyncedAt(res.syncedAt);
    } finally {
      setSyncing(false);
    }
  }, [userId, syncing, state]);

  // Initial pull when user logs in
  useEffect(() => {
    if (!userId || !isSupabaseConfigured) return;
    let active = true;
    (async () => {
      setSyncing(true);
      try {
        const res = await syncWithSupabase(userId, state);
        if (!active) return;
        setSyncStatus(res.message);
        if (res.pulledState) setState(res.pulledState);
        if (res.syncedAt) setLastSyncedAt(res.syncedAt);
      } finally {
        if (active) setSyncing(false);
      }
    })();
    return () => {
      active = false;
    };
    // Intentionally run once per userId login
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const mutate = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      return { ...next, updatedAt: new Date().toISOString() };
    });
  }, []);

  // Debounced auto-push when logged in
  useEffect(() => {
    if (!userId || !isSupabaseConfigured) return;
    const t = window.setTimeout(() => {
      pushStateToSupabase(userId, state).then((res) => {
        if (res.ok && res.syncedAt) setLastSyncedAt(res.syncedAt);
      });
    }, 3500);
    return () => window.clearTimeout(t);
  }, [state, userId]);

  const triggerInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const todayCheckin: DailyCheckin =
    state.checkins[today] ?? createEmptyCheckin(today);

  const focusMinutesToday = useMemo(
    () =>
      Math.round(
        state.sessions
          .filter((s) => s.mode === 'focus' && s.completedAt.startsWith(today))
          .reduce((acc, s) => acc + s.durationSeconds, 0) / 60
      ),
    [state.sessions, today]
  );

  const dueCardsCount = useMemo(
    () => state.cards.filter((c) => isCardDue(c, today)).length,
    [state.cards, today]
  );

  const workoutsThisWeek = useMemo(() => {
    const weekStartIso = getWeekStartIso();
    const markLaurenCount = state.markLaurenLogs.filter(
      (entry) => entry.date >= weekStartIso && entry.date <= today
    ).length;
    const paretoCount = state.fit.workoutLog.filter(
      (entry) => entry.date >= weekStartIso && entry.date <= today
    ).length;
    return markLaurenCount + paretoCount;
  }, [state.markLaurenLogs, state.fit.workoutLog, today]);

  const yogaDoneThisWeek = useMemo(
    () => getWeeklyYogaStats(state.sessions).countThisWeek,
    [state.sessions]
  );

  const waterGlassesToday = (
    state.nutritionCheckins[today] ?? createEmptyNutritionDay(today)
  ).waterGlasses;

  const latestWeightKg = useMemo(() => {
    const sorted = sortedWeights(state.fit.weightLog);
    return sorted.length > 0 ? sorted[sorted.length - 1].kg : null;
  }, [state.fit.weightLog]);

  const wimHofSessionsCount = state.wimHofLogs.length;

  const getModuleProgress = (id: string): ModuleProgress =>
    state.progress[id] ?? {
      read: false,
      bookmarked: false,
      note: '',
      updatedAt: '',
    };

  const handleLogMarkLauren = useCallback(
    (entry: Omit<MarkLaurenLogEntry, 'id'>) =>
      mutate((prev) => ({
        ...prev,
        markLaurenLogs: [{ id: `ml-${Date.now()}`, ...entry }, ...prev.markLaurenLogs].slice(0, 200),
      })),
    [mutate]
  );

  const handleLogWimHof = useCallback(
    (entry: Omit<WimHofSessionEntry, 'id'>) =>
      mutate((prev) => ({
        ...prev,
        wimHofLogs: [{ id: `wh-${Date.now()}`, ...entry }, ...prev.wimHofLogs].slice(0, 200),
      })),
    [mutate]
  );

  const handleUpdateNutrition = useCallback(
    (patch: Partial<NutritionDay>) =>
      mutate((prev) => ({
        ...prev,
        nutritionCheckins: {
          ...prev.nutritionCheckins,
          [today]: {
            ...(prev.nutritionCheckins[today] ?? createEmptyNutritionDay(today)),
            ...patch,
          },
        },
      })),
    [mutate, today]
  );

  const handleCompleteSession = useCallback(
    (mode: TimerMode, durationSeconds: number, note?: string) =>
      mutate((prev) => ({
        ...prev,
        sessions: [
          {
            id: `sess-${Date.now()}`,
            mode,
            durationSeconds,
            note,
            completedAt: new Date().toISOString(),
          },
          ...prev.sessions,
        ],
      })),
    [mutate]
  );

  const handleSavePlankBest = useCallback(
    (seconds: number) =>
      mutate((prev) => ({
        ...prev,
        plankBestSeconds: Math.max(prev.plankBestSeconds, seconds),
      })),
    [mutate]
  );

  const handleSaveHypnagogicNote = useCallback(
    (problem: string, insight: string) =>
      mutate((prev) => ({
        ...prev,
        hypnagogicNotes: [
          {
            id: `hyp-${Date.now()}`,
            problem,
            insight,
            createdAt: new Date().toISOString(),
          },
          ...prev.hypnagogicNotes,
        ],
      })),
    [mutate]
  );

  const openLinkedTool = (tool: LinkedTool) => {
    if (tool.tab === 'zentrale') {
      setActiveTab('zentrale');
    } else if (tool.tab === 'koerper') {
      setActiveTab('koerper');
      setBodySection(tool.section);
      if (tool.timerMode) setTimerMode(tool.timerMode);
    } else if (tool.tab === 'gesundheit') {
      setActiveTab('gesundheit');
      setHealthSection(tool.section);
    } else if (tool.tab === 'mental') {
      setActiveTab('mental');
      setMentalSection(tool.section);
      if (tool.learnSub) setMentalLearnSub(tool.learnSub);
      if (tool.timerMode) setTimerMode(tool.timerMode);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-backdrop">
      <div className="app-shell">
        <header className="app-header">
          <div className="brand-group">
            <img src="/favicon.svg" alt="" className="brand-mark" width={34} height={34} />
            <div className="brand-text">
              <div className="brand-name">Lernkompass</div>
              <div className="brand-sub">Körper · Gesundheit · Mental</div>
            </div>
          </div>
          <div className="header-actions">
            <span
              className={`sync-chip ${isSupabaseConfigured && userEmail ? 'online' : ''}`}
              title={
                isSupabaseConfigured && userEmail
                  ? 'Mit Supabase synchronisiert'
                  : 'Offline-First (Lokal gespeichert)'
              }
            >
              {isSupabaseConfigured && userEmail ? <Cloud size={12} /> : <WifiOff size={12} />}
              {isSupabaseConfigured && userEmail ? 'Sync' : 'Offline'}
            </span>
            <button
              type="button"
              className="icon-btn sos-btn"
              onClick={() => setShowSos(true)}
              aria-label="Notfall-Kit öffnen"
              title="Notfall-Kit bei Überforderung"
            >
              <ShieldAlert size={18} />
            </button>
            <button
              type="button"
              className={`icon-btn ${activeTab === 'profil' ? 'header-icon-active' : ''}`}
              onClick={() => {
                setActiveTab((prev) => (prev === 'profil' ? 'zentrale' : 'profil'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Profil & Einstellungen"
              title="Profil & Einstellungen"
            >
              <User size={18} />
            </button>
          </div>
        </header>

        <main className="app-main" key={activeTab}>
          {needRefresh && (
            <div className="banner">
              <div className="banner-text">
                <strong>Neue Version verfügbar</strong>
                <span>Kurz aktualisieren für den neuesten Stand.</span>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={onUpdateApp}>
                <RefreshCw size={14} /> Laden
              </button>
            </div>
          )}

          {!isStandalone && !state.settings.installBannerDismissed && activeTab === 'zentrale' && (
            <div className="banner">
              <div className="banner-text">
                <strong>Ohne Play Store aufs Handy</strong>
                <span>Als Vollbild-App inkl. Offline-Modus installieren.</span>
              </div>
              <div className="banner-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    if (installPrompt) void triggerInstall();
                    else setActiveTab('profil');
                  }}
                >
                  <Download size={14} /> Wie?
                </button>
                <button
                  type="button"
                  className="delete-btn"
                  aria-label="Installationshinweis ausblenden"
                  onClick={() =>
                    mutate((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, installBannerDismissed: true },
                    }))
                  }
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'zentrale' && (
            <TodayView
              displayName={state.settings.displayName}
              chronotype={state.settings.chronotype}
              supergoal={state.supergoal}
              tasks={state.tasks}
              checkin={todayCheckin}
              focusMinutesToday={focusMinutesToday}
              dueCardsCount={dueCardsCount}
              workoutsThisWeek={workoutsThisWeek}
              yogaDoneThisWeek={yogaDoneThisWeek}
              waterGlassesToday={waterGlassesToday}
              latestWeightKg={latestWeightKg}
              wimHofSessionsCount={wimHofSessionsCount}
              onUpdateSupergoal={(next) => mutate((prev) => ({ ...prev, supergoal: next }))}
              onAddTask={(title, impact, energy, isVip) =>
                mutate((prev) => ({
                  ...prev,
                  tasks: [
                    ...(isVip ? prev.tasks.map((t) => ({ ...t, isVip: false })) : prev.tasks),
                    {
                      id: `task-${Date.now()}`,
                      title,
                      impact,
                      energy,
                      isVip,
                      done: false,
                      createdAt: new Date().toISOString(),
                    },
                  ],
                }))
              }
              onToggleTask={(id) =>
                mutate((prev) => ({
                  ...prev,
                  tasks: prev.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
                }))
              }
              onDeleteTask={(id) =>
                mutate((prev) => ({
                  ...prev,
                  tasks: prev.tasks.filter((t) => t.id !== id),
                }))
              }
              onUpdateCheckin={(patch) =>
                mutate((prev) => ({
                  ...prev,
                  checkins: {
                    ...prev.checkins,
                    [today]: {
                      ...(prev.checkins[today] ?? createEmptyCheckin(today)),
                      ...patch,
                    },
                  },
                }))
              }
              onOpenTool={openLinkedTool}
              onSelectModule={(mod) => setSelectedModule(mod)}
              onOpenKnowledge={() => {
                setActiveTab('wissen');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {activeTab === 'koerper' && (
            <BodyView
              section={bodySection}
              timerMode={timerMode}
              state={state}
              progressMap={state.progress}
              onChangeSection={setBodySection}
              onLogMarkLauren={handleLogMarkLauren}
              onChangeFit={(patch) =>
                mutate((prev) => ({ ...prev, fit: { ...prev.fit, ...patch } }))
              }
              onLogWorkout={(entry) =>
                mutate((prev) => ({
                  ...prev,
                  fit: {
                    ...prev.fit,
                    workoutLog: [{ id: `wk-${Date.now()}`, ...entry }, ...prev.fit.workoutLog].slice(
                      0,
                      200
                    ),
                  },
                  sessions: [
                    {
                      id: `sess-${Date.now()}`,
                      mode: 'workout' as const,
                      durationSeconds: entry.seconds,
                      note: `Gang ${entry.gear}${entry.power ? ' Power' : ''}`,
                      completedAt: new Date().toISOString(),
                    },
                    ...prev.sessions,
                  ],
                }))
              }
              onCompleteSession={handleCompleteSession}
              onSavePlankBest={handleSavePlankBest}
              onSaveHypnagogicNote={handleSaveHypnagogicNote}
              onSelectModule={(mod) => setSelectedModule(mod)}
            />
          )}

          {activeTab === 'gesundheit' && (
            <HealthView
              section={healthSection}
              state={state}
              progressMap={state.progress}
              onChangeSection={setHealthSection}
              onUpdateNutrition={handleUpdateNutrition}
              onLogWimHof={handleLogWimHof}
              onChangeFit={(patch) =>
                mutate((prev) => ({ ...prev, fit: { ...prev.fit, ...patch } }))
              }
              onSelectModule={(mod) => setSelectedModule(mod)}
            />
          )}

          {activeTab === 'mental' && (
            <MentalView
              section={mentalSection}
              learnSub={mentalLearnSub}
              timerMode={timerMode}
              state={state}
              todayCheckin={todayCheckin}
              progressMap={state.progress}
              onChangeSection={setMentalSection}
              onChangeLearnSub={setMentalLearnSub}
              onCompleteSession={handleCompleteSession}
              onSavePlankBest={handleSavePlankBest}
              onSaveHypnagogicNote={handleSaveHypnagogicNote}
              onUpdateCheckin={(patch) =>
                mutate((prev) => ({
                  ...prev,
                  checkins: {
                    ...prev.checkins,
                    [today]: {
                      ...(prev.checkins[today] ?? createEmptyCheckin(today)),
                      ...patch,
                    },
                  },
                }))
              }
              onReviewCard={(cardId, quality) =>
                mutate((prev) => ({
                  ...prev,
                  cards: prev.cards.map((c) => (c.id === cardId ? reviewCard(c, quality, today) : c)),
                }))
              }
              onAddCard={(front, back, deck) =>
                mutate((prev) => ({
                  ...prev,
                  cards: [
                    {
                      id: `fc-${Date.now()}`,
                      front,
                      back,
                      deck,
                      interval: 0,
                      easeFactor: 2.5,
                      repetitions: 0,
                      dueDate: today,
                    },
                    ...prev.cards,
                  ],
                }))
              }
              onDeleteCard={(cardId) =>
                mutate((prev) => ({
                  ...prev,
                  cards: prev.cards.filter((c) => c.id !== cardId),
                }))
              }
              onAddPalace={(title, description) =>
                mutate((prev) => ({
                  ...prev,
                  palaces: [
                    ...prev.palaces,
                    {
                      id: `pal-${Date.now()}`,
                      title,
                      description,
                      anchors: [],
                      createdAt: new Date().toISOString(),
                    },
                  ],
                }))
              }
              onAddAnchor={(palaceId, location, item, imagery) =>
                mutate((prev) => ({
                  ...prev,
                  palaces: prev.palaces.map((p) =>
                    p.id === palaceId
                      ? {
                          ...p,
                          anchors: [
                            ...p.anchors,
                            {
                              id: `anc-${Date.now()}`,
                              position: p.anchors.length + 1,
                              location,
                              item,
                              imagery,
                            },
                          ],
                        }
                      : p
                  ),
                }))
              }
              onDeleteAnchor={(palaceId, anchorId) =>
                mutate((prev) => ({
                  ...prev,
                  palaces: prev.palaces.map((p) =>
                    p.id === palaceId
                      ? {
                          ...p,
                          anchors: p.anchors
                            .filter((a) => a.id !== anchorId)
                            .map((a, idx) => ({ ...a, position: idx + 1 })),
                        }
                      : p
                  ),
                }))
              }
              onToggleHabitToday={(habitId) =>
                mutate((prev) => ({
                  ...prev,
                  habits: prev.habits.map((h) => {
                    if (h.id !== habitId) return h;
                    const exists = h.logs.includes(today);
                    return {
                      ...h,
                      logs: exists ? h.logs.filter((d) => d !== today) : [...h.logs, today],
                    };
                  }),
                }))
              }
              onAddHabit={(name, cue, complexity: HabitComplexity) =>
                mutate((prev) => ({
                  ...prev,
                  habits: [
                    ...prev.habits,
                    {
                      id: `hab-${Date.now()}`,
                      name,
                      cue,
                      complexity,
                      logs: [],
                      createdAt: today,
                    },
                  ],
                }))
              }
              onDeleteHabit={(habitId) =>
                mutate((prev) => ({
                  ...prev,
                  habits: prev.habits.filter((h) => h.id !== habitId),
                }))
              }
              onEarnPaperclip={() =>
                mutate((prev) => ({ ...prev, paperclips: prev.paperclips + 1 }))
              }
              onAddReward={(label) =>
                mutate((prev) => ({
                  ...prev,
                  rewards: [...prev.rewards, { id: `rew-${Date.now()}`, label }],
                }))
              }
              onDeleteReward={(id) =>
                mutate((prev) => ({
                  ...prev,
                  rewards: prev.rewards.filter((r) => r.id !== id),
                }))
              }
              onUpdateBirthYear={(birthYear) =>
                mutate((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, birthYear },
                }))
              }
              onSelectModule={(mod) => setSelectedModule(mod)}
            />
          )}

          {activeTab === 'wissen' && (
            <KnowledgeView
              progressMap={state.progress}
              quizBestScore={state.quizBestScore}
              onSelectModule={(mod) => setSelectedModule(mod)}
              onOpenQuiz={() => setShowQuiz(true)}
            />
          )}

          {activeTab === 'profil' && (
            <ProfileView
              state={state}
              isStandalone={isStandalone}
              installPrompt={installPrompt}
              onTriggerInstall={() => void triggerInstall()}
              userEmail={userEmail}
              syncStatus={syncStatus}
              lastSyncedAt={lastSyncedAt}
              syncing={syncing}
              onSyncNow={() => void handleSyncNow()}
              onUpdateSettings={(patch) =>
                mutate((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, ...patch },
                }))
              }
              onImportState={(next) => setState(next)}
              onResetAll={() => setState(createDefaultState())}
            />
          )}
        </main>

        <nav className="bottom-nav" aria-label="Hauptnavigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                className={`nav-item ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setActiveTab(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span className="nav-icon-wrap">
                  <Icon size={20} strokeWidth={active ? 2.2 : 1.8} />
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {selectedModule && (
          <ModuleDetailModal
            module={selectedModule}
            progress={getModuleProgress(selectedModule.id)}
            onToggleRead={() =>
              mutate((prev) => {
                const curr = prev.progress[selectedModule.id] ?? {
                  read: false,
                  bookmarked: false,
                  note: '',
                  updatedAt: '',
                };
                return {
                  ...prev,
                  progress: {
                    ...prev.progress,
                    [selectedModule.id]: {
                      ...curr,
                      read: !curr.read,
                      updatedAt: new Date().toISOString(),
                    },
                  },
                };
              })
            }
            onToggleBookmark={() =>
              mutate((prev) => {
                const curr = prev.progress[selectedModule.id] ?? {
                  read: false,
                  bookmarked: false,
                  note: '',
                  updatedAt: '',
                };
                return {
                  ...prev,
                  progress: {
                    ...prev.progress,
                    [selectedModule.id]: {
                      ...curr,
                      bookmarked: !curr.bookmarked,
                      updatedAt: new Date().toISOString(),
                    },
                  },
                };
              })
            }
            onUpdateNote={(note) =>
              mutate((prev) => {
                const curr = prev.progress[selectedModule.id] ?? {
                  read: false,
                  bookmarked: false,
                  note: '',
                  updatedAt: '',
                };
                return {
                  ...prev,
                  progress: {
                    ...prev.progress,
                    [selectedModule.id]: {
                      ...curr,
                      note,
                      updatedAt: new Date().toISOString(),
                    },
                  },
                };
              })
            }
            onOpenTool={openLinkedTool}
            onClose={() => setSelectedModule(null)}
          />
        )}

        {showSos && (
          <EmergencyKitModal
            kit={state.emergencyKit}
            onChange={(emergencyKit) => mutate((prev) => ({ ...prev, emergencyKit }))}
            onClose={() => setShowSos(false)}
          />
        )}

        {showQuiz && (
          <FactCheckQuizModal
            bestScore={state.quizBestScore}
            onFinish={(score) =>
              mutate((prev) => ({
                ...prev,
                quizBestScore:
                  prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score),
              }))
            }
            onOpenModule={(moduleId) => {
              const mod = MODULE_MAP[moduleId];
              if (mod) setSelectedModule(mod);
            }}
            onClose={() => setShowQuiz(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
