import { type ChangeEvent, type DragEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  Lock,
  Trash2,
  Upload,
} from 'lucide-react';
import type { AppSettings, DailyHistoryMap, Reward, Task } from '../types';
import {
  createKaboomBackup,
  type KaboomBackupV1,
  parseKaboomBackup,
  summarizeBackup,
} from '../utils/backup';

interface DataTransferPageProps {
  mode: 'export' | 'import';
  tasks: Task[];
  stars: number;
  rewards: Reward[];
  settings: AppSettings;
  history: DailyHistoryMap;
  activeDateKey: string;
  canManage: boolean;
  onSwitchMode: (mode: 'export' | 'import') => void;
  onBackHome: () => void;
  onRequireParent: () => void;
  onImportBackup: (backup: KaboomBackupV1) => void;
  onNotify: (message: string) => void;
}

function formatExportedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function DataTransferPage({
  mode,
  tasks,
  stars,
  rewards,
  settings,
  history,
  activeDateKey,
  canManage,
  onSwitchMode,
  onBackHome,
  onRequireParent,
  onImportBackup,
  onNotify,
}: DataTransferPageProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const [rawInput, setRawInput] = useState('');
  const [loadedFileName, setLoadedFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const exportBackup = useMemo(
    () =>
      createKaboomBackup({
        tasks,
        stars,
        rewards,
        settings,
        history,
        lastDate: activeDateKey,
      }),
    [tasks, stars, rewards, settings, history, activeDateKey]
  );

  const exportSummary = useMemo(() => summarizeBackup(exportBackup), [exportBackup]);
  const exportJson = useMemo(() => JSON.stringify(exportBackup, null, 2), [exportBackup]);

  const parsed = useMemo(
    () => (rawInput.trim() ? parseKaboomBackup(rawInput) : null),
    [rawInput]
  );

  const handleDownload = () => {
    const blob = new Blob([exportJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kaboom-backup-${activeDateKey}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    onNotify('💾 Backup downloaded!');
  };

  const handleCopyJson = async () => {
    let ok = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(exportJson);
        ok = true;
      } catch {
        // Fallback below handles restricted clipboard permissions
      }
    }

    if (!ok) {
      const textarea = document.createElement('textarea');
      textarea.value = exportJson;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      ok = document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    if (!ok) {
      onNotify('Select the backup box and copy manually.');
      return;
    }

    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2200);
    onNotify('📋 Backup code copied!');
  };

  const readFile = async (file: File) => {
    try {
      const text = await file.text();
      setRawInput(text);
      setLoadedFileName(file.name);
    } catch {
      onNotify('Could not read that file.');
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) void readFile(file);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void readFile(file);
  };

  return (
    <main className="data-page" aria-labelledby="data-page-heading">
      <div className="data-page-topbar">
        <button
          id="back-to-kaboom-btn"
          type="button"
          className="btn-chunky btn-soft"
          onClick={onBackHome}
        >
          <ArrowLeft size={18} />
          <span>Back to Kaboom</span>
        </button>

        <nav className="data-page-tabs" aria-label="Backup and restore pages">
          <button
            id="tab-export-page"
            type="button"
            className={`data-tab-btn ${mode === 'export' ? 'active' : ''}`}
            aria-pressed={mode === 'export'}
            onClick={() => onSwitchMode('export')}
          >
            <Download size={16} />
            <span>Export Data</span>
          </button>
          <button
            id="tab-import-page"
            type="button"
            className={`data-tab-btn ${mode === 'import' ? 'active' : ''}`}
            aria-pressed={mode === 'import'}
            onClick={() => onSwitchMode('import')}
          >
            <Upload size={16} />
            <span>Import Data</span>
          </button>
        </nav>
      </div>

      {!canManage ? (
        <section className="data-card data-locked-card" aria-label="Parent lock active">
          <div className="data-locked-icon" aria-hidden="true">
            <Lock size={30} />
          </div>
          <h1 id="data-page-heading" className="data-card-title">
            Parent Lock is On
          </h1>
          <p className="data-card-subtitle">
            Enter your 4-digit Parent PIN to export or import Kaboom tasks, stars, rewards, and
            calendar history.
          </p>
          <div className="data-actions-row" style={{ justifyContent: 'center' }}>
            <button
              id="unlock-data-transfer-btn"
              type="button"
              className="btn-chunky btn-gold"
              onClick={onRequireParent}
            >
              <Lock size={18} />
              <span>Unlock with Parent PIN</span>
            </button>
          </div>
        </section>
      ) : mode === 'export' ? (
        <section className="data-card">
          <div className="data-card-header">
            <div>
              <h1 id="data-page-heading" className="data-card-title">
                📦 Export Kaboom Data
              </h1>
              <p className="data-card-subtitle">
                Save a snapshot of all tasks, stars, rewards, settings, and calendar history saved
                in this browser.
              </p>
            </div>
            {exportSummary.kidName && (
              <span className="data-kid-badge">Profile: {exportSummary.kidName}</span>
            )}
          </div>

          <div className="data-summary-grid" aria-label="Current backup summary">
            <div className="data-stat-tile">
              <span className="data-stat-value">{exportSummary.taskCount}</span>
              <span className="data-stat-label">Tasks</span>
            </div>
            <div className="data-stat-tile">
              <span className="data-stat-value">{exportSummary.stars}</span>
              <span className="data-stat-label">Stars</span>
            </div>
            <div className="data-stat-tile">
              <span className="data-stat-value">{exportSummary.rewardCount}</span>
              <span className="data-stat-label">Rewards</span>
            </div>
            <div className="data-stat-tile">
              <span className="data-stat-value">{exportSummary.historyDays}</span>
              <span className="data-stat-label">Active Days</span>
            </div>
          </div>

          <div className="data-actions-row">
            <button
              id="download-backup-btn"
              type="button"
              className="btn-chunky btn-primary"
              onClick={handleDownload}
            >
              <Download size={18} />
              <span>Download Backup (.json)</span>
            </button>
            <button
              id="copy-backup-btn"
              type="button"
              className="btn-chunky btn-gold"
              onClick={() => void handleCopyJson()}
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span>{copied ? 'Copied!' : 'Copy Backup Code'}</span>
            </button>
          </div>

          <div className="data-field">
            <label htmlFor="export-json-preview" className="form-label">
              Backup Preview (JSON)
            </label>
            <textarea
              id="export-json-preview"
              className="data-json-box"
              readOnly
              value={exportJson}
              spellCheck={false}
              onFocus={(e) => e.currentTarget.select()}
            />
          </div>

          <p className="data-tip">
            Tip: To move this data to another device or browser, open{' '}
            <code>{window.location.origin}/import</code> there and upload the downloaded{' '}
            <code>.json</code> file or paste the copied code.
          </p>
        </section>
      ) : (
        <section className="data-card">
          <div className="data-card-header">
            <div>
              <h1 id="data-page-heading" className="data-card-title">
                📥 Import Kaboom Data
              </h1>
              <p className="data-card-subtitle">
                Restore a saved <code>.json</code> backup file or paste your copied Kaboom backup
                code below.
              </p>
            </div>
          </div>

          <div
            className={`data-dropzone ${isDragging ? 'is-dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              id="import-file-input"
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
            <FileJson size={30} className="data-dropzone-icon" aria-hidden="true" />
            <p className="data-dropzone-text">
              Drag and drop a Kaboom backup <code>.json</code> file here, or pick one from your
              device.
            </p>
            <div className="data-actions-row" style={{ justifyContent: 'center' }}>
              <button
                id="choose-backup-file-btn"
                type="button"
                className="btn-chunky btn-soft"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={18} />
                <span>Choose Backup File (.json)</span>
              </button>
            </div>
            {loadedFileName && (
              <span className="data-file-badge">Loaded: {loadedFileName}</span>
            )}
          </div>

          <div className="data-field">
            <div className="data-field-header">
              <label htmlFor="import-json-textarea" className="form-label" style={{ margin: 0 }}>
                Or Paste Backup Code (JSON)
              </label>
              {rawInput && (
                <button
                  type="button"
                  className="data-clear-btn"
                  onClick={() => {
                    setRawInput('');
                    setLoadedFileName(null);
                  }}
                >
                  <Trash2 size={14} />
                  <span>Clear</span>
                </button>
              )}
            </div>
            <textarea
              id="import-json-textarea"
              className="data-json-box"
              placeholder='Or paste your Kaboom backup JSON here (starts with { "app": "kaboom", ... })'
              value={rawInput}
              spellCheck={false}
              onChange={(e) => {
                setRawInput(e.target.value);
                setLoadedFileName(null);
              }}
            />
          </div>

          {parsed && !parsed.ok && (
            <div className="data-alert is-error" role="alert">
              <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Could not read this backup:</strong> {parsed.error}
              </div>
            </div>
          )}

          {parsed && parsed.ok && (
            <div className="data-alert is-valid" role="status">
              <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ width: '100%' }}>
                <div className="data-valid-heading">
                  <strong>Backup ready to restore!</strong>
                  <span className="data-valid-date">
                    Saved {formatExportedDate(parsed.summary.exportedAt)}
                  </span>
                </div>
                <div className="data-summary-grid is-compact">
                  <div className="data-stat-tile">
                    <span className="data-stat-value">{parsed.summary.taskCount}</span>
                    <span className="data-stat-label">Tasks</span>
                  </div>
                  <div className="data-stat-tile">
                    <span className="data-stat-value">{parsed.summary.stars}</span>
                    <span className="data-stat-label">Stars</span>
                  </div>
                  <div className="data-stat-tile">
                    <span className="data-stat-value">{parsed.summary.rewardCount}</span>
                    <span className="data-stat-label">Rewards</span>
                  </div>
                  <div className="data-stat-tile">
                    <span className="data-stat-value">{parsed.summary.historyDays}</span>
                    <span className="data-stat-label">Active Days</span>
                  </div>
                </div>
                {parsed.summary.kidName && (
                  <p className="data-preview-meta">
                    Kid&apos;s Name: <strong>{parsed.summary.kidName}</strong>
                  </p>
                )}
                <p className="data-replace-warning">
                  Restoring replaces the current Kaboom data saved in this browser.
                </p>
              </div>
            </div>
          )}

          <div className="data-actions-row">
            <button
              id="confirm-import-btn"
              type="button"
              className="btn-chunky btn-primary"
              disabled={!parsed?.ok}
              onClick={() => {
                if (parsed?.ok) onImportBackup(parsed.backup);
              }}
            >
              <Check size={18} />
              <span>Restore Backup</span>
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
