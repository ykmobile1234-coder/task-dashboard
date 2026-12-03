import {
  ArrowLeft,
  Check,
  Pencil,
  RotateCcw,
  Square,
  Trash2,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FUNNY_THEMES } from '../data/themes';
import type { Task } from '../types';
import { formatFocusClock, getTaskTimeStatus } from '../utils/time';
import { CartoonScene } from './CartoonScene';

interface SingleTaskStageProps {
  task: Task;
  nowMs: number;
  soundEnabled: boolean;
  canEdit: boolean;
  alreadyRewardedToday: boolean;
  onBack: () => void;
  onStopTask: (task: Task) => void;
  onToggleSound: () => void;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function SingleTaskStage({
  task,
  nowMs,
  soundEnabled,
  canEdit,
  alreadyRewardedToday,
  onBack,
  onStopTask,
  onToggleSound,
  onToggleComplete,
  onEdit,
  onDelete,
}: SingleTaskStageProps) {
  const status = getTaskTimeStatus(task, nowMs);
  const theme = FUNNY_THEMES[task.theme];
  const isDone = task.status === 'done';
  const isPractice = task.mode === 'practice';
  const goalReached = isPractice && status.remainingMs <= 0;

  const timerClass = isPractice
    ? goalReached || isDone
      ? 'completed'
      : 'practice-active'
    : status.stage;

  const meterClass = isPractice
    ? goalReached || isDone
      ? 'completed'
      : status.stage === 'critical'
      ? 'practice-high'
      : 'practice-go'
    : status.stage;

  const bubbleClass = isPractice
    ? status.stage === 'overdue'
      ? 'practice-goal'
      : status.stage === 'critical'
      ? 'practice-hype'
      : status.stage === 'warning'
      ? 'practice-cheer'
      : 'practice-start'
    : status.stage;

  return (
    <section className="pure-focus-view" aria-label={`Timer for ${task.title}`}>
      {/* Minimal Top Bar */}
      <div className="pure-focus-topbar">
        <button
          id="back-to-list-btn"
          type="button"
          className="btn-chunky btn-soft"
          onClick={onBack}
        >
          <ArrowLeft size={20} strokeWidth={2.8} />
          <span>Tasks</span>
        </button>

        <div className="pure-focus-controls">
          {!isDone && (
            <button
              id="stop-task-btn"
              type="button"
              className="btn-chunky btn-soft"
              onClick={() => onStopTask(task)}
              title="Stop timer and return to list"
            >
              <Square size={16} fill="currentColor" />
              <span>Stop</span>
            </button>
          )}

          <button
            id="focus-sound-btn"
            type="button"
            className="btn-chunky btn-soft btn-icon"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          >
            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>

          {canEdit && (
            <>
              <button
                id={`edit-task-${task.id}`}
                type="button"
                className="btn-chunky btn-soft btn-icon"
                onClick={() => onEdit(task)}
                aria-label="Edit task"
              >
                <Pencil size={19} />
              </button>
              <button
                id={`delete-task-${task.id}`}
                type="button"
                className="btn-chunky btn-soft btn-icon"
                onClick={() => onDelete(task)}
                aria-label="Delete task"
              >
                <Trash2 size={19} color="#D6383D" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Pure Cartoon & Timer Side-by-Side Landscape Centerpiece */}
      <div className="pure-focus-card">
        <div className="pure-cartoon-frame" style={{ backgroundColor: theme.stageBg }}>
          <CartoonScene
            theme={task.theme}
            stage={status.stage}
            progressPercent={status.progressPercent}
          />

          {!isDone && status.bubbleText && (
            <span className={`comic-bubble ${bubbleClass} pure-bubble`}>
              {status.bubbleText}
            </span>
          )}

          <div className="stage-meter-track" style={{ height: 10 }} aria-hidden="true">
            <div
              className={`stage-meter-fill ${meterClass}`}
              style={{ width: `${status.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="pure-focus-info">
          <h2 className="pure-task-title">{task.title}</h2>

          <div className={`pure-timer-display ${timerClass}`}>
            {isDone
              ? 'DONE!'
              : status.remainingMs <= 0
              ? isPractice
                ? 'GOAL!'
                : "TIME'S UP!"
              : formatFocusClock(status.remainingMs)}
          </div>

          {isPractice && !isDone && (
            <div className="practice-cheer-caption">{status.caption}</div>
          )}

          {/* Critical Actions Only */}
          <div className="pure-action-row">
            <button
              id={`complete-task-${task.id}`}
              type="button"
              className={`btn-chunky pure-done-btn ${
                isDone || (!isPractice && status.remainingMs <= 0) || (isPractice && !goalReached)
                  ? 'btn-soft'
                  : 'btn-success'
              }`}
              onClick={() => onToggleComplete(task)}
            >
              {isDone ? (
                <>
                  <RotateCcw size={22} strokeWidth={2.8} />
                  <span>Do Again</span>
                </>
              ) : isPractice && goalReached ? (
                <>
                  <Trophy size={26} strokeWidth={2.8} />
                  <span>{alreadyRewardedToday ? 'Mark Done' : 'Claim Star!'}</span>
                </>
              ) : isPractice ? (
                <>
                  <Check size={24} strokeWidth={2.8} />
                  <span>Finish Early</span>
                </>
              ) : status.remainingMs <= 0 ? (
                <>
                  <Check size={24} strokeWidth={2.8} />
                  <span>Mark Done</span>
                </>
              ) : (
                <>
                  <Check size={28} strokeWidth={3.2} />
                  <span>I Did It!</span>
                </>
              )}
            </button>
          </div>

          {!isDone && !isPractice && status.remainingMs <= 0 ? (
            <p className="rewarded-today-note is-missed">
              ⏰ Time ran out — star can&apos;t be claimed
            </p>
          ) : alreadyRewardedToday ? (
            <p className="rewarded-today-note">⭐ Today&apos;s star already settled</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
