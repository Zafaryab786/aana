export type CategoryId =
  | 'savings'
  | 'spending'
  | 'investments'
  | 'compound-growth'
  | 'investment-risks'
  | 'money-vs-time'
  | 'inflation'
  | 'opportunity-cost'
  | 'money-psychology'
  | 'financial-myths'
  | 'debt-borrowing'
  | 'banking-systems'
  | 'financial-history'
  | 'pakistani-economy'
  | 'global-money'
  | 'scams-fraud';

export type FactType =
  | 'big-number'
  | 'invisible-cost'
  | 'money-vs-time'
  | 'this-or-that'
  | 'did-you-know'
  | 'psychology'
  | 'myth'
  | 'investment'
  | 'interactive';

export type InteractiveKind =
  | 'small-savings'
  | 'compound-growth'
  | 'money-vs-time'
  | 'inflation-awareness'
  | 'invisible-expenses';

export type CardTone = 'lime' | 'lavender' | 'peach' | 'sky' | 'cream' | 'white';

export type IllustrationKey =
  | 'coins'
  | 'chai'
  | 'compound'
  | 'clock'
  | 'scale'
  | 'brain'
  | 'myth'
  | 'vault'
  | 'history'
  | 'pakistan'
  | 'globe'
  | 'shield'
  | 'inflation'
  | 'risk';

export type HomeFilterKey =
  | 'for-you'
  | 'saving'
  | 'spending'
  | 'investing'
  | 'inflation'
  | 'psychology'
  | 'did-you-know';

export interface CostBreakdown {
  dailyLabel: string;
  dailyAmount: string;
  monthlyLabel: string;
  monthlyAmount: string;
  yearlyLabel: string;
  yearlyAmount: string;
}

export interface ComparisonData {
  habitLabel: string;
  habitCost: string;
  alternatives: string[];
}

export interface WorkTimeData {
  monthlySalary: string;
  workingDaysPerMonth: number;
  itemName: string;
  itemCost: string;
  daysRequired: string;
}

export interface MythRealityData {
  myth: string;
  reality: string;
}

export interface FinancialFact {
  id: string;
  title: string;
  category: CategoryId;
  factType: FactType;
  description: string;
  highlightedFigure: string;
  supportingExplanation: string;
  illustration: IllustrationKey;
  tone: CardTone;
  bentoSpan?: '1' | '2';
  interactiveKind?: InteractiveKind;
  calculationParams?: Record<string, number | string>;
  assumptions?: string;
  howCalculated?: string;
  sourceName: string;
  sourceUrl?: string;
  dateVerified: string;
  tags: string[];
  featured?: boolean;
  costBreakdown?: CostBreakdown;
  comparison?: ComparisonData;
  workTime?: WorkTimeData;
  mythReality?: MythRealityData;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  tone: CardTone;
  accentHex: string;
  illustration: IllustrationKey;
}

export type ThemePreference = 'light' | 'dark' | 'system';
export type NavTab = 'home' | 'explore' | 'saved' | 'settings';
