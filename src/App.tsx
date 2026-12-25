import React, { useState } from 'react';
import { Bookmark, Compass, Home, Moon, Settings, Sun } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import type { CategoryId, FinancialFact, NavTab } from './types/financial';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { SavedPage } from './pages/SavedPage';
import { SettingsPage } from './pages/SettingsPage';
import { ShareModal } from './components/ShareModal';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [exploreCategory, setExploreCategory] = useState<CategoryId | null>(null);
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('aanay_bookmarks', []);
  const [shareFact, setShareFact] = useState<FinancialFact | null>(null);
  const { preference, setPreference, isDark, toggleTheme } = useTheme();

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const handleNavigateCategory = (catId: CategoryId) => {
    setExploreCategory(catId);
    setActiveTab('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: NavTab) => {
    if (tab === 'explore' && activeTab === 'explore') {
      setExploreCategory(null);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="h-5 w-5" /> },
    { id: 'explore', label: 'Explore', icon: <Compass className="h-5 w-5" /> },
    {
      id: 'saved',
      label: bookmarks.length > 0 ? `Saved (${bookmarks.length})` : 'Saved',
      icon: <Bookmark className="h-5 w-5" />,
    },
    { id: 'settings', label: 'Settings', icon: <Settings className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#191919] transition-colors duration-150 dark:bg-[#191919] dark:text-[#F8F7F2]">
      {/* Top Header: 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b-2 border-[#191919] bg-[#F8F7F2]/95 backdrop-blur-md dark:border-[#333333] dark:bg-[#191919]/95">
        <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6">
          {/* Zone 1: Single-element bold lowercase wordmark */}
          <button
            type="button"
            onClick={() => handleTabChange('home')}
            className="font-display text-2xl font-bold tracking-tight text-[#191919] whitespace-nowrap shrink-0 dark:text-[#F8F7F2]"
          >
            aana.
          </button>

          {/* Zone 2: 4 single-line desktop nav links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabChange(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#191919] dark:text-[#D4F85A]'
                      : 'text-[#191919]/65 hover:text-[#191919] dark:text-[#F8F7F2]/65 dark:hover:text-[#F8F7F2]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-1 left-0 h-[3px] rounded-full bg-[#191919] dark:bg-[#D4F85A]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Minimal Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#191919] bg-white text-[#191919] transition-colors hover:bg-[#D4F85A] shrink-0 dark:border-[#454545] dark:bg-[#242424] dark:text-[#F8F7F2] dark:hover:bg-[#D4F85A] dark:hover:text-[#191919]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-24 sm:px-6 sm:pt-8 md:pb-12">
        {activeTab === 'home' && (
          <HomePage
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onShare={setShareFact}
            onNavigateCategory={handleNavigateCategory}
          />
        )}

        {activeTab === 'explore' && (
          <ExplorePage
            selectedCategory={exploreCategory}
            onSelectCategory={setExploreCategory}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onShare={setShareFact}
          />
        )}

        {activeTab === 'saved' && (
          <SavedPage
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onShare={setShareFact}
            onGoExplore={() => handleTabChange('explore')}
            onSelectCategoryInExplore={handleNavigateCategory}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsPage
            themePreference={preference}
            onChangeTheme={setPreference}
            savedCount={bookmarks.length}
            onClearSaved={() => setBookmarks([])}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="hidden border-t-2 border-[#191919]/10 py-8 dark:border-white/10 md:block">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs font-medium text-[#191919]/70 dark:text-[#F8F7F2]/70">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-bold text-[#191919] dark:text-[#F8F7F2]">
              aana.
            </span>
            <span>Small change. Big thinking. Educational awareness only.</span>
          </div>
          <PWAInstallButton variant="compact" />
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t-2 border-[#191919] bg-[#F8F7F2]/95 backdrop-blur-md dark:border-[#333333] dark:bg-[#191919]/95 md:hidden"
      >
        <div className="grid h-14 grid-cols-4 items-center">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            const shortLabel = item.id === 'saved' ? 'Saved' : item.label;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors ${
                  active
                    ? 'text-[#191919] dark:text-[#D4F85A]'
                    : 'text-[#191919]/60 dark:text-[#F8F7F2]/60'
                }`}
              >
                <span
                  className={`flex items-center justify-center rounded-lg px-3 py-0.5 ${
                    active ? 'bg-[#D4F85A] text-[#191919]' : ''
                  }`}
                >
                  {item.icon}
                </span>
                <span>{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Shareable PNG Card Modal */}
      <ShareModal fact={shareFact} onClose={() => setShareFact(null)} />

      {/* Offline Connectivity Banner */}
      <OfflineIndicator />
    </div>
  );
}
