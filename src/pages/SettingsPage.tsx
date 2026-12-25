import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemePreference } from '../types/financial';
import { PWAInstallButton } from '../components/PWAInstallButton';

interface SettingsPageProps {
  themePreference: ThemePreference;
  onChangeTheme: (pref: ThemePreference) => void;
  savedCount: number;
  onClearSaved: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  themePreference,
  onChangeTheme,
  savedCount,
  onClearSaved,
}) => {
  const themeOptions: { id: ThemePreference; label: string; icon: React.ReactNode }[] = [
    { id: 'light', label: 'Light Mode', icon: <Sun className="h-4 w-4" /> },
    { id: 'dark', label: 'Dark Mode', icon: <Moon className="h-4 w-4" /> },
    { id: 'system', label: 'System Theme', icon: <Monitor className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Settings
        </h1>
        <p className="mt-2 text-sm font-medium text-[#191919]/75 dark:text-[#F8F7F2]/75 sm:text-base">
          Appearance, offline app installation, and how aana. works.
        </p>
      </div>

      {/* Theme Selector */}
      <section className="nb-card rounded-2xl bg-white p-5 dark:bg-[#242424] sm:p-6">
        <h2 className="font-display text-lg font-bold">Appearance</h2>
        <p className="mt-1 text-sm text-[#191919]/75 dark:text-[#F8F7F2]/75">
          Choose how aana. looks on your device.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {themeOptions.map((opt) => {
            const active = themePreference === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeTheme(opt.id)}
                aria-pressed={active}
                className={`nb-btn flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold whitespace-nowrap ${
                  active
                    ? 'bg-[#D4F85A] text-[#191919]'
                    : 'bg-[#F8F7F2] text-[#191919] dark:bg-[#191919] dark:text-[#F8F7F2]'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Install as App (PWA) */}
      <section className="nb-card rounded-2xl bg-[#BAE6FD] p-5 text-[#191919] sm:p-6">
        <h2 className="font-display text-lg font-bold">Install aana. Offline App</h2>
        <p className="mt-1 text-sm font-medium text-[#191919]/80">
          Keep every fact and interactive calculator available directly from your home screen, even offline.
        </p>
        <div className="mt-4">
          <PWAInstallButton variant="full" />
        </div>
      </section>

      {/* About aana. */}
      <section className="nb-card rounded-2xl bg-[#D4F85A] p-5 text-[#191919] sm:p-6">
        <h2 className="font-display text-xl font-bold">About aana.</h2>
        <p className="mt-2 text-sm font-semibold leading-relaxed">
          “aana.” is inspired by the historical South Asian currency unit <strong>anna</strong> (one-sixteenth of a rupee before decimalisation in 1961)—a reminder that big financial outcomes grow out of small, everyday amounts.
        </p>
        <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#191919]/85">
          Our mission is simple: make financial awareness approachable, honest, and entertaining for students, first-time earners, and curious minds. We don’t tell you what to do with your money—we show you what your money means.
        </p>
      </section>

      {/* Educational Disclaimer & Sources */}
      <section className="nb-card space-y-4 rounded-2xl bg-white p-5 dark:bg-[#242424] sm:p-6">
        <div>
          <h2 className="font-display text-lg font-bold">Educational Disclaimer</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#191919]/80 dark:text-[#F8F7F2]/80">
            Everything in aana. is strictly for general financial education and awareness. Interactive calculations and investment concepts use hypothetical rates for illustration only, exclude taxes and fees unless noted, and never guarantee returns or constitute financial, tax, or investment advice.
          </p>
        </div>

        <div className="border-t border-[#191919]/15 pt-4 dark:border-white/15">
          <h2 className="font-display text-lg font-bold">Content & Sources</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#191919]/80 dark:text-[#F8F7F2]/80">
            Pure math illustrations are clearly labeled with formulas and assumptions. Real-world institutional, regulatory, and economic facts reference authoritative sources including the State Bank of Pakistan (SBP), Pakistan Bureau of Statistics (PBS), Securities and Exchange Commission of Pakistan (SECP), Pakistan Stock Exchange (PSX), World Bank, and IMF.
          </p>
        </div>

        <div className="border-t border-[#191919]/15 pt-4 dark:border-white/15">
          <h2 className="font-display text-lg font-bold">Privacy Information</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#191919]/80 dark:text-[#F8F7F2]/80">
            aana. requires no account, login, or tracking. Your saved facts and theme preference stay strictly inside your browser’s local storage on your own device. Values entered into interactive calculators are never transmitted or stored as financial records.
          </p>
          {savedCount > 0 && (
            <div className="mt-3">
              <button
                type="button"
                onClick={onClearSaved}
                className="nb-btn min-h-[40px] rounded-xl bg-[#FFB99A] px-4 text-xs font-bold text-[#191919]"
              >
                Clear {savedCount} saved {savedCount === 1 ? 'fact' : 'facts'} from device
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
