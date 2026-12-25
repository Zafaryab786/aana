import React, { useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, ExternalLink, Share2 } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import type { CardTone, FinancialFact } from '../types/financial';
import { FactIllustration } from './Illustrations';
import {
  CompoundGrowthExplorer,
  InflationExplorer,
  InvisibleExpensesExplorer,
  MoneyVsTimeExplorer,
  SmallSavingsExplorer,
} from './InteractiveExplorers';

interface FactCardProps {
  fact: FinancialFact;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onShare: (fact: FinancialFact) => void;
  onSelectCategory?: (categoryId: FinancialFact['category']) => void;
  forceFullWidth?: boolean;
}

const TONE_CLASSES: Record<CardTone, string> = {
  lime: 'bg-[#D4F85A] text-[#191919]',
  lavender: 'bg-[#C4B5FD] text-[#191919]',
  peach: 'bg-[#FFB99A] text-[#191919]',
  sky: 'bg-[#BAE6FD] text-[#191919]',
  cream: 'bg-[#F8F7F2] text-[#191919] dark:bg-[#232323] dark:text-[#F8F7F2]',
  white: 'bg-white text-[#191919] dark:bg-[#262626] dark:text-[#F8F7F2]',
};

const FACT_TYPE_LABEL: Record<FinancialFact['factType'], string> = {
  'big-number': 'Big Number',
  'invisible-cost': 'Invisible Cost',
  'money-vs-time': 'Money vs Time',
  'this-or-that': 'This or That',
  'did-you-know': 'Did You Know',
  psychology: 'Money Psychology',
  myth: 'Myth vs Reality',
  investment: 'Investment Concept',
  interactive: 'Interactive Explorer',
};

export const FactCard: React.FC<FactCardProps> = ({
  fact,
  isBookmarked,
  onToggleBookmark,
  onShare,
  onSelectCategory,
  forceFullWidth = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const category = CATEGORY_MAP[fact.category];
  const isNeutralSurface = fact.tone === 'white' || fact.tone === 'cream';
  const spanClass =
    forceFullWidth || fact.bentoSpan === '2' ? 'md:col-span-2' : 'col-span-1';

  const mutedText = isNeutralSurface
    ? 'text-[#191919]/70 dark:text-[#F8F7F2]/75'
    : 'text-[#191919]/75';

  const subBoxClass = isNeutralSurface
    ? 'border-[#191919] bg-[#F8F7F2] text-[#191919] dark:border-[#404040] dark:bg-[#1C1C1C] dark:text-[#F8F7F2]'
    : 'border-[#191919] bg-white/90 text-[#191919]';

  const actionBtnClass = isNeutralSurface
    ? 'border-[#191919] bg-[#F8F7F2] text-[#191919] hover:bg-[#D4F85A] dark:border-[#454545] dark:bg-[#191919] dark:text-[#F8F7F2] dark:hover:bg-[#D4F85A] dark:hover:text-[#191919]'
    : 'border-[#191919] bg-white/90 text-[#191919] hover:bg-[#191919] hover:text-[#F8F7F2]';

  return (
    <article
      className={`nb-card nb-card-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${TONE_CLASSES[fact.tone]} ${spanClass}`}
    >
      <div>
        {/* Clean Unboxed Metadata Header (Zero-Pill Rule) */}
        <div className="flex items-start justify-between gap-3">
          <div className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold ${mutedText}`}>
            {onSelectCategory ? (
              <button
                type="button"
                onClick={() => onSelectCategory(fact.category)}
                className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#191919]"
              >
                {category.name}
              </button>
            ) : (
              <span>{category.name}</span>
            )}
            <span aria-hidden="true">·</span>
            <span>{FACT_TYPE_LABEL[fact.factType]}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(fact.id)}
              aria-label={isBookmarked ? `Remove "${fact.title}" from saved` : `Save "${fact.title}"`}
              aria-pressed={isBookmarked}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-colors ${
                isBookmarked
                  ? 'border-[#191919] bg-[#191919] text-[#D4F85A]'
                  : actionBtnClass
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => onShare(fact)}
              aria-label={`Share "${fact.title}"`}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 transition-colors ${actionBtnClass}`}
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Content + Illustration */}
        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-bold leading-snug tracking-tight sm:text-xl [text-wrap:balance]">
              {fact.title}
            </h3>

            {fact.factType !== 'interactive' && (
              <div className="mt-2 font-display text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                {fact.highlightedFigure}
              </div>
            )}
          </div>

          <div className="hidden shrink-0 sm:block">
            <FactIllustration kind={fact.illustration} className="h-14 w-14" />
          </div>
        </div>

        <p className="mt-3 text-[15px] font-medium leading-relaxed">{fact.description}</p>

        {/* Specialized Archetype Sub-views */}
        {fact.factType === 'invisible-cost' && fact.costBreakdown && (
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { label: fact.costBreakdown.dailyLabel, val: fact.costBreakdown.dailyAmount },
              { label: fact.costBreakdown.monthlyLabel, val: fact.costBreakdown.monthlyAmount },
              { label: fact.costBreakdown.yearlyLabel, val: fact.costBreakdown.yearlyAmount, emphasis: true },
            ].map((cell) => (
              <div
                key={cell.label}
                className={`rounded-xl border-2 p-2.5 ${
                  cell.emphasis
                    ? 'border-[#191919] bg-[#191919] text-[#FFB99A]'
                    : subBoxClass
                }`}
              >
                <div className="text-[11px] font-semibold opacity-75">{cell.label}</div>
                <div className="mt-0.5 font-display text-sm font-bold tabular-nums sm:text-base">
                  {cell.val}
                </div>
              </div>
            ))}
          </div>
        )}

        {fact.factType === 'money-vs-time' && fact.workTime && (
          <div className={`mt-4 rounded-xl border-2 p-3.5 ${subBoxClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold opacity-80">
              <span>Pay: {fact.workTime.monthlySalary} / {fact.workTime.workingDaysPerMonth} days</span>
              <span>Price: {fact.workTime.itemCost}</span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">{fact.workTime.itemName}</span>
              <span className="font-display text-base font-bold tabular-nums">
                = {fact.workTime.daysRequired}
              </span>
            </div>
          </div>
        )}

        {fact.factType === 'this-or-that' && fact.comparison && (
          <div className={`mt-4 rounded-xl border-2 p-3.5 ${subBoxClass}`}>
            <div className="flex items-center justify-between gap-2 border-b border-current/15 pb-2 text-xs font-semibold">
              <span>{fact.comparison.habitLabel}</span>
              <span className="font-display font-bold tabular-nums">{fact.comparison.habitCost}</span>
            </div>
            <div className="mt-2.5">
              <div className="text-xs font-semibold opacity-75">Equivalent purchasing options:</div>
              <ul className="mt-1.5 space-y-1 text-sm font-medium">
                {fact.comparison.alternatives.map((alt) => (
                  <li key={alt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
                    <span>{alt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {fact.factType === 'myth' && fact.mythReality && (
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className={`rounded-xl border-2 p-3 ${subBoxClass}`}>
              <div className="text-xs font-bold opacity-70">Common Myth</div>
              <p className="mt-1 text-sm font-medium leading-snug">"{fact.mythReality.myth}"</p>
            </div>
            <div className="rounded-xl border-2 border-[#191919] bg-[#191919] p-3 text-[#F8F7F2]">
              <div className="text-xs font-bold text-[#D4F85A]">The Reality</div>
              <p className="mt-1 text-sm font-medium leading-snug">{fact.mythReality.reality}</p>
            </div>
          </div>
        )}

        {/* Interactive Embedded Calculators */}
        {fact.factType === 'interactive' && fact.interactiveKind === 'small-savings' && (
          <SmallSavingsExplorer initialParams={fact.calculationParams} />
        )}
        {fact.factType === 'interactive' && fact.interactiveKind === 'compound-growth' && (
          <CompoundGrowthExplorer initialParams={fact.calculationParams} />
        )}
        {fact.factType === 'interactive' && fact.interactiveKind === 'money-vs-time' && (
          <MoneyVsTimeExplorer initialParams={fact.calculationParams} />
        )}
        {fact.factType === 'interactive' && fact.interactiveKind === 'inflation-awareness' && (
          <InflationExplorer initialParams={fact.calculationParams} />
        )}
        {fact.factType === 'interactive' && fact.interactiveKind === 'invisible-expenses' && (
          <InvisibleExpensesExplorer initialParams={fact.calculationParams} />
        )}

        <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>{fact.supportingExplanation}</p>
      </div>

      {/* Expandable "How is this calculated?" / "Learn more" Footer */}
      <div className="mt-4 border-t border-current/15 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <span>{fact.howCalculated || fact.assumptions ? 'How is this calculated?' : 'Learn more & source'}</span>
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <span className={`text-xs font-medium ${mutedText}`}>
            {fact.sourceName} · {fact.dateVerified}
          </span>
        </div>

        {expanded && (
          <div className={`mt-3 space-y-2 rounded-xl border-2 p-3 text-xs leading-relaxed ${subBoxClass}`}>
            {fact.howCalculated && (
              <div>
                <span className="font-bold">Calculation: </span>
                <span>{fact.howCalculated}</span>
              </div>
            )}
            {fact.assumptions && (
              <div>
                <span className="font-bold">Assumptions: </span>
                <span>{fact.assumptions}</span>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span>
                <span className="font-bold">Source: </span>
                {fact.sourceName}
              </span>
              {fact.sourceUrl && (
                <a
                  href={fact.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold underline underline-offset-2"
                >
                  <span>Visit source</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
