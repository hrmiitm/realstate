'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Home,
  Building2,
  LandPlot,
  Castle,
  Store,
  SlidersHorizontal,
  X,
  Bed,
  Bath,
  Maximize,
  Eye,
  ArrowRight,
  GitCompare,
  Trash2,
  Crown,
  Shield,
  Compass,
  Tag,
  ExternalLink,
  RotateCw,
  Mail,
  Heart,
  Copy,
  MessageCircle,
  Download,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from '@/components/ui/carousel';
import VirtualTour from '@/components/sections/virtual-tour';
import InterestDialog from '@/components/sections/interest-dialog';
import propertiesContent from '@content/properties.json';
import siteConfig from '@content/site.json';
import { formatPrice, formatArea, getWhatsAppUrl, getEmailUrl, getGoogleMapsUrl } from '@/lib/content-helpers';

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
  images?: string[];
  featured: boolean;
  status: string;
  amenities: string | null;
  facing: string | null;
  reraId: string | null;
  brochureUrl?: string | null;
  floorPlanUrl?: string | null;
  videoTourUrl?: string | null;
  googleMapsUrl?: string | null;
  highlights?: string[];
}

// Convert JSON properties to Property interface with IDs
const allProperties: Property[] = propertiesContent.properties.map((p: any, i: number) => ({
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
  images: p.images || [],
  featured: p.featured,
  status: p.status,
  amenities: p.amenities,
  facing: p.facing,
  reraId: p.reraId,
  brochureUrl: p.brochureUrl || null,
  floorPlanUrl: p.floorPlanUrl || null,
  videoTourUrl: p.videoTourUrl || null,
  googleMapsUrl: p.googleMapsUrl || null,
  highlights: p.highlights || [],
}));

// Extract unique cities from properties
const allCities = [...new Set(allProperties.map((p) => p.city))];

interface GalleryImage {
  label: string;
  objectPosition: string;
  overlayClass: string;
  scaleClass: string;
}

const galleryVariants: GalleryImage[] = [
  { label: 'Front View', objectPosition: 'center', overlayClass: '', scaleClass: '' },
  { label: 'Exterior', objectPosition: 'top', overlayClass: 'bg-gradient-to-b from-amber-900/20 to-transparent', scaleClass: '' },
  { label: 'Interior', objectPosition: 'bottom', overlayClass: 'bg-gradient-to-t from-amber-900/20 to-transparent', scaleClass: '' },
  { label: 'Overview', objectPosition: 'center center', overlayClass: 'bg-gradient-to-br from-amber-900/10 to-emerald-900/10', scaleClass: 'scale-110' },
];

const propertyTypes = [
  { value: 'all', label: 'All Types', icon: Home },
  { value: 'plot', label: 'Plots', icon: LandPlot },
  { value: 'flat', label: 'Flats', icon: Home },
  { value: 'villa', label: 'Villas', icon: Castle },
  { value: 'apartment', label: 'Apartments', icon: Building2 },
  { value: 'commercial', label: 'Commercial', icon: Store },
];

const statusColors: Record<string, string> = {
  available: 'bg-emerald-500',
  sold: 'bg-red-500',
  upcoming: 'bg-amber-500',
};

// formatPrice and formatArea are imported from content-helpers

// Comparison data row definition
interface ComparisonRow {
  label: string;
  icon: React.ReactNode;
  getValue: (p: Property) => string;
  getNumericValue: (p: Property) => number | null;
  bestDirection: 'lowest' | 'highest';
}

function getComparisonRows(): ComparisonRow[] {
  return [
    {
      label: 'Price',
      icon: <Tag className="w-4 h-4" />,
      getValue: (p) => formatPrice(p.price),
      getNumericValue: (p) => p.price,
      bestDirection: 'lowest',
    },
    {
      label: 'Area',
      icon: <Maximize className="w-4 h-4" />,
      getValue: (p) => formatArea(p.area),
      getNumericValue: (p) => p.area,
      bestDirection: 'highest',
    },
    {
      label: 'Bedrooms',
      icon: <Bed className="w-4 h-4" />,
      getValue: (p) => p.bedrooms ? `${p.bedrooms}` : 'N/A',
      getNumericValue: (p) => p.bedrooms,
      bestDirection: 'highest',
    },
    {
      label: 'Bathrooms',
      icon: <Bath className="w-4 h-4" />,
      getValue: (p) => p.bathrooms ? `${p.bathrooms}` : 'N/A',
      getNumericValue: (p) => p.bathrooms,
      bestDirection: 'highest',
    },
    {
      label: 'Type',
      icon: <Home className="w-4 h-4" />,
      getValue: (p) => p.type.charAt(0).toUpperCase() + p.type.slice(1),
      getNumericValue: () => null,
      bestDirection: 'highest',
    },
    {
      label: 'Location',
      icon: <MapPin className="w-4 h-4" />,
      getValue: (p) => p.location,
      getNumericValue: () => null,
      bestDirection: 'highest',
    },
    {
      label: 'City',
      icon: <Building2 className="w-4 h-4" />,
      getValue: (p) => p.city,
      getNumericValue: () => null,
      bestDirection: 'highest',
    },
    {
      label: 'Status',
      icon: <Eye className="w-4 h-4" />,
      getValue: (p) => p.status.charAt(0).toUpperCase() + p.status.slice(1),
      getNumericValue: () => null,
      bestDirection: 'highest',
    },
    {
      label: 'Facing',
      icon: <Compass className="w-4 h-4" />,
      getValue: (p) => p.facing || 'N/A',
      getNumericValue: () => null,
      bestDirection: 'highest',
    },
    {
      label: 'Amenities',
      icon: <Crown className="w-4 h-4" />,
      getValue: (p) => p.amenities || 'N/A',
      getNumericValue: () => null,
      bestDirection: 'highest',
    },
  ];
}

export default function PropertiesSection() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [city, setCity] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Gallery state
  const [galleryApi, setGalleryApi] = useState<CarouselApi>();
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Comparison state
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareDialog, setShowCompareDialog] = useState(false);

  // Virtual Tour state
  const [showVirtualTour, setShowVirtualTour] = useState(false);

  // Interest dialog state
  const [interestProperty, setInterestProperty] = useState<Property | null>(null);
  const [showInterestDialog, setShowInterestDialog] = useState(false);

  // Client-side filtering
  const properties = useMemo(() => {
    return allProperties.filter((p) => {
      const matchesSearch = !search || 
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase()) ||
        p.city.toLowerCase().includes(search.toLowerCase());
      const matchesType = type === 'all' || p.type === type;
      const matchesCity = city === 'all' || p.city === city;
      return matchesSearch && matchesType && matchesCity;
    });
  }, [search, type, city]);

  const cities = allCities;

  // Gallery index sync
  useEffect(() => {
    if (!galleryApi) return;
    const onSelect = () => {
      setGalleryIndex(galleryApi.selectedScrollSnap());
    };
    galleryApi.on('select', onSelect);
    return () => {
      galleryApi.off('select', onSelect);
    };
  }, [galleryApi]);

  // Comparison handlers
  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((pid) => pid !== id);
      }
      if (prev.length >= 3) {
        toast({
          title: 'Maximum 3 properties',
          description: 'You can compare up to 3 properties at a time.',
          variant: 'destructive',
        });
        return prev;
      }
      return [...prev, id];
    });
  };

  const clearCompare = () => {
    setCompareIds([]);
  };

  const comparedProperties = properties.filter((p) => compareIds.includes(p.id));

  // Determine best values for comparison highlighting
  const getBestIndex = (row: ComparisonRow, props: Property[]): number | null => {
    const numericValues = props.map((p) => row.getNumericValue(p));
    if (numericValues.some((v) => v === null)) return null;

    const validValues = numericValues as number[];
    if (row.bestDirection === 'lowest') {
      const min = Math.min(...validValues);
      return validValues.indexOf(min);
    }
    const max = Math.max(...validValues);
    return validValues.indexOf(max);
  };

  return (
    <section id="properties" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent dark:via-amber-950/10" />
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
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-4">
            {propertiesContent.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {propertiesContent.heading.prefix}{' '}
            <span className="gradient-text">{propertiesContent.heading.highlight}</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {propertiesContent.subtitle}
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          {/* Main Search Bar */}
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, location, or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-11 bg-card border-border/50"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="h-11 border-amber-200 dark:border-amber-800 gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>

          {/* Filter Row */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-3 p-3 sm:p-4 rounded-xl bg-card border border-border/50">
                  <div className="w-full sm:w-auto">
                    <Select value={type} onValueChange={setType}>
                      <SelectTrigger className="w-full sm:w-[160px] h-9">
                        <SelectValue placeholder="Property Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {propertyTypes.map((pt) => (
                          <SelectItem key={pt.value} value={pt.value}>
                            {pt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="w-full sm:w-auto">
                    <Select value={city} onValueChange={setCity}>
                      <SelectTrigger className="w-full sm:w-[160px] h-9">
                        <SelectValue placeholder="City" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Cities</SelectItem>
                        {cities.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearch('');
                      setType('all');
                      setCity('all');
                    }}
                    className="h-9 gap-1 text-muted-foreground"
                  >
                    <X className="w-3 h-3" />
                    Clear
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Type Quick Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 mt-3 scrollbar-hide">
            {propertyTypes.map((pt) => (
              <button
                key={pt.value}
                onClick={() => setType(pt.value)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  type === pt.value
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/25'
                    : 'bg-card border border-border/50 text-muted-foreground hover:border-amber-200 dark:hover:border-amber-800 hover:text-foreground'
                }`}
              >
                <pt.icon className="w-3.5 h-3.5" />
                {pt.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Properties Grid */}
        {properties.length === 0 ? (
          <div className="text-center py-20">
            <Building2 className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No properties found</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property, index) => {
              const isCompared = compareIds.includes(property.id);
              return (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
                  whileHover={{ y: -8 }}
                  className={`group rounded-2xl overflow-hidden bg-card border shadow-sm hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 cursor-pointer card-shine gpu-accelerated ${
                    isCompared
                      ? 'border-amber-400 dark:border-amber-500 ring-2 ring-amber-400/30'
                      : 'border-border/50 hover:border-amber-300 dark:hover:border-amber-700'
                  }`}
                  onClick={() => setSelectedProperty(property)}
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Compare Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCompare(property.id);
                      }}
                      className={`absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                        isCompared
                          ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                          : 'bg-black/40 backdrop-blur-sm text-white hover:bg-amber-500/80'
                      }`}
                      title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                    >
                      <GitCompare className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{isCompared ? 'Added' : 'Compare'}</span>
                    </button>

                    {/* Quick Interest Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setInterestProperty(property);
                        setShowInterestDialog(true);
                      }}
                      className="absolute top-3 right-[72px] sm:right-[88px] z-10 flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-emerald-600/80 backdrop-blur-sm text-white hover:bg-emerald-600 transition-all duration-200"
                      title="I'm Interested"
                    >
                      <Heart className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Interested</span>
                    </button>

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white ${statusColors[property.status] || 'bg-gray-500'}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                      </span>
                    </div>

                    {/* Type Badge */}
                    <div className="absolute bottom-12 left-3">
                      {property.featured && (
                        <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0 text-xs mb-1 shadow-lg shadow-amber-500/30 float-badge">
                          ★ Featured
                        </Badge>
                      )}
                    </div>

                    {/* Price Overlay */}
                    <div className="absolute bottom-3 left-3">
                      <p className="text-white font-bold text-xl">{formatPrice(property.price)}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                        {property.title}
                      </h3>
                      <Badge className="bg-black/5 dark:bg-white/10 text-foreground border-0 text-xs capitalize shrink-0">
                        {property.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground mb-3">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-sm truncate">{property.location}</span>
                    </div>

                    {/* Property Details */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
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

                    {/* View Button */}
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full group/btn hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-600 dark:text-amber-400 magnetic-hover"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                        <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Property Detail Dialog with Image Gallery */}
      <Dialog open={!!selectedProperty} onOpenChange={() => { setSelectedProperty(null); setShowVirtualTour(false); }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProperty && (
            <div>
              <DialogHeader>
                <DialogTitle className="text-xl">{selectedProperty.title}</DialogTitle>
              </DialogHeader>

              <div className="mt-4 space-y-6">
                {/* Image Gallery Carousel */}
                <div className="space-y-3">
                  {/* Main Carousel */}
                  <div className="relative">
                    <Carousel
                      setApi={setGalleryApi}
                      opts={{ loop: true, align: 'start' }}
                      className="w-full"
                    >
                      <CarouselContent>
                        {galleryVariants.map((variant, idx) => (
                          <CarouselItem key={idx}>
                            <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden">
                              <img
                                src={selectedProperty.image}
                                alt={`${selectedProperty.title} - ${variant.label}`}
                                className={`w-full h-full object-cover transition-transform duration-500 ${variant.scaleClass}`}
                                style={{ objectPosition: variant.objectPosition }}
                              />
                              <div className={`absolute inset-0 ${variant.overlayClass}`} />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              {/* Image label */}
                              <div className="absolute top-3 left-3">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium">
                                  {variant.label}
                                </span>
                              </div>
                              {/* Price Overlay */}
                              <div className="absolute bottom-3 left-3">
                                <p className="text-white font-bold text-2xl">{formatPrice(selectedProperty.price)}</p>
                              </div>
                              {/* Status Badge */}
                              <Badge className={`absolute top-3 right-3 ${statusColors[selectedProperty.status] || 'bg-gray-500'} text-white border-0`}>
                                {selectedProperty.status.charAt(0).toUpperCase() + selectedProperty.status.slice(1)}
                              </Badge>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      {/* Navigation Arrows */}
                      <CarouselPrevious className="left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 border-0 text-white size-9 hover:text-white" />
                      <CarouselNext className="right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 border-0 text-white size-9 hover:text-white" />
                    </Carousel>

                    {/* Image Counter */}
                    <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      {galleryIndex + 1} / {galleryVariants.length}
                    </div>
                  </div>

                  {/* Thumbnail Strip */}
                  <div className="flex gap-2 justify-center">
                    {galleryVariants.map((variant, idx) => (
                      <button
                        key={idx}
                        onClick={() => galleryApi?.scrollTo(idx)}
                        className={`relative h-16 w-24 rounded-lg overflow-hidden transition-all duration-200 ${
                          galleryIndex === idx
                            ? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-background dark:ring-offset-background'
                            : 'opacity-60 hover:opacity-80'
                        }`}
                      >
                        <img
                          src={selectedProperty.image}
                          alt={`${variant.label} thumbnail`}
                          className={`w-full h-full object-cover ${variant.scaleClass}`}
                          style={{ objectPosition: variant.objectPosition }}
                        />
                        <div className={`absolute inset-0 ${variant.overlayClass}`} />
                        <div className="absolute inset-0 bg-black/20" />
                        <span className="absolute bottom-0.5 left-0 right-0 text-[9px] text-white text-center font-medium drop-shadow-lg">
                          {variant.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Virtual Tour */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium flex items-center gap-1.5">
                      🏠 Virtual Tour
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowVirtualTour(!showVirtualTour)}
                      className={`h-8 text-xs gap-1.5 transition-all ${
                        showVirtualTour
                          ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300'
                          : ''
                      }`}
                    >
                      <RotateCw className="w-3 h-3" />
                      {showVirtualTour ? 'Hide Tour' : 'Take 360° Tour'}
                    </Button>
                  </div>
                  <AnimatePresence>
                    {showVirtualTour && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <VirtualTour
                          imageUrl={selectedProperty.image}
                          propertyName={selectedProperty.title}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-center">
                    <Maximize className="w-5 h-5 mx-auto text-amber-600 dark:text-amber-400 mb-1" />
                    <p className="text-sm font-semibold">{formatArea(selectedProperty.area)}</p>
                    <p className="text-xs text-muted-foreground">Area</p>
                  </div>
                  {selectedProperty.bedrooms && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-center">
                      <Bed className="w-5 h-5 mx-auto text-amber-600 dark:text-amber-400 mb-1" />
                      <p className="text-sm font-semibold">{selectedProperty.bedrooms}</p>
                      <p className="text-xs text-muted-foreground">Bedrooms</p>
                    </div>
                  )}
                  {selectedProperty.bathrooms && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-center">
                      <Bath className="w-5 h-5 mx-auto text-amber-600 dark:text-amber-400 mb-1" />
                      <p className="text-sm font-semibold">{selectedProperty.bathrooms}</p>
                      <p className="text-xs text-muted-foreground">Bathrooms</p>
                    </div>
                  )}
                  {selectedProperty.facing && (
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-center">
                      <Compass className="w-5 h-5 mx-auto text-amber-600 dark:text-amber-400 mb-1" />
                      <p className="text-sm font-semibold">{selectedProperty.facing}</p>
                      <p className="text-xs text-muted-foreground">Facing</p>
                    </div>
                  )}
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border/50">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-sm">{selectedProperty.location}, {selectedProperty.city}</span>
                </div>

                {/* Location Map */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium flex items-center gap-1.5">
                      📍 Location Map
                    </span>
                    <a
                      href={selectedProperty.googleMapsUrl || getGoogleMapsUrl(selectedProperty.location + ', ' + selectedProperty.city)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-medium transition-colors"
                    >
                      View Full Map
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-border/50">
                    <iframe
                      src={selectedProperty.googleMapsUrl ? selectedProperty.googleMapsUrl.replace('maps.google.com', 'maps.google.com/maps') + '&output=embed' : `https://maps.google.com/maps?q=${encodeURIComponent(selectedProperty.location + ', ' + selectedProperty.city)}&output=embed`}
                      className="w-full h-[200px] sm:h-[250px]"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${selectedProperty.location}, ${selectedProperty.city}`}
                    />
                  </div>
                </div>

                {/* Neighborhood Info */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    Nearby Places
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Schools', distance: '0.5-2 km', emoji: '🏫' },
                      { label: 'Hospitals', distance: '1-3 km', emoji: '🏥' },
                      { label: 'Shopping Mall', distance: '2-5 km', emoji: '🛍️' },
                      { label: 'Metro Station', distance: '1-4 km', emoji: '🚇' },
                      { label: 'Parks', distance: '0.5-1 km', emoji: '🌳' },
                      { label: 'Restaurants', distance: '0.5-2 km', emoji: '🍽️' },
                    ].map((place) => (
                      <div key={place.label} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100/50 dark:border-amber-800/20">
                        <span className="text-base">{place.emoji}</span>
                        <div>
                          <p className="text-xs font-medium">{place.label}</p>
                          <p className="text-[10px] text-muted-foreground">{place.distance}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selectedProperty.description}</p>
                </div>

                {/* Amenities */}
                {selectedProperty.amenities && (
                  <div>
                    <h4 className="font-semibold mb-2">Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.amenities.split(',').map((amenity) => (
                        <Badge key={amenity.trim()} variant="secondary" className="text-xs">
                          {amenity.trim()}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Highlights */}
                {selectedProperty.highlights && selectedProperty.highlights.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Crown className="w-4 h-4 text-amber-500" />
                      Key Highlights
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.highlights.map((highlight) => (
                        <Badge key={highlight} className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-0 text-xs">
                          ✓ {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* More Photos Gallery */}
                {selectedProperty.images && selectedProperty.images.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Eye className="w-4 h-4 text-amber-500" />
                      More Photos
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedProperty.images.map((img, idx) => (
                        <div key={idx} className="relative h-20 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-amber-500 transition-all">
                          <img src={img} alt={`${selectedProperty.title} photo ${idx + 1}`} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Downloads & Resources */}
                {(selectedProperty.brochureUrl || selectedProperty.floorPlanUrl || selectedProperty.videoTourUrl) && (
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Download className="w-4 h-4 text-amber-500" />
                      Downloads & Resources
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.brochureUrl && (
                        <a href={selectedProperty.brochureUrl} target="_blank" rel="noopener noreferrer" download>
                          <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-0 cursor-pointer hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors text-xs gap-1">
                            <Download className="w-3 h-3" /> Brochure PDF
                          </Badge>
                        </a>
                      )}
                      {selectedProperty.floorPlanUrl && (
                        <a href={selectedProperty.floorPlanUrl} target="_blank" rel="noopener noreferrer" download>
                          <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-0 cursor-pointer hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-xs gap-1">
                            <Download className="w-3 h-3" /> Floor Plan PDF
                          </Badge>
                        </a>
                      )}
                      {selectedProperty.videoTourUrl && (
                        <a href={selectedProperty.videoTourUrl} target="_blank" rel="noopener noreferrer">
                          <Badge className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-0 cursor-pointer hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors text-xs gap-1">
                            <ExternalLink className="w-3 h-3" /> Video Tour
                          </Badge>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* RERA ID */}
                {selectedProperty.reraId && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
                    <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-sm font-medium">RERA ID: {selectedProperty.reraId}</span>
                  </div>
                )}

                {/* CTA */}
                <div className="space-y-3">
                  <Button
                    onClick={() => {
                      setInterestProperty(selectedProperty);
                      setShowInterestDialog(true);
                    }}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 h-12"
                  >
                    Interested? Get Connected
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 h-10 text-xs"
                      onClick={() => {
                        const text = `Check out this property: ${selectedProperty.title} - ${formatPrice(selectedProperty.price)} at ${selectedProperty.location}. Contact Abhijeet Maurya for details!`;
                        navigator.clipboard.writeText(text);
                        toast({ title: 'Copied!', description: 'Property details copied to clipboard' });
                      }}
                    >
                      <Copy className="w-3.5 h-3.5 mr-1.5" />
                      Copy Details
                    </Button>
                    <a
                      href={getWhatsAppUrl(`Hi Abhijeet! I'm interested in: ${selectedProperty.title} - ${formatPrice(selectedProperty.price)} at ${selectedProperty.location}`, siteConfig.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full h-10 text-xs border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
                        <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                        WhatsApp
                      </Button>
                    </a>
                    <a
                      href={getEmailUrl(`Interest in ${selectedProperty.title} - ${formatPrice(selectedProperty.price)}`, `Hi Abhijeet,\n\nI'm interested in: ${selectedProperty.title} - ${formatPrice(selectedProperty.price)} at ${selectedProperty.location}\n\nPlease share more details.\n\nThank you`, siteConfig.email)}
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full h-10 text-xs border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/20">
                        <Mail className="w-3.5 h-3.5 mr-1.5" />
                        Email
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Floating Comparison Bar */}
      <AnimatePresence>
        {compareIds.length >= 2 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-14 sm:bottom-0 left-0 right-0 z-30 bg-background/95 backdrop-blur-md border-t border-amber-200 dark:border-amber-800 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3 sm:gap-4">
              {/* Left: Count */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                  <GitCompare className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-xs sm:text-sm">
                    {compareIds.length} Properties Selected
                  </p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">
                    Select up to 3 to compare
                  </p>
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearCompare}
                  className="text-muted-foreground hover:text-destructive gap-1 h-8 sm:h-9"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Clear</span>
                </Button>
                <Button
                  onClick={() => setShowCompareDialog(true)}
                  size="sm"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 gap-1.5 h-8 sm:h-9 text-xs sm:text-sm"
                >
                  <GitCompare className="w-3.5 h-3.5" />
                  Compare
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interest Confirmation Dialog */}
      <InterestDialog
        open={showInterestDialog}
        onOpenChange={setShowInterestDialog}
        property={interestProperty}
      />

      {/* Comparison Dialog */}
      <Dialog open={showCompareDialog} onOpenChange={setShowCompareDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center gap-2">
              <GitCompare className="w-5 h-5 text-amber-500" />
              Property Comparison
            </DialogTitle>
          </DialogHeader>

          {comparedProperties.length >= 2 && (
            <div className="mt-4 space-y-1">
              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left p-3 font-medium text-muted-foreground w-28 shrink-0">
                        Feature
                      </th>
                      {comparedProperties.map((p) => (
                        <th key={p.id} className="p-3 min-w-[200px]">
                          {/* Property Image & Title Header */}
                          <div className="space-y-2">
                            <div className="relative h-28 rounded-lg overflow-hidden">
                              <img
                                src={p.image}
                                alt={p.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              <div className="absolute bottom-2 left-2 right-2">
                                <p className="text-white font-semibold text-sm line-clamp-1">{p.title}</p>
                              </div>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {getComparisonRows().map((row) => {
                      const bestIdx = getBestIndex(row, comparedProperties);
                      return (
                        <tr key={row.label} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
                          <td className="p-3">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              {row.icon}
                              <span className="font-medium text-xs">{row.label}</span>
                            </div>
                          </td>
                          {comparedProperties.map((p, idx) => {
                            const isBest = bestIdx === idx;
                            return (
                              <td key={p.id} className="p-3 text-center">
                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${
                                  isBest
                                    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-800'
                                    : 'text-foreground'
                                }`}>
                                  {isBest && <Crown className="w-3 h-3" />}
                                  {row.getValue(p)}
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-border/50">
                      <td className="p-3" />
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-3">
                          <Button
                            size="sm"
                            onClick={() => {
                              setShowCompareDialog(false);
                              setSelectedProperty(p);
                            }}
                            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md shadow-amber-500/20"
                          >
                            <Eye className="w-3.5 h-3.5 mr-1.5" />
                            View Details
                          </Button>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3" />
                      {comparedProperties.map((p) => (
                        <td key={`cta-${p.id}`} className="p-3 pt-1">
                          <a
                            href={`https://wa.me/918182838799?text=${encodeURIComponent(`Hi Abhijeet! I'm interested in: ${p.title} - ${formatPrice(p.price)} at ${p.location}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block"
                          >
                            <Button variant="outline" size="sm" className="w-full border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
                              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                              Interested
                            </Button>
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-4 pt-4 pb-2">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Crown className="w-3 h-3 text-emerald-500" />
                  <span>Best value in category</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-3 h-3 rounded-sm bg-emerald-50 dark:bg-emerald-900/30 ring-1 ring-emerald-200 dark:ring-emerald-800" />
                  <span>Highlighted = recommended</span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
