import { useState } from 'react';
import { Delete, Lock, LockOpen, RotateCcw, ShieldCheck, X } from 'lucide-react';
import type { AppSettings } from '../types';

interface ParentModalProps {
  settings: AppSettings;
  isUnlocked: boolean;
  onUnlockSuccess: () => void;
  onLockNow: () => void;
  onUpdateSettings: (next: Partial<AppSettings>) => void;
  onResetDemo: () => void;
  onClose: () => void;
}

export function ParentModal({
  settings,
  isUnlocked,
  onUnlockSuccess,
  onLockNow,
  onUpdateSettings,
  onResetDemo,
  onClose,
}: ParentModalProps) {
  const needsPin = settings.parentLockEnabled && !isUnlocked;

  const [pinEntry, setPinEntry] = useState('');
  const [pinError, setPinError] = useState(false);

  const [kidNameDraft, setKidNameDraft] = useState(settings.kidName);
  const [newPinDraft, setNewPinDraft] = useState(settings.parentPin);
  const [pinSavedMsg, setPinSavedMsg] = useState(false);

  const handleDigit = (digit: string) => {
    if (pinEntry.length >= 4) return;
    const next = pinEntry + digit;
    setPinEntry(next);
    setPinError(false);

    if (next.length === 4) {
      if (next === settings.parentPin) {
        onUnlockSuccess();
      } else {
        setPinError(true);
        setTimeout(() => {
          setPinEntry('');
          setPinError(false);
        }, 550);
      }
    }
  };

  const handleBackspace = () => {
    setPinEntry((p) => p.slice(0, -1));
    setPinError(false);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: needsPin ? 420 : 580 }}>
        <div className="modal-header">
          <h2 id="parent-modal-title" className="modal-title">
            {needsPin ? '🔒 Enter Parent PIN' : '👨‍👩‍👧 Parent Mode & Settings'}
          </h2>
          <button
            id="close-parent-modal-btn"
            type="button"
            className="btn-chunky btn-soft btn-icon"
            onClick={onClose}
            aria-label="Close parent settings"
          >
            <X size={24} />
          </button>
        </div>

        {needsPin ? (
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0 0 6px', fontWeight: 700, color: 'var(--ink-secondary)' }}>
              Enter your 4-digit Parent PIN to edit tasks &amp; settings.
            </p>
            <p style={{ margin: 0, fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
              (Default PIN is <strong>1234</strong>)
            </p>

            <div className="pin-dots" aria-label={`Entered ${pinEntry.length} of 4 digits`}>
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className={`pin-dot ${pinEntry.length > idx ? 'filled' : ''} ${
                    pinError ? 'error' : ''
                  }`}
                />
              ))}
            </div>

            {pinError && (
              <p
                style={{
                  margin: '-8px 0 12px',
                  fontWeight: 800,
                  color: 'var(--coral-alert-dark)',
                }}
              >
                Oops! Try again.
              </p>
            )}

            <div className="pin-keypad">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className="pin-key"
                  onClick={() => handleDigit(d)}
                >
                  {d}
                </button>
              ))}
              <div />
              <button type="button" className="pin-key" onClick={() => handleDigit('0')}>
                0
              </button>
              <button
                type="button"
                className="pin-key"
                onClick={handleBackspace}
                aria-label="Backspace"
              >
                <Delete size={24} style={{ verticalAlign: 'middle' }} />
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="setting-row">
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.08rem' }}>
                  <ShieldCheck size={18} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                  Parent PIN Lock
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                  Require PIN to add, edit, or delete tasks and claim prizes. Kids can still check off tasks!
                </div>
              </div>
              <button
                id="toggle-parent-lock-btn"
                type="button"
                role="switch"
                aria-checked={settings.parentLockEnabled}
                className={`toggle-switch ${settings.parentLockEnabled ? 'on' : ''}`}
                onClick={() =>
                  onUpdateSettings({ parentLockEnabled: !settings.parentLockEnabled })
                }
              >
                <span className="toggle-knob" />
              </button>
            </div>

            <div className="setting-row">
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.08rem' }}>
                  🔊 Playful Sound Effects
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                  Cheerful celebration fanfare &amp; silly cartoon deadline alerts.
                </div>
              </div>
              <button
                id="toggle-sound-setting-btn"
                type="button"
                role="switch"
                aria-checked={settings.soundEnabled}
                className={`toggle-switch ${settings.soundEnabled ? 'on' : ''}`}
                onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
              >
                <span className="toggle-knob" />
              </button>
            </div>

            <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <label htmlFor="kid-name-input" className="form-label" style={{ marginBottom: 4 }}>
                Kid&apos;s Name (shown in greeting)
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  id="kid-name-input"
                  type="text"
                  className="text-input"
                  placeholder="e.g. Leo, Maya, or leave blank"
                  value={kidNameDraft}
                  onChange={(e) => setKidNameDraft(e.target.value)}
                  maxLength={24}
                />
                <button
                  type="button"
                  className="btn-chunky btn-primary"
                  onClick={() => onUpdateSettings({ kidName: kidNameDraft.trim() })}
                >
                  Save
                </button>
              </div>
            </div>

            <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <label htmlFor="parent-pin-input" className="form-label" style={{ marginBottom: 4 }}>
                4-Digit Parent PIN
              </label>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  id="parent-pin-input"
                  type="text"
                  inputMode="numeric"
                  pattern="\d{4}"
                  maxLength={4}
                  className="text-input"
                  style={{ width: 130, letterSpacing: '0.25em', textAlign: 'center' }}
                  value={newPinDraft}
                  onChange={(e) => {
                    setNewPinDraft(e.target.value.replace(/\D/g, '').slice(0, 4));
                    setPinSavedMsg(false);
                  }}
                />
                <button
                  type="button"
                  className="btn-chunky btn-soft"
                  disabled={newPinDraft.length !== 4}
                  onClick={() => {
                    onUpdateSettings({ parentPin: newPinDraft });
                    setPinSavedMsg(true);
                  }}
                >
                  Update PIN
                </button>
                {pinSavedMsg && (
                  <span style={{ fontWeight: 800, color: 'var(--grass-done-dark)' }}>Saved!</span>
                )}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 10,
                flexWrap: 'wrap',
                marginTop: 18,
              }}
            >
              <button
                id="reset-demo-tasks-btn"
                type="button"
                className="btn-chunky btn-soft"
                onClick={() => {
                  onResetDemo();
                  onClose();
                }}
              >
                <RotateCcw size={18} />
                <span>Reload Fun Demo Tasks</span>
              </button>

              {settings.parentLockEnabled && (
                <button
                  id="lock-now-btn"
                  type="button"
                  className="btn-chunky btn-gold"
                  onClick={() => {
                    onLockNow();
                    onClose();
                  }}
                >
                  <Lock size={18} />
                  <span>Lock for Kids Now</span>
                </button>
              )}

              {!settings.parentLockEnabled && (
                <button
                  type="button"
                  className="btn-chunky btn-primary"
                  onClick={onClose}
                >
                  <LockOpen size={18} />
                  <span>Done</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
