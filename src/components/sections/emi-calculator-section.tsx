'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  IndianRupee,
  Percent,
  Calendar,
  ChevronDown,
  TrendingUp,
  PiggyBank,
  Landmark,
} from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/ui/collapsible';

// Indian numbering system formatter
function formatIndianNumber(num: number): string {
  const str = Math.round(num).toString();
  const lastThree = str.slice(-3);
  const rest = str.slice(0, -3);
  if (rest === '') return lastThree;
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree;
}

function formatCurrency(num: number): string {
  return `₹${formatIndianNumber(num)}`;
}

function formatShortCurrency(num: number): string {
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)} L`;
  return formatCurrency(num);
}

// EMI calculation
function calculateEMI(principal: number, annualRate: number, tenureYears: number) {
  const monthlyRate = annualRate / 12 / 100;
  const months = tenureYears * 12;

  if (monthlyRate === 0) return principal / months;

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  return emi;
}

// Amortization schedule
interface AmortizationRow {
  year: number;
  openingBalance: number;
  emiPaid: number;
  interestPaid: number;
  principalPaid: number;
  closingBalance: number;
}

function calculateAmortization(
  principal: number,
  annualRate: number,
  tenureYears: number
): AmortizationRow[] {
  const emi = calculateEMI(principal, annualRate, tenureYears);
  const monthlyRate = annualRate / 12 / 100;
  const rows: AmortizationRow[] = [];
  let balance = principal;

  for (let year = 1; year <= tenureYears; year++) {
    const openingBalance = balance;
    let yearInterest = 0;
    let yearPrincipal = 0;

    for (let month = 1; month <= 12; month++) {
      const interestForMonth = balance * monthlyRate;
      const principalForMonth = emi - interestForMonth;
      yearInterest += interestForMonth;
      yearPrincipal += principalForMonth;
      balance -= principalForMonth;
    }

    rows.push({
      year,
      openingBalance,
      emiPaid: emi * 12,
      interestPaid: yearInterest,
      principalPaid: yearPrincipal,
      closingBalance: Math.max(0, balance),
    });
  }

  return rows;
}

export default function EMICalculatorSection() {
  const [loanAmount, setLoanAmount] = useState(5000000); // ₹50L
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [showFullSchedule, setShowFullSchedule] = useState(false);

  // Calculations
  const emi = useMemo(
    () => calculateEMI(loanAmount, interestRate, tenure),
    [loanAmount, interestRate, tenure]
  );
  const totalAmount = emi * tenure * 12;
  const totalInterest = totalAmount - loanAmount;
  const principalPercent = (loanAmount / totalAmount) * 100;
  const interestPercent = (totalInterest / totalAmount) * 100;

  const amortization = useMemo(
    () => calculateAmortization(loanAmount, interestRate, tenure),
    [loanAmount, interestRate, tenure]
  );

  // Handlers
  const handleLoanAmountSlider = useCallback((value: number[]) => {
    setLoanAmount(value[0]);
  }, []);

  const handleInterestRateSlider = useCallback((value: number[]) => {
    setInterestRate(value[0]);
  }, []);

  const handleTenureSlider = useCallback((value: number[]) => {
    setTenure(value[0]);
  }, []);

  const handleLoanAmountInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseFloat(e.target.value.replace(/,/g, ''));
      if (!isNaN(val) && val >= 500000 && val <= 500000000) {
        setLoanAmount(val);
      }
    },
    []
  );

  const handleInterestRateInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val >= 5 && val <= 15) {
        setInterestRate(val);
      }
    },
    []
  );

  const handleTenureInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseInt(e.target.value);
      if (!isNaN(val) && val >= 5 && val <= 30) {
        setTenure(val);
      }
    },
    []
  );

  const visibleSchedule = showFullSchedule ? amortization : amortization.slice(0, 5);

  return (
    <section id="emi-calculator" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-50/20 to-transparent dark:via-emerald-950/5" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-4">
            <Calculator className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
            Financial Tools
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Calculate Your{' '}
            <span className="gradient-text">EMI</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Plan your property investment with our easy EMI calculator
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Left: Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-6"
          >
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardContent className="space-y-8 pt-6">
                {/* Loan Amount */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <IndianRupee className="w-4 h-4 text-amber-500" />
                      Loan Amount
                    </label>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-muted-foreground">₹</span>
                      <Input
                        type="text"
                        value={formatIndianNumber(loanAmount)}
                        onChange={handleLoanAmountInput}
                        className="w-32 h-8 text-right text-sm font-semibold"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Slider
                      value={[loanAmount]}
                      onValueChange={handleLoanAmountSlider}
                      min={500000}
                      max={500000000}
                      step={100000}
                      className="[&_[data-slot=slider-range]]:bg-amber-500 [&_[data-slot=slider-thumb]]:border-amber-500 [&_[data-slot=slider-thumb]]:hover:ring-amber-500/30"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>₹5L</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">
                        {formatShortCurrency(loanAmount)}
                      </span>
                      <span>₹5Cr</span>
                    </div>
                  </div>
                </div>

                {/* Interest Rate */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Percent className="w-4 h-4 text-amber-500" />
                      Interest Rate
                    </label>
                    <div className="flex items-center gap-1">
                      <Input
                        type="number"
                        value={interestRate}
                        onChange={handleInterestRateInput}
                        min={5}
                        max={15}
                        step={0.1}
                        className="w-20 h-8 text-right text-sm font-semibold"
                      />
                      <span className="text-xs text-muted-foreground">%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Slider
                      value={[interestRate]}
                      onValueChange={handleInterestRateSlider}
                      min={5}
                      max={15}
                      step={0.1}
                      className="[&_[data-slot=slider-range]]:bg-amber-500 [&_[data-slot=slider-thumb]]:border-amber-500 [&_[data-slot=slider-thumb]]:hover:ring-amber-500/30"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>5%</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">
                        {interestRate.toFixed(1)}%
                      </span>
                      <span>15%</span>
                    </div>
                  </div>
                </div>

                {/* Loan Tenure */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-500" />
                      Loan Tenure
                    </label>
                    <div className="flex items-center gap-1">
                      <Input
                        type="number"
                        value={tenure}
                        onChange={handleTenureInput}
                        min={5}
                        max={30}
                        step={1}
                        className="w-16 h-8 text-right text-sm font-semibold"
                      />
                      <span className="text-xs text-muted-foreground">Yrs</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Slider
                      value={[tenure]}
                      onValueChange={handleTenureSlider}
                      min={5}
                      max={30}
                      step={1}
                      className="[&_[data-slot=slider-range]]:bg-amber-500 [&_[data-slot=slider-thumb]]:border-amber-500 [&_[data-slot=slider-thumb]]:hover:ring-amber-500/30"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>5 Yrs</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">
                        {tenure} Years
                      </span>
                      <span>30 Yrs</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amortization Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Collapsible open={showFullSchedule} onOpenChange={setShowFullSchedule}>
                <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
                  <CardContent className="pt-6">
                    <CollapsibleTrigger asChild>
                      <button className="w-full flex items-center justify-between text-sm font-semibold mb-4 group">
                        <span className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-emerald-500" />
                          Amortization Schedule
                        </span>
                        <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180" />
                      </button>
                    </CollapsibleTrigger>

                    {/* Table */}
                    <div className="overflow-x-auto custom-scrollbar -mx-2 max-h-[300px] sm:max-h-none overflow-y-auto sm:overflow-y-visible">
                      <table className="w-full text-xs sm:text-sm min-w-[540px]">
                        <thead>
                          <tr className="border-b border-border/50">
                            <th className="text-left py-2.5 px-2 font-semibold text-muted-foreground">
                              Year
                            </th>
                            <th className="text-right py-2.5 px-2 font-semibold text-muted-foreground">
                              Opening
                            </th>
                            <th className="text-right py-2.5 px-2 font-semibold text-muted-foreground">
                              EMI Paid
                            </th>
                            <th className="text-right py-2.5 px-2 font-semibold text-muted-foreground">
                              Interest
                            </th>
                            <th className="text-right py-2.5 px-2 font-semibold text-muted-foreground">
                              Principal
                            </th>
                            <th className="text-right py-2.5 px-2 font-semibold text-muted-foreground">
                              Closing
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {visibleSchedule.map((row, i) => (
                            <motion.tr
                              key={row.year}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.03, duration: 0.3 }}
                              className="border-b border-border/30 hover:bg-amber-50/50 dark:hover:bg-amber-950/20 transition-colors"
                            >
                              <td className="py-2.5 px-2 font-semibold text-amber-600 dark:text-amber-400">
                                {row.year}
                              </td>
                              <td className="py-2.5 px-2 text-right">
                                {formatShortCurrency(row.openingBalance)}
                              </td>
                              <td className="py-2.5 px-2 text-right">
                                {formatShortCurrency(row.emiPaid)}
                              </td>
                              <td className="py-2.5 px-2 text-right text-red-500 dark:text-red-400">
                                {formatShortCurrency(row.interestPaid)}
                              </td>
                              <td className="py-2.5 px-2 text-right text-emerald-600 dark:text-emerald-400">
                                {formatShortCurrency(row.principalPaid)}
                              </td>
                              <td className="py-2.5 px-2 text-right font-medium">
                                {formatShortCurrency(row.closingBalance)}
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Show More / Less */}
                    {amortization.length > 5 && (
                      <CollapsibleTrigger asChild>
                        <button className="w-full mt-3 py-2 text-xs font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors">
                          {showFullSchedule
                            ? 'Show Less'
                            : `Show All ${amortization.length} Years`}
                        </button>
                      </CollapsibleTrigger>
                    )}
                  </CardContent>
                </Card>
              </Collapsible>
            </motion.div>
          </motion.div>

          {/* Right: Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Monthly EMI */}
            <Card className="border-amber-200/50 dark:border-amber-800/30 bg-gradient-to-br from-amber-50/80 to-orange-50/80 dark:from-amber-950/30 dark:to-orange-950/20 backdrop-blur-sm">
              <CardContent className="pt-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Landmark className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Monthly EMI
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={emi}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 bg-clip-text text-transparent"
                  >
                    {formatCurrency(emi)}
                  </motion.div>
                </AnimatePresence>
                <p className="mt-1 text-xs text-muted-foreground">
                  per month for {tenure} years
                </p>
              </CardContent>
            </Card>

            {/* Total Interest & Total Amount */}
            <div className="grid grid-cols-1 gap-4">
              <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
                <CardContent className="pt-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">
                      Total Interest Payable
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={totalInterest}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="text-lg font-bold text-red-600 dark:text-red-400"
                      >
                        {formatCurrency(totalInterest)}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
                <CardContent className="pt-6 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center shrink-0">
                    <PiggyBank className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">
                      Total Amount Payable
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={totalAmount}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="text-lg font-bold text-emerald-600 dark:text-emerald-400"
                      >
                        {formatCurrency(totalAmount)}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Visual Breakdown - Donut Chart */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardContent className="pt-6">
                <h3 className="text-sm font-semibold mb-4 text-center">
                  Payment Breakdown
                </h3>

                <div className="flex items-center justify-center gap-6">
                  {/* CSS Donut Chart */}
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full -rotate-90"
                    >
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        className="text-muted/30"
                      />
                      {/* Principal arc */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        strokeLinecap="round"
                        className="text-emerald-500"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                        animate={{
                          strokeDashoffset:
                            2 * Math.PI * 40 * (1 - principalPercent / 100),
                        }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                      {/* Interest arc (drawn on top of remaining) */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="12"
                        className="text-amber-500"
                        strokeDasharray={`${2 * Math.PI * 40}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                        animate={{
                          strokeDashoffset:
                            2 * Math.PI * 40 * (1 - interestPercent / 100),
                        }}
                        transition={{
                          duration: 0.8,
                          ease: 'easeOut',
                          delay: 0.2,
                        }}
                        style={{
                          transform: `rotate(${(principalPercent / 100) * 360}deg)`,
                          transformOrigin: '50% 50%',
                        }}
                      />
                    </svg>
                    {/* Center text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-[10px] text-muted-foreground">
                        Principal
                      </span>
                      <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                        {principalPercent.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  {/* Legend + Bars */}
                  <div className="space-y-4 flex-1 min-w-0">
                    {/* Principal */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 font-medium">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                          Principal
                        </span>
                        <span className="text-muted-foreground">
                          {principalPercent.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-emerald-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${principalPercent}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatCurrency(loanAmount)}
                      </p>
                    </div>

                    {/* Interest */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 font-medium">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                          Interest
                        </span>
                        <span className="text-muted-foreground">
                          {interestPercent.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-amber-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${interestPercent}%` }}
                          transition={{
                            duration: 0.8,
                            ease: 'easeOut',
                            delay: 0.2,
                          }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatCurrency(totalInterest)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
