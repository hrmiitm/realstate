'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ZAxis,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Clock,
  MapPin,
  Building2,
  Landmark,
  Home,
  Warehouse,
  Store,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  ChevronRight,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

// ─── DATA ───────────────────────────────────────────────────────────────

const TIMELINE_DATA_PRICE_SQFT = [
  { year: '2019', apartment: 4200, villa: 7800, plot: 18000, commercial: 6200 },
  { year: '2020', apartment: 4100, villa: 7600, plot: 17200, commercial: 6000 },
  { year: '2021', apartment: 4350, villa: 8100, plot: 19500, commercial: 6400 },
  { year: '2022', apartment: 4700, villa: 8900, plot: 22000, commercial: 6900 },
  { year: '2023', apartment: 5100, villa: 9500, plot: 25000, commercial: 7400 },
  { year: '2024', apartment: 5500, villa: 10200, plot: 28000, commercial: 7900 },
  { year: '2025', apartment: 5900, villa: 11000, plot: 32000, commercial: 8500 },
];

const TIMELINE_DATA_TOTAL_AVG = [
  { year: '2019', apartment: 42, villa: 156, plot: 90, commercial: 124 },
  { year: '2020', apartment: 41, villa: 152, plot: 86, commercial: 120 },
  { year: '2021', apartment: 46, villa: 162, plot: 98, commercial: 128 },
  { year: '2022', apartment: 52, villa: 178, plot: 115, commercial: 138 },
  { year: '2023', apartment: 58, villa: 195, plot: 135, commercial: 150 },
  { year: '2024', apartment: 64, villa: 210, plot: 158, commercial: 165 },
  { year: '2025', apartment: 72, villa: 230, plot: 185, commercial: 180 },
];

const PROPERTY_TYPE_CONFIG = [
  { key: 'apartment', label: 'Apartments', color: '#10b981', icon: Building2 },
  { key: 'villa', label: 'Villas', color: '#f59e0b', icon: Home },
  { key: 'plot', label: 'Plots', color: '#3b82f6', icon: Landmark },
  { key: 'commercial', label: 'Commercial', color: '#f43f5e', icon: Store },
] as const;

const SECTOR_DATA = [
  { sector: 'Sector 150', avgPrice: 7200, avgArea: 1450, properties: 8, trend: 12.5, amenities: ['Metro', 'Golf Course', 'Mall'], priceRange: '₹65L - ₹1.8Cr' },
  { sector: 'Sector 137', avgPrice: 6800, avgArea: 1200, properties: 6, trend: 10.2, amenities: ['Metro', 'Schools', 'Hospital'], priceRange: '₹55L - ₹1.5Cr' },
  { sector: 'Sector 128', avgPrice: 6500, avgArea: 1350, properties: 5, trend: 8.7, amenities: ['Expressway', 'Mall', 'IT Hub'], priceRange: '₹50L - ₹1.4Cr' },
  { sector: 'Sector 104', avgPrice: 5800, avgArea: 1100, properties: 4, trend: 9.1, amenities: ['Metro', 'Market', 'Park'], priceRange: '₹42L - ₹1.1Cr' },
  { sector: 'Sector 93', avgPrice: 5400, avgArea: 1250, properties: 5, trend: 7.3, amenities: ['Expressway', 'School', 'Hospital'], priceRange: '₹38L - ₹95L' },
  { sector: 'Sector 62', avgPrice: 5200, avgArea: 1050, properties: 4, trend: 6.8, amenities: ['Metro', 'Market', 'College'], priceRange: '₹35L - ₹88L' },
  { sector: 'Sector 50', avgPrice: 5600, avgArea: 1150, properties: 5, trend: 8.1, amenities: ['Metro', 'Mall', 'School'], priceRange: '₹40L - ₹1Cr' },
  { sector: 'Sector 45', avgPrice: 4800, avgArea: 1000, properties: 3, trend: 5.4, amenities: ['Market', 'Park', 'School'], priceRange: '₹30L - ₹72L' },
  { sector: 'Sector 143', avgPrice: 6100, avgArea: 1300, properties: 4, trend: 11.3, amenities: ['Expressway', 'IT Hub', 'Metro'], priceRange: '₹48L - ₹1.2Cr' },
  { sector: 'Gr. Noida West', avgPrice: 3900, avgArea: 950, properties: 6, trend: 14.2, amenities: ['Upcoming Metro', 'School', 'Market'], priceRange: '₹25L - ₹55L' },
];

const PIE_DATA = [
  { name: 'Apartment', value: 40, color: '#10b981' },
  { name: 'Villa', value: 15, color: '#f59e0b' },
  { name: 'Plot', value: 25, color: '#3b82f6' },
  { name: 'Flat', value: 12, color: '#8b5cf6' },
  { name: 'Commercial', value: 8, color: '#f43f5e' },
];

const TYPE_COMPARISON = [
  { type: 'Apartment', avgPrice: '₹62L', avgArea: '1,200 sqft', pricePerSqft: '₹5,200', availability: 18, trend: 'up', color: '#10b981' },
  { type: 'Villa', avgPrice: '₹2.1Cr', avgArea: '2,800 sqft', pricePerSqft: '₹7,500', availability: 6, trend: 'up', color: '#f59e0b' },
  { type: 'Plot', avgPrice: '₹1.2Cr', avgArea: '1,500 sqft', pricePerSqft: '₹8,000', availability: 8, trend: 'up', color: '#3b82f6' },
  { type: 'Flat', avgPrice: '₹38L', avgArea: '850 sqft', pricePerSqft: '₹4,500', availability: 10, trend: 'down', color: '#8b5cf6' },
  { type: 'Commercial', avgPrice: '₹1.8Cr', avgArea: '2,200 sqft', pricePerSqft: '₹8,200', availability: 3, trend: 'up', color: '#f43f5e' },
];

const RADAR_DATA = [
  { dimension: 'Affordability', Apartment: 85, Villa: 35, Plot: 55, Commercial: 30 },
  { dimension: 'Space', Apartment: 50, Villa: 95, Plot: 80, Commercial: 65 },
  { dimension: 'Investment Return', Apartment: 75, Villa: 70, Plot: 90, Commercial: 80 },
  { dimension: 'Amenities', Apartment: 90, Villa: 85, Plot: 40, Commercial: 75 },
  { dimension: 'Location Quality', Apartment: 80, Villa: 75, Plot: 60, Commercial: 85 },
  { dimension: 'Resale Value', Apartment: 85, Villa: 80, Plot: 95, Commercial: 70 },
];

const SCATTER_DATA = [
  { area: 650, price: 28, type: 'Apartment' }, { area: 850, price: 38, type: 'Flat' },
  { area: 1100, price: 52, type: 'Apartment' }, { area: 1200, price: 62, type: 'Apartment' },
  { area: 1350, price: 68, type: 'Apartment' }, { area: 1500, price: 85, type: 'Apartment' },
  { area: 2200, price: 165, type: 'Villa' }, { area: 2800, price: 210, type: 'Villa' },
  { area: 3500, price: 280, type: 'Villa' }, { area: 4200, price: 350, type: 'Villa' },
  { area: 800, price: 48, type: 'Plot' }, { area: 1200, price: 96, type: 'Plot' },
  { area: 1500, price: 120, type: 'Plot' }, { area: 2000, price: 160, type: 'Plot' },
  { area: 2500, price: 200, type: 'Plot' }, { area: 1800, price: 140, type: 'Commercial' },
  { area: 2200, price: 180, type: 'Commercial' }, { area: 3000, price: 255, type: 'Commercial' },
  { area: 750, price: 34, type: 'Flat' }, { area: 900, price: 40, type: 'Flat' },
  { area: 1050, price: 47, type: 'Flat' }, { area: 1600, price: 95, type: 'Apartment' },
  { area: 5000, price: 420, type: 'Villa' }, { area: 3000, price: 240, type: 'Plot' },
];

const PRICE_PER_SQFT_BY_TYPE = [
  { type: 'Plot', pricePerSqft: 8000, color: '#3b82f6' },
  { type: 'Commercial', pricePerSqft: 8200, color: '#f43f5e' },
  { type: 'Villa', pricePerSqft: 7500, color: '#f59e0b' },
  { type: 'Apartment', pricePerSqft: 5200, color: '#10b981' },
  { type: 'Flat', pricePerSqft: 4500, color: '#8b5cf6' },
];

const SCATTER_COLORS: Record<string, string> = {
  Apartment: '#10b981',
  Villa: '#f59e0b',
  Plot: '#3b82f6',
  Commercial: '#f43f5e',
  Flat: '#8b5cf6',
};

const SECTOR_PRICE_COLORS: Record<string, string> = {
  'Sector 150': '#10b981',
  'Sector 137': '#059669',
  'Sector 128': '#0d9488',
  'Sector 143': '#14b8a6',
  'Sector 50': '#f59e0b',
  'Sector 104': '#d97706',
  'Sector 93': '#b45309',
  'Sector 62': '#92400e',
  'Sector 45': '#78350f',
  'Gr. Noida West': '#f43f5e',
};

// ─── HELPERS ────────────────────────────────────────────────────────────

function formatPriceLakhs(value: number): string {
  if (value >= 100) {
    return `₹${(value / 100).toFixed(1)}Cr`;
  }
  return `₹${value}L`;
}

function AnimatedCounter({ target, prefix = '', suffix = '', duration = 2000 }: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return (
    <span>
      {prefix}{count.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

// ─── CUSTOM TOOLTIPS ────────────────────────────────────────────────────

function TimelineTooltip({ active, payload, label, isTotalAvg }: {
  active?: boolean;
  payload?: Array<{ dataKey: string; value: number; color: string }>;
  label?: string;
  isTotalAvg?: boolean;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-card border border-border/50 rounded-xl shadow-xl p-4 min-w-[240px]">
      <p className="text-sm font-semibold mb-3 text-foreground">{label}</p>
      <div className="space-y-2">
        {PROPERTY_TYPE_CONFIG.map((pt) => {
          const item = payload.find((p) => p.dataKey === pt.key);
          if (!item) return null;
          return (
            <div key={pt.key} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: pt.color }} />
                <span className="text-xs text-muted-foreground">{pt.label}</span>
              </div>
              <span className="text-xs font-semibold text-foreground">
                {isTotalAvg
                  ? formatPriceLakhs(item.value)
                  : <span className="flex items-center gap-0.5"><IndianRupee className="w-3 h-3" />{item.value.toLocaleString('en-IN')}/sqft</span>
                }
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SectorTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ dataKey: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border/50 rounded-xl shadow-xl p-4 min-w-[200px]">
      <p className="text-sm font-semibold mb-2 text-foreground">{label}</p>
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 text-xs">
          <span className="text-muted-foreground capitalize">{entry.dataKey}</span>
          <span className="font-semibold text-foreground">
            {entry.dataKey === 'avgPrice'
              ? <span className="flex items-center gap-0.5"><IndianRupee className="w-3 h-3" />{entry.value.toLocaleString('en-IN')}/sqft</span>
              : entry.value.toLocaleString('en-IN')
            }
          </span>
        </div>
      ))}
    </div>
  );
}

function ScatterTooltip({ active, payload }: {
  active?: boolean;
  payload?: Array<{ payload: { area: number; price: number; type: string } }>;
}) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="bg-card border border-border/50 rounded-xl shadow-xl p-3 min-w-[180px]">
      <p className="text-xs font-semibold text-foreground mb-1">{data.type}</p>
      <div className="space-y-1 text-xs">
        <div className="flex justify-between gap-3">
          <span className="text-muted-foreground">Area</span>
          <span className="font-medium text-foreground">{data.area.toLocaleString('en-IN')} sqft</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-muted-foreground">Price</span>
          <span className="font-medium text-foreground">{formatPriceLakhs(data.price)}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-muted-foreground">Price/sqft</span>
          <span className="font-medium text-foreground">₹{Math.round((data.price * 100000) / data.area).toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
}

// ─── TIMELINE TAB ───────────────────────────────────────────────────────

function TimelineTab({ yearFilter, visibleTypes, isTotalAvg }: {
  yearFilter: string;
  visibleTypes: Record<string, boolean>;
  isTotalAvg: boolean;
}) {
  const allData = isTotalAvg ? TIMELINE_DATA_TOTAL_AVG : TIMELINE_DATA_PRICE_SQFT;
  const data = yearFilter === 'all'
    ? allData
    : allData.filter((_, i) => i >= parseInt(yearFilter) - 2019);

  const latestData = allData[allData.length - 1];
  const previousData = allData[allData.length - 2];

  const yoyGrowth = PROPERTY_TYPE_CONFIG.map((pt) => {
    const curr = latestData[pt.key as keyof typeof latestData] as number;
    const prev = previousData[pt.key as keyof typeof previousData] as number;
    return { ...pt, growth: ((curr - prev) / prev) * 100 };
  });

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-amber-500" />
            {isTotalAvg ? 'Total Average Price (Lakhs)' : 'Avg. Price per Sq.ft'} — Noida (2019-2025)
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {PROPERTY_TYPE_CONFIG.map((pt) => (
              <div key={pt.key} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pt.color }} />
                <span className="text-xs text-muted-foreground hidden sm:inline">{pt.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-[280px] sm:h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) =>
                  isTotalAvg ? formatPriceLakhs(value) : `₹${(value / 1000).toFixed(0)}k`
                }
              />
              <Tooltip content={<TimelineTooltip isTotalAvg={isTotalAvg} />} />
              {PROPERTY_TYPE_CONFIG.map((pt) =>
                visibleTypes[pt.key] ? (
                  <Line
                    key={pt.key}
                    type="monotone"
                    dataKey={pt.key}
                    stroke={pt.color}
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{
                      r: 5,
                      stroke: pt.color,
                      strokeWidth: 2,
                      fill: 'hsl(var(--background))',
                    }}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  />
                ) : null
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* YoY Growth Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {yoyGrowth.map((item) => {
          const isPositive = item.growth > 0;
          return (
            <Card key={item.key} className="group hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 border-border/50 hover:border-amber-200 dark:hover:border-amber-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xl font-bold text-foreground">
                      {isTotalAvg
                        ? formatPriceLakhs(latestData[item.key as keyof typeof latestData] as number)
                        : <>₹{(latestData[item.key as keyof typeof latestData] as number).toLocaleString('en-IN')}</>
                      }
                    </p>
                    <p className="text-[10px] text-muted-foreground">{isTotalAvg ? 'avg price' : 'per sqft'}</p>
                  </div>
                  <div className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${
                    isPositive
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                  }`}>
                    {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {isPositive ? '+' : ''}{item.growth.toFixed(1)}%
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── BY SECTOR TAB ──────────────────────────────────────────────────────

function BySectorTab() {
  const [selectedSector, setSelectedSector] = useState<string | null>(null);

  const barData = SECTOR_DATA.map((s) => ({
    sector: s.sector.replace('Sector ', 'S-').replace('Gr. Noida West', 'GNW'),
    avgPrice: s.avgPrice,
    avgArea: s.avgArea,
  }));

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 text-amber-500" />
          Sector-wise Average Property Prices & Areas
        </div>
        <div className="w-full h-[300px] sm:h-[380px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="sector"
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                tickLine={false}
                interval={0}
                angle={-35}
                textAnchor="end"
                height={60}
              />
              <YAxis
                yAxisId="price"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) => `₹${(value / 1000).toFixed(0)}k`}
              />
              <YAxis
                yAxisId="area"
                orientation="right"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) => `${value}`}
                hide
              />
              <Tooltip content={<SectorTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12 }}
                formatter={(value: string) => (
                  <span className="text-muted-foreground text-xs">
                    {value === 'avgPrice' ? 'Avg Price/sqft' : 'Avg Area (sqft)'}
                  </span>
                )}
              />
              <Bar
                yAxisId="price"
                dataKey="avgPrice"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
                animationDuration={1200}
                animationEasing="ease-out"
              />
              <Bar
                yAxisId="area"
                dataKey="avgArea"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
                animationDuration={1200}
                animationEasing="ease-out"
                opacity={0.6}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sector Detail Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-1 custom-scrollbar">
        {SECTOR_DATA.map((sector) => {
          const isSelected = selectedSector === sector.sector;
          const trendUp = sector.trend > 0;
          const sectorColor = SECTOR_PRICE_COLORS[sector.sector] || '#10b981';

          return (
            <Card
              key={sector.sector}
              className={`cursor-pointer transition-all duration-300 border-border/50 hover:shadow-lg ${
                isSelected
                  ? 'ring-2 ring-amber-500/50 shadow-lg shadow-amber-500/10'
                  : 'hover:border-amber-200 dark:hover:border-amber-800'
              }`}
              onClick={() => setSelectedSector(isSelected ? null : sector.sector)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: sectorColor }} />
                    <h4 className="font-semibold text-sm text-foreground">{sector.sector}</h4>
                  </div>
                  <div className={`flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                    trendUp
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                  }`}>
                    {trendUp ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                    {trendUp ? '+' : ''}{sector.trend}%
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price Range</span>
                    <span className="font-medium text-foreground">{sector.priceRange}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Avg Price/sqft</span>
                    <span className="font-medium text-foreground">₹{sector.avgPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Properties</span>
                    <span className="font-medium text-foreground">{sector.properties}</span>
                  </div>
                </div>
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 pt-3 border-t border-border/50"
                  >
                    <p className="text-[10px] text-muted-foreground mb-1.5">Top Amenities</p>
                    <div className="flex flex-wrap gap-1.5">
                      {sector.amenities.map((amenity) => (
                        <Badge key={amenity} variant="secondary" className="text-[10px] px-2 py-0.5">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                )}
                <div className="mt-2 flex items-center justify-end">
                  <ChevronRight className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── BY TYPE TAB ────────────────────────────────────────────────────────

function ByTypeTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Building2 className="w-4 h-4 text-amber-500" />
            Property Distribution by Type
          </div>
          <div className="w-full h-[280px] sm:h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={110}
                  paddingAngle={3}
                  dataKey="value"
                  animationDuration={1200}
                  animationEasing="ease-out"
                  label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1 }}
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => [`${value}%`, name]}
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
        </div>

        {/* Radar Chart */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Warehouse className="w-4 h-4 text-emerald-500" />
            Type Comparison Across Dimensions
          </div>
          <div className="w-full h-[280px] sm:h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                <PolarGrid stroke="hsl(var(--border))" opacity={0.5} />
                <PolarAngleAxis
                  dataKey="dimension"
                  tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fontSize: 9, fill: 'hsl(var(--muted-foreground))' }}
                />
                {PROPERTY_TYPE_CONFIG.map((pt) => (
                  <Radar
                    key={pt.key}
                    name={pt.label}
                    dataKey={pt.key.charAt(0).toUpperCase() + pt.key.slice(1)}
                    stroke={pt.color}
                    fill={pt.color}
                    fillOpacity={0.1}
                    strokeWidth={2}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  />
                ))}
                <Legend
                  wrapperStyle={{ fontSize: 11 }}
                  formatter={(value: string) => (
                    <span className="text-muted-foreground text-xs">{value}</span>
                  )}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border)/0.5)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Type Comparison Table */}
      <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Landmark className="w-4 h-4 text-amber-500" />
          Detailed Type Comparison
        </div>
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Type</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Avg Price</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Avg Area</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Price/sqft</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Available</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Trend</th>
            </tr>
          </thead>
          <tbody>
            {TYPE_COMPARISON.map((row) => (
              <tr key={row.type} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: row.color }} />
                    <span className="font-medium text-foreground">{row.type}</span>
                  </div>
                </td>
                <td className="py-2.5 px-3 text-foreground">{row.avgPrice}</td>
                <td className="py-2.5 px-3 text-foreground">{row.avgArea}</td>
                <td className="py-2.5 px-3 text-foreground">{row.pricePerSqft}</td>
                <td className="py-2.5 px-3 text-foreground">{row.availability} units</td>
                <td className="py-2.5 px-3">
                  <div className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
                    row.trend === 'up'
                      ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                  }`}>
                    {row.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {row.trend === 'up' ? 'Up' : 'Down'}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── AREA ANALYSIS TAB ──────────────────────────────────────────────────

function AreaAnalysisTab() {
  const scatterByType = Object.keys(SCATTER_COLORS).map((type) => ({
    type,
    data: SCATTER_DATA.filter((d) => d.type === type),
  }));

  return (
    <div className="space-y-6">
      {/* Scatter Plot */}
      <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Building2 className="w-4 h-4 text-amber-500" />
          Area vs Price Distribution
        </div>
        <div className="w-full h-[300px] sm:h-[380px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                type="number"
                dataKey="area"
                name="Area"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--border))' }}
                tickLine={false}
                label={{ value: 'Area (sqft)', position: 'insideBottom', offset: -2, style: { fontSize: 11, fill: 'hsl(var(--muted-foreground))' } }}
              />
              <YAxis
                type="number"
                dataKey="price"
                name="Price"
                tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) => formatPriceLakhs(value)}
                label={{ value: 'Price', angle: -90, position: 'insideLeft', offset: 10, style: { fontSize: 11, fill: 'hsl(var(--muted-foreground))' } }}
              />
              <ZAxis range={[60, 200]} />
              <Tooltip content={<ScatterTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 11 }}
                formatter={(value: string) => (
                  <span className="text-muted-foreground text-xs">{value}</span>
                )}
              />
              {scatterByType.map(({ type, data }) => (
                <Scatter
                  key={type}
                  name={type}
                  data={data}
                  fill={SCATTER_COLORS[type]}
                  animationDuration={1200}
                  animationEasing="ease-out"
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Horizontal Bar Chart */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <IndianRupee className="w-4 h-4 text-emerald-500" />
            Price per Sqft by Type
          </div>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PRICE_PER_SQFT_BY_TYPE} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value: number) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <YAxis
                  type="category"
                  dataKey="type"
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={false}
                  tickLine={false}
                  width={90}
                />
                <Tooltip
                  formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}/sqft`, 'Price/sqft']}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border)/0.5)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="pricePerSqft" radius={[0, 4, 4, 0]} animationDuration={1200} animationEasing="ease-out">
                  {PRICE_PER_SQFT_BY_TYPE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Filter className="w-4 h-4 text-amber-500" />
            Area & Price Summary
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Area Range (sqft)</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Min', value: '500', sub: 'Flat' },
                  { label: 'Max', value: '5,000', sub: 'Villa' },
                  { label: 'Average', value: '1,820', sub: 'All Types' },
                ].map((item) => (
                  <div key={item.label} className="bg-muted/30 rounded-lg p-3 text-center">
                    <p className="text-[10px] text-muted-foreground">{item.label}</p>
                    <p className="text-lg font-bold text-foreground">{item.value}</p>
                    <p className="text-[10px] text-muted-foreground">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Price per Sqft Range</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Min', value: '₹3,900', sub: 'Gr. Noida W' },
                  { label: 'Max', value: '₹8,200', sub: 'Commercial' },
                  { label: 'Average', value: '₹5,100', sub: 'All Types' },
                ].map((item) => (
                  <div key={item.label} className="bg-muted/30 rounded-lg p-3 text-center">
                    <p className="text-[10px] text-muted-foreground">{item.label}</p>
                    <p className="text-lg font-bold text-foreground">{item.value}</p>
                    <p className="text-[10px] text-muted-foreground">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Total Price Range</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Min', value: '₹25L', sub: 'Flat, GNW' },
                  { label: 'Max', value: '₹4.2Cr', sub: 'Villa, S-150' },
                  { label: 'Average', value: '₹1.2Cr', sub: 'All Types' },
                ].map((item) => (
                  <div key={item.label} className="bg-muted/30 rounded-lg p-3 text-center">
                    <p className="text-[10px] text-muted-foreground">{item.label}</p>
                    <p className="text-lg font-bold text-foreground">{item.value}</p>
                    <p className="text-[10px] text-muted-foreground">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────

export default function NoidaAnalysisSection() {
  const [yearFilter, setYearFilter] = useState('all');
  const [visibleTypes, setVisibleTypes] = useState<Record<string, boolean>>({
    apartment: true,
    villa: true,
    plot: true,
    commercial: true,
  });
  const [isTotalAvg, setIsTotalAvg] = useState(false);
  const [activeTab, setActiveTab] = useState('timeline');

  const toggleType = useCallback((key: string) => {
    setVisibleTypes((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return (
    <section id="noida-analysis" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-50/20 to-transparent dark:via-emerald-950/10" />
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
            <BarChart3 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="gradient-text">Data Analytics</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Noida Property{' '}
            <span className="gradient-text">Intelligence</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Deep-dive analytics across sectors, property types, and price trends
          </p>
        </motion.div>

        {/* Animated Counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Total Properties', value: 45, prefix: '', suffix: '+', icon: Building2, color: 'text-emerald-500' },
            { label: 'Avg Price/sqft', value: 5100, prefix: '₹', suffix: '', icon: IndianRupee, color: 'text-amber-500' },
            { label: 'YoY Growth', value: 85, prefix: '+', suffix: '%', icon: TrendingUp, color: 'text-emerald-500', divideBy10: true },
            { label: 'Top Sector', value: 150, prefix: 'S-', suffix: '', icon: MapPin, color: 'text-amber-500' },
          ].map((stat) => (
            <Card key={stat.label} className="group hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 border-border/50 hover:border-amber-200 dark:hover:border-amber-800">
              <CardContent className="p-4 text-center">
                <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
                <p className="text-2xl sm:text-3xl font-bold text-foreground">
                  {stat.divideBy10 ? (
                    <AnimatedCounter target={stat.value} prefix={stat.prefix} suffix="" duration={1500} />
                  ) : (
                    <AnimatedCounter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} duration={1500} />
                  )}
                  {stat.divideBy10 && <span className="text-lg">.{stat.value % 10}</span>}
                  {stat.divideBy10 && <span className="text-lg">{stat.suffix}</span>}
                </p>
                <p className="text-[10px] text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-card border border-border/50 rounded-2xl p-4 sm:p-5 mb-8 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Date Range Filter */}
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-xs text-muted-foreground shrink-0">Period:</span>
              <div className="flex items-center gap-1 flex-wrap">
                {['all', '2019', '2020', '2021', '2022', '2023', '2024', '2025'].map((year) => (
                  <Button
                    key={year}
                    variant={yearFilter === year ? 'default' : 'outline'}
                    size="sm"
                    className="h-7 text-[10px] px-2"
                    onClick={() => setYearFilter(year)}
                  >
                    {year === 'all' ? 'All' : year}
                  </Button>
                ))}
              </div>
            </div>

            {/* Property Type Filter */}
            <div className="flex items-center gap-3 flex-wrap">
              <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
              {PROPERTY_TYPE_CONFIG.map((pt) => (
                <div key={pt.key} className="flex items-center gap-1.5">
                  <Checkbox
                    id={`filter-${pt.key}`}
                    checked={visibleTypes[pt.key]}
                    onCheckedChange={() => toggleType(pt.key)}
                    className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                  />
                  <Label htmlFor={`filter-${pt.key}`} className="text-xs text-muted-foreground cursor-pointer flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pt.color }} />
                    {pt.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Price Mode Toggle */}
          {activeTab === 'timeline' && (
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-border/30">
              <span className="text-xs text-muted-foreground">Price/sqft</span>
              <Switch
                checked={isTotalAvg}
                onCheckedChange={setIsTotalAvg}
                className="data-[state=checked]:bg-amber-500"
              />
              <span className="text-xs text-muted-foreground">Total Avg Price</span>
            </div>
          )}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full sm:w-auto mb-6 flex-wrap h-auto gap-1 p-1">
              <TabsTrigger value="timeline" className="text-xs sm:text-sm gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Timeline
              </TabsTrigger>
              <TabsTrigger value="sector" className="text-xs sm:text-sm gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                By Sector
              </TabsTrigger>
              <TabsTrigger value="type" className="text-xs sm:text-sm gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                By Type
              </TabsTrigger>
              <TabsTrigger value="area" className="text-xs sm:text-sm gap-1.5">
                <Warehouse className="w-3.5 h-3.5" />
                Area Analysis
              </TabsTrigger>
            </TabsList>

            <TabsContent value="timeline">
              <TimelineTab yearFilter={yearFilter} visibleTypes={visibleTypes} isTotalAvg={isTotalAvg} />
            </TabsContent>
            <TabsContent value="sector">
              <BySectorTab />
            </TabsContent>
            <TabsContent value="type">
              <ByTypeTab />
            </TabsContent>
            <TabsContent value="area">
              <AreaAnalysisTab />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
