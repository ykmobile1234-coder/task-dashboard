import { useState } from 'react';
import { ArrowLeft, ChevronRight, X } from 'lucide-react';
import type { DayPeriod, Task, TaskMode } from '../types';

interface TaskFormModalProps {
  existingTask?: Task | null;
  defaultPeriod: DayPeriod;
  onClose: () => void;
  onSave: (data: {
    id?: string;
    title: string;
    mode: TaskMode;
    period: DayPeriod;
    durationSeconds: number;
    targetClockMs?: number;
  }) => void;
}

const TASK_CHOICES: Array<{
  title: string;
  defaultSeconds: number;
  mode: TaskMode;
  period: DayPeriod;
}> = [
  { title: 'Eat Breakfast', defaultSeconds: 20 * 60, mode: 'deadline', period: 'morning' },
  { title: 'Brush Teeth', defaultSeconds: 2 * 60, mode: 'practice', period: 'morning' },
  { title: 'Eat Lunch', defaultSeconds: 20 * 60, mode: 'deadline', period: 'afternoon' },
  { title: 'Finish Homework', defaultSeconds: 30 * 60, mode: 'deadline', period: 'afternoon' },
  { title: 'Play Piano', defaultSeconds: 15 * 60, mode: 'practice', period: 'afternoon' },
  { title: 'Eat Dinner', defaultSeconds: 30 * 60, mode: 'deadline', period: 'evening' },
  { title: 'Read a Book', defaultSeconds: 20 * 60, mode: 'practice', period: 'evening' },
  { title: 'Put on Pajamas', defaultSeconds: 2 * 60, mode: 'deadline', period: 'evening' },
  { title: 'Clean Up Toys', defaultSeconds: 15 * 60, mode: 'deadline', period: 'evening' },
  { title: 'Pack Backpack', defaultSeconds: 10 * 60, mode: 'deadline', period: 'morning' },
];

const PERIOD_OPTIONS: Array<{ id: DayPeriod; label: string; emoji: string }> = [
  { id: 'morning', label: 'Morning', emoji: '☀️' },
  { id: 'afternoon', label: 'Afternoon', emoji: '🌤️' },
  { id: 'evening', label: 'Evening', emoji: '🌙' },
];

const DURATION_PRESETS = [
  { label: '30 sec', seconds: 30 },
  { label: '2 min', seconds: 2 * 60 },
  { label: '5 min', seconds: 5 * 60 },
  { label: '10 min', seconds: 10 * 60 },
  { label: '15 min', seconds: 15 * 60 },
  { label: '20 min', seconds: 20 * 60 },
  { label: '30 min', seconds: 30 * 60 },
  { label: '1 hour', seconds: 60 * 60 },
];

function toDateTimeLocalValue(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function TaskFormModal({
  existingTask,
  defaultPeriod,
  onClose,
  onSave,
}: TaskFormModalProps) {
  const [step, setStep] = useState<'pick-task' | 'pick-time'>(
    existingTask ? 'pick-time' : 'pick-task'
  );
  const [title, setTitle] = useState(existingTask?.title ?? '');
  const [mode, setMode] = useState<TaskMode>(existingTask?.mode ?? 'deadline');
  const [period, setPeriod] = useState<DayPeriod>(existingTask?.period ?? defaultPeriod);
  const [customTitle, setCustomTitle] = useState('');
  const [deadlineMode, setDeadlineMode] = useState<'quick' | 'clock'>(
    existingTask?.targetClockMs ? 'clock' : 'quick'
  );
  const [quickSeconds, setQuickSeconds] = useState(existingTask?.durationSeconds ?? 15 * 60);
  const [clockValue, setClockValue] = useState(() =>
    toDateTimeLocalValue(
      existingTask?.targetClockMs ?? existingTask?.deadline ?? Date.now() + 15 * 60_000
    )
  );

  const handleChoosePresetTask = (choice: (typeof TASK_CHOICES)[number]) => {
    setTitle(choice.title);
    setMode(choice.mode);
    setPeriod(choice.period);
    setQuickSeconds(choice.defaultSeconds);
    setDeadlineMode('quick');
    setStep('pick-time');
  };

  const handleCustomNext = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customTitle.trim();
    if (!trimmed) return;
    setTitle(trimmed);
    setMode('deadline');
    setPeriod(defaultPeriod);
    setStep('pick-time');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    if (deadlineMode === 'quick' || mode === 'practice') {
      onSave({
        id: existingTask?.id,
        title: trimmed,
        mode,
        period,
        durationSeconds: quickSeconds,
        targetClockMs: undefined,
      });
    } else {
      const clockMs = new Date(clockValue).getTime();
      if (Number.isNaN(clockMs)) return;
      onSave({
        id: existingTask?.id,
        title: trimmed,
        mode,
        period,
        durationSeconds: Math.max(30, Math.round((clockMs - Date.now()) / 1000)),
        targetClockMs: clockMs,
      });
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-form-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: 560 }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {!existingTask && step === 'pick-time' && (
              <button
                id="back-to-task-list-step-btn"
                type="button"
                className="btn-chunky btn-soft btn-icon"
                onClick={() => setStep('pick-task')}
                aria-label="Back to task list"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 id="task-form-title" className="modal-title">
              {existingTask
                ? 'Edit Task'
                : step === 'pick-task'
                ? 'Choose a Task'
                : 'Select Time'}
            </h2>
          </div>

          <button
            id="close-task-form-btn"
            type="button"
            className="btn-chunky btn-soft btn-icon"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        {step === 'pick-task' ? (
          <div>
            <div className="task-choice-grid">
              {TASK_CHOICES.map((choice) => (
                <button
                  key={choice.title}
                  type="button"
                  className="task-choice-btn"
                  onClick={() => handleChoosePresetTask(choice)}
                >
                  <span>{choice.title}</span>
                  <ChevronRight size={18} className="simple-row-arrow" aria-hidden="true" />
                </button>
              ))}
            </div>

            <form onSubmit={handleCustomNext} className="custom-task-row">
              <input
                id="custom-task-input"
                type="text"
                className="text-input"
                placeholder="Or type another task..."
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                maxLength={60}
              />
              <button
                id="custom-task-next-btn"
                type="submit"
                className="btn-chunky btn-primary"
                disabled={!customTitle.trim()}
              >
                Next
              </button>
            </form>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {existingTask ? (
              <div className="form-section">
                <label htmlFor="task-title-input" className="form-label">
                  Task
                </label>
                <input
                  id="task-title-input"
                  type="text"
                  className="text-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={60}
                  required
                />
              </div>
            ) : (
              <div className="selected-task-banner">{title}</div>
            )}

            <div className="form-section">
              <div className="mode-switch-row">
                <button
                  type="button"
                  className={`mode-pill-btn ${mode === 'deadline' ? 'active' : ''}`}
                  onClick={() => setMode('deadline')}
                >
                  ⚡ Finish Before Time
                </button>
                <button
                  type="button"
                  className={`mode-pill-btn ${mode === 'practice' ? 'active' : ''}`}
                  onClick={() => {
                    setMode('practice');
                    setDeadlineMode('quick');
                  }}
                >
                  🚀 Spend At Least
                </button>
              </div>
            </div>

            <div className="form-section">
              <span className="form-label">When?</span>
              <div className="period-select-row">
                {PERIOD_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`mode-pill-btn ${period === opt.id ? 'active' : ''}`}
                    onClick={() => setPeriod(opt.id)}
                  >
                    {opt.emoji} {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-section">
              <div className="deadline-mode-row">
                <span className="form-label" style={{ marginBottom: 0 }}>
                  {mode === 'practice' ? 'Spend at least how long?' : 'How long?'}
                </span>
                {mode === 'deadline' && (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className={`preview-pill ${deadlineMode === 'quick' ? 'active' : ''}`}
                      onClick={() => setDeadlineMode('quick')}
                    >
                      Timer
                    </button>
                    <button
                      type="button"
                      className={`preview-pill ${deadlineMode === 'clock' ? 'active' : ''}`}
                      onClick={() => setDeadlineMode('clock')}
                    >
                      Clock
                    </button>
                  </div>
                )}
              </div>

              {deadlineMode === 'quick' || mode === 'practice' ? (
                <div className="time-choice-grid">
                  {DURATION_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      className={`time-choice-btn ${
                        quickSeconds === p.seconds ? 'selected' : ''
                      }`}
                      onClick={() => setQuickSeconds(p.seconds)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  id="task-deadline-input"
                  type="datetime-local"
                  className="text-input"
                  value={clockValue}
                  onChange={(e) => setClockValue(e.target.value)}
                  required
                />
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
              <button type="button" className="btn-chunky btn-soft" onClick={onClose}>
                Cancel
              </button>
              <button
                id="save-task-btn"
                type="submit"
                className="btn-chunky btn-primary"
                disabled={!title.trim()}
              >
                {existingTask ? 'Save' : 'Add Task'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
