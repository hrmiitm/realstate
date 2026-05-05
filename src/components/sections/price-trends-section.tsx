'use client';

import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, MapPin, IndianRupee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const trendData = [
  { quarter: 'Q1 2024', gurgaon: 5200, noida: 4100, faridabad: 3400, delhi: 7800 },
  { quarter: 'Q2 2024', gurgaon: 5400, noida: 4300, faridabad: 3500, delhi: 8000 },
  { quarter: 'Q3 2024', gurgaon: 5600, noida: 4500, faridabad: 3600, delhi: 8200 },
  { quarter: 'Q4 2024', gurgaon: 5800, noida: 4700, faridabad: 3800, delhi: 8500 },
  { quarter: 'Q1 2025', gurgaon: 6000, noida: 4900, faridabad: 3900, delhi: 8700 },
  { quarter: 'Q2 2025', gurgaon: 6200, noida: 5100, faridabad: 4000, delhi: 9000 },
];

const cityConfig = [
  { key: 'gurgaon', label: 'Gurgaon', color: '#f59e0b', gradientId: 'gurgaonGradient' },
  { key: 'noida', label: 'Noida', color: '#10b981', gradientId: 'noidaGradient' },
  { key: 'faridabad', label: 'Faridabad', color: '#f97316', gradientId: 'faridabadGradient' },
  { key: 'delhi', label: 'Delhi', color: '#f43f5e', gradientId: 'delhiGradient' },
] as const;

function CustomTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ dataKey: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-card border border-border/50 rounded-xl shadow-xl p-4 min-w-[220px]">
      <p className="text-sm font-semibold mb-3 text-foreground">{label}</p>
      <div className="space-y-2">
        {cityConfig.map((city) => {
          const item = payload.find((p) => p.dataKey === city.key);
          if (!item) return null;
          return (
            <div key={city.key} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: city.color }}
                />
                <span className="text-xs text-muted-foreground">{city.label}</span>
              </div>
              <span className="text-xs font-semibold text-foreground">
                {IndianRupee ? (
                  <span className="flex items-center gap-0.5">
                    <IndianRupee className="w-3 h-3" />
                    {item.value.toLocaleString('en-IN')}/sqft
                  </span>
                ) : (
                  `₹${item.value.toLocaleString('en-IN')}/sqft`
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MiniStatCard({
  city,
  color,
  currentPrice,
  previousPrice,
}: {
  city: string;
  color: string;
  currentPrice: number;
  previousPrice: number;
}) {
  const change = ((currentPrice - previousPrice) / previousPrice) * 100;
  const isPositive = change > 0;

  return (
    <Card className="group hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 border-border/50 hover:border-amber-200 dark:hover:border-amber-800">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="text-xs font-medium text-muted-foreground">{city}</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xl font-bold text-foreground">
              ₹{currentPrice.toLocaleString('en-IN')}
            </p>
            <p className="text-[10px] text-muted-foreground">per sqft</p>
          </div>
          <div
            className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${
              isPositive
                ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
            }`}
          >
            <TrendingUp className={`w-3 h-3 ${!isPositive ? 'rotate-180' : ''}`} />
            {isPositive ? '+' : ''}{change.toFixed(1)}%
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PriceTrendsSection() {
  const latestData = trendData[trendData.length - 1];
  const previousData = trendData[trendData.length - 2];

  return (
    <section id="price-trends" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/20 to-transparent dark:via-amber-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/30 dark:to-emerald-900/30 text-sm font-medium mb-4 border border-amber-200/50 dark:border-amber-800/30">
            <TrendingUp className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="gradient-text">Market Insights</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Market Price{' '}
            <span className="gradient-text">Trends</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Track real estate price movements across major NCR cities
          </p>
        </motion.div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-amber-500" />
              Avg. Price per Sq.ft (NCR Region)
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              {cityConfig.map((city) => (
                <div key={city.key} className="flex items-center gap-1.5">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: city.color }}
                  />
                  <span className="text-xs text-muted-foreground hidden sm:inline">{city.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full h-[250px] sm:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trendData}
                margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
              >
                <defs>
                  {cityConfig.map((city) => (
                    <linearGradient
                      key={city.gradientId}
                      id={city.gradientId}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor={city.color} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={city.color} stopOpacity={0.02} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis
                  dataKey="quarter"
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value: number) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                {cityConfig.map((city) => (
                  <Area
                    key={city.key}
                    type="monotone"
                    dataKey={city.key}
                    stroke={city.color}
                    strokeWidth={2.5}
                    fill={`url(#${city.gradientId})`}
                    dot={false}
                    activeDot={{
                      r: 5,
                      stroke: city.color,
                      strokeWidth: 2,
                      fill: 'hsl(var(--background))',
                    }}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Mini Stat Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6"
        >
          {cityConfig.map((city) => (
            <MiniStatCard
              key={city.key}
              city={city.label}
              color={city.color}
              currentPrice={latestData[city.key as keyof typeof latestData] as number}
              previousPrice={previousData[city.key as keyof typeof previousData] as number}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
