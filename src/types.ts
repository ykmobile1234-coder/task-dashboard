export type FunnyTheme =
  | 'bomb'
  | 'water'
  | 'volcano'
  | 'dino'
  | 'rocket'
  | 'levelup'
  | 'concert'
  | 'dragon'
  | 'skate';

export type TaskMode = 'deadline' | 'practice';

export type DayPeriod = 'morning' | 'afternoon' | 'evening';

export type UrgencyStage = 'calm' | 'warning' | 'critical' | 'overdue' | 'completed';

export type TaskStatus = 'queued' | 'ongoing' | 'done';

export interface Task {
  id: string;
  title: string;
  emoji: string;
  theme: FunnyTheme;
  mode: TaskMode; // 'deadline' = finish before time runs out; 'practice' = spend at least X min
  period: DayPeriod; // 'morning' | 'afternoon' | 'evening'
  stars: number;
  durationSeconds: number; // Planned countdown length; only ticks while status === 'ongoing'
  targetClockMs?: number; // Optional fixed clock deadline chosen by parent
  status: TaskStatus;
  startedAt?: number; // Epoch ms when started as the single ongoing task
  deadline?: number; // Epoch ms when ongoing timer ends
  completedAt?: number;
}

export interface Reward {
  id: string;
  title: string;
  emoji: string;
  cost: number;
  redeemedCount: number;
}

export interface AppSettings {
  parentLockEnabled: boolean;
  parentPin: string;
  soundEnabled: boolean;
  kidName: string;
}

export interface DailyCompletedEntry {
  taskId: string;
  title: string;
  mode: TaskMode;
  durationSeconds: number;
  completedAt: number;
}

export interface DailyProgressRecord {
  dateKey: string; // Local YYYY-MM-DD
  totalTasks: number;
  completedTasks: DailyCompletedEntry[];
  rewardedTaskKeys?: string[]; // Prevents re-earning stars from the same task on the same day
}

export type DailyHistoryMap = Record<string, DailyProgressRecord>;

