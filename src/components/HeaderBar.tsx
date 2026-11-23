import { CalendarDays, Lock, Plus, Settings, Star } from 'lucide-react';
import type { AppSettings } from '../types';

interface HeaderBarProps {
  stars: number;
  settings: AppSettings;
  isParentUnlocked: boolean;
  onOpenCalendar: () => void;
  onOpenRewards: () => void;
  onOpenParentPanel: () => void;
  onAddTask: () => void;
}

export function HeaderBar({
  stars,
  settings,
  isParentUnlocked,
  onOpenCalendar,
  onOpenRewards,
  onOpenParentPanel,
  onAddTask,
}: HeaderBarProps) {
  const locked = settings.parentLockEnabled && !isParentUnlocked;

  return (
    <header className="simple-header">
      <div className="simple-brand">
        <span className="simple-logo" aria-hidden="true">
          💥
        </span>
        <h1 className="simple-brand-title">
          {settings.kidName ? `${settings.kidName}'s Kaboom` : 'Kaboom'}
        </h1>
      </div>

      <div className="simple-header-actions">
        <button
          id="open-calendar-btn"
          type="button"
          className="btn-chunky btn-soft btn-icon"
          onClick={onOpenCalendar}
          aria-label="Calendar progress"
          title="Calendar Progress"
        >
          <CalendarDays size={20} color="#126E65" />
        </button>

        <button
          id="open-rewards-btn"
          type="button"
          className="simple-star-pill"
          onClick={onOpenRewards}
          aria-label={`${stars} stars — open rewards`}
        >
          <Star size={20} fill="#FFB703" color="#C47F00" strokeWidth={2.4} />
          <span>{stars}</span>
        </button>

        <button
          id="parent-mode-btn"
          type="button"
          className="btn-chunky btn-soft btn-icon"
          onClick={onOpenParentPanel}
          aria-label="Parent settings"
          title={locked ? 'Parent Lock Active' : 'Parent Settings'}
        >
          {locked ? <Lock size={20} /> : <Settings size={20} />}
        </button>

        <button
          id="add-task-btn"
          type="button"
          className="btn-chunky btn-primary"
          onClick={onAddTask}
        >
          <Plus size={20} strokeWidth={2.8} />
          <span>Add</span>
        </button>
      </div>
    </header>
  );
}
