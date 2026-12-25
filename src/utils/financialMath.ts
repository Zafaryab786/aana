import type { FinancialFact } from '../types/financial';

export function sanitizePositiveNumber(value: number, fallback: number, min = 0, max = 1_000_000_000): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(Math.max(value, min), max);
}

export function sanitizeNumber(value: number, fallback: number, min = -100, max = 1_000_000_000): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(Math.max(value, min), max);
}

export function formatPKR(amount: number): string {
  if (!Number.isFinite(amount)) return 'Rs. 0';
  const rounded = Math.round(amount);
  const absFormatted = Math.abs(rounded).toLocaleString('en-PK');
  return rounded < 0 ? `-Rs. ${absFormatted}` : `Rs. ${absFormatted}`;
}

export function formatCompactPKR(amount: number): string {
  if (!Number.isFinite(amount)) return 'Rs. 0';
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  if (abs >= 10_000_000) {
    return `${sign}Rs. ${(abs / 10_000_000).toFixed(2)} Cr`;
  }
  if (abs >= 100_000) {
    return `${sign}Rs. ${(abs / 100_000).toFixed(2)} Lakh`;
  }
  return `${sign}Rs. ${Math.round(abs).toLocaleString('en-PK')}`;
}

export interface SmallSavingsResult {
  oneMonth: number;
  oneYear: number;
  threeYears: number;
  fiveYears: number;
  tenYears: number;
}

export function calculateSmallSavings(amount: number, mode: 'daily' | 'monthly'): SmallSavingsResult {
  const safe = sanitizePositiveNumber(amount, 0, 0, 10_000_000);
  if (mode === 'daily') {
    const yearly = safe * 365;
    return {
      oneMonth: safe * 30,
      oneYear: yearly,
      threeYears: yearly * 3,
      fiveYears: yearly * 5,
      tenYears: yearly * 10,
    };
  }
  return {
    oneMonth: safe,
    oneYear: safe * 12,
    threeYears: safe * 36,
    fiveYears: safe * 60,
    tenYears: safe * 120,
  };
}

export interface CompoundGrowthPoint {
  year: number;
  value: number;
}

export interface CompoundGrowthResult {
  initialAmount: number;
  futureValue: number;
  netChange: number;
  series: CompoundGrowthPoint[];
}

export function calculateCompoundGrowth(
  principal: number,
  annualRatePct: number,
  years: number
): CompoundGrowthResult {
  const safePrincipal = sanitizePositiveNumber(principal, 0, 0, 100_000_000);
  const safeRate = sanitizeNumber(annualRatePct, 0, -95, 100);
  const safeYears = Math.round(sanitizePositiveNumber(years, 1, 1, 50));

  const rate = safeRate / 100;
  const series: CompoundGrowthPoint[] = [{ year: 0, value: safePrincipal }];

  for (let y = 1; y <= safeYears; y++) {
    const val = safePrincipal * Math.pow(1 + rate, y);
    series.push({ year: y, value: Math.max(0, val) });
  }

  const futureValue = series[series.length - 1]?.value ?? safePrincipal;
  return {
    initialAmount: safePrincipal,
    futureValue,
    netChange: futureValue - safePrincipal,
    series,
  };
}

export interface MoneyVsTimeResult {
  dailyRate: number;
  hourlyRate: number;
  workingDaysRequired: number;
  workingHoursRequired: number;
  monthsRequired: number;
  isValidSalary: boolean;
}

export function calculateMoneyVsTime(
  monthlySalary: number,
  workingDaysPerMonth: number,
  purchaseAmount: number
): MoneyVsTimeResult {
  const safeSalary = sanitizePositiveNumber(monthlySalary, 0, 0, 100_000_000);
  const safeDays = sanitizePositiveNumber(workingDaysPerMonth, 22, 1, 31);
  const safePurchase = sanitizePositiveNumber(purchaseAmount, 0, 0, 100_000_000);

  if (safeSalary <= 0) {
    return {
      dailyRate: 0,
      hourlyRate: 0,
      workingDaysRequired: 0,
      workingHoursRequired: 0,
      monthsRequired: 0,
      isValidSalary: false,
    };
  }

  const dailyRate = safeSalary / safeDays;
  const hourlyRate = dailyRate / 8;
  const workingDaysRequired = safePurchase / dailyRate;
  const workingHoursRequired = safePurchase / hourlyRate;
  const monthsRequired = safePurchase / safeSalary;

  return {
    dailyRate,
    hourlyRate,
    workingDaysRequired,
    workingHoursRequired,
    monthsRequired,
    isValidSalary: true,
  };
}

export interface InflationResult {
  currentAmount: number;
  realPurchasingPower: number;
  purchasingPowerLossPct: number;
  futureEquivalentNeeded: number;
}

export function calculateInflationErosion(
  currentAmount: number,
  annualInflationPct: number,
  years: number
): InflationResult {
  const safeAmount = sanitizePositiveNumber(currentAmount, 0, 0, 100_000_000);
  const safeInflation = sanitizePositiveNumber(annualInflationPct, 0, 0, 100);
  const safeYears = Math.round(sanitizePositiveNumber(years, 1, 1, 50));

  const factor = Math.pow(1 + safeInflation / 100, safeYears);
  const realPurchasingPower = factor > 0 ? safeAmount / factor : safeAmount;
  const purchasingPowerLossPct =
    safeAmount > 0 ? ((safeAmount - realPurchasingPower) / safeAmount) * 100 : 0;
  const futureEquivalentNeeded = safeAmount * factor;

  return {
    currentAmount: safeAmount,
    realPurchasingPower,
    purchasingPowerLossPct,
    futureEquivalentNeeded,
  };
}

export type ExpenseFrequency = 'daily' | 'weekdays' | 'weekly' | 'monthly';

export interface InvisibleExpenseResult {
  perMonth: number;
  perYear: number;
  fiveYears: number;
  tenYears: number;
}

export function calculateInvisibleExpense(
  amount: number,
  frequency: ExpenseFrequency
): InvisibleExpenseResult {
  const safe = sanitizePositiveNumber(amount, 0, 0, 10_000_000);
  let perYear = 0;
  switch (frequency) {
    case 'daily':
      perYear = safe * 365;
      break;
    case 'weekdays':
      perYear = safe * 260;
      break;
    case 'weekly':
      perYear = safe * 52;
      break;
    case 'monthly':
      perYear = safe * 12;
      break;
  }
  return {
    perMonth: perYear / 12,
    perYear,
    fiveYears: perYear * 5,
    tenYears: perYear * 10,
  };
}

export function getFactOfTheDay(facts: FinancialFact[], date: Date = new Date()): FinancialFact {
  const featuredPool = facts.filter((f) => f.featured && f.factType !== 'interactive');
  const pool = featuredPool.length > 0 ? featuredPool : facts;

  const yyyy = date.getFullYear();
  const mm = date.getMonth() + 1;
  const dd = date.getDate();
  // Deterministic date hash based on local calendar day
  const daySeed = yyyy * 10000 + mm * 100 + dd;
  const index = Math.abs((daySeed * 2654435761) >>> 0) % pool.length;
  return pool[index];
}
