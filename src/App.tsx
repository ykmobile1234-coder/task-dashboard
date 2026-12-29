import { type PointerEvent as ReactPointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, ChevronRight, GripVertical, Play, Plus } from 'lucide-react';
import { CalendarModal } from './components/CalendarModal';
import { DataTransferPage } from './components/DataTransferPage';
import { HeaderBar } from './components/HeaderBar';
import { ParentModal } from './components/ParentModal';
import { RewardsModal } from './components/RewardsModal';
import { SingleTaskStage } from './components/SingleTaskStage';
import { TaskFormModal } from './components/TaskFormModal';
import {
  createDemoTasks,
  DEADLINE_THEMES,
  INITIAL_REWARDS,
  PRACTICE_THEMES,
} from './data/themes';
import type { AppSettings, DailyHistoryMap, DayPeriod, Reward, Task, TaskMode } from './types';
import { useWakeLock } from './hooks/useWakeLock';
import type { KaboomBackupV1 } from './utils/backup';
import {
  buildDailyRecord,
  getCurrentDayPeriod,
  getLocalDateKey,
  getTaskRewardKeys,
  hasEarnedStarToday,
  mergeRewardedKeys,
  normalizeTaskPeriods,
  resetTasksForNewDay,
} from './utils/date';
import { playCelebrate, playFunnyAlert, playLevelUp, playRewardClaim, playTap } from './utils/sounds';
import { getTaskTimeStatus } from './utils/time';

type AppPage = 'home' | 'export' | 'import';

function getPageFromPath(pathname: string): AppPage {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalized === '/export') return 'export';
  if (normalized === '/import') return 'import';
  return 'home';
}

const PERIOD_META: Array<{ id: DayPeriod; label: string; emoji: string }> = [
  { id: 'morning', label: 'Morning', emoji: '☀️' },
  { id: 'afternoon', label: 'Afternoon', emoji: '🌤️' },
  { id: 'evening', label: 'Evening', emoji: '🌙' },
];

const STORAGE_KEYS = {
  tasks: 'kaboom:tasks:v6',
  stars: 'kaboom:stars:v6',
  rewards: 'kaboom:rewards:v6',
  settings: 'kaboom:settings:v6',
  history: 'kaboom:history:v6',
  lastDate: 'kaboom:lastDate:v6',
};

const DEFAULT_SETTINGS: AppSettings = {
  parentLockEnabled: false,
  parentPin: '1234',
  soundEnabled: true,
  kidName: '',
};

function loadJson<T>(key: string, fallback: () => T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback();
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

function loadInitialDailyState(): {
  tasks: Task[];
  history: DailyHistoryMap;
  dateKey: string;
  todayRewardedKeys: string[];
} {
  const todayKey = getLocalDateKey();
  const savedTasks = normalizeTaskPeriods(loadJson(STORAGE_KEYS.tasks, () => createDemoTasks()));
  const savedHistory = loadJson<DailyHistoryMap>(STORAGE_KEYS.history, () => ({}));
  const savedDateKey = loadJson<string | null>(STORAGE_KEYS.lastDate, () => null);

  if (savedDateKey && savedDateKey !== todayKey) {
    const prevRecord = buildDailyRecord(
      savedDateKey,
      savedTasks,
      savedHistory[savedDateKey]?.rewardedTaskKeys
    );
    const nextHistory: DailyHistoryMap = { ...savedHistory };
    if (prevRecord.completedTasks.length > 0 || !nextHistory[savedDateKey]) {
      nextHistory[savedDateKey] = prevRecord;
    }
    return {
      tasks: resetTasksForNewDay(savedTasks),
      history: nextHistory,
      dateKey: todayKey,
      todayRewardedKeys: savedHistory[todayKey]?.rewardedTaskKeys ?? [],
    };
  }

  const doneKeysToday = savedTasks
    .filter((t) => t.status === 'done')
    .flatMap((t) => getTaskRewardKeys(t));
  const todayRewardedKeys = mergeRewardedKeys(
    savedHistory[todayKey]?.rewardedTaskKeys,
    doneKeysToday
  );

  return {
    tasks: savedTasks,
    history: savedHistory,
    dateKey: todayKey,
    todayRewardedKeys,
  };
}

export default function App() {
  const [initialDaily] = useState(loadInitialDailyState);
  const [tasks, setTasks] = useState<Task[]>(initialDaily.tasks);
  const [dailyHistory, setDailyHistory] = useState<DailyHistoryMap>(initialDaily.history);
  const [activeDateKey, setActiveDateKey] = useState<string>(initialDaily.dateKey);
  const [todayRewardedKeys, setTodayRewardedKeys] = useState<string[]>(
    initialDaily.todayRewardedKeys
  );
  const [currentPeriod, setCurrentPeriod] = useState<DayPeriod>(() => getCurrentDayPeriod());
  const [selectedPeriod, setSelectedPeriod] = useState<DayPeriod>(() => getCurrentDayPeriod());
  const [stars, setStars] = useState<number>(() => loadJson(STORAGE_KEYS.stars, () => 6));
  const [rewards, setRewards] = useState<Reward[]>(() =>
    loadJson(STORAGE_KEYS.rewards, () => INITIAL_REWARDS)
  );
  const [settings, setSettings] = useState<AppSettings>(() =>
    loadJson(STORAGE_KEYS.settings, () => DEFAULT_SETTINGS)
  );

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [activePage, setActivePage] = useState<AppPage>(() =>
    getPageFromPath(window.location.pathname)
  );
  // null = Simple Task List screen; taskId = Pure Timer & Cartoon screen
  const [viewingTaskId, setViewingTaskId] = useState<string | null>(null);
  const [isParentUnlocked, setIsParentUnlocked] = useState<boolean>(false);

  // Modals
  const [taskFormOpen, setTaskFormOpen] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [rewardsOpen, setRewardsOpen] = useState<boolean>(false);
  const [parentModalOpen, setParentModalOpen] = useState<boolean>(false);
  const [pendingParentAction, setPendingParentAction] = useState<(() => void) | null>(null);
  const [switchCandidate, setSwitchCandidate] = useState<Task | null>(null);

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const alertedStagesRef = useRef<Record<string, string>>({});
  const tasksRef = useRef<Task[]>(tasks);
  const activeDateKeyRef = useRef<string>(activeDateKey);
  const todayRewardedKeysRef = useRef<string[]>(todayRewardedKeys);
  const currentPeriodRef = useRef<DayPeriod>(currentPeriod);

  // Drag-and-drop reordering for Today's Tasks (works on iPad touch + desktop mouse)
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const [dragGhost, setDragGhost] = useState<{
    task: Task;
    width: number;
    height: number;
    x: number;
    y: number;
  } | null>(null);
  const dragGhostRef = useRef<HTMLDivElement | null>(null);
  const queuedListRef = useRef<HTMLUListElement | null>(null);
  const justDraggedRef = useRef<boolean>(false);
  const dragCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    tasksRef.current = tasks;
  }, [tasks]);

  useEffect(() => {
    activeDateKeyRef.current = activeDateKey;
  }, [activeDateKey]);

  useEffect(() => {
    todayRewardedKeysRef.current = todayRewardedKeys;
  }, [todayRewardedKeys]);

  useEffect(() => {
    currentPeriodRef.current = currentPeriod;
  }, [currentPeriod]);

  useEffect(() => {
    return () => {
      dragCleanupRef.current?.();
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
      setViewingTaskId(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigatePage = (next: AppPage) => {
    const targetPath = next === 'home' ? '/' : `/${next}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActivePage(next);
    if (next !== 'home') {
      setViewingTaskId(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const canManage = !settings.parentLockEnabled || isParentUnlocked;

  const ongoingTask = useMemo(
    () => tasks.find((t) => t.status === 'ongoing') ?? null,
    [tasks]
  );

  // Always keep today's calendar progress record synced with live task completions
  const liveHistory = useMemo<DailyHistoryMap>(
    () => ({
      ...dailyHistory,
      [activeDateKey]: buildDailyRecord(activeDateKey, tasks, todayRewardedKeys),
    }),
    [dailyHistory, activeDateKey, tasks, todayRewardedKeys]
  );

  // Keep the iPad screen awake while a task timer is actively running
  useWakeLock(ongoingTask !== null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  };

  const handleImportBackup = (backup: KaboomBackupV1) => {
    const todayKey = getLocalDateKey();
    const rawTasks = normalizeTaskPeriods(backup.data.tasks);
    const savedHistory: DailyHistoryMap = { ...backup.data.history };
    let nextTasks: Task[];
    let nextHistory: DailyHistoryMap;
    let nextTodayRewardedKeys: string[];

    if (backup.data.lastDate && backup.data.lastDate !== todayKey) {
      const prevRecord = buildDailyRecord(
        backup.data.lastDate,
        rawTasks,
        savedHistory[backup.data.lastDate]?.rewardedTaskKeys
      );
      nextHistory = { ...savedHistory };
      if (prevRecord.completedTasks.length > 0 || !nextHistory[backup.data.lastDate]) {
        nextHistory[backup.data.lastDate] = prevRecord;
      }
      nextTasks = resetTasksForNewDay(rawTasks);
      nextTodayRewardedKeys = savedHistory[todayKey]?.rewardedTaskKeys ?? [];
    } else {
      nextTasks = rawTasks;
      const doneKeysToday = rawTasks
        .filter((t) => t.status === 'done')
        .flatMap((t) => getTaskRewardKeys(t));
      nextTodayRewardedKeys = mergeRewardedKeys(
        savedHistory[todayKey]?.rewardedTaskKeys,
        doneKeysToday
      );
      nextHistory = {
        ...savedHistory,
        [todayKey]: buildDailyRecord(todayKey, nextTasks, nextTodayRewardedKeys),
      };
    }

    const nextStars = backup.data.stars;
    const nextRewards = backup.data.rewards;
    const nextSettings = backup.data.settings;

    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(nextTasks));
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(nextHistory));
    localStorage.setItem(STORAGE_KEYS.lastDate, JSON.stringify(todayKey));
    localStorage.setItem(STORAGE_KEYS.stars, JSON.stringify(nextStars));
    localStorage.setItem(STORAGE_KEYS.rewards, JSON.stringify(nextRewards));
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(nextSettings));

    setTasks(nextTasks);
    setDailyHistory(nextHistory);
    setActiveDateKey(todayKey);
    setTodayRewardedKeys(nextTodayRewardedKeys);
    setStars(nextStars);
    setRewards(nextRewards);
    setSettings(nextSettings);
    setViewingTaskId(null);
    alertedStagesRef.current = {};

    if (nextSettings.parentLockEnabled) {
      setIsParentUnlocked(true);
    }

    playCelebrate(nextSettings.soundEnabled);
    navigatePage('home');
    showToast('✅ Backup restored!');
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(liveHistory));
  }, [liveHistory]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lastDate, JSON.stringify(activeDateKey));
  }, [activeDateKey]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.stars, JSON.stringify(stars));
  }, [stars]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.rewards, JSON.stringify(rewards));
  }, [rewards]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      setNowMs(now);

      // Automatically switch Morning -> Afternoon -> Evening when the clock transitions
      const nextPeriod = getCurrentDayPeriod(now);
      if (nextPeriod !== currentPeriodRef.current) {
        setCurrentPeriod(nextPeriod);
        setSelectedPeriod(nextPeriod);
      }

      const currentKey = getLocalDateKey(now);
      const prevKey = activeDateKeyRef.current;
      if (currentKey !== prevKey) {
        const prevSnapshot = buildDailyRecord(
          prevKey,
          tasksRef.current,
          todayRewardedKeysRef.current
        );
        setDailyHistory((prev) => ({ ...prev, [prevKey]: prevSnapshot }));
        setTasks((prev) => resetTasksForNewDay(prev));
        setTodayRewardedKeys([]);
        setActiveDateKey(currentKey);
        setViewingTaskId(null);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const launchConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#FFB703', '#2EC4B6', '#FF595E', '#3A86FF', '#34C759'],
    });
  };

  // Trigger audio cues (and celebration confetti when a practice task reaches its goal!)
  useEffect(() => {
    if (!ongoingTask) return;
    const st = getTaskTimeStatus(ongoingTask, nowMs);
    const prev = alertedStagesRef.current[ongoingTask.id];
    if (prev && prev !== st.stage) {
      if (ongoingTask.mode === 'practice') {
        if (st.stage === 'warning' || st.stage === 'critical') {
          playLevelUp(settings.soundEnabled);
        } else if (st.stage === 'overdue') {
          playCelebrate(settings.soundEnabled);
          launchConfetti();
        }
      } else if (st.stage === 'critical' || st.stage === 'overdue') {
        playFunnyAlert(settings.soundEnabled, ongoingTask.theme);
      }
    }
    alertedStagesRef.current[ongoingTask.id] = st.stage;
  }, [ongoingTask, nowMs, settings.soundEnabled]);

  const requireParentOrRun = (action: () => void) => {
    if (canManage) {
      action();
    } else {
      setPendingParentAction(() => action);
      setParentModalOpen(true);
    }
  };

  // Enforces strictly ONE ongoing task at a time
  const startAsOnlyOngoing = (target: Task) => {
    const startNow = Date.now();
    const targetDeadline = target.targetClockMs
      ? Math.max(startNow + 10_000, target.targetClockMs)
      : startNow + target.durationSeconds * 1000;

    delete alertedStagesRef.current[target.id];
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === target.id) {
          return {
            ...t,
            status: 'ongoing',
            startedAt: startNow,
            deadline: targetDeadline,
            completedAt: undefined,
          };
        }
        // Any previously ongoing task returns cleanly to queued
        if (t.status === 'ongoing') {
          return {
            ...t,
            status: 'queued',
            startedAt: undefined,
            deadline: undefined,
          };
        }
        return t;
      })
    );
    setViewingTaskId(target.id);
    setSwitchCandidate(null);
  };

  const handleSelectTaskFromList = (task: Task) => {
    playTap(settings.soundEnabled);
    if (task.status === 'ongoing' || task.status === 'done') {
      setViewingTaskId(task.id);
      return;
    }
    if (ongoingTask && ongoingTask.id !== task.id) {
      setSwitchCandidate(task);
      return;
    }
    startAsOnlyOngoing(task);
  };

  const handleStopTask = (task: Task) => {
    playTap(settings.soundEnabled);
    const timedOut =
      task.mode === 'deadline' && Boolean(task.deadline && Date.now() >= task.deadline);
    if (timedOut) {
      setTodayRewardedKeys((prev) => mergeRewardedKeys(prev, getTaskRewardKeys(task)));
    }
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id
          ? { ...t, status: 'queued', startedAt: undefined, deadline: undefined }
          : t
      )
    );
    setViewingTaskId(null);
    showToast(timedOut ? `⏰ "${task.title}" — time ran out` : `Stopped "${task.title}"`);
  };

  const handleToggleComplete = (task: Task) => {
    if (task.status !== 'done') {
      const alreadyEarned = hasEarnedStarToday(todayRewardedKeys, task);
      const timedOut =
        task.mode === 'deadline' && Boolean(task.deadline && Date.now() >= task.deadline);

      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id
            ? {
                ...t,
                status: 'done',
                completedAt: Date.now(),
                startedAt: undefined,
                deadline: undefined,
              }
            : t
        )
      );
      setViewingTaskId(null);

      if (timedOut) {
        setTodayRewardedKeys((prev) => mergeRewardedKeys(prev, getTaskRewardKeys(task)));
        playTap(settings.soundEnabled);
        showToast(`⏰ "${task.title}" done — time ran out`);
      } else if (!alreadyEarned) {
        setStars((s) => s + 1);
        setTodayRewardedKeys((prev) => mergeRewardedKeys(prev, getTaskRewardKeys(task)));
        playCelebrate(settings.soundEnabled);
        launchConfetti();
        showToast(`🎉 "${task.title}" done! (+1 ⭐)`);
      } else {
        playTap(settings.soundEnabled);
        showToast(`✓ "${task.title}" done! (Today's ⭐ already settled)`);
      }
    } else {
      playTap(settings.soundEnabled);
      if (!ongoingTask) {
        startAsOnlyOngoing(task);
      } else {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === task.id ? { ...t, status: 'queued', completedAt: undefined } : t
          )
        );
        setViewingTaskId(null);
      }
    }
  };

  const handleSaveTask = (data: {
    id?: string;
    title: string;
    mode: TaskMode;
    period: DayPeriod;
    durationSeconds: number;
    targetClockMs?: number;
  }) => {
    playTap(settings.soundEnabled);
    const pickThemeForMode = (m: TaskMode, idx: number) =>
      m === 'practice'
        ? PRACTICE_THEMES[idx % PRACTICE_THEMES.length]
        : DEADLINE_THEMES[idx % DEADLINE_THEMES.length];

    if (data.id) {
      setTasks((prev) =>
        prev.map((t, idx) => {
          if (t.id !== data.id) return t;
          const nextTheme = t.mode === data.mode ? t.theme : pickThemeForMode(data.mode, idx);
          const updated: Task = {
            ...t,
            title: data.title,
            mode: data.mode,
            period: data.period,
            theme: nextTheme,
            durationSeconds: data.durationSeconds,
            targetClockMs: data.targetClockMs,
          };
          if (t.status === 'ongoing') {
            const now = Date.now();
            updated.startedAt = now;
            updated.deadline = data.targetClockMs
              ? Math.max(now + 10_000, data.targetClockMs)
              : now + data.durationSeconds * 1000;
          }
          return updated;
        })
      );
      setSelectedPeriod(data.period);
      showToast(`Saved "${data.title}"`);
    } else {
      const nextTheme = pickThemeForMode(data.mode, tasks.length);
      const newId = `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const created: Task = {
        id: newId,
        title: data.title,
        emoji: data.mode === 'practice' ? '🚀' : '⚡',
        theme: nextTheme,
        mode: data.mode,
        period: data.period,
        stars: 1,
        durationSeconds: data.durationSeconds,
        targetClockMs: data.targetClockMs,
        status: 'queued',
      };
      setTasks((prev) => [...prev, created]);
      setSelectedPeriod(data.period);
      showToast(`Added "${data.title}"`);
    }
    setTaskFormOpen(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (task: Task) => {
    requireParentOrRun(() => {
      playTap(settings.soundEnabled);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
      if (viewingTaskId === task.id) setViewingTaskId(null);
      showToast(`Deleted "${task.title}"`);
    });
  };

  const handleRedeemReward = (reward: Reward) => {
    if (stars < reward.cost) return;
    setStars((s) => s - reward.cost);
    setRewards((prev) =>
      prev.map((r) =>
        r.id === reward.id ? { ...r, redeemedCount: r.redeemedCount + 1 } : r
      )
    );
    playRewardClaim(settings.soundEnabled);
    launchConfetti();
    showToast(`🎁 Claimed: ${reward.title}!`);
  };

  const handleAddReward = (data: { title: string; emoji: string; cost: number }) => {
    playTap(settings.soundEnabled);
    setRewards((prev) => [
      ...prev,
      {
        id: `rew-${Date.now()}`,
        title: data.title,
        emoji: data.emoji,
        cost: data.cost,
        redeemedCount: 0,
      },
    ]);
  };

  const handleDeleteReward = (id: string) => {
    playTap(settings.soundEnabled);
    setRewards((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetDemo = () => {
    playTap(settings.soundEnabled);
    setTasks(createDemoTasks());
    setViewingTaskId(null);
    showToast('Demo tasks reloaded');
  };

  const reorderQueuedTask = (draggedId: string, targetId: string) => {
    if (draggedId === targetId) return;
    setTasks((prev) => {
      const fromIdx = prev.findIndex((t) => t.id === draggedId);
      const toIdx = prev.findIndex((t) => t.id === targetId);
      if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
  };

  const beginTaskDrag = (
    e: ReactPointerEvent<HTMLElement>,
    task: Task,
    fromHandle: boolean
  ) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!fromHandle && e.pointerType !== 'mouse') return;

    const cardEl = (e.currentTarget.closest('[data-queued-task-id]') ??
      e.currentTarget) as HTMLElement;
    const rect = cardEl.getBoundingClientRect();
    const pointerId = e.pointerId;
    const startX = e.clientX;
    const startY = e.clientY;
    const offsetX = startX - rect.left;
    const offsetY = startY - rect.top;

    let active = false;
    let didReorder = false;

    const activateDrag = (clientX: number, clientY: number) => {
      active = true;
      document.body.classList.add('is-dragging-task');
      setDraggingTaskId(task.id);
      setDragGhost({
        task,
        width: rect.width,
        height: rect.height,
        x: clientX - offsetX,
        y: clientY - offsetY,
      });
    };

    if (fromHandle) {
      e.preventDefault();
      activateDrag(startX, startY);
    }

    const onPointerMove = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;

      if (!active) {
        if (Math.hypot(dx, dy) < 7) return;
        activateDrag(ev.clientX, ev.clientY);
      }

      ev.preventDefault();
      if (dragGhostRef.current) {
        dragGhostRef.current.style.transform = `translate3d(${ev.clientX - offsetX}px, ${ev.clientY - offsetY}px, 0) rotate(-1.2deg) scale(1.03)`;
      }

      const listEl = queuedListRef.current;
      if (!listEl) return;
      const items = listEl.querySelectorAll<HTMLElement>('[data-queued-task-id]');
      for (const item of items) {
        const targetId = item.dataset.queuedTaskId;
        if (!targetId || targetId === task.id) continue;
        const r = item.getBoundingClientRect();
        if (
          ev.clientX >= r.left &&
          ev.clientX <= r.right &&
          ev.clientY >= r.top &&
          ev.clientY <= r.bottom
        ) {
          reorderQueuedTask(task.id, targetId);
          didReorder = true;
          break;
        }
      }
    };

    const finishDrag = (ev?: PointerEvent) => {
      if (ev && ev.pointerId !== pointerId) return;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      dragCleanupRef.current = null;
      document.body.classList.remove('is-dragging-task');

      if (active) {
        justDraggedRef.current = true;
        window.setTimeout(() => {
          justDraggedRef.current = false;
        }, 180);
        if (didReorder) {
          playTap(settings.soundEnabled);
        }
      }
      setDraggingTaskId(null);
      setDragGhost(null);
    };

    dragCleanupRef.current?.();
    dragCleanupRef.current = () => finishDrag();
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
  };

  const { queuedTasks, doneTasks, periodCounts } = useMemo(() => {
    const counts: Record<DayPeriod, { remaining: number; total: number }> = {
      morning: { remaining: 0, total: 0 },
      afternoon: { remaining: 0, total: 0 },
      evening: { remaining: 0, total: 0 },
    };
    for (const t of tasks) {
      const p = t.period ?? 'afternoon';
      counts[p].total += 1;
      if (t.status !== 'done') counts[p].remaining += 1;
    }

    const queued = tasks.filter(
      (t) => t.status === 'queued' && (t.period ?? 'afternoon') === selectedPeriod
    );
    const done = tasks
      .filter((t) => t.status === 'done' && (t.period ?? 'afternoon') === selectedPeriod)
      .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));
    return { queuedTasks: queued, doneTasks: done, periodCounts: counts };
  }, [tasks, selectedPeriod]);

  const activePeriodMeta =
    PERIOD_META.find((p) => p.id === selectedPeriod) ?? PERIOD_META[0];

  const viewingTask = viewingTaskId ? tasks.find((t) => t.id === viewingTaskId) ?? null : null;

  return (
    <div className="app-shell simple-shell">
      {activePage === 'export' || activePage === 'import' ? (
        <DataTransferPage
          mode={activePage}
          tasks={tasks}
          stars={stars}
          rewards={rewards}
          settings={settings}
          history={liveHistory}
          activeDateKey={activeDateKey}
          canManage={canManage}
          onSwitchMode={(nextMode) => {
            playTap(settings.soundEnabled);
            navigatePage(nextMode);
          }}
          onBackHome={() => {
            playTap(settings.soundEnabled);
            navigatePage('home');
          }}
          onRequireParent={() => {
            playTap(settings.soundEnabled);
            setPendingParentAction(() => () => {});
            setParentModalOpen(true);
          }}
          onImportBackup={handleImportBackup}
          onNotify={showToast}
        />
      ) : viewingTask ? (
        <SingleTaskStage
          task={viewingTask}
          nowMs={nowMs}
          soundEnabled={settings.soundEnabled}
          canEdit={canManage}
          alreadyRewardedToday={hasEarnedStarToday(todayRewardedKeys, viewingTask)}
          onBack={() => {
            playTap(settings.soundEnabled);
            setViewingTaskId(null);
          }}
          onStopTask={handleStopTask}
          onToggleSound={() => {
            const nextSound = !settings.soundEnabled;
            setSettings((prev) => ({ ...prev, soundEnabled: nextSound }));
            if (nextSound) playTap(true);
          }}
          onToggleComplete={handleToggleComplete}
          onEdit={(t) => {
            playTap(settings.soundEnabled);
            requireParentOrRun(() => {
              setEditingTask(t);
              setTaskFormOpen(true);
            });
          }}
          onDelete={handleDeleteTask}
        />
      ) : (
        <>
          <HeaderBar
            stars={stars}
            settings={settings}
            isParentUnlocked={isParentUnlocked}
            onOpenCalendar={() => {
              playTap(settings.soundEnabled);
              setCalendarOpen(true);
            }}
            onOpenRewards={() => {
              playTap(settings.soundEnabled);
              setRewardsOpen(true);
            }}
            onOpenParentPanel={() => {
              playTap(settings.soundEnabled);
              setPendingParentAction(null);
              setParentModalOpen(true);
            }}
            onAddTask={() => {
              playTap(settings.soundEnabled);
              requireParentOrRun(() => {
                setEditingTask(null);
                setTaskFormOpen(true);
              });
            }}
          />

          <main className="simple-list-main">
            {/* The ONE Ongoing Task (if running) */}
            {ongoingTask && (() => {
              const st = getTaskTimeStatus(ongoingTask, nowMs);
              const isPractice = ongoingTask.mode === 'practice';
              const toneClass = isPractice
                ? st.stage === 'overdue'
                  ? 'practice-goal'
                  : 'practice-active'
                : st.stage;
              return (
                <section aria-label="Ongoing task">
                  <h2 className="simple-section-label">Ongoing Now</h2>
                  <button
                    id={`resume-task-${ongoingTask.id}`}
                    type="button"
                    className={`simple-task-row ongoing-row ${isPractice ? 'mode-practice' : `stage-${st.stage}`}`}
                    onClick={() => handleSelectTaskFromList(ongoingTask)}
                  >
                    <span className={`simple-status-dot ${toneClass} pulse-dot`} aria-hidden="true" />
                    <span className="simple-row-title">{ongoingTask.title}</span>
                    <span className={`simple-row-time ${toneClass}`}>{st.countdownText}</span>
                    <ChevronRight size={22} className="simple-row-arrow" aria-hidden="true" />
                  </button>
                </section>
              );
            })()}

            {/* Morning / Afternoon / Evening Switcher (Auto-selected by time of day) */}
            <nav className="period-tabs-row" aria-label="Time of day tasks">
              {PERIOD_META.map((p) => {
                const counts = periodCounts[p.id];
                const isSelected = selectedPeriod === p.id;
                const allPeriodDone = counts.total > 0 && counts.remaining === 0;
                return (
                  <button
                    key={p.id}
                    id={`period-tab-${p.id}`}
                    type="button"
                    className={`period-tab-btn ${isSelected ? 'active' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      playTap(settings.soundEnabled);
                      setSelectedPeriod(p.id);
                    }}
                  >
                    <span aria-hidden="true">{p.emoji}</span>
                    <span>{p.label}</span>
                    {counts.total > 0 && (
                      <span
                        className={`period-tab-badge ${allPeriodDone ? 'is-done' : ''}`}
                      >
                        {allPeriodDone ? '✓' : counts.remaining}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Queued Tasks (Waiting — NOT ticking) */}
            {queuedTasks.length === 0 && !(ongoingTask && ongoingTask.period === selectedPeriod) ? (
              <div className="empty-state">
                <div className="empty-state-emoji" aria-hidden="true">
                  {doneTasks.length > 0 ? '🎉' : activePeriodMeta.emoji}
                </div>
                <h3>
                  {doneTasks.length > 0
                    ? `${activePeriodMeta.label} all done!`
                    : `No ${activePeriodMeta.label.toLowerCase()} tasks`}
                </h3>
                <p>Tap Add to create a task for {activePeriodMeta.label.toLowerCase()}.</p>
                <button
                  type="button"
                  className="btn-chunky btn-primary"
                  onClick={() =>
                    requireParentOrRun(() => {
                      setEditingTask(null);
                      setTaskFormOpen(true);
                    })
                  }
                >
                  <Plus size={20} strokeWidth={2.8} />
                  <span>Add Task</span>
                </button>
              </div>
            ) : queuedTasks.length > 0 ? (
              <section aria-label={`${activePeriodMeta.label} tasks`}>
                <div className="simple-section-header">
                  <h2 className="simple-section-label">
                    Today&apos;s {activePeriodMeta.label} Tasks
                  </h2>
                  {queuedTasks.length > 1 && (
                    <span className="drag-hint-label">Drag ⋮⋮ to reorder</span>
                  )}
                </div>
                <ul className="simple-task-list" ref={queuedListRef}>
                  {queuedTasks.map((task) => {
                    const st = getTaskTimeStatus(task, nowMs);
                    const isPractice = task.mode === 'practice';
                    const isDragging = draggingTaskId === task.id;
                    return (
                      <li key={task.id} data-queued-task-id={task.id}>
                        <div
                          className={`simple-task-row is-reorderable ${isDragging ? 'is-drag-placeholder' : ''}`}
                          onPointerDown={(e) => beginTaskDrag(e, task, false)}
                        >
                          <span
                            className="drag-handle"
                            role="button"
                            tabIndex={0}
                            aria-label={`Drag to reorder ${task.title}`}
                            title="Drag to reorder"
                            onPointerDown={(e) => {
                              e.stopPropagation();
                              beginTaskDrag(e, task, true);
                            }}
                          >
                            <GripVertical size={20} strokeWidth={2.4} aria-hidden="true" />
                          </span>
                          <button
                            id={`open-task-${task.id}`}
                            type="button"
                            className="simple-task-row-main"
                            onClick={() => {
                              if (justDraggedRef.current) return;
                              handleSelectTaskFromList(task);
                            }}
                          >
                            <span
                              className={`simple-play-badge ${isPractice ? 'is-practice' : ''}`}
                              aria-hidden="true"
                            >
                              {isPractice ? '🚀' : <Play size={14} fill="currentColor" />}
                            </span>
                            <span className="simple-row-title">{task.title}</span>
                            <span
                              className={`simple-row-time ${isPractice ? 'practice-active' : 'calm'}`}
                            >
                              {st.countdownText}
                            </span>
                            <ChevronRight
                              size={22}
                              className="simple-row-arrow"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null}

            {/* Done Tasks */}
            {doneTasks.length > 0 && (
              <section className="simple-done-section" aria-label="Completed tasks">
                <h2 className="simple-section-label">Done ({doneTasks.length})</h2>
                <ul className="simple-task-list">
                  {doneTasks.map((task) => (
                    <li key={task.id}>
                      <button
                        type="button"
                        className="simple-task-row is-done"
                        onClick={() => handleSelectTaskFromList(task)}
                      >
                        <span className="simple-done-check" aria-hidden="true">
                          <Check size={16} strokeWidth={3} />
                        </span>
                        <span className="simple-row-title is-done">{task.title}</span>
                        <span className="simple-row-time completed">Done</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </main>
        </>
      )}

      {/* Confirm Switching the Single Ongoing Task */}
      {switchCandidate && ongoingTask && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSwitchCandidate(null);
          }}
        >
          <div className="modal-panel" style={{ maxWidth: 420, textAlign: 'center' }}>
            <h2 className="modal-title" style={{ marginBottom: 10 }}>
              Switch Ongoing Task?
            </h2>
            <p style={{ margin: '0 0 20px', fontWeight: 700, color: 'var(--ink-secondary)' }}>
              <strong>{ongoingTask.title}</strong> is ongoing right now. Starting{' '}
              <strong>{switchCandidate.title}</strong> will stop it.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-chunky btn-soft"
                onClick={() => setSwitchCandidate(null)}
              >
                Keep Current
              </button>
              <button
                id="confirm-switch-task-btn"
                type="button"
                className="btn-chunky btn-primary"
                onClick={() => startAsOnlyOngoing(switchCandidate)}
              >
                Switch Task
              </button>
            </div>
          </div>
        </div>
      )}

      {taskFormOpen && (
        <TaskFormModal
          existingTask={editingTask}
          defaultPeriod={selectedPeriod}
          onClose={() => {
            setTaskFormOpen(false);
            setEditingTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}

      {calendarOpen && (
        <CalendarModal
          history={liveHistory}
          todayKey={activeDateKey}
          onClose={() => setCalendarOpen(false)}
        />
      )}

      {rewardsOpen && (
        <RewardsModal
          stars={stars}
          rewards={rewards}
          canManage={canManage}
          onClose={() => setRewardsOpen(false)}
          onRedeem={handleRedeemReward}
          onAddReward={handleAddReward}
          onDeleteReward={handleDeleteReward}
          onRequireParent={() => {
            setRewardsOpen(false);
            setPendingParentAction(() => () => setRewardsOpen(true));
            setParentModalOpen(true);
          }}
        />
      )}

      {parentModalOpen && (
        <ParentModal
          settings={settings}
          isUnlocked={isParentUnlocked}
          onUnlockSuccess={() => {
            playTap(settings.soundEnabled);
            setIsParentUnlocked(true);
            if (pendingParentAction) {
              const fn = pendingParentAction;
              setPendingParentAction(null);
              setParentModalOpen(false);
              fn();
            }
          }}
          onLockNow={() => {
            playTap(settings.soundEnabled);
            setIsParentUnlocked(false);
            showToast('🔒 Parent Lock on');
          }}
          onUpdateSettings={(partial) => {
            setSettings((prev) => ({ ...prev, ...partial }));
          }}
          onOpenExportPage={() => {
            playTap(settings.soundEnabled);
            navigatePage('export');
          }}
          onOpenImportPage={() => {
            playTap(settings.soundEnabled);
            navigatePage('import');
          }}
          onResetDemo={handleResetDemo}
          onClose={() => {
            setParentModalOpen(false);
            setPendingParentAction(null);
          }}
        />
      )}

      {dragGhost && (() => {
        const ghostSt = getTaskTimeStatus(dragGhost.task, nowMs);
        const ghostPractice = dragGhost.task.mode === 'practice';
        return (
          <div
            ref={dragGhostRef}
            className="simple-task-row is-reorderable drag-ghost-card"
            aria-hidden="true"
            style={{
              width: dragGhost.width,
              height: dragGhost.height,
              transform: `translate3d(${dragGhost.x}px, ${dragGhost.y}px, 0) rotate(-1.2deg) scale(1.03)`,
            }}
          >
            <span className="drag-handle is-grabbing">
              <GripVertical size={20} strokeWidth={2.4} />
            </span>
            <div className="simple-task-row-main">
              <span className={`simple-play-badge ${ghostPractice ? 'is-practice' : ''}`}>
                {ghostPractice ? '🚀' : <Play size={14} fill="currentColor" />}
              </span>
              <span className="simple-row-title">{dragGhost.task.title}</span>
              <span className={`simple-row-time ${ghostPractice ? 'practice-active' : 'calm'}`}>
                {ghostSt.countdownText}
              </span>
              <ChevronRight size={22} className="simple-row-arrow" />
            </div>
          </div>
        );
      })()}

      {toast && (
        <div className="celebration-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
