import { useState } from 'react';
import { Gift, Plus, Star, Trash2, X } from 'lucide-react';
import type { Reward } from '../types';

interface RewardsModalProps {
  stars: number;
  rewards: Reward[];
  canManage: boolean;
  onClose: () => void;
  onRedeem: (reward: Reward) => void;
  onAddReward: (reward: { title: string; emoji: string; cost: number }) => void;
  onDeleteReward: (id: string) => void;
  onRequireParent: () => void;
}

const REWARD_EMOJIS = ['🎁', '🍦', '🍿', '🎮', '🎢', '📖', '🍕', '🎨', '🚲', '🧸'];

export function RewardsModal({
  stars,
  rewards,
  canManage,
  onClose,
  onRedeem,
  onAddReward,
  onDeleteReward,
  onRequireParent,
}: RewardsModalProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState('🎁');
  const [costInput, setCostInput] = useState('10');

  const parsedCost = Math.min(999, Math.max(1, Number.parseInt(costInput, 10) || 1));

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddReward({ title: trimmed, emoji, cost: parsedCost });
    setTitle('');
    setCostInput('10');
    setShowAdd(false);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rewards-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel wide">
        <div className="modal-header">
          <h2 id="rewards-modal-title" className="modal-title">
            ⭐ Star Jar &amp; Rewards Shelf
          </h2>
          <button
            id="close-rewards-btn"
            type="button"
            className="btn-chunky btn-soft btn-icon"
            onClick={onClose}
            aria-label="Close rewards shelf"
          >
            <X size={24} />
          </button>
        </div>

        <div className="reward-hero">
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#8C5F00' }}>
              YOUR STAR BANK
            </div>
            <div className="reward-hero-stars">{stars} Stars</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 800, color: '#5C3A00' }}>
              Finish tasks before time runs out
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#8C5F00' }}>
              to collect stars &amp; unlock prizes!
            </div>
          </div>
        </div>

        <div className="reward-list">
          {rewards.map((reward) => {
            const pct = Math.min(100, Math.round((stars / Math.max(1, reward.cost)) * 100));
            const canAfford = stars >= reward.cost;

            return (
              <div key={reward.id} className="reward-card">
                <div className="reward-card-top">
                  <span className="reward-card-emoji" aria-hidden="true">
                    {reward.emoji}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: '1.1rem', lineHeight: 1.2 }}>{reward.title}</h3>
                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 800,
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {reward.cost} Stars{' '}
                      {reward.redeemedCount > 0 ? `· Claimed ${reward.redeemedCount}×` : ''}
                    </div>
                  </div>
                  {canManage && (
                    <button
                      type="button"
                      className="btn-chunky btn-soft"
                      style={{ minHeight: 38, minWidth: 38, padding: 0 }}
                      onClick={() => onDeleteReward(reward.id)}
                      aria-label={`Delete reward ${reward.title}`}
                    >
                      <Trash2 size={16} color="#D6383D" />
                    </button>
                  )}
                </div>

                <div className="reward-progress-track">
                  <div className="reward-progress-fill" style={{ width: `${pct}%` }} />
                </div>

                <button
                  id={`redeem-reward-${reward.id}`}
                  type="button"
                  className={`btn-chunky ${canAfford ? 'btn-gold' : 'btn-soft'}`}
                  disabled={!canAfford}
                  onClick={() => {
                    if (!canManage) {
                      onRequireParent();
                      return;
                    }
                    onRedeem(reward);
                  }}
                >
                  <Gift size={18} />
                  <span>
                    {canAfford
                      ? canManage
                        ? 'Claim Prize!'
                        : 'Ask Parent to Claim!'
                      : `Need ${reward.cost - stars} more ⭐`}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {canManage ? (
          showAdd ? (
            <form
              onSubmit={handleCreate}
              style={{
                padding: 16,
                borderRadius: 20,
                background: 'var(--surface-card)',
                border: '2px solid var(--outline-soft)',
              }}
            >
              <h3 style={{ fontSize: '1.15rem', marginBottom: 12 }}>Add a New Prize</h3>
              <div style={{ display: 'grid', gap: 12 }}>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Prize name (e.g. Stay up 15 min late)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
                <div className="emoji-grid">
                  {REWARD_EMOJIS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      className={`emoji-btn ${emoji === em ? 'selected' : ''}`}
                      onClick={() => setEmoji(em)}
                    >
                      {em}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <label htmlFor="reward-cost-input" className="form-label" style={{ margin: 0 }}>
                    <Star size={16} fill="#FFB703" color="#C47F00" style={{ verticalAlign: '-2px' }} />{' '}
                    Stars needed:
                  </label>
                  <input
                    id="reward-cost-input"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className="text-input"
                    style={{ width: 96 }}
                    value={costInput}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 3);
                      setCostInput(digits);
                    }}
                    onBlur={() => {
                      if (!costInput || Number.parseInt(costInput, 10) < 1) {
                        setCostInput('1');
                      }
                    }}
                    required
                  />
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {[5, 10, 20, 30, 40, 50].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`preview-pill ${costInput === String(preset) ? 'active' : ''}`}
                        onClick={() => setCostInput(String(preset))}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn-chunky btn-soft"
                    onClick={() => setShowAdd(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-chunky btn-primary"
                    disabled={!title.trim() || !costInput || Number.parseInt(costInput, 10) < 1}
                  >
                    Save Prize
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <button
              id="add-reward-toggle-btn"
              type="button"
              className="btn-chunky btn-soft"
              style={{ width: '100%' }}
              onClick={() => setShowAdd(true)}
            >
              <Plus size={19} />
              <span>Add Custom Prize</span>
            </button>
          )
        ) : (
          <p
            style={{
              textAlign: 'center',
              fontWeight: 700,
              color: 'var(--ink-secondary)',
              margin: 0,
            }}
          >
            🔒 Unlock Parent Mode to add prizes or redeem stars.
          </p>
        )}
      </div>
    </div>
  );
}
