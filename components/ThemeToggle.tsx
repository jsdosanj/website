'use client';

import { useEffect, useState } from 'react';

/**
 * Light / dark / auto. "Auto" follows the device (prefers-color-scheme) and is
 * the default; an explicit choice is remembered in localStorage under `theme`.
 * The inline script in app/layout.tsx applies the same rule before first paint,
 * so this control only has to keep <html data-theme> in step after that.
 */
type Choice = 'auto' | 'light' | 'dark';
const NEXT: Record<Choice, Choice> = { auto: 'dark', dark: 'light', light: 'auto' };
const LABEL: Record<Choice, string> = { auto: 'Auto (matches your device)', light: 'Light', dark: 'Dark' };

const query = () => window.matchMedia('(prefers-color-scheme: dark)');

function apply(choice: Choice) {
  const dark = choice === 'dark' || (choice === 'auto' && query().matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  // Rendered as "auto" on the server; the stored choice is read after mount.
  const [choice, setChoice] = useState<Choice>('auto');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    setChoice(saved === 'light' || saved === 'dark' ? saved : 'auto');
  }, []);

  // While on auto, follow the device if it switches (e.g. at sunset).
  useEffect(() => {
    if (choice !== 'auto') return;
    const mq = query();
    const onChange = () => apply('auto');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [choice]);

  const choose = () => {
    const next = NEXT[choice];
    if (next === 'auto') localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
    apply(next);
    setChoice(next);
  };

  return (
    <button
      type="button"
      onClick={choose}
      className={`grid place-items-center h-11 w-11 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors btn-press ${className}`}
      aria-label={`Colour theme: ${LABEL[choice]}. Switch to ${LABEL[NEXT[choice]].split(' (')[0]}.`}
      title={`Theme: ${LABEL[choice]}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {choice === 'light' && (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </>
        )}
        {choice === 'dark' && <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />}
        {choice === 'auto' && (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
          </>
        )}
      </svg>
    </button>
  );
}
