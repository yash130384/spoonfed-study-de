import { FlashcardLab } from '../components/FlashcardLab';
import { FocusTimerSuite } from '../components/FocusTimerSuite';
import { HabitTracker } from '../components/HabitTracker';
import { LifeWeeksView } from '../components/LifeWeeksView';
import type {
  AppState,
  HabitComplexity,
  PracticeSection,
  TimerMode,
} from '../types/app';

interface PracticeViewProps {
  section: PracticeSection;
  timerMode: TimerMode;
  state: AppState;
  onChangeSection: (section: PracticeSection) => void;
  onCompleteSession: (mode: TimerMode, durationSeconds: number, note?: string) => void;
  onSavePlankBest: (seconds: number) => void;
  onSaveHypnagogicNote: (problem: string, insight: string) => void;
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
}

export function PracticeView({
  section,
  timerMode,
  state,
  onChangeSection,
  onCompleteSession,
  onSavePlankBest,
  onSaveHypnagogicNote,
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
}: PracticeViewProps) {
  return (
    <>
      <header className="page-heading">
        <span className="page-eyebrow">Interaktive Werkzeuge</span>
        <h1 className="page-title">Praxis-Labor</h1>
        <p className="page-lead">
          Aus Wissen wird Gewohnheit: Timer, Active Recall (SM-2), Gedächtnispalast, War Log und
          Lebenswochen.
        </p>
      </header>

      <div className="segmented" role="tablist" aria-label="Praxis-Bereiche">
        {(
          [
            { id: 'timer', label: 'Timer' },
            { id: 'recall', label: 'Karten' },
            { id: 'habits', label: 'Habits' },
            { id: 'leben', label: 'Leben' },
          ] as { id: PracticeSection; label: string }[]
        ).map((tab) => (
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

      {section === 'timer' && (
        <FocusTimerSuite
          key={timerMode}
          initialMode={timerMode}
          plankBestSeconds={state.plankBestSeconds}
          hypnagogicNotes={state.hypnagogicNotes}
          sessions={state.sessions}
          onCompleteSession={onCompleteSession}
          onSavePlankBest={onSavePlankBest}
          onSaveHypnagogicNote={onSaveHypnagogicNote}
        />
      )}

      {section === 'recall' && (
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

      {section === 'habits' && (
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

      {section === 'leben' && (
        <LifeWeeksView
          birthYear={state.settings.birthYear}
          onUpdateBirthYear={onUpdateBirthYear}
        />
      )}
    </>
  );
}
