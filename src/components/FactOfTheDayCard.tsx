import React, { useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Share2, Sparkles } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import type { FinancialFact } from '../types/financial';
import { FactIllustration } from './Illustrations';

interface FactOfTheDayCardProps {
  fact: FinancialFact;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onShare: (fact: FinancialFact) => void;
}

export const FactOfTheDayCard: React.FC<FactOfTheDayCardProps> = ({
  fact,
  isBookmarked,
  onToggleBookmark,
  onShare,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const category = CATEGORY_MAP[fact.category];
  const todayFormatted = new Date().toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <section
      aria-label="Fact of the Day"
      className="nb-card rounded-3xl bg-[#D4F85A] p-6 text-[#191919] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-tight text-[#191919]">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Fact of the Day</span>
          <span aria-hidden="true">·</span>
          <span>{todayFormatted}</span>
          <span aria-hidden="true">·</span>
          <span>{category.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(fact.id)}
            aria-label={isBookmarked ? 'Remove Fact of the Day bookmark' : 'Bookmark Fact of the Day'}
            aria-pressed={isBookmarked}
            className={`nb-btn flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold whitespace-nowrap shrink-0 ${
              isBookmarked ? 'bg-[#191919] text-[#D4F85A]' : 'bg-[#F8F7F2] text-[#191919]'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => onShare(fact)}
            className="nb-btn flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#191919] px-3.5 text-xs font-bold text-[#F8F7F2] whitespace-nowrap shrink-0"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <h2 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl [text-wrap:balance]">
            {fact.title}
          </h2>
          <div className="mt-3 font-display text-4xl font-bold tracking-tight tabular-nums sm:text-6xl">
            {fact.highlightedFigure}
          </div>
          <p className="mt-4 max-w-2xl text-base font-semibold leading-relaxed text-[#191919] sm:text-lg">
            {fact.description}
          </p>
          <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-[#191919]/80">
            {fact.supportingExplanation}
          </p>
        </div>

        <div className="flex justify-center md:col-span-4 md:justify-end">
          <div className="flex h-36 w-36 items-center justify-center rounded-2xl border-2 border-[#191919] bg-[#F8F7F2] shadow-[4px_4px_0px_#191919] sm:h-44 sm:w-44">
            <FactIllustration kind={fact.illustration} className="h-28 w-28 sm:h-32 sm:w-32" />
          </div>
        </div>
      </div>

      <div className="mt-5 border-t-2 border-[#191919]/15 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#191919]/80">
          <button
            type="button"
            onClick={() => setShowDetails((v) => !v)}
            aria-expanded={showDetails}
            className="inline-flex min-h-[36px] items-center gap-1 font-bold text-[#191919] underline-offset-4 hover:underline"
          >
            <span>Calculation & source</span>
            {showDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
          <span>{fact.sourceName} · Verified {fact.dateVerified}</span>
        </div>

        {showDetails && (
          <div className="mt-3 space-y-1.5 rounded-xl border-2 border-[#191919] bg-[#F8F7F2] p-3.5 text-xs text-[#191919]">
            {fact.howCalculated && (
              <p>
                <span className="font-bold">Calculation: </span>
                {fact.howCalculated}
              </p>
            )}
            {fact.assumptions && (
              <p>
                <span className="font-bold">Assumptions: </span>
                {fact.assumptions}
              </p>
            )}
            <p>
              <span className="font-bold">Attribution: </span>
              {fact.sourceName}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
