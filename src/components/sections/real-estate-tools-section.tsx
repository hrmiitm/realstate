'use client';

import { useState, useMemo } from 'react';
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
} from 'lucide-react';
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

const STAMP_DUTY_RATES: Record<string, Record<string, number>> = {
  'Uttar Pradesh': { Male: 7, Female: 5, Joint: 6 },
  'Haryana': { Male: 5, Female: 5, Joint: 5 },
  'Delhi': { Male: 6, Female: 6, Joint: 6 },
  'Maharashtra': { Male: 5, Female: 5, Joint: 5 },
};

const REGISTRATION_FEE = 1; // 1% for all states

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

  const chartData = [
    { name: 'Appreciation', value: Math.max(results.appreciation, 0), color: '#10b981' },
    { name: 'Rental Income', value: results.totalRental, color: '#f59e0b' },
  ];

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
                <Input
                  type="number"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                  className="pl-9"
                  placeholder="Purchase price"
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(purchasePrice) || 0)}</p>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Current Market Value</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={currentValue}
                  onChange={(e) => setCurrentValue(e.target.value)}
                  className="pl-9"
                  placeholder="Current value"
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(currentValue) || 0)}</p>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Monthly Rental Income</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={rentalIncome}
                  onChange={(e) => setRentalIncome(e.target.value)}
                  className="pl-9"
                  placeholder="Monthly rent"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Holding Period (Years)</Label>
              <Input
                type="number"
                value={holdingPeriod}
                onChange={(e) => setHoldingPeriod(e.target.value)}
                placeholder="Years"
                min="1"
                max="30"
              />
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
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Annualized Return</p>
              <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{results.annualizedReturn.toFixed(1)}%</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-3 text-center">
              <p className="text-[10px] text-muted-foreground">Rental Yield</p>
              <p className="text-lg font-bold text-purple-600 dark:text-purple-400">{results.rentalYield.toFixed(1)}%</p>
            </div>
          </div>

          {/* Bar Chart - Rental Yield vs Appreciation */}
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

    const availableIncome = income * 0.5 - emi; // 50% of income minus existing EMI
    const monthlyRate = rate / 12 / 100;
    const totalMonths = tenure * 12;

    let maxLoan = 0;
    if (monthlyRate > 0 && availableIncome > 0) {
      maxLoan = availableIncome * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)));
    }

    const maxPropertyValue = maxLoan / 0.8; // 80% loan, 20% down payment
    const downPayment = maxPropertyValue - maxLoan;
    const monthlyEMI = availableIncome;

    // Affordability gauge segments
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
                <Input
                  type="number"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(e.target.value)}
                  className="pl-9"
                  placeholder="Monthly income"
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{formatIndianCurrency(parseFloat(monthlyIncome) || 0)}/month</p>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Existing EMIs</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={existingEMI}
                  onChange={(e) => setExistingEMI(e.target.value)}
                  className="pl-9"
                  placeholder="Existing EMIs"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Interest Rate (%)</Label>
              <div className="relative">
                <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  className="pl-9"
                  placeholder="Interest rate"
                  step="0.1"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground mb-1.5 block">Loan Tenure (Years)</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(e.target.value)}
                  className="pl-9"
                  placeholder="Tenure"
                  min="1"
                  max="30"
                />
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

          {/* Gauge Chart */}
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

          {/* Gauge Legend */}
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
            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Down Payment (20%)</span>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{formatIndianCurrency(results.downPayment)}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <span className="text-xs text-muted-foreground">Monthly EMI</span>
              <span className="text-sm font-bold text-purple-600 dark:text-purple-400">{formatIndianCurrency(results.monthlyEMI)}/mo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AREA CONVERTER ─────────────────────────────────────────────────────

const AREA_UNITS: Record<string, { label: string; toSqFt: number }> = {
  sqft: { label: 'Sq Ft', toSqFt: 1 },
  sqyd: { label: 'Sq Yards', toSqFt: 9 },
  sqm: { label: 'Sq Meters', toSqFt: 10.7639 },
  bigha: { label: 'Bigha (UP)', toSqFt: 27000 },
  katha: { label: 'Katha', toSqFt: 1361.25 },
  acre: { label: 'Acre', toSqFt: 43560 },
  hectare: { label: 'Hectare', toSqFt: 107639 },
  marla: { label: 'Marla', toSqFt: 272.25 },
  biswa: { label: 'Biswa (UP)', toSqFt: 1350 },
};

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
            <div>1 Bigha (UP) = 27,000 sqft</div>
            <div>1 Katha = 1,361.25 sqft</div>
            <div>1 Biswa (UP) = 1,350 sqft</div>
            <div>1 Marla = 272.25 sqft</div>
            <div>1 Acre = 43,560 sqft</div>
            <div>1 Hectare = 1,07,639 sqft</div>
            <div>1 Sq Yard (Gaj) = 9 sqft</div>
            <div>1 Sq Meter = 10.76 sqft</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────

export default function RealEstateToolsSection() {
  const [activeTab, setActiveTab] = useState('stamp-duty');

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
            Real Estate{' '}
            <span className="gradient-text">Calculators</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Plan your investment with accurate stamp duty, ROI, affordability and area conversion tools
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
                ROI Calculator
              </TabsTrigger>
              <TabsTrigger value="affordability" className="text-xs sm:text-sm gap-1.5">
                <Wallet className="w-3.5 h-3.5" />
                Affordability
              </TabsTrigger>
              <TabsTrigger value="area" className="text-xs sm:text-sm gap-1.5">
                <Ruler className="w-3.5 h-3.5" />
                Area Converter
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
