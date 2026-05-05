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
  { year: '2020', apartment: 4780, villa: 8100, plot: 18500, commercial: 6500 },
  { year: '2021', apartment: 5400, villa: 8800, plot: 21000, commercial: 7200 },
  { year: '2022', apartment: 6100, villa: 9600, plot: 24000, commercial: 8800 },
  { year: '2023', apartment: 6800, villa: 10500, plot: 27000, commercial: 10500 },
  { year: '2024', apartment: 8500, villa: 12500, plot: 32000, commercial: 15000 },
  { year: '2025', apartment: 9200, villa: 14000, plot: 36000, commercial: 25000 },
];

const TIMELINE_DATA_TOTAL_AVG = [
  { year: '2019', apartment: 63, villa: 220, plot: 108, commercial: 155 },
  { year: '2020', apartment: 72, villa: 228, plot: 112, commercial: 162 },
  { year: '2021', apartment: 81, villa: 248, plot: 126, commercial: 180 },
  { year: '2022', apartment: 91, villa: 270, plot: 144, commercial: 220 },
  { year: '2023', apartment: 102, villa: 296, plot: 162, commercial: 262 },
  { year: '2024', apartment: 105, villa: 320, plot: 110, commercial: 150 },
  { year: '2025', apartment: 105, villa: 320, plot: 110, commercial: 150 },
];

const PROPERTY_TYPE_CONFIG = [
  { key: 'apartment', label: 'Apartments', color: '#10b981', icon: Building2 },
  { key: 'villa', label: 'Villas', color: '#f59e0b', icon: Home },
  { key: 'plot', label: 'Plots', color: '#3b82f6', icon: Landmark },
  { key: 'commercial', label: 'Commercial', color: '#f43f5e', icon: Store },
] as const;

const SECTOR_DATA = [
  { sector: 'Sector 150', avgPrice: 12050, avgArea: 1850, properties: 8, trend: 9.5, amenities: ['Metro', 'Golf Course', 'Premium Mall'], priceRange: '₹95L - ₹2.5Cr' },
  { sector: 'Sector 137', avgPrice: 10800, avgArea: 1650, properties: 6, trend: 8.2, amenities: ['Metro', 'IT Hub', 'Schools'], priceRange: '₹85L - ₹1.8Cr' },
  { sector: 'Sector 128', avgPrice: 7500, avgArea: 1350, properties: 5, trend: 7.8, amenities: ['Expressway', 'Golf Course', 'Mall'], priceRange: '₹65L - ₹2.8Cr' },
  { sector: 'Sector 104', avgPrice: 5247, avgArea: 1100, properties: 4, trend: 6.5, amenities: ['Metro', 'Market', 'Park'], priceRange: '₹42L - ₹1.1Cr' },
  { sector: 'Sector 93', avgPrice: 5800, avgArea: 1250, properties: 5, trend: 7.3, amenities: ['Expressway', 'School', 'Hospital'], priceRange: '₹48L - ₹1.6Cr' },
  { sector: 'Sector 62', avgPrice: 5500, avgArea: 1050, properties: 4, trend: 6.8, amenities: ['Metro', 'IT Sector', 'Market'], priceRange: '₹35L - ₹1.2Cr' },
  { sector: 'Sector 50', avgPrice: 6000, avgArea: 1150, properties: 5, trend: 7.1, amenities: ['Metro', 'Mall', 'School'], priceRange: '₹45L - ₹1.3Cr' },
  { sector: 'Sector 44', avgPrice: 6500, avgArea: 1200, properties: 4, trend: 8.0, amenities: ['Botanical Garden', 'Metro', 'Market'], priceRange: '₹52L - ₹1.5Cr' },
  { sector: 'Sector 18', avgPrice: 8500, avgArea: 600, properties: 3, trend: 5.5, amenities: ['Atta Market', 'Metro', 'Commercial Hub'], priceRange: '₹60L - ₹2Cr' },
  { sector: 'Sector 74', avgPrice: 7950, avgArea: 1500, properties: 5, trend: 12.0, amenities: ['Metro', 'Mall', 'School'], priceRange: '₹55L - ₹1.7Cr' },
  { sector: 'Gr. Noida West', avgPrice: 3900, avgArea: 900, properties: 6, trend: 14.2, amenities: ['Upcoming Metro', 'School', 'Market'], priceRange: '₹25L - ₹55L' },
];

const PIE_DATA = [
  { name: 'Apartment', value: 42, color: '#10b981' },
  { name: 'Villa', value: 10, color: '#f59e0b' },
  { name: 'Plot', value: 15, color: '#3b82f6' },
  { name: 'Flat', value: 22, color: '#8b5cf6' },
  { name: 'Commercial', value: 11, color: '#f43f5e' },
];

const TYPE_COMPARISON = [
  { type: 'Apartment', avgPrice: '₹1.05Cr', avgArea: '1,650 sqft', pricePerSqft: '₹9,200', availability: 25, trend: 'up', color: '#10b981' },
  { type: 'Villa', avgPrice: '₹3.2Cr', avgArea: '3,200 sqft', pricePerSqft: '₹10,000', availability: 8, trend: 'up', color: '#f59e0b' },
  { type: 'Plot', avgPrice: '₹1.1Cr', avgArea: '1,200 sqft', pricePerSqft: '₹9,200', availability: 12, trend: 'up', color: '#3b82f6' },
  { type: 'Flat', avgPrice: '₹48L', avgArea: '950 sqft', pricePerSqft: '₹5,000', availability: 18, trend: 'up', color: '#8b5cf6' },
  { type: 'Commercial', avgPrice: '₹1.5Cr', avgArea: '600 sqft', pricePerSqft: '₹25,000', availability: 5, trend: 'up', color: '#f43f5e' },
];

const RADAR_DATA = [
  { dimension: 'Affordability', Apartment: 65, Villa: 25, Plot: 45, Commercial: 20 },
  { dimension: 'Space', Apartment: 55, Villa: 95, Plot: 80, Commercial: 40 },
  { dimension: 'Investment Return', Apartment: 80, Villa: 72, Plot: 88, Commercial: 85 },
  { dimension: 'Amenities', Apartment: 90, Villa: 85, Plot: 35, Commercial: 70 },
  { dimension: 'Location Quality', Apartment: 82, Villa: 78, Plot: 55, Commercial: 90 },
  { dimension: 'Resale Value', Apartment: 88, Villa: 82, Plot: 92, Commercial: 75 },
];

const SCATTER_DATA = [
  { area: 1450, price: 85, type: 'Apartment' }, { area: 850, price: 32, type: 'Flat' },
  { area: 1650, price: 115, type: 'Apartment' }, { area: 1850, price: 145, type: 'Apartment' },
  { area: 1950, price: 195, type: 'Apartment' }, { area: 2100, price: 160, type: 'Apartment' },
  { area: 2800, price: 350, type: 'Villa' }, { area: 3200, price: 280, type: 'Villa' },
  { area: 3500, price: 380, type: 'Villa' }, { area: 2200, price: 180, type: 'Villa' },
  { area: 1200, price: 95, type: 'Plot' }, { area: 1080, price: 55, type: 'Plot' },
  { area: 1500, price: 138, type: 'Plot' }, { area: 1800, price: 165, type: 'Plot' },
  { area: 2000, price: 185, type: 'Plot' }, { area: 500, price: 120, type: 'Commercial' },
  { area: 450, price: 65, type: 'Commercial' }, { area: 600, price: 150, type: 'Commercial' },
  { area: 950, price: 48, type: 'Flat' }, { area: 1050, price: 55, type: 'Flat' },
  { area: 1500, price: 92, type: 'Apartment' }, { area: 5000, price: 420, type: 'Villa' },
];

const PRICE_PER_SQFT_BY_TYPE = [
  { type: 'Commercial', pricePerSqft: 25000, color: '#f43f5e' },
  { type: 'Villa', pricePerSqft: 10000, color: '#f59e0b' },
  { type: 'Apartment', pricePerSqft: 9200, color: '#10b981' },
  { type: 'Plot', pricePerSqft: 9200, color: '#3b82f6' },
  { type: 'Flat', pricePerSqft: 5000, color: '#8b5cf6' },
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
  'Sector 74': '#14b8a6',
  'Sector 18': '#f59e0b',
  'Sector 44': '#d97706',
  'Sector 50': '#b45309',
  'Sector 93': '#92400e',
  'Sector 62': '#78350f',
  'Sector 104': '#f43f5e',
  'Gr. Noida West': '#8b5cf6',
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
      <div className="bg-card border border-border/50 rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Clock className="w-4 h-4 text-amber-500" />
          {isTotalAvg ? 'Total Average Price (Lakhs)' : 'Avg. Price per Sq.ft'} — Noida (2019-2025)
        </div>
        <div className="w-full h-[220px] sm:h-[280px] md:h-[350px]">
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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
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
      <div className="bg-card border border-border/50 rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 text-amber-500" />
          Sector-wise Average Property Prices & Areas
        </div>
        <div className="w-full h-[240px] sm:h-[300px] md:h-[380px]">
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
        <div className="bg-card border border-border/50 rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Building2 className="w-4 h-4 text-amber-500" />
            Property Distribution by Type
          </div>
          <div className="w-full h-[220px] sm:h-[280px] md:h-[320px]">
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
        <div className="bg-card border border-border/50 rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Warehouse className="w-4 h-4 text-emerald-500" />
            Type Comparison Across Dimensions
          </div>
          <div className="w-full h-[220px] sm:h-[280px] md:h-[320px]">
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
      <div className="bg-card border border-border/50 rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Landmark className="w-4 h-4 text-amber-500" />
          Detailed Type Comparison
        </div>
        <table className="w-full text-[10px] sm:text-xs md:text-sm">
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
      <div className="bg-card border border-border/50 rounded-2xl p-3 sm:p-4 md:p-6 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Building2 className="w-4 h-4 text-amber-500" />
          Area vs Price Distribution
        </div>
        <div className="w-full h-[240px] sm:h-[300px] md:h-[380px]">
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
                  { label: 'Min', value: '450', sub: 'Commercial' },
                  { label: 'Max', value: '5,000', sub: 'Villa' },
                  { label: 'Average', value: '1,540', sub: 'All Types' },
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
                  { label: 'Max', value: '₹25,000', sub: 'Commercial' },
                  { label: 'Average', value: '₹9,200', sub: 'Apartment Avg' },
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
                  { label: 'Min', value: '₹32L', sub: 'Flat, GNW' },
                  { label: 'Max', value: '₹3.5Cr', sub: 'Luxury, S-94' },
                  { label: 'Average', value: '₹1.05Cr', sub: 'Apartment Avg' },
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
            { label: 'Total Properties', value: 68, prefix: '', suffix: '+', icon: Building2, color: 'text-emerald-500' },
            { label: 'Avg Price/sqft', value: 9200, prefix: '₹', suffix: '', icon: IndianRupee, color: 'text-amber-500' },
            { label: 'YoY Growth', value: 92, prefix: '+', suffix: '%', icon: TrendingUp, color: 'text-emerald-500', divideBy10: true },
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
