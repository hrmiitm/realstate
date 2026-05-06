'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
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
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)} L`;
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

function formatFullIndian(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

// ─── STAMP DUTY CALCULATOR ──────────────────────────────────────────────

const STAMP_DUTY_RATES: Record<string, Record<string, number>> = toolsContent.stampDutyRates as unknown as Record<string, Record<string, number>>;

const REGISTRATION_FEE = toolsContent.registrationFee;

function StampDutyCalculator() {
  const [propertyValue, setPropertyValue] = useState<string>('5000000');
  const [state, setState] = useState('Uttar Pradesh');
  const [category, setCategory] = useState('Male');

  const results = useMemo(() => {
    const value = parseFloat(propertyValue) || 0;
    const stampRate = STAMP_DUTY_RATES[state]?.[category] || 7;
    const stampDuty = (value * stampRate) / 100;
    const registrationFee = (value * REGISTRATION_FEE) / 100;
    const totalCost = value + stampDuty + registrationFee;

    return { stampDuty, registrationFee, totalCost, stampRate, propertyValue: value };
  }, [propertyValue, state, category]);

  const chartData = [
    { name: 'Property Value', value: results.propertyValue, color: '#10b981' },
    { name: 'Stamp Duty', value: results.stampDuty, color: '#f59e0b' },
    { name: 'Registration', value: results.registrationFee, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <Landmark className="w-4 h-4 text-amber-500" />
            Stamp Duty & Registration Calculator
          </div>

          <div className="space-y-5">
            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Property Value</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(e.target.value)}
                  className="pl-9"
                  placeholder="Enter property value"
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">
                {formatIndianCurrency(parseFloat(propertyValue) || 0)}
              </p>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">State</Label>
              <Select value={state} onValueChange={setState}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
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
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Joint">Joint (Male + Female)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-200/50 dark:border-amber-800/30">
              <p className="text-[10px] text-amber-700 dark:text-amber-300 font-medium mb-1">Current Rates ({state})</p>
              <div className="grid grid-cols-3 gap-2 text-[10px] text-amber-600 dark:text-amber-400">
                <div>Male: {STAMP_DUTY_RATES[state]?.Male}%</div>
                <div>Female: {STAMP_DUTY_RATES[state]?.Female}%</div>
                <div>Joint: {STAMP_DUTY_RATES[state]?.Joint}%</div>
              </div>
              <p className="text-[10px] text-amber-600 dark:text-amber-400 mt-1">Registration: {REGISTRATION_FEE}% (All categories)</p>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <PieChartIcon className="w-4 h-4 text-emerald-500" />
            Cost Breakdown
          </div>

          <div className="w-full h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  animationDuration={800}
                  animationEasing="ease-out"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [formatFullIndian(value), '']}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border)/0.5)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3 mt-4">
            <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs text-muted-foreground">Property Value</span>
              </div>
              <span className="text-sm font-bold text-foreground">{formatIndianCurrency(results.propertyValue)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-xs text-muted-foreground">Stamp Duty ({results.stampRate}%)</span>
              </div>
              <span className="text-sm font-bold text-foreground">{formatIndianCurrency(results.stampDuty)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-rose-50 dark:bg-rose-900/20 rounded-xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="text-xs text-muted-foreground">Registration ({REGISTRATION_FEE}%)</span>
              </div>
              <span className="text-sm font-bold text-foreground">{formatIndianCurrency(results.registrationFee)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 rounded-xl border border-amber-200/50 dark:border-amber-800/30">
              <span className="text-xs font-medium text-foreground">Total Cost</span>
              <span className="text-lg font-bold gradient-text">{formatIndianCurrency(results.totalCost)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ROI CALCULATOR ─────────────────────────────────────────────────────

function ROICalculator() {
  const [purchasePrice, setPurchasePrice] = useState<string>('5000000');
  const [currentValue, setCurrentValue] = useState<string>('7000000');
  const [rentalIncome, setRentalIncome] = useState<string>('20000');
  const [holdingPeriod, setHoldingPeriod] = useState<string>('5');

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

  const barData = [
    { name: 'Rental Yield', value: parseFloat(results.rentalYield.toFixed(1)), fill: '#f59e0b' },
    { name: 'Appreciation %', value: parseFloat(((results.current - results.purchase) / Math.max(results.purchase, 1) * 100 / Math.max(parseFloat(holdingPeriod) || 1, 1)).toFixed(1)), fill: '#10b981' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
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

        {/* Results Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <Wallet className="w-4 h-4 text-amber-500" />
            Return Analysis
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Total Return</p>
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.totalReturn)}</p>
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">ROI</p>
              <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{results.roi.toFixed(1)}%</p>
            </div>
            <div className="bg-teal-50 dark:bg-teal-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Annualized Return</p>
              <p className="text-lg font-bold text-teal-600 dark:text-teal-400">{results.annualizedReturn.toFixed(1)}%</p>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Rental Yield</p>
              <p className="text-lg font-bold text-orange-600 dark:text-orange-400">{results.rentalYield.toFixed(1)}%</p>
            </div>
          </div>

          <div className="w-full h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
                <Tooltip formatter={(value: number) => [`${value}%`, '']} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border)/0.5)', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={800}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-muted-foreground">Appreciation</span>
              </div>
              <span className="font-medium text-foreground">{formatIndianCurrency(Math.max(results.appreciation, 0))}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-muted-foreground">Total Rental Income</span>
              </div>
              <span className="font-medium text-foreground">{formatIndianCurrency(results.totalRental)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AFFORDABILITY CALCULATOR ───────────────────────────────────────────

function AffordabilityCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState<string>('100000');
  const [existingEMI, setExistingEMI] = useState<string>('15000');
  const [interestRate, setInterestRate] = useState<string>('8.5');
  const [loanTenure, setLoanTenure] = useState<string>('20');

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

  const gaugeData = [
    { name: 'Existing EMI', value: results.emiRatio, color: '#f43f5e' },
    { name: 'New EMI Capacity', value: results.newEmiRatio, color: '#10b981' },
    { name: 'Surplus', value: results.surplusRatio, color: '#e5e7eb' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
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

        {/* Results Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <Wallet className="w-4 h-4 text-emerald-500" />
            Affordability Analysis
          </div>

          <div className="w-full h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gaugeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  startAngle={180}
                  endAngle={0}
                  paddingAngle={2}
                  dataKey="value"
                  animationDuration={800}
                >
                  {gaugeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value.toFixed(1)}%`, '']}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border)/0.5)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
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

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Max Loan Amount</span>
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.maxLoan)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Max Property Value (80% loan)</span>
              <span className="text-lg font-bold text-amber-600 dark:text-amber-400">{formatIndianCurrency(results.maxPropertyValue)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Down Payment (20%)</span>
              <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{formatIndianCurrency(results.downPayment)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Monthly EMI</span>
              <span className="text-sm font-bold text-orange-600 dark:text-orange-400">{formatIndianCurrency(results.monthlyEMI)}/mo</span>
            </div>
          </div>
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
  const [fromValue, setFromValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState('bigha');
  const [toUnit, setToUnit] = useState('sqft');

  const convertedValue = useMemo(() => {
    const val = parseFloat(fromValue) || 0;
    const sqFt = val * (AREA_UNITS[fromUnit]?.toSqFt || 1);
    return sqFt / (AREA_UNITS[toUnit]?.toSqFt || 1);
  }, [fromValue, fromUnit, toUnit]);

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setFromValue(convertedValue.toFixed(4).replace(/\.?0+$/, ''));
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border/50 rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
          <Ruler className="w-4 h-4 text-amber-500" />
          Area Unit Converter — Indian Real Estate Units
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 sm:gap-4 items-end">
          {/* From */}
          <div className="space-y-3">
            <Label className="text-xs font-medium text-muted-foreground">From</Label>
            <Select value={fromUnit} onValueChange={setFromUnit}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(AREA_UNITS).map(([key, { label }]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="number"
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
              placeholder="Enter value"
              className="text-lg font-semibold"
            />
          </div>

          {/* Swap Button */}
          <div className="flex justify-center pb-1">
            <Button
              variant="outline"
              size="icon"
              onClick={swapUnits}
              className="rounded-full h-10 w-10 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/20"
            >
              <ArrowRightLeft className="w-4 h-4 text-amber-500" />
            </Button>
          </div>

          {/* To */}
          <div className="space-y-3">
            <Label className="text-xs font-medium text-muted-foreground">To</Label>
            <Select value={toUnit} onValueChange={setToUnit}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(AREA_UNITS).map(([key, { label }]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 border border-emerald-200/50 dark:border-emerald-800/30">
              <p className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                {convertedValue.toLocaleString('en-IN', { maximumFractionDigits: 4 })}
              </p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400">{AREA_UNITS[toUnit]?.label}</p>
            </div>
          </div>
        </div>

        {/* Quick Reference Table */}
        <div className="mt-6 pt-4 border-t border-border/50">
          <p className="text-xs font-medium text-muted-foreground mb-3">Quick Reference (1 {AREA_UNITS[fromUnit]?.label})</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
            {Object.entries(AREA_UNITS)
              .filter(([key]) => key !== fromUnit)
              .map(([key, { label, toSqFt }]) => {
                const val = (AREA_UNITS[fromUnit]?.toSqFt || 1) / toSqFt;
                return (
                  <div key={key} className="bg-muted/30 rounded-lg p-2.5 text-center cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setToUnit(key)}>
                    <p className="text-[10px] text-muted-foreground">{label}</p>
                    <p className="text-xs font-bold text-foreground">{val.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Common Conversions Info */}
        <div className="mt-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-200/50 dark:border-amber-800/30">
          <p className="text-[10px] text-amber-700 dark:text-amber-300 font-medium mb-1.5">Common NCR Area Conversions</p>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] text-amber-600 dark:text-amber-400">
            {toolsContent.commonNcrConversions.map((conv, i) => (
              <div key={i}>{conv}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROPERTY TAX CALCULATOR ────────────────────────────────────────────

const PROPERTY_TAX_RATES: Record<string, Record<string, number>> = (toolsContent as any).propertyTaxRates || {
  'Noida': { 'Residential': 12.5, 'Commercial': 20 },
  'Gurgaon': { 'Residential': 7.5, 'Commercial': 15 },
  'Faridabad': { 'Residential': 7.5, 'Commercial': 15 },
  'Delhi': { 'Residential': 12, 'Commercial': 15 },
};

function PropertyTaxCalculator() {
  const [propertyValue, setPropertyValue] = useState<string>('5000000');
  const [city, setCity] = useState('Noida');
  const [propertyType, setPropertyType] = useState('Residential');

  const results = useMemo(() => {
    const value = parseFloat(propertyValue) || 0;
    const rate = PROPERTY_TAX_RATES[city]?.[propertyType] || 12.5;
    const annualTax = (value * rate) / 100;
    const monthlyTax = annualTax / 12;

    return { annualTax, monthlyTax, rate, value };
  }, [propertyValue, city, propertyType]);

  // Comparison chart data across cities
  const comparisonData = useMemo(() => {
    return Object.entries(PROPERTY_TAX_RATES).map(([cityName, types]) => ({
      city: cityName,
      residential: parseFloat(((results.value * (types.Residential || 0)) / 100).toFixed(0)),
      commercial: parseFloat(((results.value * (types.Commercial || 0)) / 100).toFixed(0)),
    }));
  }, [results.value]);

  const chartData = [
    { name: 'Property Value', value: results.value - results.annualTax, color: '#10b981' },
    { name: 'Annual Tax', value: results.annualTax, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <Receipt className="w-4 h-4 text-amber-500" />
            Property Tax Calculator
          </div>

          <div className="space-y-5">
            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Property Value</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(e.target.value)}
                  className="pl-9"
                  placeholder="Enter property value"
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">
                {formatIndianCurrency(parseFloat(propertyValue) || 0)}
              </p>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">City</Label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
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
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Residential">Residential</SelectItem>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-200/50 dark:border-amber-800/30">
              <p className="text-[10px] text-amber-700 dark:text-amber-300 font-medium mb-1">Tax Rate ({city} - {propertyType})</p>
              <p className="text-sm font-bold text-amber-600 dark:text-amber-400">{results.rate}% of property value</p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] text-amber-600 dark:text-amber-400">
                <div>Residential: {PROPERTY_TAX_RATES[city]?.Residential}%</div>
                <div>Commercial: {PROPERTY_TAX_RATES[city]?.Commercial}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <PieChartIcon className="w-4 h-4 text-emerald-500" />
            Tax Breakdown
          </div>

          {/* Annual & Monthly Summary */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Annual Tax</p>
              <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{formatIndianCurrency(results.annualTax)}</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Monthly Tax</p>
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.monthlyTax)}</p>
            </div>
          </div>

          {/* Comparison Chart */}
          <div className="w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="city" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => formatIndianCurrency(v)} />
                <Tooltip formatter={(value: number) => [formatFullIndian(value), '']} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border)/0.5)', borderRadius: '12px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="residential" name="Residential" fill="#10b981" radius={[4, 4, 0, 0]} animationDuration={800} />
                <Bar dataKey="commercial" name="Commercial" fill="#f59e0b" radius={[4, 4, 0, 0]} animationDuration={800} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 rounded-xl border border-amber-200/50 dark:border-amber-800/30">
              <span className="text-xs font-medium text-foreground">Effective Tax Rate</span>
              <span className="text-lg font-bold gradient-text">{results.rate}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HOME LOAN ELIGIBILITY CALCULATOR ───────────────────────────────────

function HomeLoanEligibilityCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState<string>('80000');
  const [existingEMI, setExistingEMI] = useState<string>('10000');
  const [coApplicantIncome, setCoApplicantIncome] = useState<string>('40000');
  const [interestRate, setInterestRate] = useState<string>('8.5');
  const [tenure, setTenure] = useState<string>('20');

  const results = useMemo(() => {
    const income = parseFloat(monthlyIncome) || 0;
    const existingEmi = parseFloat(existingEMI) || 0;
    const coIncome = parseFloat(coApplicantIncome) || 0;
    const rate = parseFloat(interestRate) || 8.5;
    const tenureYears = parseFloat(tenure) || 20;

    const totalIncome = income + coIncome;
    const foir = 0.50; // 50% Fixed Obligation to Income Ratio
    const maxEMI = totalIncome * foir - existingEmi;
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let eligibleLoan = 0;
    if (monthlyRate > 0 && maxEMI > 0) {
      eligibleLoan = maxEMI * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)));
    }

    const downPayment = eligibleLoan * 0.25; // 20% down payment
    const maxPropertyValue = eligibleLoan + downPayment;
    const calculatedEMI = maxEMI;

    return { totalIncome, maxEMI, eligibleLoan, downPayment, maxPropertyValue, calculatedEMI, foir: foir * 100 };
  }, [monthlyIncome, existingEMI, coApplicantIncome, interestRate, tenure]);

  const breakdownData = [
    { name: 'Existing EMI', value: parseFloat(existingEMI) || 0, color: '#f43f5e' },
    { name: 'Available for New EMI', value: Math.max(results.maxEMI, 0), color: '#10b981' },
    { name: 'Surplus', value: Math.max(results.totalIncome - (parseFloat(existingEMI) || 0) - Math.max(results.maxEMI, 0), 0), color: '#e5e7eb' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <PiggyBank className="w-4 h-4 text-amber-500" />
            Home Loan Eligibility Calculator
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

            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 border border-emerald-200/50 dark:border-emerald-800/30">
              <p className="text-[10px] text-emerald-700 dark:text-emerald-300 font-medium mb-1">FOIR (Fixed Obligation to Income Ratio)</p>
              <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{results.foir}% of total income</p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">Total combined income: {formatIndianCurrency(results.totalIncome)}/month</p>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <Wallet className="w-4 h-4 text-emerald-500" />
            Eligibility Results
          </div>

          {/* Income Breakdown Pie */}
          <div className="w-full h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={breakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  animationDuration={800}
                >
                  {breakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [formatFullIndian(value), '']}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border)/0.5)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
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

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Max Eligible Loan</span>
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.eligibleLoan)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Max Property Value</span>
              <span className="text-lg font-bold text-amber-600 dark:text-amber-400">{formatIndianCurrency(results.maxPropertyValue)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Required Down Payment (~20%)</span>
              <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{formatIndianCurrency(results.downPayment)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">EMI for Eligible Loan</span>
              <span className="text-sm font-bold text-orange-600 dark:text-orange-400">{formatIndianCurrency(results.calculatedEMI)}/mo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── RENTAL YIELD CALCULATOR ────────────────────────────────────────────

function RentalYieldCalculator() {
  const [purchasePrice, setPurchasePrice] = useState<string>('5000000');
  const [monthlyRent, setMonthlyRent] = useState<string>('20000');
  const [annualMaintenance, setAnnualMaintenance] = useState<string>('24000');
  const [appreciation, setAppreciation] = useState<string>('5');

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

  const yieldData = [
    { name: 'Gross Yield', value: parseFloat(results.grossYield.toFixed(2)), fill: '#f59e0b' },
    { name: 'Net Yield', value: parseFloat(results.netYield.toFixed(2)), fill: '#10b981' },
    { name: 'Appreciation', value: parseFloat(results.apprec.toFixed(2)), fill: '#06b6d4' },
  ];

  const incomeData = [
    { name: 'Annual Rent', value: results.annualRent, color: '#10b981' },
    { name: 'Maintenance', value: parseFloat(annualMaintenance) || 0, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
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

        {/* Results Panel */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            Yield Analysis
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Gross Yield</p>
              <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{results.grossYield.toFixed(2)}%</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Net Yield</p>
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{results.netYield.toFixed(2)}%</p>
            </div>
            <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Total ROI</p>
              <p className="text-lg font-bold text-cyan-600 dark:text-cyan-400">{results.totalROI.toFixed(2)}%</p>
            </div>
          </div>

          {/* Yield Comparison Bar Chart */}
          <div className="w-full h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yieldData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
                <Tooltip formatter={(value: number) => [`${value}%`, '']} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border)/0.5)', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={800}>
                  {yieldData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Net Annual Income</span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{formatIndianCurrency(results.netAnnualIncome)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 rounded-xl border border-amber-200/50 dark:border-amber-800/30">
              <span className="text-xs font-medium text-foreground">Net Yield + Appreciation</span>
              <span className="text-lg font-bold gradient-text">{results.totalROI.toFixed(2)}%</span>
            </div>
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
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border/50 rounded-2xl p-6 sm:p-10 shadow-sm text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/40 dark:to-amber-800/40 flex items-center justify-center mx-auto mb-6">
          <Calculator className="w-8 h-8 text-amber-600 dark:text-amber-400" />
        </div>
        <h3 className="text-xl font-bold mb-2">EMI Calculator</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
          Calculate your monthly EMI, total interest payable, and view the complete amortization schedule with our detailed EMI calculator.
        </p>
        <Button
          onClick={scrollToEMI}
          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 rounded-full px-8 h-11"
        >
          <Calculator className="w-4 h-4 mr-2" />
          Open EMI Calculator
        </Button>
        <div className="mt-6 grid grid-cols-3 gap-4 max-w-sm mx-auto">
          <div className="text-center">
            <p className="text-lg font-bold gradient-text">₹5L</p>
            <p className="text-[10px] text-muted-foreground">Min Loan</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold gradient-text">5-15%</p>
            <p className="text-[10px] text-muted-foreground">Interest Rate</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold gradient-text">30 Yrs</p>
            <p className="text-[10px] text-muted-foreground">Max Tenure</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────

export default function RealEstateToolsSection() {
  const [activeTab, setActiveTab] = useState('stamp-duty');

  // Listen for external tab selection events from navbar
  useEffect(() => {
    const handleSelectTool = (e: Event) => {
      const tab = (e as CustomEvent).detail;
      if (tab) setActiveTab(tab);
    };
    window.addEventListener('selectToolTab', handleSelectTool);
    return () => window.removeEventListener('selectToolTab', handleSelectTool);
  }, []);

  return (
    <section id="real-estate-tools" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/20 to-transparent dark:via-amber-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/30 dark:to-emerald-900/30 text-sm font-medium mb-4 border border-amber-200/50 dark:border-amber-800/30">
            <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="gradient-text">Smart Tools</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {toolsContent.sectionTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gradient-text">{toolsContent.sectionTitle.split(' ').slice(-1)}</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {toolsContent.sectionSubtitle}
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full sm:w-auto mb-6 flex-wrap h-auto gap-1 p-1">
              <TabsTrigger value="stamp-duty" className="text-xs sm:text-sm gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                Stamp Duty
              </TabsTrigger>
              <TabsTrigger value="roi" className="text-xs sm:text-sm gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                ROI
              </TabsTrigger>
              <TabsTrigger value="affordability" className="text-xs sm:text-sm gap-1.5">
                <Wallet className="w-3.5 h-3.5" />
                Affordability
              </TabsTrigger>
              <TabsTrigger value="area" className="text-xs sm:text-sm gap-1.5">
                <Ruler className="w-3.5 h-3.5" />
                Area
              </TabsTrigger>
              <TabsTrigger value="property-tax" className="text-xs sm:text-sm gap-1.5">
                <Receipt className="w-3.5 h-3.5" />
                <span className="flex items-center gap-1">Property Tax <span className="hidden sm:inline-flex px-1 py-0.5 rounded-full bg-emerald-500 text-[7px] font-bold text-white">NEW</span></span>
              </TabsTrigger>
              <TabsTrigger value="loan-eligibility" className="text-xs sm:text-sm gap-1.5">
                <PiggyBank className="w-3.5 h-3.5" />
                <span className="flex items-center gap-1">Loan Eligibility <span className="hidden sm:inline-flex px-1 py-0.5 rounded-full bg-emerald-500 text-[7px] font-bold text-white">NEW</span></span>
              </TabsTrigger>
              <TabsTrigger value="rental-yield" className="text-xs sm:text-sm gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span className="flex items-center gap-1">Rental Yield <span className="hidden sm:inline-flex px-1 py-0.5 rounded-full bg-emerald-500 text-[7px] font-bold text-white">NEW</span></span>
              </TabsTrigger>
              <TabsTrigger value="emi-shortcut" className="text-xs sm:text-sm gap-1.5">
                <Calculator className="w-3.5 h-3.5" />
                EMI Calc
              </TabsTrigger>
            </TabsList>

            <TabsContent value="stamp-duty">
              <StampDutyCalculator />
            </TabsContent>
            <TabsContent value="roi">
              <ROICalculator />
            </TabsContent>
            <TabsContent value="affordability">
              <AffordabilityCalculator />
            </TabsContent>
            <TabsContent value="area">
              <AreaConverter />
            </TabsContent>
            <TabsContent value="property-tax">
              <PropertyTaxCalculator />
            </TabsContent>
            <TabsContent value="loan-eligibility">
              <HomeLoanEligibilityCalculator />
            </TabsContent>
            <TabsContent value="rental-yield">
              <RentalYieldCalculator />
            </TabsContent>
            <TabsContent value="emi-shortcut">
              <EMIShortcut />
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Bottom Tip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-center"
        >
          <p className="text-xs text-muted-foreground">
            These calculators provide estimates based on current rates. Actual values may vary. Contact us for personalized guidance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
