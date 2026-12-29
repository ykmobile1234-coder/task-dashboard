import type {
  AppSettings,
  DailyCompletedEntry,
  DailyHistoryMap,
  DailyProgressRecord,
  DayPeriod,
  FunnyTheme,
  Reward,
  Task,
  TaskMode,
  TaskStatus,
} from '../types';
import { getLocalDateKey, inferTaskPeriod, normalizeTaskPeriods } from './date';

export interface KaboomBackupV1 {
  app: 'kaboom';
  version: 1;
  exportedAt: string;
  data: {
    tasks: Task[];
    stars: number;
    rewards: Reward[];
    settings: AppSettings;
    history: DailyHistoryMap;
    lastDate: string;
  };
}

export interface BackupSummary {
  exportedAt: string;
  kidName: string;
  taskCount: number;
  stars: number;
  rewardCount: number;
  historyDays: number;
}

export type ParseBackupResult =
  | { ok: true; backup: KaboomBackupV1; summary: BackupSummary }
  | { ok: false; error: string };

const VALID_THEMES: ReadonlySet<FunnyTheme> = new Set([
  'bomb',
  'water',
  'volcano',
  'dino',
  'rocket',
  'levelup',
  'concert',
  'dragon',
  'skate',
]);

const VALID_PERIODS: ReadonlySet<DayPeriod> = new Set(['morning', 'afternoon', 'evening']);
const VALID_STATUSES: ReadonlySet<TaskStatus> = new Set(['queued', 'ongoing', 'done']);
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asFiniteNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function sanitizeTask(raw: unknown, hasOngoing: { value: boolean }): Task | null {
  if (!isRecord(raw)) return null;
  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (!id || !title) return null;

  const mode: TaskMode = raw.mode === 'practice' ? 'practice' : 'deadline';
  const rawTheme = typeof raw.theme === 'string' ? (raw.theme as FunnyTheme) : undefined;
  const theme: FunnyTheme =
    rawTheme && VALID_THEMES.has(rawTheme)
      ? rawTheme
      : mode === 'practice'
      ? 'rocket'
      : 'bomb';

  const rawPeriod = typeof raw.period === 'string' ? (raw.period as DayPeriod) : undefined;
  const period: DayPeriod =
    rawPeriod && VALID_PERIODS.has(rawPeriod) ? rawPeriod : inferTaskPeriod(title);

  const rawStatus = typeof raw.status === 'string' ? (raw.status as TaskStatus) : 'queued';
  let status: TaskStatus = VALID_STATUSES.has(rawStatus) ? rawStatus : 'queued';
  if (status === 'ongoing') {
    if (hasOngoing.value) {
      status = 'queued';
    } else {
      hasOngoing.value = true;
    }
  }

  const rawDuration = asFiniteNumber(raw.durationSeconds);
  const durationSeconds = rawDuration !== undefined ? Math.max(10, Math.round(rawDuration)) : 300;
  const rawStars = asFiniteNumber(raw.stars);
  const stars = rawStars !== undefined ? Math.max(0, Math.round(rawStars)) : 1;

  const task: Task = {
    id,
    title,
    emoji: typeof raw.emoji === 'string' && raw.emoji.trim() ? raw.emoji.trim() : mode === 'practice' ? '🚀' : '⏰',
    theme,
    mode,
    period,
    stars,
    durationSeconds,
    status,
  };

  const targetClockMs = asFiniteNumber(raw.targetClockMs);
  if (targetClockMs !== undefined) task.targetClockMs = targetClockMs;
  const startedAt = asFiniteNumber(raw.startedAt);
  if (startedAt !== undefined) task.startedAt = startedAt;
  const deadline = asFiniteNumber(raw.deadline);
  if (deadline !== undefined) task.deadline = deadline;
  const completedAt = asFiniteNumber(raw.completedAt);
  if (completedAt !== undefined) task.completedAt = completedAt;

  return task;
}

function sanitizeReward(raw: unknown): Reward | null {
  if (!isRecord(raw)) return null;
  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (!id || !title) return null;

  const emoji = typeof raw.emoji === 'string' && raw.emoji.trim() ? raw.emoji.trim() : '🎁';
  const rawCost = asFiniteNumber(raw.cost);
  const cost = rawCost !== undefined ? Math.max(1, Math.round(rawCost)) : 5;
  const rawRedeemed = asFiniteNumber(raw.redeemedCount);
  const redeemedCount = rawRedeemed !== undefined ? Math.max(0, Math.round(rawRedeemed)) : 0;

  return { id, title, emoji, cost, redeemedCount };
}

function sanitizeSettings(raw: unknown): AppSettings {
  const src = isRecord(raw) ? raw : {};
  const rawPin = typeof src.parentPin === 'string' ? src.parentPin.trim() : '';
  const parentPin = /^\d{4}$/.test(rawPin) ? rawPin : '1234';
  const soundEnabled = typeof src.soundEnabled === 'boolean' ? src.soundEnabled : true;
  const kidName = typeof src.kidName === 'string' ? src.kidName.trim().slice(0, 24) : '';

  return {
    parentLockEnabled: Boolean(src.parentLockEnabled),
    parentPin,
    soundEnabled,
    kidName,
  };
}

function sanitizeCompletedEntry(raw: unknown): DailyCompletedEntry | null {
  if (!isRecord(raw)) return null;
  const taskId = typeof raw.taskId === 'string' ? raw.taskId.trim() : '';
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (!taskId || !title) return null;

  const mode: TaskMode = raw.mode === 'practice' ? 'practice' : 'deadline';
  const rawDuration = asFiniteNumber(raw.durationSeconds);
  const durationSeconds = rawDuration !== undefined ? Math.max(10, Math.round(rawDuration)) : 300;
  const rawCompletedAt = asFiniteNumber(raw.completedAt);
  const completedAt = rawCompletedAt !== undefined ? rawCompletedAt : Date.now();

  return { taskId, title, mode, durationSeconds, completedAt };
}

function sanitizeHistory(raw: unknown): DailyHistoryMap {
  if (!isRecord(raw)) return {};
  const out: DailyHistoryMap = {};

  for (const [key, value] of Object.entries(raw)) {
    if (!DATE_KEY_PATTERN.test(key) || !isRecord(value)) continue;
    const completedRaw = Array.isArray(value.completedTasks) ? value.completedTasks : [];
    const completedTasks = completedRaw
      .map(sanitizeCompletedEntry)
      .filter((entry): entry is DailyCompletedEntry => entry !== null);

    const rawTotal = asFiniteNumber(value.totalTasks);
    const totalTasks =
      rawTotal !== undefined ? Math.max(completedTasks.length, Math.round(rawTotal)) : completedTasks.length;

    const record: DailyProgressRecord = {
      dateKey:
        typeof value.dateKey === 'string' && DATE_KEY_PATTERN.test(value.dateKey)
          ? value.dateKey
          : key,
      totalTasks,
      completedTasks,
    };

    if (Array.isArray(value.rewardedTaskKeys)) {
      record.rewardedTaskKeys = value.rewardedTaskKeys.filter(
        (item): item is string => typeof item === 'string' && item.trim().length > 0
      );
    }

    out[key] = record;
  }

  return out;
}

export function createKaboomBackup(params: {
  tasks: Task[];
  stars: number;
  rewards: Reward[];
  settings: AppSettings;
  history: DailyHistoryMap;
  lastDate: string;
}): KaboomBackupV1 {
  return {
    app: 'kaboom',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      tasks: params.tasks,
      stars: Math.max(0, Math.floor(params.stars)),
      rewards: params.rewards,
      settings: params.settings,
      history: params.history,
      lastDate: DATE_KEY_PATTERN.test(params.lastDate) ? params.lastDate : getLocalDateKey(),
    },
  };
}

export function summarizeBackup(backup: KaboomBackupV1): BackupSummary {
  const historyDays = Object.values(backup.data.history).filter(
    (record) => record.completedTasks.length > 0
  ).length;

  return {
    exportedAt: backup.exportedAt,
    kidName: backup.data.settings.kidName,
    taskCount: backup.data.tasks.length,
    stars: backup.data.stars,
    rewardCount: backup.data.rewards.length,
    historyDays,
  };
}

export function parseKaboomBackup(raw: string): ParseBackupResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: 'Paste your Kaboom backup JSON or choose a .json file first.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return {
      ok: false,
      error: "That doesn't look like valid JSON. Make sure you copied or selected the entire backup file.",
    };
  }

  if (!isRecord(parsed)) {
    return { ok: false, error: 'Backup file must contain a JSON object.' };
  }

  if (parsed.app !== 'kaboom') {
    return {
      ok: false,
      error: 'This file is not a Kaboom backup (expected "app": "kaboom").',
    };
  }

  if (parsed.version !== 1) {
    return {
      ok: false,
      error: `Unsupported Kaboom backup version (${String(parsed.version)}). Expected version 1.`,
    };
  }

  if (!isRecord(parsed.data)) {
    return { ok: false, error: 'Backup file is missing the "data" section.' };
  }

  if (!Array.isArray(parsed.data.tasks) || !Array.isArray(parsed.data.rewards)) {
    return {
      ok: false,
      error: 'Backup "data" must include both "tasks" and "rewards" lists.',
    };
  }

  const hasOngoing = { value: false };
  const tasks = normalizeTaskPeriods(
    parsed.data.tasks
      .map((item) => sanitizeTask(item, hasOngoing))
      .filter((item): item is Task => item !== null)
  );

  const rewards = parsed.data.rewards
    .map(sanitizeReward)
    .filter((item): item is Reward => item !== null);

  const rawStars = asFiniteNumber(parsed.data.stars);
  const stars = rawStars !== undefined ? Math.max(0, Math.floor(rawStars)) : 0;

  const settings = sanitizeSettings(parsed.data.settings);
  const history = sanitizeHistory(parsed.data.history);

  const lastDate =
    typeof parsed.data.lastDate === 'string' && DATE_KEY_PATTERN.test(parsed.data.lastDate)
      ? parsed.data.lastDate
      : getLocalDateKey();

  const exportedAt =
    typeof parsed.exportedAt === 'string' && parsed.exportedAt.trim()
      ? parsed.exportedAt.trim()
      : new Date().toISOString();

  const backup: KaboomBackupV1 = {
    app: 'kaboom',
    version: 1,
    exportedAt,
    data: {
      tasks,
      stars,
      rewards,
      settings,
      history,
      lastDate,
    },
  };

  return {
    ok: true,
    backup,
    summary: summarizeBackup(backup),
  };
}
