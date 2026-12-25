import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { FINANCIAL_FACTS } from '../data/facts';
import type { CardTone, CategoryId, FinancialFact } from '../types/financial';
import { FactCard } from '../components/FactCard';
import { FactIllustration } from '../components/Illustrations';

interface ExplorePageProps {
  selectedCategory: CategoryId | null;
  onSelectCategory: (catId: CategoryId | null) => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  onShare: (fact: FinancialFact) => void;
}

const CAT_BG: Record<CardTone, string> = {
  lime: 'bg-[#D4F85A] text-[#191919]',
  lavender: 'bg-[#C4B5FD] text-[#191919]',
  peach: 'bg-[#FFB99A] text-[#191919]',
  sky: 'bg-[#BAE6FD] text-[#191919]',
  cream: 'bg-[#F8F7F2] text-[#191919] dark:bg-[#242424] dark:text-[#F8F7F2]',
  white: 'bg-white text-[#191919] dark:bg-[#262626] dark:text-[#F8F7F2]',
};

export const ExplorePage: React.FC<ExplorePageProps> = ({
  selectedCategory,
  onSelectCategory,
  bookmarks,
  onToggleBookmark,
  onShare,
}) => {
  const [query, setQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const f of FINANCIAL_FACTS) {
      counts[f.category] = (counts[f.category] || 0) + 1;
    }
    return counts;
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && !selectedCategory) return [];

    return FINANCIAL_FACTS.filter((fact) => {
      if (selectedCategory && fact.category !== selectedCategory) return false;
      if (!q) return true;

      const cat = CATEGORY_MAP[fact.category];
      return (
        fact.title.toLowerCase().includes(q) ||
        fact.description.toLowerCase().includes(q) ||
        fact.supportingExplanation.toLowerCase().includes(q) ||
        fact.highlightedFigure.toLowerCase().includes(q) ||
        cat.name.toLowerCase().includes(q) ||
        fact.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const activeCategoryMeta = selectedCategory ? CATEGORY_MAP[selectedCategory] : null;
  const isFiltering = Boolean(query.trim()) || Boolean(selectedCategory);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Explore topics
        </h1>
        <p className="mt-2 max-w-2xl text-sm font-medium text-[#191919]/75 dark:text-[#F8F7F2]/75 sm:text-base">
          Browse {FINANCIAL_FACTS.length} financial facts across {CATEGORIES.length} topics, or search any concept.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#191919]/60 dark:text-[#F8F7F2]/60"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search facts, e.g. Rule of 72, Raast, inflation, chai, OTP..."
          aria-label="Search financial facts"
          className="nb-card h-13 w-full rounded-2xl bg-white pr-12 pl-12 text-sm font-semibold text-[#191919] placeholder:text-[#191919]/50 focus:outline-none dark:bg-[#242424] dark:text-[#F8F7F2] dark:placeholder:text-[#F8F7F2]/50 sm:text-base"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-[#191919]/70 hover:bg-[#191919]/10 dark:text-[#F8F7F2]/80 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Active Category Header */}
      {activeCategoryMeta && (
        <div
          className={`nb-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 ${CAT_BG[activeCategoryMeta.tone]}`}
        >
          <div className="flex items-center gap-4">
            <div className="hidden h-14 w-14 items-center justify-center rounded-xl border-2 border-[#191919] bg-white sm:flex">
              <FactIllustration kind={activeCategoryMeta.illustration} className="h-11 w-11" />
            </div>
            <div>
              <button
                type="button"
                onClick={() => onSelectCategory(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold underline-offset-4 hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All 16 categories</span>
              </button>
              <h2 className="mt-1 font-display text-2xl font-bold">{activeCategoryMeta.name}</h2>
              <p className="text-sm font-medium opacity-85">{activeCategoryMeta.description}</p>
            </div>
          </div>
          <span className="font-display text-sm font-bold tabular-nums">
            {searchResults.length} {searchResults.length === 1 ? 'fact' : 'facts'}
          </span>
        </div>
      )}

      {/* Results or 16-Category Bento Grid */}
      {isFiltering ? (
        searchResults.length > 0 ? (
          <div className="space-y-4">
            {!activeCategoryMeta && (
              <div className="flex items-center justify-between text-xs font-bold text-[#191919]/75 dark:text-[#F8F7F2]/75">
                <span>
                  Showing {searchResults.length} matching{' '}
                  {searchResults.length === 1 ? 'fact' : 'facts'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    onSelectCategory(null);
                  }}
                  className="underline underline-offset-4"
                >
                  Reset search
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((fact) => (
                <FactCard
                  key={fact.id}
                  fact={fact}
                  isBookmarked={bookmarks.includes(fact.id)}
                  onToggleBookmark={onToggleBookmark}
                  onShare={onShare}
                  onSelectCategory={(cat) => onSelectCategory(cat)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="nb-card rounded-3xl bg-white p-8 text-center dark:bg-[#242424] sm:p-12">
            <h2 className="font-display text-xl font-bold">No matching facts found</h2>
            <p className="mx-auto mt-2 max-w-md text-sm font-medium text-[#191919]/75 dark:text-[#F8F7F2]/75">
              Nothing matched "{query}". Try a broader financial term like "compounding", "PKR", "inflation", or browse all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onSelectCategory(null);
              }}
              className="nb-btn mt-5 min-h-[44px] rounded-xl bg-[#D4F85A] px-5 text-sm font-bold text-[#191919]"
            >
              Show all categories
            </button>
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, idx) => {
            const isWide = idx === 0 || idx === 6 || idx === 13;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`nb-card nb-card-hover flex flex-col justify-between rounded-2xl p-5 text-left ${CAT_BG[cat.tone]} ${
                  isWide ? 'sm:col-span-2' : 'col-span-1'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#191919] bg-white">
                    <FactIllustration kind={cat.illustration} className="h-9 w-9" />
                  </div>
                  <span className="font-display text-xs font-bold tabular-nums opacity-75">
                    {categoryCounts[cat.id] || 0} facts
                  </span>
                </div>

                <div className="mt-4">
                  <h2 className="font-display text-lg font-bold leading-snug">{cat.name}</h2>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed opacity-85">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
