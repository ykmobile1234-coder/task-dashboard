import type { FunnyTheme, Task, UrgencyStage } from '../types';
import { FUNNY_THEMES } from '../data/themes';

export interface TaskTimeStatus {
  stage: UrgencyStage;
  remainingMs: number;
  progressPercent: number; // 0 = just started, 100 = deadline reached
  countdownText: string;
  imageSrc: string;
  caption: string;
  bubbleText: string | null;
}

export function getTaskTimeStatus(task: Task, nowMs: number): TaskTimeStatus {
  const meta = FUNNY_THEMES[task.theme];

  if (task.status === 'done') {
    return {
      stage: 'completed',
      remainingMs: 0,
      progressPercent: 100,
      countdownText: 'Done',
      imageSrc: meta.images.calm,
      caption: meta.captions.completed,
      bubbleText: null,
    };
  }

  // Queued tasks do NOT tick down until started as the single ongoing task
  if (task.status === 'queued' || !task.deadline || !task.startedAt) {
    const plannedMs = task.targetClockMs
      ? Math.max(0, task.targetClockMs - nowMs)
      : task.durationSeconds * 1000;
    return {
      stage: 'calm',
      remainingMs: plannedMs,
      progressPercent: 0,
      countdownText: task.targetClockMs
        ? formatDeadlineClock(task.targetClockMs)
        : formatDurationLabel(task.durationSeconds),
      imageSrc: meta.images.calm,
      caption: meta.captions.calm,
      bubbleText: null,
    };
  }

  const remainingMs = task.deadline - nowMs;
  const totalDuration = Math.max(task.deadline - task.startedAt, 1000);
  const elapsedMs = Math.max(0, nowMs - task.startedAt);
  const progressPercent = Math.min(100, Math.max(0, (elapsedMs / totalDuration) * 100));

  let stage: UrgencyStage;
  if (remainingMs <= 0) {
    stage = 'overdue';
  } else if (progressPercent >= 72) {
    stage = 'critical';
  } else if (progressPercent >= 38) {
    stage = 'warning';
  } else {
    stage = 'calm';
  }

  return {
    stage,
    remainingMs,
    progressPercent,
    countdownText: formatCountdown(remainingMs, task.mode === 'practice'),
    imageSrc: getThemeImageForStage(task.theme, stage),
    caption: meta.captions[stage],
    bubbleText:
      stage === 'calm'
        ? meta.bubbles.calm ?? null
        : stage === 'warning' || stage === 'critical' || stage === 'overdue'
        ? meta.bubbles[stage]
        : null,
  };
}

export function getThemeImageForStage(theme: FunnyTheme, stage: UrgencyStage): string {
  const images = FUNNY_THEMES[theme].images;
  if (stage === 'calm' || stage === 'completed') return images.calm;
  if (stage === 'warning') return images.anxious ?? images.calm;
  if (stage === 'critical') return images.panic;
  return images.boom;
}

export function formatDurationLabel(seconds: number): string {
  if (seconds < 60) return `${seconds} sec`;
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs} hr`;
}

export function formatCountdown(remainingMs: number, isPractice = false): string {
  if (remainingMs <= 0) return isPractice ? 'Goal! 🏆' : "Time's up!";
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
  return `${seconds}s`;
}

export function formatFocusClock(remainingMs: number): string {
  const clamped = Math.max(0, Math.ceil(remainingMs / 1000));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatDeadlineClock(deadlineMs: number): string {
  const date = new Date(deadlineMs);
  return `By ${date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
}
