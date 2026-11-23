import { useEffect, useRef } from 'react';

/**
 * Keeps the iPad/device screen awake using the Screen Wake Lock API
 * whenever `active` is true (e.g. while a task timer is ongoing).
 * Automatically re-acquires after tab/app visibility changes and retries
 * on user tap if iPadOS Safari initially deferred the lock.
 */
export function useWakeLock(active: boolean): void {
  const sentinelRef = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    if (!('wakeLock' in navigator) || !navigator.wakeLock) return;

    let cancelled = false;
    let requesting = false;

    const releaseLock = async () => {
      const current = sentinelRef.current;
      sentinelRef.current = null;
      if (current) {
        try {
          await current.release();
        } catch {
          // Ignore errors if already released by the OS
        }
      }
    };

    const requestLock = async () => {
      if (cancelled || !active || requesting) return;
      if (document.visibilityState !== 'visible') return;
      if (sentinelRef.current && !sentinelRef.current.released) return;

      requesting = true;
      try {
        const sentinel = await navigator.wakeLock.request('screen');
        if (cancelled) {
          await sentinel.release().catch(() => {});
          return;
        }
        sentinelRef.current = sentinel;
        sentinel.addEventListener('release', () => {
          if (sentinelRef.current === sentinel) {
            sentinelRef.current = null;
          }
        });
      } catch {
        // Silently ignore (e.g. low-power mode or pre-gesture restriction)
      } finally {
        requesting = false;
      }
    };

    if (!active) {
      void releaseLock();
      return;
    }

    void requestLock();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void requestLock();
      }
    };

    // Retry on user tap in case Safari required a fresh user gesture
    const handlePointerDown = () => {
      if (!sentinelRef.current || sentinelRef.current.released) {
        void requestLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointerdown', handlePointerDown);
      void releaseLock();
    };
  }, [active]);
}
