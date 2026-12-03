import { PRACTICE_THEMES } from '../data/themes';
import type { DailyHistoryMap, DailyProgressRecord, DayPeriod, Task } from '../types';

export function getCurrentDayPeriod(input: Date | number = new Date()): DayPeriod {
  const d = typeof input === 'number' ? new Date(input) : input;
  const hour = d.getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
}

export function inferTaskPeriod(title: string): DayPeriod {
  const t = title.trim().toLowerCase();
  if (
    t.includes('breakfast') ||
    t.includes('morning') ||
    t.includes('brush') ||
    t.includes('backpack') ||
    t.includes('school')
  ) {
    return 'morning';
  }
  if (t.includes('lunch') || t.includes('homework') || t.includes('piano') || t.includes('afternoon')) {
    return 'afternoon';
  }
  if (
    t.includes('dinner') ||
    t.includes('pajama') ||
    t.includes('bed') ||
    t.includes('read') ||
    t.includes('evening') ||
    t.includes('night') ||
    t.includes('toy')
  ) {
    return 'evening';
  }
  return 'afternoon';
}

export function normalizeTaskPeriods(tasks: Task[]): Task[] {
  return tasks.map((t) => (t.period ? t : { ...t, period: inferTaskPeriod(t.title) }));
}

export function getLocalDateKey(input: Date | number = new Date()): string {
  const d = typeof input === 'number' ? new Date(input) : input;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatFullDate(dateKey: string): string {
  const d = parseDateKey(dateKey);
  return d.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

export function formatMonthTitle(year: number, monthIndex: number): string {
  return new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });
}

export function formatTimeOfDay(epochMs: number): string {
  return new Date(epochMs).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function getTaskRewardKeys(task: Pick<Task, 'id' | 'title'>): string[] {
  const keys = [`id:${task.id}`];
  const normalizedTitle = task.title.trim().toLowerCase();
  if (normalizedTitle) {
    keys.push(`title:${normalizedTitle}`);
  }
  return keys;
}

export function hasEarnedStarToday(
  rewardedTaskKeys: string[] | undefined,
  task: Pick<Task, 'id' | 'title'>
): boolean {
  if (!rewardedTaskKeys || rewardedTaskKeys.length === 0) return false;
  const set = new Set(rewardedTaskKeys);
  return getTaskRewardKeys(task).some((k) => set.has(k));
}

export function mergeRewardedKeys(existing: string[] | undefined, extra: string[]): string[] {
  return Array.from(new Set([...(existing ?? []), ...extra]));
}

export function buildDailyRecord(
  dateKey: string,
  tasks: Task[],
  rewardedTaskKeys?: string[]
): DailyProgressRecord {
  const completedTasks = tasks
    .filter((t) => t.status === 'done')
    .sort((a, b) => (a.completedAt ?? 0) - (b.completedAt ?? 0))
    .map((t) => ({
      taskId: t.id,
      title: t.title,
      mode: t.mode,
      durationSeconds: t.durationSeconds,
      completedAt: t.completedAt ?? Date.now(),
    }));

  const doneKeys = tasks.filter((t) => t.status === 'done').flatMap((t) => getTaskRewardKeys(t));
  const mergedKeys = mergeRewardedKeys(rewardedTaskKeys, doneKeys);

  return {
    dateKey,
    totalTasks: tasks.length,
    completedTasks,
    rewardedTaskKeys: mergedKeys,
  };
}

export function resetTasksForNewDay(tasks: Task[]): Task[] {
  return tasks.map((t, idx) => {
    let nextTheme = t.theme;
    if (t.mode === 'practice') {
      const curIdx = PRACTICE_THEMES.indexOf(t.theme);
      nextTheme =
        curIdx >= 0
          ? PRACTICE_THEMES[(curIdx + 1) % PRACTICE_THEMES.length]
          : PRACTICE_THEMES[idx % PRACTICE_THEMES.length];
    }
    return {
      ...t,
      theme: nextTheme,
      status: 'queued',
      startedAt: undefined,
      deadline: undefined,
      completedAt: undefined,
      targetClockMs: undefined,
    };
  });
}

export function calculateStreak(history: DailyHistoryMap, todayKey: string): number {
  const cursor = parseDateKey(todayKey);
  const todayHasDone = (history[todayKey]?.completedTasks.length ?? 0) > 0;

  // If nothing completed yet today, count consecutive completed days ending yesterday
  if (!todayHasDone) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (streak < 3650) {
    const key = getLocalDateKey(cursor);
    const rec = history[key];
    if (!rec || rec.completedTasks.length === 0) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export interface CalendarCell {
  dateKey: string;
  day: number;
}

export function getMonthCalendarCells(
  year: number,
  monthIndex: number
): Array<CalendarCell | null> {
  const firstDay = new Date(year, monthIndex, 1);
  const startWeekday = firstDay.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: Array<CalendarCell | null> = [];

  for (let i = 0; i < startWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    cells.push({ dateKey, day });
  }
  return cells;
}
