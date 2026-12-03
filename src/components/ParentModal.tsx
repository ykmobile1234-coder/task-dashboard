import { useState } from 'react';
import { ArrowLeft, Delete, Lock, LockOpen, RotateCcw, ShieldCheck, X } from 'lucide-react';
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

type PinSetupMode = null | 'enable' | 'change';
type PinSetupStep = 'first' | 'confirm';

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

  // Unlock keypad state
  const [pinEntry, setPinEntry] = useState('');
  const [pinError, setPinError] = useState(false);

  // 2-step Set / Confirm PIN state
  const [pinSetupMode, setPinSetupMode] = useState<PinSetupMode>(null);
  const [setupStep, setSetupStep] = useState<PinSetupStep>('first');
  const [firstPin, setFirstPin] = useState('');
  const [setupEntry, setSetupEntry] = useState('');
  const [setupError, setSetupError] = useState<string | null>(null);

  const [kidNameDraft, setKidNameDraft] = useState(settings.kidName);
  const [pinSavedMsg, setPinSavedMsg] = useState(false);

  const startPinSetup = (mode: Exclude<PinSetupMode, null>) => {
    setPinSetupMode(mode);
    setSetupStep('first');
    setFirstPin('');
    setSetupEntry('');
    setSetupError(null);
    setPinSavedMsg(false);
  };

  const cancelPinSetup = () => {
    setPinSetupMode(null);
    setSetupStep('first');
    setFirstPin('');
    setSetupEntry('');
    setSetupError(null);
  };

  const handleUnlockDigit = (digit: string) => {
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

  const handleSetupDigit = (digit: string) => {
    if (setupEntry.length >= 4) return;
    const next = setupEntry + digit;
    setSetupEntry(next);
    setSetupError(null);

    if (next.length === 4) {
      if (setupStep === 'first') {
        setFirstPin(next);
        setTimeout(() => {
          setSetupStep('confirm');
          setSetupEntry('');
        }, 160);
      } else if (next === firstPin) {
        if (pinSetupMode === 'enable') {
          onUpdateSettings({ parentPin: next, parentLockEnabled: true });
          onLockNow();
          onClose();
        } else {
          onUpdateSettings({ parentPin: next });
          cancelPinSetup();
          setPinSavedMsg(true);
        }
      } else {
        setSetupError("PINs didn't match — enter 4 digits again.");
        setTimeout(() => {
          setSetupStep('first');
          setFirstPin('');
          setSetupEntry('');
        }, 700);
      }
    }
  };

  const handleBackspace = () => {
    if (pinSetupMode) {
      setSetupEntry((p) => p.slice(0, -1));
      setSetupError(null);
      return;
    }
    setPinEntry((p) => p.slice(0, -1));
    setPinError(false);
  };

  const isKeypadView = needsPin || pinSetupMode !== null;
  const activeEntry = pinSetupMode ? setupEntry : pinEntry;
  const hasError = pinSetupMode ? Boolean(setupError) : pinError;

  const modalTitle = needsPin
    ? '🔒 Enter Parent PIN'
    : pinSetupMode
    ? setupStep === 'first'
      ? '🔒 Set Parent PIN'
      : '🔒 Confirm Parent PIN'
    : '👨‍👩‍👧 Parent Mode & Settings';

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
      <div className="modal-panel" style={{ maxWidth: isKeypadView ? 420 : 580 }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {pinSetupMode && (
              <button
                type="button"
                className="btn-chunky btn-soft btn-icon"
                onClick={() => {
                  if (setupStep === 'confirm') {
                    setSetupStep('first');
                    setFirstPin('');
                    setSetupEntry('');
                    setSetupError(null);
                  } else {
                    cancelPinSetup();
                  }
                }}
                aria-label="Back"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 id="parent-modal-title" className="modal-title">
              {modalTitle}
            </h2>
          </div>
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

        {isKeypadView ? (
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0 0 6px', fontWeight: 700, color: 'var(--ink-secondary)' }}>
              {needsPin
                ? 'Enter your 4-digit Parent PIN to edit tasks & settings.'
                : setupStep === 'first'
                ? 'Choose a 4-digit Parent PIN.'
                : 'Enter the same 4 digits again to confirm.'}
            </p>
            {pinSetupMode && (
              <p
                style={{
                  margin: 0,
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  color: 'var(--ink-muted)',
                }}
              >
                Step {setupStep === 'first' ? '1' : '2'} of 2
              </p>
            )}

            <div className="pin-dots" aria-label={`Entered ${activeEntry.length} of 4 digits`}>
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className={`pin-dot ${activeEntry.length > idx ? 'filled' : ''} ${
                    hasError ? 'error' : ''
                  }`}
                />
              ))}
            </div>

            {hasError && (
              <p
                style={{
                  margin: '-8px 0 12px',
                  fontWeight: 800,
                  color: 'var(--coral-alert-dark)',
                }}
              >
                {pinSetupMode ? setupError : 'Oops! Try again.'}
              </p>
            )}

            <div className="pin-keypad">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className="pin-key"
                  onClick={() => (pinSetupMode ? handleSetupDigit(d) : handleUnlockDigit(d))}
                >
                  {d}
                </button>
              ))}
              <div />
              <button
                type="button"
                className="pin-key"
                onClick={() => (pinSetupMode ? handleSetupDigit('0') : handleUnlockDigit('0'))}
              >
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

            {pinSetupMode && (
              <button
                type="button"
                className="btn-chunky btn-soft"
                style={{ marginTop: 14, width: '100%' }}
                onClick={cancelPinSetup}
              >
                Cancel
              </button>
            )}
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
                onClick={() => {
                  if (!settings.parentLockEnabled) {
                    startPinSetup('enable');
                  } else {
                    onUpdateSettings({ parentLockEnabled: false });
                  }
                }}
              >
                <span className="toggle-knob" />
              </button>
            </div>

            {settings.parentLockEnabled && (
              <div className="setting-row">
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' }}>
                    🔑 4-Digit Parent PIN
                  </div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                    {pinSavedMsg ? '✓ PIN updated!' : 'Change your 4-digit lock code.'}
                  </div>
                </div>
                <button
                  id="change-pin-btn"
                  type="button"
                  className="btn-chunky btn-soft"
                  onClick={() => startPinSetup('change')}
                >
                  Change PIN
                </button>
              </div>
            )}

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
