'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Calculator,
  IndianRupee,
  Percent,
  Clock,
  ArrowRightLeft,
  Home,
  Landmark,
  TrendingUp,
  Wallet,
  Ruler,
  PieChart as PieChartIcon,
  Receipt,
  PiggyBank,
  Building2,
} from 'lucide-react';
import toolsContent from '@content/tools.json';
import { useTracer } from '@/hooks/use-tracer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// ─── HELPERS ────────────────────────────────────────────────────────────

function formatIndianCurrency(value: number): string {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
  return `₹${value.toLocaleString('en-IN')}`;
}

function formatFullIndian(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

const TOOLTIP_STYLE = {
  backgroundColor: 'hsl(var(--card))',
  border: '1px solid hsl(var(--border)/0.5)',
  borderRadius: '12px',
  fontSize: '12px',
};

// ─── STAMP DUTY CALCULATOR ──────────────────────────────────────────────

const STAMP_DUTY_RATES: Record<string, Record<string, number>> = toolsContent.stampDutyRates as unknown as Record<string, Record<string, number>>;
const REGISTRATION_FEE = toolsContent.registrationFee;

function StampDutyCalculator() {
  const [propertyValue, setPropertyValue] = useState('5000000');
  const [state, setState] = useState('Uttar Pradesh');
  const [category, setCategory] = useState('Male');
  const { trackToolUse } = useTracer();

  const results = useMemo(() => {
    const value = parseFloat(propertyValue) || 0;
    const stampRate = STAMP_DUTY_RATES[state]?.[category] || 7;
    const stampDuty = (value * stampRate) / 100;
    const registrationFee = (value * REGISTRATION_FEE) / 100;
    const totalCost = value + stampDuty + registrationFee;
    return { stampDuty, registrationFee, totalCost, stampRate, propertyValue: value };
  }, [propertyValue, state, category]);

  // Debounced tool usage tracking
  useEffect(() => {
    const timer = setTimeout(() => {
      trackToolUse('stamp-duty', { propertyValue, state, category }, { stampDuty: results.stampDuty, totalCost: results.totalCost, stampRate: results.stampRate });
    }, 500);
    return () => clearTimeout(timer);
  }, [propertyValue, state, category, results]);

  const chartData = [
    { name: 'Property Value', value: results.propertyValue, color: '#10b981' },
    { name: 'Stamp Duty', value: results.stampDuty, color: '#f59e0b' },
    { name: 'Registration', value: results.registrationFee, color: '#f43f5e' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input */}
      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Landmark className="w-4 h-4 text-amber-500" />
          Stamp Duty & Registration Calculator
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Property Value</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} className="pl-9" placeholder="Enter property value" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(propertyValue) || 0)}</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">State</Label>
            <Select value={state} onValueChange={setState}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.keys(STAMP_DUTY_RATES).map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Owner Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Joint">Joint (Male + Female)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 border border-amber-200/50 dark:border-amber-800/30">
            <p className="text-[10px] text-amber-700 dark:text-amber-300 font-medium mb-1">Rates ({state})</p>
            <div className="grid grid-cols-3 gap-2 text-[10px] text-amber-600 dark:text-amber-400">
              <div>Male: {STAMP_DUTY_RATES[state]?.Male}%</div>
              <div>Female: {STAMP_DUTY_RATES[state]?.Female}%</div>
              <div>Joint: {STAMP_DUTY_RATES[state]?.Joint}%</div>
            </div>
            <p className="text-[10px] text-amber-600 dark:text-amber-400 mt-1">Registration: {REGISTRATION_FEE}% (All)</p>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <PieChartIcon className="w-4 h-4 text-emerald-500" />
          Cost Breakdown
        </div>
        <div className="w-full h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" animationDuration={600}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [formatFullIndian(value), '']} contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2 mt-4">
          {[
            { label: 'Property Value', value: formatIndianCurrency(results.propertyValue), dot: 'bg-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
            { label: `Stamp Duty (${results.stampRate}%)`, value: formatIndianCurrency(results.stampDuty), dot: 'bg-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
            { label: `Registration (${REGISTRATION_FEE}%)`, value: formatIndianCurrency(results.registrationFee), dot: 'bg-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
          ].map((item) => (
            <div key={item.label} className={`flex items-center justify-between p-3 rounded-lg ${item.bg}`}>
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
                <span className="text-xs text-muted-foreground">{item.label}</span>
              </div>
              <span className="text-sm font-bold">{item.value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 border border-amber-200/50 dark:border-amber-800/30">
            <span className="text-xs font-medium">Total Cost</span>
            <span className="text-lg font-bold gradient-text">{formatIndianCurrency(results.totalCost)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ROI CALCULATOR ─────────────────────────────────────────────────────

function ROICalculator() {
  const [purchasePrice, setPurchasePrice] = useState('5000000');
  const [currentValue, setCurrentValue] = useState('7000000');
  const [rentalIncome, setRentalIncome] = useState('20000');
  const [holdingPeriod, setHoldingPeriod] = useState('5');
  const { trackToolUse } = useTracer();

  const results = useMemo(() => {
    const purchase = parseFloat(purchasePrice) || 0;
    const current = parseFloat(currentValue) || 0;
    const rent = parseFloat(rentalIncome) || 0;
    const years = parseFloat(holdingPeriod) || 1;
    const appreciation = current - purchase;
    const totalRental = rent * 12 * years;
    const totalReturn = appreciation + totalRental;
    const roi = purchase > 0 ? (totalReturn / purchase) * 100 : 0;
    const annualizedReturn = years > 0 ? (Math.pow(1 + roi / 100, 1 / years) - 1) * 100 : 0;
    const rentalYield = purchase > 0 ? (rent * 12 / purchase) * 100 : 0;
    return { appreciation, totalRental, totalReturn, roi, annualizedReturn, rentalYield, purchase, current };
  }, [purchasePrice, currentValue, rentalIncome, holdingPeriod]);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackToolUse('roi', { purchasePrice, currentValue, rentalIncome, holdingPeriod }, { roi: results.roi, annualizedReturn: results.annualizedReturn, rentalYield: results.rentalYield });
    }, 500);
    return () => clearTimeout(timer);
  }, [purchasePrice, currentValue, rentalIncome, holdingPeriod, results]);

  const barData = [
    { name: 'Rental Yield', value: parseFloat(results.rentalYield.toFixed(1)), fill: '#f59e0b' },
    { name: 'Appreciation %', value: parseFloat(((results.current - results.purchase) / Math.max(results.purchase, 1) * 100 / Math.max(parseFloat(holdingPeriod) || 1, 1)).toFixed(1)), fill: '#10b981' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          ROI Calculator
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Purchase Price</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className="pl-9" placeholder="Purchase price" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(purchasePrice) || 0)}</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Current Market Value</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={currentValue} onChange={(e) => setCurrentValue(e.target.value)} className="pl-9" placeholder="Current value" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(currentValue) || 0)}</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Monthly Rental Income</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={rentalIncome} onChange={(e) => setRentalIncome(e.target.value)} className="pl-9" placeholder="Monthly rent" />
            </div>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Holding Period (Years)</Label>
            <Input type="number" value={holdingPeriod} onChange={(e) => setHoldingPeriod(e.target.value)} placeholder="Years" min="1" max="30" />
          </div>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Wallet className="w-4 h-4 text-amber-500" />
          Return Analysis
        </div>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Total Return</p>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.totalReturn)}</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">ROI</p>
            <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{results.roi.toFixed(1)}%</p>
          </div>
          <div className="bg-teal-50 dark:bg-teal-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Annualized</p>
            <p className="text-lg font-bold text-teal-600 dark:text-teal-400">{results.annualizedReturn.toFixed(1)}%</p>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Rental Yield</p>
            <p className="text-lg font-bold text-orange-600 dark:text-orange-400">{results.rentalYield.toFixed(1)}%</p>
          </div>
        </div>
        <div className="w-full h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
              <Tooltip formatter={(value: number) => [`${value}%`, '']} contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={600}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /><span className="text-muted-foreground">Appreciation</span></div>
            <span className="font-medium">{formatIndianCurrency(Math.max(results.appreciation, 0))}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-amber-500" /><span className="text-muted-foreground">Total Rental</span></div>
            <span className="font-medium">{formatIndianCurrency(results.totalRental)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AFFORDABILITY CALCULATOR ───────────────────────────────────────────

function AffordabilityCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState('100000');
  const [existingEMI, setExistingEMI] = useState('15000');
  const [interestRate, setInterestRate] = useState('8.5');
  const [loanTenure, setLoanTenure] = useState('20');
  const { trackToolUse } = useTracer();

  const results = useMemo(() => {
    const income = parseFloat(monthlyIncome) || 0;
    const emi = parseFloat(existingEMI) || 0;
    const rate = parseFloat(interestRate) || 8.5;
    const tenure = parseFloat(loanTenure) || 20;
    const availableIncome = income * 0.5 - emi;
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;
    let maxLoan = 0;
    if (monthlyRate > 0 && availableIncome > 0) {
      maxLoan = availableIncome * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)));
    }
    const maxPropertyValue = maxLoan / 0.8;
    const downPayment = maxPropertyValue - maxLoan;
    const monthlyEMI = availableIncome;
    const emiRatio = income > 0 ? (emi / income) * 100 : 0;
    const newEmiRatio = income > 0 ? (availableIncome / income) * 100 : 0;
    const surplusRatio = Math.max(100 - emiRatio - newEmiRatio, 0);
    return { maxLoan, maxPropertyValue, downPayment, monthlyEMI, availableIncome, emiRatio, newEmiRatio, surplusRatio };
  }, [monthlyIncome, existingEMI, interestRate, loanTenure]);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackToolUse('affordability', { monthlyIncome, existingEMI, interestRate, loanTenure }, { maxLoan: results.maxLoan, maxPropertyValue: results.maxPropertyValue });
    }, 500);
    return () => clearTimeout(timer);
  }, [monthlyIncome, existingEMI, interestRate, loanTenure, results]);

  const gaugeData = [
    { name: 'Existing EMI', value: results.emiRatio, color: '#f43f5e' },
    { name: 'New EMI Capacity', value: results.newEmiRatio, color: '#10b981' },
    { name: 'Surplus', value: results.surplusRatio, color: '#e5e7eb' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Home className="w-4 h-4 text-amber-500" />
          Affordability Calculator
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Monthly Income</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} className="pl-9" placeholder="Monthly income" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(monthlyIncome) || 0)}/month</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Existing EMIs</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={existingEMI} onChange={(e) => setExistingEMI(e.target.value)} className="pl-9" placeholder="Existing EMIs" />
            </div>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Interest Rate (%)</Label>
            <div className="relative">
              <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} className="pl-9" placeholder="Interest rate" step="0.1" />
            </div>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Loan Tenure (Years)</Label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={loanTenure} onChange={(e) => setLoanTenure(e.target.value)} className="pl-9" placeholder="Tenure" min="1" max="30" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Wallet className="w-4 h-4 text-emerald-500" />
          Affordability Analysis
        </div>
        <div className="w-full h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={gaugeData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} startAngle={180} endAngle={0} paddingAngle={2} dataKey="value" animationDuration={600}>
                {gaugeData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value.toFixed(1)}%`, '']} contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-4 mb-4 flex-wrap">
          {gaugeData.map((item) => (
            <div key={item.name} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-[10px] text-muted-foreground">{item.name} ({item.value.toFixed(1)}%)</span>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[
            { label: 'Max Loan Amount', value: formatIndianCurrency(results.maxLoan), cls: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
            { label: 'Max Property Value (80% loan)', value: formatIndianCurrency(results.maxPropertyValue), cls: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
            { label: 'Down Payment (20%)', value: formatIndianCurrency(results.downPayment), cls: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-900/20' },
            { label: 'Monthly EMI', value: `${formatIndianCurrency(results.monthlyEMI)}/mo`, cls: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
          ].map((item) => (
            <div key={item.label} className={`flex items-center justify-between p-3 rounded-lg ${item.bg}`}>
              <span className="text-xs text-muted-foreground">{item.label}</span>
              <span className={`text-sm font-bold ${item.cls}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AREA CONVERTER ─────────────────────────────────────────────────────

const AREA_UNITS: Record<string, { label: string; toSqFt: number }> = Object.fromEntries(
  Object.entries(toolsContent.areaUnits).map(([key, val]) => [key, { label: (val as { label: string; toSqFt: number }).label, toSqFt: (val as { label: string; toSqFt: number }).toSqFt }])
);

function AreaConverter() {
  const [fromValue, setFromValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('bigha');
  const [toUnit, setToUnit] = useState('sqft');
  const { trackToolUse } = useTracer();

  const convertedValue = useMemo(() => {
    const val = parseFloat(fromValue) || 0;
    const sqFt = val * (AREA_UNITS[fromUnit]?.toSqFt || 1);
    return sqFt / (AREA_UNITS[toUnit]?.toSqFt || 1);
  }, [fromValue, fromUnit, toUnit]);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackToolUse('area-converter', { fromValue, fromUnit, toUnit }, { result: convertedValue });
    }, 500);
    return () => clearTimeout(timer);
  }, [fromValue, fromUnit, toUnit, convertedValue]);

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setFromValue(convertedValue.toFixed(4).replace(/\.?0+$/, ''));
  };

  return (
    <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
        <Ruler className="w-4 h-4 text-amber-500" />
        Area Unit Converter &mdash; Indian Real Estate Units
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 sm:gap-4 items-end">
        <div className="space-y-3">
          <Label className="text-xs font-medium text-muted-foreground">From</Label>
          <Select value={fromUnit} onValueChange={setFromUnit}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(AREA_UNITS).map(([key, { label }]) => (
                <SelectItem key={key} value={key}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input type="number" value={fromValue} onChange={(e) => setFromValue(e.target.value)} placeholder="Enter value" className="text-lg font-semibold" />
        </div>
        <div className="flex justify-center pb-1">
          <Button variant="outline" size="icon" onClick={swapUnits} className="rounded-full h-10 w-10 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/20">
            <ArrowRightLeft className="w-4 h-4 text-amber-500" />
          </Button>
        </div>
        <div className="space-y-3">
          <Label className="text-xs font-medium text-muted-foreground">To</Label>
          <Select value={toUnit} onValueChange={setToUnit}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(AREA_UNITS).map(([key, { label }]) => (
                <SelectItem key={key} value={key}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 border border-emerald-200/50 dark:border-emerald-800/30">
            <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{convertedValue.toLocaleString('en-IN', { maximumFractionDigits: 4 })}</p>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400">{AREA_UNITS[toUnit]?.label}</p>
          </div>
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-border/50">
        <p className="text-xs font-medium text-muted-foreground mb-3">Quick Reference (1 {AREA_UNITS[fromUnit]?.label})</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
          {Object.entries(AREA_UNITS).filter(([key]) => key !== fromUnit).map(([key, { label, toSqFt }]) => {
            const val = (AREA_UNITS[fromUnit]?.toSqFt || 1) / toSqFt;
            return (
              <div key={key} className="bg-muted/30 rounded-lg p-2.5 text-center cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setToUnit(key)}>
                <p className="text-[10px] text-muted-foreground">{label}</p>
                <p className="text-xs font-bold">{val.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 border border-amber-200/50 dark:border-amber-800/30">
        <p className="text-[10px] text-amber-700 dark:text-amber-300 font-medium mb-1.5">Common NCR Area Conversions</p>
        <div className="grid grid-cols-2 gap-1.5 text-[10px] text-amber-600 dark:text-amber-400">
          {toolsContent.commonNcrConversions.map((conv, i) => (
            <div key={i}>{conv}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROPERTY TAX CALCULATOR ────────────────────────────────────────────

const PROPERTY_TAX_RATES: Record<string, Record<string, number>> = (toolsContent as Record<string, unknown>).propertyTaxRates as Record<string, Record<string, number>>;

function PropertyTaxCalculator() {
  const [propertyValue, setPropertyValue] = useState('5000000');
  const [city, setCity] = useState('Noida');
  const [propertyType, setPropertyType] = useState('Residential');
  const { trackToolUse } = useTracer();

  const results = useMemo(() => {
    const value = parseFloat(propertyValue) || 0;
    const rate = PROPERTY_TAX_RATES[city]?.[propertyType] || 12.5;
    const annualTax = (value * rate) / 100;
    const monthlyTax = annualTax / 12;
    return { annualTax, monthlyTax, rate, value };
  }, [propertyValue, city, propertyType]);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackToolUse('property-tax', { propertyValue, city, propertyType }, { annualTax: results.annualTax, monthlyTax: results.monthlyTax });
    }, 500);
    return () => clearTimeout(timer);
  }, [propertyValue, city, propertyType, results]);

  const comparisonData = useMemo(() => {
    return Object.entries(PROPERTY_TAX_RATES).map(([cityName, types]) => ({
      city: cityName,
      residential: parseFloat(((results.value * (types.Residential || 0)) / 100).toFixed(0)),
      commercial: parseFloat(((results.value * (types.Commercial || 0)) / 100).toFixed(0)),
    }));
  }, [results.value]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Receipt className="w-4 h-4 text-amber-500" />
          Property Tax Calculator
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Property Value</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} className="pl-9" placeholder="Enter property value" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(propertyValue) || 0)}</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">City</Label>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.keys(PROPERTY_TAX_RATES).map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Property Type</Label>
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Residential">Residential</SelectItem>
                <SelectItem value="Commercial">Commercial</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 border border-amber-200/50 dark:border-amber-800/30">
            <p className="text-[10px] text-amber-700 dark:text-amber-300 font-medium mb-1">Tax Rate ({city} — {propertyType})</p>
            <p className="text-sm font-bold text-amber-600 dark:text-amber-400">{results.rate}% of property value</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] text-amber-600 dark:text-amber-400">
              <div>Residential: {PROPERTY_TAX_RATES[city]?.Residential}%</div>
              <div>Commercial: {PROPERTY_TAX_RATES[city]?.Commercial}%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <PieChartIcon className="w-4 h-4 text-emerald-500" />
          Tax Breakdown
        </div>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Annual Tax</p>
            <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{formatIndianCurrency(results.annualTax)}</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Monthly Tax</p>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.monthlyTax)}</p>
          </div>
        </div>
        <div className="w-full h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="city" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => formatIndianCurrency(v)} />
              <Tooltip formatter={(value: number) => [formatFullIndian(value), '']} contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: '10px' }} />
              <Bar dataKey="residential" name="Residential" fill="#10b981" radius={[4, 4, 0, 0]} animationDuration={600} />
              <Bar dataKey="commercial" name="Commercial" fill="#f59e0b" radius={[4, 4, 0, 0]} animationDuration={600} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 border border-amber-200/50 dark:border-amber-800/30">
          <span className="text-xs font-medium">Effective Tax Rate</span>
          <span className="text-lg font-bold gradient-text">{results.rate}%</span>
        </div>
      </div>
    </div>
  );
}

// ─── HOME LOAN ELIGIBILITY CALCULATOR ───────────────────────────────────

function HomeLoanEligibilityCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState('80000');
  const [existingEMI, setExistingEMI] = useState('10000');
  const [coApplicantIncome, setCoApplicantIncome] = useState('40000');
  const [interestRate, setInterestRate] = useState('8.5');
  const [tenure, setTenure] = useState('20');
  const { trackToolUse } = useTracer();

  const results = useMemo(() => {
    const income = parseFloat(monthlyIncome) || 0;
    const existingEmi = parseFloat(existingEMI) || 0;
    const coIncome = parseFloat(coApplicantIncome) || 0;
    const rate = parseFloat(interestRate) || 8.5;
    const tenureYears = parseFloat(tenure) || 20;
    const totalIncome = income + coIncome;
    const foir = 0.50;
    const maxEMI = totalIncome * foir - existingEmi;
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenureYears * 12;
    let eligibleLoan = 0;
    if (monthlyRate > 0 && maxEMI > 0) {
      eligibleLoan = maxEMI * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)));
    }
    const downPayment = eligibleLoan * 0.25;
    const maxPropertyValue = eligibleLoan + downPayment;
    const calculatedEMI = maxEMI;
    return { totalIncome, maxEMI, eligibleLoan, downPayment, maxPropertyValue, calculatedEMI, foir: foir * 100 };
  }, [monthlyIncome, existingEMI, coApplicantIncome, interestRate, tenure]);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackToolUse('loan-eligibility', { monthlyIncome, existingEMI, coApplicantIncome, interestRate, tenure }, { eligibleLoan: results.eligibleLoan, maxPropertyValue: results.maxPropertyValue });
    }, 500);
    return () => clearTimeout(timer);
  }, [monthlyIncome, existingEMI, coApplicantIncome, interestRate, tenure, results]);

  const breakdownData = [
    { name: 'Existing EMI', value: parseFloat(existingEMI) || 0, color: '#f43f5e' },
    { name: 'Available for New EMI', value: Math.max(results.maxEMI, 0), color: '#10b981' },
    { name: 'Surplus', value: Math.max(results.totalIncome - (parseFloat(existingEMI) || 0) - Math.max(results.maxEMI, 0), 0), color: '#e5e7eb' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <PiggyBank className="w-4 h-4 text-amber-500" />
          Home Loan Eligibility
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Monthly Income</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} className="pl-9" placeholder="Your monthly income" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(monthlyIncome) || 0)}/month</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Co-Applicant Income</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={coApplicantIncome} onChange={(e) => setCoApplicantIncome(e.target.value)} className="pl-9" placeholder="Co-applicant income" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(coApplicantIncome) || 0)}/month</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Existing EMIs</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={existingEMI} onChange={(e) => setExistingEMI(e.target.value)} className="pl-9" placeholder="Total existing EMIs" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Interest Rate (%)</Label>
              <div className="relative">
                <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input type="number" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} className="pl-9" placeholder="Rate" step="0.1" />
              </div>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Tenure (Years)</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input type="number" value={tenure} onChange={(e) => setTenure(e.target.value)} className="pl-9" placeholder="Years" min="1" max="30" />
              </div>
            </div>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 border border-emerald-200/50 dark:border-emerald-800/30">
            <p className="text-[10px] text-emerald-700 dark:text-emerald-300 font-medium mb-1">FOIR (Fixed Obligation to Income Ratio)</p>
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{results.foir}% of total income</p>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">Combined: {formatIndianCurrency(results.totalIncome)}/month</p>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Wallet className="w-4 h-4 text-emerald-500" />
          Eligibility Results
        </div>
        <div className="w-full h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={breakdownData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={2} dataKey="value" animationDuration={600}>
                {breakdownData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [formatFullIndian(value), '']} contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-4 mb-4 flex-wrap">
          {breakdownData.map((item) => (
            <div key={item.name} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-[10px] text-muted-foreground">{item.name}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[
            { label: 'Max Eligible Loan', value: formatIndianCurrency(results.eligibleLoan), cls: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
            { label: 'Max Property Value', value: formatIndianCurrency(results.maxPropertyValue), cls: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
            { label: 'Required Down Payment (~20%)', value: formatIndianCurrency(results.downPayment), cls: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-900/20' },
            { label: 'EMI for Eligible Loan', value: `${formatIndianCurrency(results.calculatedEMI)}/mo`, cls: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
          ].map((item) => (
            <div key={item.label} className={`flex items-center justify-between p-3 rounded-lg ${item.bg}`}>
              <span className="text-xs text-muted-foreground">{item.label}</span>
              <span className={`text-sm font-bold ${item.cls}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── RENTAL YIELD CALCULATOR ────────────────────────────────────────────

function RentalYieldCalculator() {
  const [purchasePrice, setPurchasePrice] = useState('5000000');
  const [monthlyRent, setMonthlyRent] = useState('20000');
  const [annualMaintenance, setAnnualMaintenance] = useState('24000');
  const [appreciation, setAppreciation] = useState('5');
  const { trackToolUse } = useTracer();

  const results = useMemo(() => {
    const price = parseFloat(purchasePrice) || 0;
    const rent = parseFloat(monthlyRent) || 0;
    const maintenance = parseFloat(annualMaintenance) || 0;
    const apprec = parseFloat(appreciation) || 0;
    const annualRent = rent * 12;
    const netAnnualIncome = annualRent - maintenance;
    const grossYield = price > 0 ? (annualRent / price) * 100 : 0;
    const netYield = price > 0 ? (netAnnualIncome / price) * 100 : 0;
    const totalROI = netYield + apprec;
    return { annualRent, netAnnualIncome, grossYield, netYield, totalROI, apprec };
  }, [purchasePrice, monthlyRent, annualMaintenance, appreciation]);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackToolUse('rental-yield', { purchasePrice, monthlyRent, annualMaintenance, appreciation }, { grossYield: results.grossYield, netYield: results.netYield, totalROI: results.totalROI });
    }, 500);
    return () => clearTimeout(timer);
  }, [purchasePrice, monthlyRent, annualMaintenance, appreciation, results]);

  const yieldData = [
    { name: 'Gross Yield', value: parseFloat(results.grossYield.toFixed(2)), fill: '#f59e0b' },
    { name: 'Net Yield', value: parseFloat(results.netYield.toFixed(2)), fill: '#10b981' },
    { name: 'Appreciation', value: parseFloat(results.apprec.toFixed(2)), fill: '#06b6d4' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Building2 className="w-4 h-4 text-amber-500" />
          Rental Yield Calculator
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Property Purchase Price</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className="pl-9" placeholder="Purchase price" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(purchasePrice) || 0)}</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Monthly Rent</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className="pl-9" placeholder="Monthly rent" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(monthlyRent) || 0)}/month</p>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Annual Maintenance</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={annualMaintenance} onChange={(e) => setAnnualMaintenance(e.target.value)} className="pl-9" placeholder="Annual maintenance cost" />
            </div>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Expected Annual Appreciation (%)</Label>
            <div className="relative">
              <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="number" value={appreciation} onChange={(e) => setAppreciation(e.target.value)} className="pl-9" placeholder="Appreciation %" step="0.5" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          Yield Analysis
        </div>
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Gross Yield</p>
            <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{results.grossYield.toFixed(2)}%</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Net Yield</p>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{results.netYield.toFixed(2)}%</p>
          </div>
          <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-lg p-3 text-center">
            <p className="text-[10px] text-muted-foreground">Total ROI</p>
            <p className="text-lg font-bold text-cyan-600 dark:text-cyan-400">{results.totalROI.toFixed(2)}%</p>
          </div>
        </div>
        <div className="w-full h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yieldData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
              <Tooltip formatter={(value: number) => [`${value}%`, '']} contentStyle={TOOLTIP_STYLE} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={600}>
                {yieldData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
            <span className="text-xs text-muted-foreground">Net Annual Income</span>
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.netAnnualIncome)}</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 border border-amber-200/50 dark:border-amber-800/30">
            <span className="text-xs font-medium">Net Yield + Appreciation</span>
            <span className="text-lg font-bold gradient-text">{results.totalROI.toFixed(2)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── EMI CALCULATOR SHORTCUT TAB ────────────────────────────────────────

function EMIShortcut() {
  const scrollToEMI = () => {
    const element = document.querySelector('#emi-calculator');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-card border border-border/50 rounded-xl p-6 sm:p-10 text-center">
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/40 dark:to-amber-800/40 flex items-center justify-center mx-auto mb-5">
        <Calculator className="w-7 h-7 text-amber-600 dark:text-amber-400" />
      </div>
      <h3 className="text-xl font-bold mb-2">EMI Calculator</h3>
      <p className="text-sm text-muted-foreground mb-5 max-w-md mx-auto">
        Calculate your monthly EMI, total interest, and view the complete amortization schedule.
      </p>
      <Button onClick={scrollToEMI} className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/20 rounded-full px-8 h-11">
        <Calculator className="w-4 h-4 mr-2" />
        Open EMI Calculator
      </Button>
      <div className="mt-5 grid grid-cols-3 gap-4 max-w-xs mx-auto">
        <div className="text-center">
          <p className="text-sm font-bold gradient-text">₹5L</p>
          <p className="text-[10px] text-muted-foreground">Min Loan</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold gradient-text">5–15%</p>
          <p className="text-[10px] text-muted-foreground">Interest Rate</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold gradient-text">30 Yrs</p>
          <p className="text-[10px] text-muted-foreground">Max Tenure</p>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────

export default function RealEstateToolsSection() {
  const [activeTab, setActiveTab] = useState('stamp-duty');
  const { trackTabChange, trackToolUse } = useTracer();

  useEffect(() => {
    const handleSelectTool = (e: Event) => {
      const tab = (e as CustomEvent).detail;
      if (tab) {
        setActiveTab(tab);
        trackTabChange('tools', tab);
      }
    };
    window.addEventListener('selectToolTab', handleSelectTool);
    return () => window.removeEventListener('selectToolTab', handleSelectTool);
  }, [trackTabChange]);

  return (
    <section id="real-estate-tools" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 reveal">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-sm font-medium mb-4 border border-amber-200/50 dark:border-amber-800/30">
            <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="text-amber-700 dark:text-amber-300">Smart Tools</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {toolsContent.sectionTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gradient-text">{toolsContent.sectionTitle.split(' ').slice(-1)}</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            {toolsContent.sectionSubtitle}
          </p>
        </div>

        {/* Tabs */}
        <div className="reveal">
          <Tabs value={activeTab} onValueChange={(val) => { setActiveTab(val); trackTabChange('tools', val); }} className="w-full">
            <TabsList className="w-full sm:w-auto mb-6 flex-wrap h-auto gap-1 p-1">
              <TabsTrigger value="stamp-duty" className="text-xs sm:text-sm gap-1.5">
                <Landmark className="w-3.5 h-3.5" /> Stamp Duty
              </TabsTrigger>
              <TabsTrigger value="roi" className="text-xs sm:text-sm gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> ROI
              </TabsTrigger>
              <TabsTrigger value="affordability" className="text-xs sm:text-sm gap-1.5">
                <Wallet className="w-3.5 h-3.5" /> Affordability
              </TabsTrigger>
              <TabsTrigger value="area" className="text-xs sm:text-sm gap-1.5">
                <Ruler className="w-3.5 h-3.5" /> Area
              </TabsTrigger>
              <TabsTrigger value="property-tax" className="text-xs sm:text-sm gap-1.5">
                <Receipt className="w-3.5 h-3.5" /> Property Tax
              </TabsTrigger>
              <TabsTrigger value="loan-eligibility" className="text-xs sm:text-sm gap-1.5">
                <PiggyBank className="w-3.5 h-3.5" /> Loan Eligibility
              </TabsTrigger>
              <TabsTrigger value="rental-yield" className="text-xs sm:text-sm gap-1.5">
                <Building2 className="w-3.5 h-3.5" /> Rental Yield
              </TabsTrigger>
              <TabsTrigger value="emi-shortcut" className="text-xs sm:text-sm gap-1.5">
                <Calculator className="w-3.5 h-3.5" /> EMI Calc
              </TabsTrigger>
            </TabsList>

            <TabsContent value="stamp-duty"><StampDutyCalculator /></TabsContent>
            <TabsContent value="roi"><ROICalculator /></TabsContent>
            <TabsContent value="affordability"><AffordabilityCalculator /></TabsContent>
            <TabsContent value="area"><AreaConverter /></TabsContent>
            <TabsContent value="property-tax"><PropertyTaxCalculator /></TabsContent>
            <TabsContent value="loan-eligibility"><HomeLoanEligibilityCalculator /></TabsContent>
            <TabsContent value="rental-yield"><RentalYieldCalculator /></TabsContent>
            <TabsContent value="emi-shortcut"><EMIShortcut /></TabsContent>
          </Tabs>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs text-muted-foreground reveal">
          These calculators provide estimates based on current rates. Actual values may vary. Contact us for personalized guidance.
        </p>
      </div>
    </section>
  );
}
