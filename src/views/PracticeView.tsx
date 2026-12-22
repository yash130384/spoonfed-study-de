import { FlashcardLab } from '../components/FlashcardLab';
import { FocusTimerSuite } from '../components/FocusTimerSuite';
import { TrainingLab } from '../components/TrainingLab';
import { WeightLab } from '../components/WeightLab';
import { HabitTracker } from '../components/HabitTracker';
import { LifeWeeksView } from '../components/LifeWeeksView';
import { useState } from 'react';
import type {
  AppState,
  FitState,
  WorkoutLogEntry,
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
  onChangeFit: (patch: Partial<FitState>) => void;
  onLogWorkout: (entry: Omit<WorkoutLogEntry, 'id'>) => void;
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
  onChangeFit,
  onLogWorkout,
}: PracticeViewProps) {
  const [fitTab, setFitTab] = useState<'training' | 'abnehmen'>('training');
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

      <div className="segmented" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }} role="tablist" aria-label="Praxis-Bereiche">
        {(
          [
            { id: 'timer', label: 'Timer' },
            { id: 'fit', label: 'Fit' },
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

      {section === 'fit' && (
        <>
          <div className="segmented cols-2" role="tablist" aria-label="Fit-Bereiche" style={{ marginBottom: 12 }}>
            <button type="button" role="tab" aria-selected={fitTab === 'training'} className={fitTab === 'training' ? 'active' : ''} onClick={() => setFitTab('training')}>
              Training
            </button>
            <button type="button" role="tab" aria-selected={fitTab === 'abnehmen'} className={fitTab === 'abnehmen' ? 'active' : ''} onClick={() => setFitTab('abnehmen')}>
              Abnehmen
            </button>
          </div>
          {fitTab === 'training' ? (
            <TrainingLab fit={state.fit} onChange={onChangeFit} onLogWorkout={onLogWorkout} />
          ) : (
            <WeightLab fit={state.fit} onChange={onChangeFit} />
          )}
        </>
      )}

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
