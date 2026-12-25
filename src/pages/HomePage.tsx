import React, { useMemo, useState } from 'react';
import { Shuffle, X } from 'lucide-react';
import { FINANCIAL_FACTS } from '../data/facts';
import type { CategoryId, FinancialFact, HomeFilterKey } from '../types/financial';
import { getFactOfTheDay } from '../utils/financialMath';
import { FactCard } from '../components/FactCard';
import { FactOfTheDayCard } from '../components/FactOfTheDayCard';

interface HomePageProps {
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  onShare: (fact: FinancialFact) => void;
  onNavigateCategory: (catId: CategoryId) => void;
}

const HOME_FILTERS: { id: HomeFilterKey; label: string; categories?: CategoryId[] }[] = [
  { id: 'for-you', label: 'For You' },
  { id: 'saving', label: 'Saving', categories: ['savings', 'opportunity-cost'] },
  { id: 'spending', label: 'Spending', categories: ['spending', 'money-vs-time'] },
  {
    id: 'investing',
    label: 'Investing',
    categories: ['investments', 'compound-growth', 'investment-risks'],
  },
  { id: 'inflation', label: 'Inflation', categories: ['inflation', 'pakistani-economy'] },
  {
    id: 'psychology',
    label: 'Money Psychology',
    categories: ['money-psychology', 'financial-myths'],
  },
  {
    id: 'did-you-know',
    label: 'Did You Know?',
    categories: ['financial-history', 'global-money', 'banking-systems', 'scams-fraud'],
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  bookmarks,
  onToggleBookmark,
  onShare,
  onNavigateCategory,
}) => {
  const [activeFilter, setActiveFilter] = useState<HomeFilterKey>('for-you');
  const [recentSurpriseIds, setRecentSurpriseIds] = useState<string[]>([]);
  const [surpriseFact, setSurpriseFact] = useState<FinancialFact | null>(null);
  const [visibleCount, setVisibleCount] = useState(24);

  const factOfTheDay = useMemo(() => getFactOfTheDay(FINANCIAL_FACTS), []);

  const filteredFeed = useMemo(() => {
    const rest = FINANCIAL_FACTS.filter((f) => f.id !== factOfTheDay.id);
    if (activeFilter === 'for-you') {
      // Interleave interactive facts near the top alongside varied card archetypes
      const interactives = rest.filter((f) => f.factType === 'interactive');
      const featured = rest.filter((f) => f.featured && f.factType !== 'interactive');
      const others = rest.filter((f) => !f.featured && f.factType !== 'interactive');

      const mixed: FinancialFact[] = [];
      let iInt = 0;
      let iFeat = 0;
      let iOther = 0;
      while (iFeat < featured.length || iInt < interactives.length || iOther < others.length) {
        if (iFeat < featured.length) mixed.push(featured[iFeat++]);
        if (iFeat < featured.length) mixed.push(featured[iFeat++]);
        if (iInt < interactives.length) mixed.push(interactives[iInt++]);
        if (iOther < others.length) mixed.push(others[iOther++]);
        if (iOther < others.length) mixed.push(others[iOther++]);
      }
      return mixed;
    }

    const filterConfig = HOME_FILTERS.find((f) => f.id === activeFilter);
    const cats = filterConfig?.categories || [];
    return rest.filter((f) => cats.includes(f.category));
  }, [activeFilter, factOfTheDay.id]);

  const displayedFacts = filteredFeed.slice(0, visibleCount);
  const hasMore = visibleCount < filteredFeed.length;

  const handleSurpriseMe = () => {
    const pool = FINANCIAL_FACTS.filter((f) => f.factType !== 'interactive');
    let candidates = pool.filter((f) => !recentSurpriseIds.includes(f.id));
    if (candidates.length === 0) {
      candidates = pool;
      setRecentSurpriseIds([]);
    }
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    setSurpriseFact(picked);
    setRecentSurpriseIds((prev) => [...prev.slice(-24), picked.id]);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section + Surprise Me */}
      <section className="flex flex-col justify-between gap-5 pt-2 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[#191919]/70 dark:text-[#F8F7F2]/70">
            Small change. Big thinking.
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl [text-wrap:balance]">
            Money is more interesting than you think.
          </h1>
          <p className="mt-3 text-base font-medium leading-relaxed text-[#191919]/80 dark:text-[#F8F7F2]/80 sm:text-lg">
            Bite-sized financial discoveries, everyday rupee math, and interactive ideas—without budgets, trackers, or lectures.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSurpriseMe}
          className="nb-btn inline-flex min-h-[48px] items-center justify-center gap-2.5 self-start rounded-2xl bg-[#C4B5FD] px-5 py-3 font-display text-sm font-bold text-[#191919] whitespace-nowrap shrink-0 md:self-auto"
        >
          <Shuffle className="h-4 w-4" />
          <span>Surprise Me</span>
        </button>
      </section>

      {/* Surprise Me Spotlight Drawer/Banner when active */}
      {surpriseFact && (
        <section
          aria-label="Surprise financial fact"
          className="nb-card rounded-3xl bg-[#191919] p-4 text-[#F8F7F2] dark:bg-[#111111] sm:p-6"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="font-display text-sm font-bold text-[#D4F85A]">
              Random Discovery
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSurpriseMe}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border-2 border-[#D4F85A] bg-[#D4F85A] px-3 text-xs font-bold text-[#191919] whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Another one</span>
              </button>
              <button
                type="button"
                onClick={() => setSurpriseFact(null)}
                aria-label="Dismiss random discovery"
                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#F8F7F2]/30 text-[#F8F7F2] hover:bg-[#F8F7F2]/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <FactCard
            fact={surpriseFact}
            isBookmarked={bookmarks.includes(surpriseFact.id)}
            onToggleBookmark={onToggleBookmark}
            onShare={onShare}
            onSelectCategory={onNavigateCategory}
            forceFullWidth
          />
        </section>
      )}

      {/* Fact of the Day */}
      <FactOfTheDayCard
        fact={factOfTheDay}
        isBookmarked={bookmarks.includes(factOfTheDay.id)}
        onToggleBookmark={onToggleBookmark}
        onShare={onShare}
      />

      {/* Category Filter Pills */}
      <section aria-label="Discover filters" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            Discover Feed
          </h2>
          <span className="text-xs font-semibold text-[#191919]/65 dark:text-[#F8F7F2]/65 tabular-nums">
            {filteredFeed.length} stories
          </span>
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {HOME_FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setVisibleCount(24);
                }}
                aria-pressed={active}
                className={`min-h-[42px] rounded-full border-2 border-[#191919] px-4 py-1.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#191919] text-[#D4F85A] shadow-[3px_3px_0px_#D4F85A] dark:border-[#D4F85A]'
                    : 'bg-white text-[#191919] hover:bg-[#D4F85A]/40 dark:border-[#404040] dark:bg-[#242424] dark:text-[#F8F7F2] dark:hover:bg-[#333333]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Responsive Asymmetrical Bento Feed */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {displayedFacts.map((fact) => (
          <FactCard
            key={fact.id}
            fact={fact}
            isBookmarked={bookmarks.includes(fact.id)}
            onToggleBookmark={onToggleBookmark}
            onShare={onShare}
            onSelectCategory={onNavigateCategory}
          />
        ))}
      </section>

      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 24)}
            className="nb-btn min-h-[46px] rounded-2xl bg-[#D4F85A] px-6 py-2.5 font-display text-sm font-bold text-[#191919]"
          >
            Load more discoveries ({filteredFeed.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
};
