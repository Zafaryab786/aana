import React, { useMemo, useState } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import {
  calculateCompoundGrowth,
  calculateInflationErosion,
  calculateInvisibleExpense,
  calculateMoneyVsTime,
  calculateSmallSavings,
  formatCompactPKR,
  formatPKR,
  type ExpenseFrequency,
} from '../utils/financialMath';

interface ExplorerProps {
  initialParams?: Record<string, number | string>;
}

const NumberInput: React.FC<{
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  onChange: (val: number) => void;
}> = ({ id, label, value, min, max, step = 1, prefix, suffix, onChange }) => (
  <div className="flex items-center justify-between gap-2">
    <label htmlFor={id} className="text-xs font-semibold text-[#191919]/80">
      {label}
    </label>
    <div className="flex items-center rounded-lg border-2 border-[#191919] bg-white px-2.5 py-1 text-sm font-bold text-[#191919] tabular-nums">
      {prefix && <span className="mr-1 text-xs font-semibold text-[#191919]/60">{prefix}</span>}
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (e.target.value === '') {
            onChange(0);
            return;
          }
          if (!Number.isNaN(parsed)) {
            onChange(Math.min(max, Math.max(min, parsed)));
          }
        }}
        className="w-24 bg-transparent text-right font-display outline-none tabular-nums"
      />
      {suffix && <span className="ml-1 text-xs font-semibold text-[#191919]/60">{suffix}</span>}
    </div>
  </div>
);

export const SmallSavingsExplorer: React.FC<ExplorerProps> = ({ initialParams }) => {
  const [mode, setMode] = useState<'daily' | 'monthly'>(
    initialParams?.defaultMode === 'monthly' ? 'monthly' : 'daily'
  );
  const [amount, setAmount] = useState<number>(
    typeof initialParams?.defaultAmount === 'number' ? initialParams.defaultAmount : 200
  );

  const maxSlider = mode === 'daily' ? 2000 : 50000;
  const stepSlider = mode === 'daily' ? 50 : 500;
  const clampedAmount = Math.min(maxSlider * 10, Math.max(0, amount));

  const results = useMemo(() => calculateSmallSavings(clampedAmount, mode), [clampedAmount, mode]);

  const handleModeSwitch = (next: 'daily' | 'monthly') => {
    if (next === mode) return;
    setMode(next);
    setAmount(next === 'daily' ? 200 : 5000);
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border-2 border-[#191919] bg-white p-1">
          <button
            type="button"
            onClick={() => handleModeSwitch('daily')}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              mode === 'daily' ? 'bg-[#191919] text-[#D4F85A]' : 'text-[#191919] hover:bg-[#191919]/5'
            }`}
          >
            Daily Amount
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch('monthly')}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
              mode === 'monthly' ? 'bg-[#191919] text-[#D4F85A]' : 'text-[#191919] hover:bg-[#191919]/5'
            }`}
          >
            Monthly Amount
          </button>
        </div>
        <span className="text-xs font-medium text-[#191919]/75">Pure principal · 0% return</span>
      </div>

      <div className="space-y-2 rounded-xl border-2 border-[#191919] bg-white/90 p-3.5 text-[#191919]">
        <NumberInput
          id="sav-amount-input"
          label={mode === 'daily' ? 'Daily amount' : 'Monthly amount'}
          value={clampedAmount}
          min={0}
          max={maxSlider * 10}
          step={stepSlider}
          prefix="Rs."
          onChange={setAmount}
        />
        <input
          aria-label="Adjust saving amount"
          type="range"
          min={0}
          max={maxSlider}
          step={stepSlider}
          value={Math.min(maxSlider, clampedAmount)}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="nb-slider w-full"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {[
          { label: '1 Month', val: results.oneMonth },
          { label: '1 Year', val: results.oneYear },
          { label: '3 Years', val: results.threeYears },
          { label: '5 Years', val: results.fiveYears },
          { label: '10 Years', val: results.tenYears, highlight: true },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border-2 border-[#191919] p-2.5 ${
              item.highlight ? 'col-span-2 sm:col-span-1 bg-[#191919] text-[#D4F85A]' : 'bg-white text-[#191919]'
            }`}
          >
            <div className={`text-[11px] font-semibold ${item.highlight ? 'text-[#F8F7F2]/80' : 'text-[#191919]/65'}`}>
              {item.label}
            </div>
            <div className="mt-0.5 font-display text-sm font-bold tabular-nums">
              {formatCompactPKR(item.val)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CompoundGrowthExplorer: React.FC<ExplorerProps> = ({ initialParams }) => {
  const [principal, setPrincipal] = useState<number>(
    typeof initialParams?.defaultPrincipal === 'number' ? initialParams.defaultPrincipal : 100000
  );
  const [rate, setRate] = useState<number>(
    typeof initialParams?.defaultRate === 'number' ? initialParams.defaultRate : 10
  );
  const [years, setYears] = useState<number>(
    typeof initialParams?.defaultYears === 'number' ? initialParams.defaultYears : 20
  );

  const safeYears = Math.max(1, Math.min(40, Math.round(years || 1)));
  const result = useMemo(
    () => calculateCompoundGrowth(principal, rate, safeYears),
    [principal, rate, safeYears]
  );

  const svgData = useMemo(() => {
    const width = 320;
    const height = 110;
    const padX = 8;
    const padY = 10;
    const values = result.series.map((p) => p.value);
    const maxVal = Math.max(...values, principal, 1);
    const minVal = 0;

    const coords = result.series.map((pt, i) => {
      const x = padX + (i / Math.max(1, result.series.length - 1)) * (width - padX * 2);
      const ratio = (pt.value - minVal) / (maxVal - minVal || 1);
      const y = height - padY - ratio * (height - padY * 2);
      return { x, y };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padY} L ${coords[0].x.toFixed(1)} ${height - padY} Z`;
    const last = coords[coords.length - 1];

    return { width, height, linePath, areaPath, last };
  }, [result.series, principal]);

  const isLoss = result.netChange < 0;

  return (
    <div className="mt-4 space-y-4">
      <div className="space-y-3 rounded-xl border-2 border-[#191919] bg-white/95 p-3.5 text-[#191919]">
        <div>
          <NumberInput
            id="cmp-principal"
            label="Initial amount"
            value={principal}
            min={0}
            max={10000000}
            step={10000}
            prefix="Rs."
            onChange={setPrincipal}
          />
          <input
            aria-label="Adjust initial investment amount"
            type="range"
            min={10000}
            max={1000000}
            step={10000}
            value={Math.min(1000000, Math.max(0, principal))}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="nb-slider mt-1.5 w-full"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <NumberInput
              id="cmp-rate"
              label="Hypothetical annual return"
              value={rate}
              min={-25}
              max={25}
              step={1}
              suffix="%"
              onChange={setRate}
            />
            <input
              aria-label="Adjust hypothetical annual return"
              type="range"
              min={-25}
              max={25}
              step={1}
              value={Math.min(25, Math.max(-25, rate))}
              onChange={(e) => setRate(Number(e.target.value))}
              className="nb-slider mt-1.5 w-full"
            />
          </div>

          <div>
            <NumberInput
              id="cmp-years"
              label="Time period"
              value={safeYears}
              min={1}
              max={40}
              step={1}
              suffix="yrs"
              onChange={setYears}
            />
            <input
              aria-label="Adjust compounding years"
              type="range"
              min={1}
              max={40}
              step={1}
              value={safeYears}
              onChange={(e) => setYears(Number(e.target.value))}
              className="nb-slider mt-1.5 w-full"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border-2 border-[#191919] bg-white p-3 text-[#191919]">
        <div className="mb-1 flex items-center justify-between text-xs font-semibold text-[#191919]/70">
          <span>Hypothetical trajectory (Year 0 → Year {safeYears})</span>
          <span className="inline-flex items-center gap-1 font-bold text-[#191919]">
            {isLoss ? <TrendingDown className="h-3.5 w-3.5" /> : <TrendingUp className="h-3.5 w-3.5" />}
            {isLoss ? 'Illustrative Loss' : 'Illustrative Growth'}
          </span>
        </div>
        <svg viewBox={`0 0 ${svgData.width} ${svgData.height}`} className="h-28 w-full overflow-visible">
          <path d={svgData.areaPath} fill={isLoss ? '#FFB99A' : '#D4F85A'} fillOpacity="0.45" />
          <path
            d={svgData.linePath}
            fill="none"
            stroke="#191919"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={svgData.last.x} cy={svgData.last.y} r="5" fill={isLoss ? '#FFB99A' : '#D4F85A'} stroke="#191919" strokeWidth="2.5" />
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="rounded-xl border-2 border-[#191919] bg-white p-2.5 text-[#191919]">
          <div className="text-[11px] font-semibold text-[#191919]/65">Initial Amount</div>
          <div className="font-display text-sm font-bold tabular-nums">{formatPKR(result.initialAmount)}</div>
        </div>
        <div className="rounded-xl border-2 border-[#191919] bg-[#191919] p-2.5 text-[#D4F85A]">
          <div className="text-[11px] font-semibold text-[#F8F7F2]/80">Illustrative Future Value</div>
          <div className="font-display text-sm font-bold tabular-nums">{formatPKR(result.futureValue)}</div>
        </div>
        <div className={`rounded-xl border-2 border-[#191919] p-2.5 text-[#191919] ${isLoss ? 'bg-[#FFB99A]' : 'bg-[#D4F85A]'}`}>
          <div className="text-[11px] font-semibold text-[#191919]/75">
            {isLoss ? 'Potential Loss' : 'Potential Growth'}
          </div>
          <div className="font-display text-sm font-bold tabular-nums">
            {result.netChange >= 0 ? '+' : ''}
            {formatPKR(result.netChange)}
          </div>
        </div>
      </div>

      <p className="text-[11px] font-medium text-[#191919]/75">
        Hypothetical illustration only ({rate}% constant annual rate). Excludes taxes, fees, and market volatility.
      </p>
    </div>
  );
};

export const MoneyVsTimeExplorer: React.FC<ExplorerProps> = ({ initialParams }) => {
  const [salary, setSalary] = useState<number>(
    typeof initialParams?.defaultSalary === 'number' ? initialParams.defaultSalary : 80000
  );
  const [days, setDays] = useState<number>(
    typeof initialParams?.defaultDays === 'number' ? initialParams.defaultDays : 22
  );
  const [purchase, setPurchase] = useState<number>(
    typeof initialParams?.defaultPurchase === 'number' ? initialParams.defaultPurchase : 25000
  );

  const res = useMemo(() => calculateMoneyVsTime(salary, days, purchase), [salary, days, purchase]);
  const safeDaysCount = Math.max(1, Math.min(31, Math.round(days || 22)));
  const filledBlocks = Math.min(safeDaysCount, Math.round(res.workingDaysRequired));

  return (
    <div className="mt-4 space-y-4">
      <div className="space-y-2.5 rounded-xl border-2 border-[#191919] bg-white/95 p-3.5 text-[#191919]">
        <NumberInput
          id="mvt-salary"
          label="Monthly salary"
          value={salary}
          min={0}
          max={5000000}
          step={5000}
          prefix="Rs."
          onChange={setSalary}
        />
        <NumberInput
          id="mvt-days"
          label="Working days / month"
          value={days}
          min={1}
          max={31}
          step={1}
          suffix="days"
          onChange={setDays}
        />
        <NumberInput
          id="mvt-purchase"
          label="Purchase amount"
          value={purchase}
          min={0}
          max={5000000}
          step={1000}
          prefix="Rs."
          onChange={setPurchase}
        />
        <input
          aria-label="Adjust purchase amount"
          type="range"
          min={500}
          max={250000}
          step={500}
          value={Math.min(250000, Math.max(500, purchase))}
          onChange={(e) => setPurchase(Number(e.target.value))}
          className="nb-slider w-full"
        />
      </div>

      {res.isValidSalary ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <div className="rounded-xl border-2 border-[#191919] bg-[#191919] p-3 text-[#BAE6FD]">
              <div className="text-[11px] font-semibold text-[#F8F7F2]/80">Workdays Represented</div>
              <div className="font-display text-xl font-bold tabular-nums">
                {res.workingDaysRequired.toFixed(1)} days
              </div>
            </div>
            <div className="rounded-xl border-2 border-[#191919] bg-white p-3 text-[#191919]">
              <div className="text-[11px] font-semibold text-[#191919]/65">Hours (8h/day)</div>
              <div className="font-display text-xl font-bold tabular-nums">
                {Math.round(res.workingHoursRequired)} hrs
              </div>
            </div>
            <div className="col-span-2 rounded-xl border-2 border-[#191919] bg-white p-3 text-[#191919] sm:col-span-1">
              <div className="text-[11px] font-semibold text-[#191919]/65">Daily Pay Equiv.</div>
              <div className="font-display text-lg font-bold tabular-nums">{formatPKR(res.dailyRate)}</div>
            </div>
          </div>

          <div className="rounded-xl border-2 border-[#191919] bg-white p-3 text-[#191919]">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold">
              <span>1-Month Workday Grid ({safeDaysCount} days)</span>
              <span className="tabular-nums">{(res.monthsRequired * 100).toFixed(0)}% of monthly pay</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: safeDaysCount }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-3.5 w-3.5 rounded-xs border border-[#191919] ${
                    idx < filledBlocks ? 'bg-[#191919]' : 'bg-[#BAE6FD]/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border-2 border-[#191919] bg-white p-3 text-xs font-semibold text-[#191919]">
          Enter a monthly salary greater than Rs. 0 to translate the price into working days.
        </div>
      )}
    </div>
  );
};

export const InflationExplorer: React.FC<ExplorerProps> = ({ initialParams }) => {
  const [amount, setAmount] = useState<number>(
    typeof initialParams?.defaultAmount === 'number' ? initialParams.defaultAmount : 100000
  );
  const [inflationRate, setInflationRate] = useState<number>(
    typeof initialParams?.defaultInflation === 'number' ? initialParams.defaultInflation : 10
  );
  const [years, setYears] = useState<number>(
    typeof initialParams?.defaultYears === 'number' ? initialParams.defaultYears : 10
  );

  const safeYears = Math.max(1, Math.min(30, Math.round(years || 1)));
  const res = useMemo(
    () => calculateInflationErosion(amount, inflationRate, safeYears),
    [amount, inflationRate, safeYears]
  );

  const remainingPct = Math.max(0, Math.min(100, 100 - res.purchasingPowerLossPct));

  return (
    <div className="mt-4 space-y-4">
      <div className="space-y-3 rounded-xl border-2 border-[#191919] bg-white/95 p-3.5 text-[#191919]">
        <NumberInput
          id="inf-amount"
          label="Cash amount today"
          value={amount}
          min={0}
          max={50000000}
          step={10000}
          prefix="Rs."
          onChange={setAmount}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <NumberInput
              id="inf-rate"
              label="Hypothetical inflation"
              value={inflationRate}
              min={0}
              max={35}
              step={1}
              suffix="%"
              onChange={setInflationRate}
            />
            <input
              aria-label="Adjust annual inflation rate"
              type="range"
              min={0}
              max={30}
              step={1}
              value={Math.min(30, Math.max(0, inflationRate))}
              onChange={(e) => setInflationRate(Number(e.target.value))}
              className="nb-slider mt-1.5 w-full"
            />
          </div>

          <div>
            <NumberInput
              id="inf-years"
              label="Years ahead"
              value={safeYears}
              min={1}
              max={30}
              step={1}
              suffix="yrs"
              onChange={setYears}
            />
            <input
              aria-label="Adjust number of years"
              type="range"
              min={1}
              max={30}
              step={1}
              value={safeYears}
              onChange={(e) => setYears(Number(e.target.value))}
              className="nb-slider mt-1.5 w-full"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border-2 border-[#191919] bg-white p-3 text-[#191919]">
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
          <span>Purchasing power retained after {safeYears} yrs</span>
          <span className="font-display font-bold tabular-nums">{remainingPct.toFixed(0)}%</span>
        </div>
        <div className="h-4 w-full overflow-hidden rounded-full border-2 border-[#191919] bg-[#F8F7F2]">
          <div
            className="h-full bg-[#191919] transition-all duration-200"
            style={{ width: `${remainingPct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-xl border-2 border-[#191919] bg-[#191919] p-3 text-[#FFB99A]">
          <div className="text-[11px] font-semibold text-[#F8F7F2]/80">Buys in Today’s Goods</div>
          <div className="font-display text-lg font-bold tabular-nums">
            {formatPKR(res.realPurchasingPower)}
          </div>
        </div>
        <div className="rounded-xl border-2 border-[#191919] bg-white p-3 text-[#191919]">
          <div className="text-[11px] font-semibold text-[#191919]/65">
            Future Rs. Needed to Match Today
          </div>
          <div className="font-display text-lg font-bold tabular-nums">
            {formatPKR(res.futureEquivalentNeeded)}
          </div>
        </div>
      </div>
    </div>
  );
};

export const InvisibleExpensesExplorer: React.FC<ExplorerProps> = ({ initialParams }) => {
  const [amount, setAmount] = useState<number>(
    typeof initialParams?.defaultAmount === 'number' ? initialParams.defaultAmount : 350
  );
  const [frequency, setFrequency] = useState<ExpenseFrequency>(
    (initialParams?.defaultFrequency as ExpenseFrequency) || 'daily'
  );

  const res = useMemo(() => calculateInvisibleExpense(amount, frequency), [amount, frequency]);

  return (
    <div className="mt-4 space-y-4">
      <div className="space-y-3 rounded-xl border-2 border-[#191919] bg-white/95 p-3.5 text-[#191919]">
        <NumberInput
          id="inv-exp-amount"
          label="Single purchase amount"
          value={amount}
          min={0}
          max={100000}
          step={50}
          prefix="Rs."
          onChange={setAmount}
        />
        <input
          aria-label="Adjust everyday spending amount"
          type="range"
          min={50}
          max={5000}
          step={50}
          value={Math.min(5000, Math.max(0, amount))}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="nb-slider w-full"
        />

        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {(
            [
              { id: 'daily', label: 'Daily' },
              { id: 'weekdays', label: 'Weekdays' },
              { id: 'weekly', label: 'Weekly' },
              { id: 'monthly', label: 'Monthly' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFrequency(opt.id)}
              className={`min-h-[36px] rounded-lg border-2 border-[#191919] px-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                frequency === opt.id
                  ? 'bg-[#191919] text-[#FFB99A]'
                  : 'bg-[#F8F7F2] text-[#191919] hover:bg-[#FFB99A]/30'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: 'Per Month', val: res.perMonth },
          { label: '1 Year', val: res.perYear },
          { label: '5 Years', val: res.fiveYears },
          { label: '10 Years', val: res.tenYears, highlight: true },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border-2 border-[#191919] p-2.5 ${
              item.highlight ? 'bg-[#191919] text-[#FFB99A]' : 'bg-white text-[#191919]'
            }`}
          >
            <div className={`text-[11px] font-semibold ${item.highlight ? 'text-[#F8F7F2]/80' : 'text-[#191919]/65'}`}>
              {item.label}
            </div>
            <div className="mt-0.5 font-display text-sm font-bold tabular-nums">
              {formatCompactPKR(item.val)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
