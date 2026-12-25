import React, { useMemo, useState } from 'react';
import { Bookmark, Compass } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { FINANCIAL_FACTS } from '../data/facts';
import type { CategoryId, FinancialFact } from '../types/financial';
import { FactCard } from '../components/FactCard';

interface SavedPageProps {
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  onShare: (fact: FinancialFact) => void;
  onGoExplore: () => void;
  onSelectCategoryInExplore: (catId: CategoryId) => void;
}

export const SavedPage: React.FC<SavedPageProps> = ({
  bookmarks,
  onToggleBookmark,
  onShare,
  onGoExplore,
  onSelectCategoryInExplore,
}) => {
  const [filterCat, setFilterCat] = useState<CategoryId | 'all'>('all');

  const savedFacts = useMemo(
    () => FINANCIAL_FACTS.filter((f) => bookmarks.includes(f.id)),
    [bookmarks]
  );

  const availableCategories = useMemo(() => {
    const ids = Array.from(new Set(savedFacts.map((f) => f.category)));
    return ids.map((id) => CATEGORY_MAP[id]);
  }, [savedFacts]);

  const displayedFacts = useMemo(() => {
    if (filterCat === 'all') return savedFacts;
    return savedFacts.filter((f) => f.category === filterCat);
  }, [savedFacts, filterCat]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Saved facts
          </h1>
          <p className="mt-2 text-sm font-medium text-[#191919]/75 dark:text-[#F8F7F2]/75 sm:text-base">
            Stored locally on your device—no account required.
          </p>
        </div>
        <div className="font-display text-sm font-bold tabular-nums">
          {savedFacts.length} {savedFacts.length === 1 ? 'fact saved' : 'facts saved'}
        </div>
      </div>

      {savedFacts.length === 0 ? (
        <div className="nb-card rounded-3xl bg-white p-8 text-center dark:bg-[#242424] sm:p-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#191919] bg-[#D4F85A] text-[#191919]">
            <Bookmark className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold">Nothing bookmarked yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm font-medium leading-relaxed text-[#191919]/75 dark:text-[#F8F7F2]/75">
            Tap the bookmark icon on any financial fact to keep your favourite eye-openers handy for quick reference or sharing.
          </p>
          <button
            type="button"
            onClick={onGoExplore}
            className="nb-btn mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#D4F85A] px-5 font-display text-sm font-bold text-[#191919]"
          >
            <Compass className="h-4 w-4" />
            <span>Explore financial facts</span>
          </button>
        </div>
      ) : (
        <>
          {availableCategories.length > 1 && (
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setFilterCat('all')}
                className={`min-h-[40px] rounded-full border-2 border-[#191919] px-4 text-xs font-bold whitespace-nowrap shrink-0 ${
                  filterCat === 'all'
                    ? 'bg-[#191919] text-[#D4F85A] dark:border-[#D4F85A]'
                    : 'bg-white text-[#191919] dark:border-[#404040] dark:bg-[#242424] dark:text-[#F8F7F2]'
                }`}
              >
                All ({savedFacts.length})
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilterCat(cat.id)}
                  className={`min-h-[40px] rounded-full border-2 border-[#191919] px-4 text-xs font-bold whitespace-nowrap shrink-0 ${
                    filterCat === cat.id
                      ? 'bg-[#191919] text-[#D4F85A] dark:border-[#D4F85A]'
                      : 'bg-white text-[#191919] dark:border-[#404040] dark:bg-[#242424] dark:text-[#F8F7F2]'
                  }`}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {displayedFacts.map((fact) => (
              <FactCard
                key={fact.id}
                fact={fact}
                isBookmarked
                onToggleBookmark={onToggleBookmark}
                onShare={onShare}
                onSelectCategory={onSelectCategoryInExplore}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
