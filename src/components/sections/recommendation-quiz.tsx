'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LandPlot,
  Home,
  Castle,
  Building2,
  Store,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  MapPin,
  IndianRupee,
  Clock,
  Target,
  Sparkles,
  Bed,
  Bath,
  Maximize,
  Eye,
  MessageCircle,
  Search,
  X,
  Zap,
  TrendingUp,
  MapPinned,
  Ruler,
  Trophy,
  Star,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import propertiesContent from '@content/properties.json';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Property {
  id: string;
  title: string;
  type: string;
  location: string;
  city: string;
  price: number;
  area: number;
  bedrooms: number | null;
  bathrooms: number | null;
  description: string;
  image: string;
  featured: boolean;
  status: string;
  amenities: string | null;
  facing: string | null;
  reraId: string | null;
}

// Convert JSON properties to Property interface with IDs
const allProperties: Property[] = propertiesContent.properties.map((p, i) => ({
  id: `prop-${i}`,
  title: p.title,
  type: p.type,
  location: p.location,
  city: p.city,
  price: p.price,
  area: p.area,
  bedrooms: p.bedrooms,
  bathrooms: p.bathrooms,
  description: p.description,
  image: p.image,
  featured: p.featured,
  status: p.status,
  amenities: p.amenities,
  facing: p.facing,
  reraId: p.reraId,
}));

interface QuizAnswers {
  budget: string;
  propertyType: string;
  location: string;
  priority: string;
  timeline: string;
}

interface ScoredProperty extends Property {
  matchScore: number;
  matchDetails: string[];
}

// ─── Constants ───────────────────────────────────────────────────────────────

const BUDGET_OPTIONS = [
  { value: 'under50l', label: 'Under ₹50L', min: 0, max: 5000000, icon: IndianRupee },
  { value: '50l-1cr', label: '₹50L - ₹1Cr', min: 5000000, max: 10000000, icon: IndianRupee },
  { value: '1cr-2cr', label: '₹1Cr - ₹2Cr', min: 10000000, max: 20000000, icon: IndianRupee },
  { value: '2cr-5cr', label: '₹2Cr - ₹5Cr', min: 20000000, max: 50000000, icon: IndianRupee },
  { value: '5cr+', label: '₹5Cr+', min: 50000000, max: Infinity, icon: IndianRupee },
];

const PROPERTY_TYPE_OPTIONS = [
  { value: 'plot', label: 'Plot', icon: LandPlot, description: 'Open land for construction' },
  { value: 'flat', label: 'Flat', icon: Home, description: 'Modern apartment living' },
  { value: 'villa', label: 'Villa', icon: Castle, description: 'Luxury independent homes' },
  { value: 'apartment', label: 'Apartment', icon: Building2, description: 'Multi-story residences' },
  { value: 'commercial', label: 'Commercial', icon: Store, description: 'Business & office spaces' },
];

const LOCATION_OPTIONS = [
  { value: 'Gurgaon', label: 'Gurgaon', emoji: '🏙️' },
  { value: 'Noida', label: 'Noida', emoji: '🌐' },
  { value: 'Faridabad', label: 'Faridabad', emoji: '🌳' },
  { value: 'Delhi', label: 'Delhi', emoji: '🏛️' },
  { value: 'Any', label: 'Any Location', emoji: '📍' },
];

const PRIORITY_OPTIONS = [
  { value: 'price', label: 'Price', icon: IndianRupee, color: 'from-amber-400 to-amber-600' },
  { value: 'location', label: 'Location', icon: MapPinned, color: 'from-emerald-400 to-emerald-600' },
  { value: 'amenities', label: 'Amenities', icon: Sparkles, color: 'from-violet-400 to-violet-600' },
  { value: 'size', label: 'Size', icon: Ruler, color: 'from-sky-400 to-sky-600' },
  { value: 'investment', label: 'Investment Returns', icon: TrendingUp, color: 'from-rose-400 to-rose-600' },
];

const TIMELINE_OPTIONS = [
  { value: 'immediately', label: 'Immediately', icon: Zap, description: 'Ready to buy now' },
  { value: '1-3months', label: '1-3 Months', icon: Clock, description: 'Planning soon' },
  { value: '3-6months', label: '3-6 Months', icon: Target, description: 'Mid-term planning' },
  { value: 'browsing', label: 'Just Browsing', icon: Search, description: 'Exploring options' },
];

const TOTAL_STEPS = 5;

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(1)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

function formatArea(area: number): string {
  return `${area.toLocaleString('en-IN')} Sq Ft`;
}

function calculateMatchScore(property: Property, answers: QuizAnswers): ScoredProperty {
  let score = 0;
  const details: string[] = [];

  // Budget match (30 points)
  const budgetOption = BUDGET_OPTIONS.find((b) => b.value === answers.budget);
  if (budgetOption) {
    if (property.price >= budgetOption.min && property.price <= budgetOption.max) {
      score += 30;
      details.push('Within budget');
    } else if (
      property.price < budgetOption.min &&
      budgetOption.min > 0 &&
      property.price >= budgetOption.min * 0.8
    ) {
      score += 20;
      details.push('Slightly under budget');
    } else if (
      property.price > budgetOption.max &&
      budgetOption.max !== Infinity &&
      property.price <= budgetOption.max * 1.2
    ) {
      score += 15;
      details.push('Slightly over budget');
    } else {
      score += 5;
      details.push('Outside budget range');
    }
  } else {
    score += 15; // skipped
    details.push('Budget not specified');
  }

  // Property type match (25 points)
  if (answers.propertyType) {
    if (property.type.toLowerCase() === answers.propertyType.toLowerCase()) {
      score += 25;
      details.push('Exact type match');
    } else {
      score += 5;
      details.push('Different property type');
    }
  } else {
    score += 12;
    details.push('Type not specified');
  }

  // Location match (25 points)
  if (answers.location && answers.location !== 'Any') {
    if (property.city.toLowerCase() === answers.location.toLowerCase()) {
      score += 25;
      details.push('Preferred location');
    } else {
      score += 5;
      details.push('Different location');
    }
  } else {
    score += 15;
    details.push('Any location accepted');
  }

  // Priority match (15 points)
  if (answers.priority) {
    switch (answers.priority) {
      case 'price':
        // Already scored in budget
        score += budgetOption && property.price >= budgetOption.min && property.price <= budgetOption.max ? 15 : 5;
        details.push(budgetOption && property.price >= budgetOption.min && property.price <= budgetOption.max ? 'Best value pick' : 'May stretch budget');
        break;
      case 'location':
        score += (answers.location && answers.location !== 'Any' && property.city.toLowerCase() === answers.location.toLowerCase()) ? 15 : 8;
        details.push((answers.location && answers.location !== 'Any' && property.city.toLowerCase() === answers.location.toLowerCase()) ? 'Prime location' : 'Decent area');
        break;
      case 'amenities':
        score += property.amenities ? 15 : 5;
        details.push(property.amenities ? 'Rich amenities' : 'Basic amenities');
        break;
      case 'size':
        score += property.area > 1500 ? 15 : property.area > 800 ? 10 : 5;
        details.push(property.area > 1500 ? 'Spacious property' : property.area > 800 ? 'Good size' : 'Compact');
        break;
      case 'investment':
        score += property.featured ? 15 : property.status === 'available' ? 10 : 5;
        details.push(property.featured ? 'High investment potential' : 'Steady value');
        break;
    }
  } else {
    score += 7;
    details.push('No priority set');
  }

  // Timeline match (5 points)
  if (answers.timeline) {
    if (answers.timeline === 'immediately' && property.status === 'available') {
      score += 5;
      details.push('Ready to move');
    } else if (answers.timeline === 'browsing') {
      score += 3;
      details.push('Good for browsing');
    } else {
      score += 4;
      details.push('Timeline compatible');
    }
  } else {
    score += 2;
  }

  // Bonus for featured
  if (property.featured) {
    score = Math.min(100, score + 3);
  }

  return {
    ...property,
    matchScore: Math.min(100, Math.max(0, score)),
    matchDetails: details,
  };
}

// ─── Floating Particles Background ──────────────────────────────────────────

function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 4,
        opacity: Math.random() * 0.3 + 0.1,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 2 === 0 ? 'oklch(0.55 0.15 50)' : 'oklch(0.62 0.15 160)',
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, p.id % 2 === 0 ? 15 : -15, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// ─── Step Components ─────────────────────────────────────────────────────────

function StepBudget({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 mb-2">
          <IndianRupee className="w-7 h-7 text-amber-600 dark:text-amber-400" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold">What&apos;s your budget?</h3>
        <p className="text-muted-foreground text-sm">Select your comfortable price range</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
        {BUDGET_OPTIONS.map((option) => {
          const isSelected = value === option.value;
          return (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChange(option.value)}
              className={`relative p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
                isSelected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-lg shadow-amber-500/20'
                  : 'border-border/50 bg-card hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="budget-indicator"
                  className="absolute top-2 right-2 w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  <Sparkles className="w-3 h-3 text-white" />
                </motion.div>
              )}
              <span className="font-bold text-lg block">{option.label}</span>
              <span className="text-xs text-muted-foreground">
                {option.value === '5cr+' ? 'Premium luxury segment' :
                 option.value === 'under50l' ? 'Affordable segment' :
                 option.value === '50l-1cr' ? 'Mid-range segment' :
                 option.value === '1cr-2cr' ? 'Premium segment' :
                 'Luxury segment'}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepPropertyType({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 mb-2">
          <Home className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold">What type of property?</h3>
        <p className="text-muted-foreground text-sm">Choose the property style that suits you</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
        {PROPERTY_TYPE_OPTIONS.map((option) => {
          const isSelected = value === option.value;
          const Icon = option.icon;
          return (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onChange(option.value)}
              className={`relative p-5 rounded-2xl border-2 transition-all duration-200 text-center group ${
                isSelected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-lg shadow-amber-500/20'
                  : 'border-border/50 bg-card hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md'
              }`}
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-3 transition-colors duration-200 ${
                  isSelected
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 group-hover:bg-amber-200 dark:group-hover:bg-amber-900/50'
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <span className="font-bold block">{option.label}</span>
              <span className="text-xs text-muted-foreground block mt-0.5">{option.description}</span>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepLocation({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 mb-2">
          <MapPin className="w-7 h-7 text-amber-600 dark:text-amber-400" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold">Preferred location?</h3>
        <p className="text-muted-foreground text-sm">Where would you like your property?</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
        {LOCATION_OPTIONS.map((option) => {
          const isSelected = value === option.value;
          return (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onChange(option.value)}
              className={`relative p-4 rounded-2xl border-2 transition-all duration-200 text-center ${
                isSelected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-lg shadow-amber-500/20'
                  : 'border-border/50 bg-card hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md'
              }`}
            >
              <span className="text-2xl block mb-2">{option.emoji}</span>
              <span className="font-bold text-sm block">{option.label}</span>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepPriority({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 mb-2">
          <Target className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold">What matters most?</h3>
        <p className="text-muted-foreground text-sm">Pick your top priority when choosing a property</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
        {PRIORITY_OPTIONS.map((option) => {
          const isSelected = value === option.value;
          const Icon = option.icon;
          return (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChange(option.value)}
              className={`relative flex items-center gap-2.5 px-5 py-3 rounded-full border-2 transition-all duration-200 ${
                isSelected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-lg shadow-amber-500/20'
                  : 'border-border/50 bg-card hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br ${option.color} text-white`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-semibold text-sm">{option.label}</span>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  <Sparkles className="w-4 h-4 text-amber-500 ml-1" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepTimeline({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 mb-2">
          <Clock className="w-7 h-7 text-amber-600 dark:text-amber-400" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold">When do you need it?</h3>
        <p className="text-muted-foreground text-sm">Your buying timeline helps us suggest better</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
        {TIMELINE_OPTIONS.map((option) => {
          const isSelected = value === option.value;
          const Icon = option.icon;
          return (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChange(option.value)}
              className={`relative p-4 rounded-2xl border-2 transition-all duration-200 text-left flex items-center gap-4 ${
                isSelected
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-lg shadow-amber-500/20'
                  : 'border-border/50 bg-card hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  isSelected
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold block">{option.label}</span>
                <span className="text-xs text-muted-foreground">{option.description}</span>
              </div>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute top-2 right-2 w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center"
                >
                  <Sparkles className="w-3 h-3 text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Results Card ────────────────────────────────────────────────────────────

function ResultCard({
  property,
  rank,
}: {
  property: ScoredProperty;
  rank: number;
}) {
  const scrollToProperties = () => {
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const rankBadge = rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉';
  const scoreColor =
    property.matchScore >= 70
      ? 'text-emerald-600 dark:text-emerald-400'
      : property.matchScore >= 40
        ? 'text-amber-600 dark:text-amber-400'
        : 'text-orange-600 dark:text-orange-400';

  const scoreBg =
    property.matchScore >= 70
      ? 'from-emerald-500 to-emerald-600'
      : property.matchScore >= 40
        ? 'from-amber-500 to-amber-600'
        : 'from-orange-500 to-orange-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: rank * 0.15 }}
      className="group relative rounded-2xl overflow-hidden bg-card border border-border/50 shadow-sm hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 card-shine"
    >
      {/* Match Score Overlay */}
      <div className="absolute top-3 right-3 z-10">
        <div className="relative">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r ${scoreBg} text-white font-bold text-sm shadow-lg`}
          >
            <Trophy className="w-3.5 h-3.5" />
            {property.matchScore}% Match
          </div>
        </div>
      </div>

      {/* Rank Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="text-2xl drop-shadow-lg">{rankBadge}</span>
      </div>

      {/* Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Price */}
        <div className="absolute bottom-3 left-3">
          <p className="text-white font-bold text-xl">{formatPrice(property.price)}</p>
        </div>

        {/* Status */}
        <div className="absolute bottom-3 right-3">
          <Badge
            className={`border-0 text-white text-xs ${
              property.status === 'available'
                ? 'bg-emerald-500'
                : property.status === 'upcoming'
                  ? 'bg-amber-500'
                  : 'bg-red-500'
            }`}
          >
            {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h4 className="font-bold text-lg group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
            {property.title}
          </h4>
          <Badge className="bg-black/5 dark:bg-white/10 text-foreground border-0 text-xs capitalize shrink-0">
            {property.type}
          </Badge>
        </div>

        <div className="flex items-center gap-1 text-muted-foreground mb-3">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="text-sm truncate">{property.location}</span>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Maximize className="w-3.5 h-3.5" />
            <span>{formatArea(property.area)}</span>
          </div>
          {property.bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5" />
              <span>{property.bedrooms} Bed</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5" />
              <span>{property.bathrooms} Bath</span>
            </div>
          )}
        </div>

        {/* Match Details */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {property.matchDetails.slice(0, 3).map((detail) => (
            <Badge key={detail} variant="secondary" className="text-[10px] px-2 py-0.5">
              {detail}
            </Badge>
          ))}
        </div>

        {/* Match Score Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Match Score</span>
            <span className={`font-bold ${scoreColor}`}>{property.matchScore}%</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${property.matchScore}%` }}
              transition={{ duration: 1, delay: rank * 0.15 + 0.3, ease: 'easeOut' }}
              className={`h-full rounded-full bg-gradient-to-r ${scoreBg}`}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            onClick={scrollToProperties}
            variant="outline"
            size="sm"
            className="flex-1 text-xs h-9"
          >
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            View Details
          </Button>
          <Button
            onClick={scrollToContact}
            size="sm"
            className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md shadow-amber-500/25 text-xs h-9"
          >
            <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
            I&apos;m Interested
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function RecommendationQuiz() {
  const [currentStep, setCurrentStep] = useState(0); // 0-4 for steps, 5 for results
  const [answers, setAnswers] = useState<QuizAnswers>({
    budget: '',
    propertyType: '',
    location: '',
    priority: '',
    timeline: '',
  });
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const fetchProperties = useCallback(() => {
    setLoading(true);
    // Use a small timeout to show loading state briefly
    setTimeout(() => {
      try {
        const filtered = allProperties.filter((p) => {
          // Filter by property type
          if (answers.propertyType && p.type.toLowerCase() !== answers.propertyType.toLowerCase()) {
            return false;
          }
          // Filter by location
          if (answers.location && answers.location !== 'Any' && p.city.toLowerCase() !== answers.location.toLowerCase()) {
            return false;
          }
          // Filter by budget
          const budgetOption = BUDGET_OPTIONS.find((b) => b.value === answers.budget);
          if (budgetOption) {
            if (budgetOption.min > 0 && p.price < budgetOption.min) return false;
            if (budgetOption.max !== Infinity && p.price > budgetOption.max) return false;
          }
          return true;
        });
        // If no matches after filtering, use all properties for scoring
        setProperties(filtered.length > 0 ? filtered : allProperties);
      } catch (error) {
        console.error('Error filtering properties:', error);
        setProperties(allProperties);
      } finally {
        setLoading(false);
      }
    }, 600);
  }, [answers]);

  const scoredProperties = useMemo(() => {
    return properties
      .map((p) => calculateMatchScore(p, answers))
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [properties, answers]);

  const topProperties = useMemo(() => scoredProperties.slice(0, 3), [scoredProperties]);

  const goToResults = useCallback(() => {
    setDirection(1);
    setCurrentStep(5);
    fetchProperties();
  }, [fetchProperties]);

  const goNext = useCallback(() => {
    if (currentStep < TOTAL_STEPS - 1) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    } else {
      goToResults();
    }
  }, [currentStep, goToResults]);

  const goBack = useCallback(() => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
    }
  }, [currentStep]);

  const retakeQuiz = useCallback(() => {
    setDirection(-1);
    setCurrentStep(0);
    setAnswers({
      budget: '',
      propertyType: '',
      location: '',
      priority: '',
      timeline: '',
    });
    setProperties([]);
  }, []);

  const skipStep = useCallback(() => {
    goNext();
  }, [goNext]);

  const updateAnswer = useCallback((key: keyof QuizAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }, []);

  const currentAnswer = useMemo(() => {
    switch (currentStep) {
      case 0: return answers.budget;
      case 1: return answers.propertyType;
      case 2: return answers.location;
      case 3: return answers.priority;
      case 4: return answers.timeline;
      default: return '';
    }
  }, [currentStep, answers]);

  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100;

  const stepLabels = ['Budget', 'Type', 'Location', 'Priority', 'Timeline'];

  if (!mounted) return null;

  // ─── Results View ─────────────────────────────────────────────────────────

  if (currentStep === 5) {
    return (
      <section className="py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/30 via-transparent to-emerald-50/20 dark:from-amber-950/10 dark:via-transparent dark:to-emerald-950/10" />
        <FloatingParticles />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium mb-4">
              <Star className="w-4 h-4" />
              AI-Powered Recommendations
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Your <span className="gradient-text">Perfect Match</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Based on your preferences, here are the top properties that match your requirements
            </p>

            {/* Summary of answers */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {answers.budget && (
                <Badge className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-0 gap-1.5">
                  <IndianRupee className="w-3 h-3" />
                  {BUDGET_OPTIONS.find((b) => b.value === answers.budget)?.label}
                </Badge>
              )}
              {answers.propertyType && (
                <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-0 gap-1.5 capitalize">
                  <Home className="w-3 h-3" />
                  {answers.propertyType}
                </Badge>
              )}
              {answers.location && (
                <Badge className="bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 border-0 gap-1.5">
                  <MapPin className="w-3 h-3" />
                  {answers.location}
                </Badge>
              )}
              {answers.priority && (
                <Badge className="bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border-0 gap-1.5 capitalize">
                  <Target className="w-3 h-3" />
                  {answers.priority}
                </Badge>
              )}
              {answers.timeline && (
                <Badge className="bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 border-0 gap-1.5">
                  <Clock className="w-3 h-3" />
                  {TIMELINE_OPTIONS.find((t) => t.value === answers.timeline)?.label}
                </Badge>
              )}
            </div>
          </motion.div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 rounded-full border-4 border-amber-200 dark:border-amber-800 border-t-amber-500 mb-4"
              />
              <p className="text-muted-foreground font-medium">Finding your perfect match...</p>
            </div>
          )}

          {/* Results */}
          {!loading && topProperties.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {topProperties.map((property, index) => (
                <ResultCard key={property.id} property={property} rank={index + 1} />
              ))}
            </div>
          )}

          {/* No Matches */}
          {!loading && topProperties.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16 max-w-md mx-auto"
            >
              <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-amber-500" />
              </div>
              <h3 className="text-2xl font-bold mb-3">No exact matches found</h3>
              <p className="text-muted-foreground mb-6">
                Don&apos;t worry! We have many more properties. Let Abhijeet help you find the perfect one with a personalized search.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={retakeQuiz}
                  variant="outline"
                  className="gap-2 border-amber-200 dark:border-amber-800"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </Button>
                <a
                  href="https://wa.me/918182838799?text=Hi%20Abhijeet!%20I%20took%20the%20property%20quiz%20but%20didn%27t%20find%20a%20match.%20Can%20you%20help%20me%20find%20the%20right%20property%3F"
                  aria-label="Contact Abhijeet on WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Contact Abhijeet
                  </Button>
                </a>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          {!loading && topProperties.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
            >
              <Button
                onClick={retakeQuiz}
                variant="outline"
                size="lg"
                className="gap-2 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/20"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </Button>
              <Button
                onClick={() => document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-600 hover:to-emerald-600 text-white shadow-lg shadow-amber-500/25 gap-2"
              >
                Explore All Properties
                <ChevronRight className="w-4 h-4" />
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    );
  }

  // ─── Quiz Steps View ──────────────────────────────────────────────────────

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/30 via-transparent to-emerald-50/20 dark:from-amber-950/10 dark:via-transparent dark:to-emerald-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <FloatingParticles />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-4">
            Find Your Perfect Property
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Property <span className="gradient-text">Recommendation Quiz</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Answer a few quick questions and let us find the best properties tailored just for you
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">
              Step {currentStep + 1} of {TOTAL_STEPS}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {stepLabels[currentStep]}
            </span>
          </div>

          {/* Progress Track */}
          <div className="relative h-3 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                background: 'linear-gradient(90deg, oklch(0.55 0.15 50), oklch(0.62 0.15 160))',
              }}
              initial={{ width: '0%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
            {/* Glow on progress edge */}
            <motion.div
              className="absolute top-0 bottom-0 w-6 rounded-full"
              style={{
                background: 'linear-gradient(90deg, oklch(0.62 0.15 160), transparent)',
                filter: 'blur(4px)',
              }}
              initial={{ left: '0%' }}
              animate={{ left: `calc(${progressPercent}% - 12px)` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {/* Step Indicators */}
          <div className="flex items-center justify-between mt-3">
            {stepLabels.map((label, i) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    i < currentStep
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                      : i === currentStep
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/30 scale-110'
                        : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {i < currentStep ? '✓' : i + 1}
                </div>
                <span
                  className={`text-[10px] font-medium transition-colors hidden sm:block ${
                    i <= currentStep ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Card */}
        <motion.div
          layout
          className="relative rounded-2xl bg-card border border-border/50 shadow-xl p-6 sm:p-10 overflow-hidden"
        >
          {/* Subtle decoration */}
          <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-amber-100/50 dark:bg-amber-900/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-emerald-100/50 dark:bg-emerald-900/10 blur-3xl pointer-events-none" />

          <div className="relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                {currentStep === 0 && (
                  <StepBudget value={answers.budget} onChange={(v) => updateAnswer('budget', v)} />
                )}
                {currentStep === 1 && (
                  <StepPropertyType value={answers.propertyType} onChange={(v) => updateAnswer('propertyType', v)} />
                )}
                {currentStep === 2 && (
                  <StepLocation value={answers.location} onChange={(v) => updateAnswer('location', v)} />
                )}
                {currentStep === 3 && (
                  <StepPriority value={answers.priority} onChange={(v) => updateAnswer('priority', v)} />
                )}
                {currentStep === 4 && (
                  <StepTimeline value={answers.timeline} onChange={(v) => updateAnswer('timeline', v)} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="relative flex items-center justify-between mt-8 pt-6 border-t border-border/50">
            <div>
              {currentStep > 0 ? (
                <Button
                  variant="outline"
                  onClick={goBack}
                  className="gap-2 border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
              ) : (
                <div />
              )}
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={skipStep}
                className="text-muted-foreground hover:text-foreground gap-1"
              >
                Skip
                <X className="w-3.5 h-3.5" />
              </Button>

              <Button
                onClick={goNext}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 gap-2 min-w-[120px]"
              >
                {currentStep === TOTAL_STEPS - 1 ? (
                  <>
                    <Sparkles className="w-4 h-4" />
                    See Results
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { RecommendationQuiz };
