'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { SITE } from '@/content/site';

const SUN = (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const MOON = (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </svg>
);

function pacificTime() {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

// The theme and motion choices live on <html> (set before paint by the inline script in layout.tsx).
const PREFS_EVENT = 'prefs-change';
const subscribePrefs = (cb: () => void) => {
  window.addEventListener(PREFS_EVENT, cb);
  return () => window.removeEventListener(PREFS_EVENT, cb);
};
const subscribeClock = (cb: () => void) => {
  const id = setInterval(cb, 30000);
  return () => clearInterval(id);
};

export default function TopBar() {
  const dark = useSyncExternalStore(subscribePrefs, () => document.documentElement.dataset.theme === 'dark', () => false);
  const motionOff = useSyncExternalStore(subscribePrefs, () => document.documentElement.dataset.motion === 'off', () => false);
  const time = useSyncExternalStore(subscribeClock, pacificTime, () => '');

  // Until the visitor picks a theme here, follow their device's light/dark setting, live.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('theme');
      } catch {}
      if (saved) return;
      if (mq.matches) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      window.dispatchEvent(new Event(PREFS_EVENT));
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const pickTheme = (next: boolean) => {
    if (next) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    save('theme', next ? 'dark' : 'light');
    window.dispatchEvent(new Event(PREFS_EVENT));
  };

  const toggleMotion = () => {
    const next = !motionOff;
    if (next) document.documentElement.dataset.motion = 'off';
    else delete document.documentElement.dataset.motion;
    save('motion', next ? 'off' : 'on');
    window.dispatchEvent(new Event(PREFS_EVENT));
    document.querySelectorAll('video[data-loop]').forEach((v) => {
      const el = v as HTMLVideoElement;
      if (next) el.pause();
      else if (el.dataset.inview === '1') el.play().catch(() => {});
    });
  };

  return (
    <div className="topbar">
      <div className="wrap topbar-inner">
        <span>
          {SITE.city} · <span suppressHydrationWarning>{time || '--:--'}</span> PT
        </span>
        <div className="topbar-controls">
          <button type="button" className="motion-btn" aria-pressed={motionOff} onClick={toggleMotion}>
            <span className="motion-label-long">{motionOff ? 'Play motion' : 'Pause motion'}</span>
            <span className="motion-label-short">{motionOff ? 'Play' : 'Pause'}</span>
          </button>
          <div className="seg" role="group" aria-label="Color theme">
            <button type="button" aria-label="Light mode" aria-pressed={!dark} onClick={() => pickTheme(!dark)}>
              {SUN}
            </button>
            <button type="button" aria-label="Dark mode" aria-pressed={dark} onClick={() => pickTheme(!dark)}>
              {MOON}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
