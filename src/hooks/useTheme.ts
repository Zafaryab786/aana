import { useEffect, useState } from 'react';
import type { ThemePreference } from '../types/financial';
import { useLocalStorage } from './useLocalStorage';

export function useTheme() {
  const [preference, setPreference] = useLocalStorage<ThemePreference>('aanay_theme', 'system');
  const [systemDark, setSystemDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isDark = preference === 'dark' || (preference === 'system' && systemDark);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#191919' : '#F8F7F2');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setPreference(isDark ? 'light' : 'dark');
  };

  return {
    preference,
    setPreference,
    isDark,
    toggleTheme,
  };
}
