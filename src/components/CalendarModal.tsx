import { useMemo, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, ChevronRight, Flame, Star, X } from 'lucide-react';
import type { DailyHistoryMap } from '../types';
import {
  calculateStreak,
  formatFullDate,
  formatMonthTitle,
  formatTimeOfDay,
  getMonthCalendarCells,
  parseDateKey,
} from '../utils/date';
import { formatDurationLabel } from '../utils/time';

interface CalendarModalProps {
  history: DailyHistoryMap;
  todayKey: string;
  onClose: () => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function CalendarModal({ history, todayKey, onClose }: CalendarModalProps) {
  const todayDate = parseDateKey(todayKey);
  const [viewYear, setViewYear] = useState<number>(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(todayDate.getMonth());
  const [selectedKey, setSelectedKey] = useState<string>(todayKey);

  const cells = useMemo(() => getMonthCalendarCells(viewYear, viewMonth), [viewYear, viewMonth]);
  const streak = useMemo(() => calculateStreak(history, todayKey), [history, todayKey]);

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
  const monthSummary = useMemo(() => {
    let daysActive = 0;
    let totalCompleted = 0;
    for (const [key, rec] of Object.entries(history)) {
      if (!key.startsWith(monthPrefix)) continue;
      if (rec.completedTasks.length > 0) {
        daysActive += 1;
        totalCompleted += rec.completedTasks.length;
      }
    }
    return { daysActive, totalCompleted };
  }, [history, monthPrefix]);

  const selectedRecord = history[selectedKey];
  const selectedCompleted = selectedRecord?.completedTasks ?? [];
  const selectedTotal = selectedRecord?.totalTasks ?? 0;
  const selectedPercent =
    selectedTotal > 0 ? Math.min(100, Math.round((selectedCompleted.length / selectedTotal) * 100)) : 0;

  const isCurrentMonth =
    viewYear === todayDate.getFullYear() && viewMonth === todayDate.getMonth();

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const jumpToToday = () => {
    setViewYear(todayDate.getFullYear());
    setViewMonth(todayDate.getMonth());
    setSelectedKey(todayKey);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Calendar progress"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel calendar-modal-panel">
        <div className="modal-header">
          <div className="calendar-title-group">
            <h2 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CalendarDays size={26} color="#2EC4B6" />
              <span>Calendar Progress</span>
            </h2>
            <div className="calendar-stat-chips">
              <span className="calendar-stat-chip is-streak">
                <Flame size={15} fill="#FF9F1C" color="#D87C00" />
                <span>{streak} day streak</span>
              </span>
              <span className="calendar-stat-chip">
                <Star size={14} fill="#FFB703" color="#C47F00" />
                <span>{monthSummary.totalCompleted} done this month</span>
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn-chunky btn-soft btn-icon"
            onClick={onClose}
            aria-label="Close calendar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="calendar-layout">
          {/* Left: Monthly Calendar Grid */}
          <div className="calendar-grid-card">
            <div className="calendar-month-nav">
              <button
                type="button"
                className="btn-chunky btn-soft btn-icon calendar-nav-btn"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="calendar-month-title">
                <span>{formatMonthTitle(viewYear, viewMonth)}</span>
                {!isCurrentMonth && (
                  <button
                    type="button"
                    className="calendar-today-jump"
                    onClick={jumpToToday}
                  >
                    Today
                  </button>
                )}
              </div>
              <button
                type="button"
                className="btn-chunky btn-soft btn-icon calendar-nav-btn"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="calendar-weekdays">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className="calendar-days-grid">
              {cells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="calendar-day-empty" />;
                }
                const rec = history[cell.dateKey];
                const doneCount = rec?.completedTasks.length ?? 0;
                const totalCount = rec?.totalTasks ?? 0;
                const isAllDone = doneCount > 0 && totalCount > 0 && doneCount >= totalCount;
                const isPartial = doneCount > 0 && !isAllDone;
                const isToday = cell.dateKey === todayKey;
                const isSelected = cell.dateKey === selectedKey;

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    className={`calendar-day-cell ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''} ${isAllDone ? 'is-all-done' : isPartial ? 'is-partial' : ''}`}
                    onClick={() => setSelectedKey(cell.dateKey)}
                  >
                    <span className="calendar-day-num">{cell.day}</span>
                    {isAllDone ? (
                      <span className="calendar-day-badge all-done" aria-label="All tasks done">
                        ⭐
                      </span>
                    ) : isPartial ? (
                      <span className="calendar-day-badge partial">
                        {doneCount}/{totalCount || doneCount}
                      </span>
                    ) : (
                      <span className="calendar-day-badge empty" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Day Details */}
          <div className="calendar-day-detail">
            <div className="calendar-detail-header">
              <div>
                <h3 className="calendar-detail-date">{formatFullDate(selectedKey)}</h3>
                <p className="calendar-detail-sub">
                  {selectedKey === todayKey ? 'Today' : selectedKey > todayKey ? 'Upcoming day' : 'Past day'}
                </p>
              </div>
              {selectedCompleted.length > 0 && (
                <span className="calendar-detail-pill">
                  {selectedTotal > 0
                    ? `${selectedCompleted.length} / ${selectedTotal} done`
                    : `${selectedCompleted.length} done`}
                </span>
              )}
            </div>

            {selectedTotal > 0 && selectedCompleted.length > 0 && (
              <div className="calendar-detail-bar" aria-hidden="true">
                <div
                  className="calendar-detail-bar-fill"
                  style={{ width: `${selectedPercent}%` }}
                />
              </div>
            )}

            {selectedCompleted.length === 0 ? (
              <div className="calendar-detail-empty">
                <span className="calendar-detail-empty-emoji" aria-hidden="true">
                  {selectedKey === todayKey ? '🚀' : '📅'}
                </span>
                <p>
                  {selectedKey === todayKey
                    ? 'Finish a task today and it will show up right here!'
                    : 'No completed tasks recorded on this day.'}
                </p>
              </div>
            ) : (
              <ul className="calendar-completed-list">
                {selectedCompleted.map((entry, idx) => (
                  <li key={`${entry.taskId}-${idx}`} className="calendar-completed-item">
                    <span className="calendar-item-check" aria-hidden="true">
                      <Check size={14} strokeWidth={3.2} />
                    </span>
                    <div className="calendar-item-body">
                      <span className="calendar-item-title">{entry.title}</span>
                      <span className="calendar-item-meta">
                        {entry.mode === 'practice' ? '🚀' : '⚡'} {formatDurationLabel(entry.durationSeconds)} ·{' '}
                        {formatTimeOfDay(entry.completedAt)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
