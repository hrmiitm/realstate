'use client';

import { useState, useMemo, useEffect } from 'react';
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
  Crown,
  Shield,
  Compass,
  ExternalLink,
  MessageCircle,
  Download,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import propertiesContent from '@content/properties.json';
import siteConfig from '@content/site.json';
import { formatPrice, formatArea, getWhatsAppUrl, getGoogleMapsUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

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
  brochureUrl?: string | null;
  floorPlanUrl?: string | null;
  videoTourUrl?: string | null;
  googleMapsUrl?: string | null;
  highlights?: string[];
}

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

const allCities = [...new Set(allProperties.map((p) => p.city))];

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

export default function PropertiesSection() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [city, setCity] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const { trackPropertySearch, trackPropertyFilter, trackPropertyView, trackWhatsAppOpen, trackDownload, trackClick } = useTracer();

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

  // Debounced search tracking
  useEffect(() => {
    if (!search) return;
    const timer = setTimeout(() => {
      trackPropertySearch(search, properties.length);
    }, 500);
    return () => clearTimeout(timer);
  }, [search, properties.length, trackPropertySearch]);

  return (
    <section id="properties" className="py-16 sm:py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent dark:via-amber-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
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
        </div>

        {/* Search & Filters */}
        <div className="mb-8 reveal">
          {/* Search Bar */}
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, location, or city..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
                className="pl-10 h-11 bg-card border-border/50"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => { setShowFilters(!showFilters); trackClick('properties', showFilters ? 'Hide filters' : 'Show filters'); }}
              className="h-11 border-amber-200 dark:border-amber-800 gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="flex flex-wrap gap-3 p-3 sm:p-4 rounded-xl bg-card border border-border/50 mb-4">
              <div className="w-full sm:w-auto">
                <Select value={type} onValueChange={(val) => { setType(val); trackPropertyFilter('type', val); }}>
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
                <Select value={city} onValueChange={(val) => { setCity(val); trackPropertyFilter('city', val); }}>
                  <SelectTrigger className="w-full sm:w-[160px] h-9">
                    <SelectValue placeholder="City" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Cities</SelectItem>
                    {allCities.map((c) => (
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
                onClick={() => { setSearch(''); setType('all'); setCity('all'); trackClick('properties', 'Clear filters'); }}
                className="h-9 gap-1 text-muted-foreground"
              >
                <X className="w-3 h-3" />
                Clear
              </Button>
            </div>
          )}

          {/* Type Quick Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {propertyTypes.map((pt) => (
              <button
                key={pt.value}
                onClick={() => { setType(pt.value); trackPropertyFilter('type', pt.value); }}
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
        </div>

        {/* Properties Grid */}
        {properties.length === 0 ? (
          <div className="text-center py-20">
            <Building2 className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No properties found</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <div
                key={property.id}
                className="group rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-amber-300 dark:hover:border-amber-700 shadow-sm card-hover cursor-pointer"
                onClick={() => { setSelectedProperty(property); trackPropertyView(property.id, property.title, { type: property.type, price: property.price, city: property.city }); }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Status Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white ${statusColors[property.status] || 'bg-gray-500'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                    </span>
                  </div>

                  {/* Featured Badge */}
                  {property.featured && (
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0 text-xs shadow-lg shadow-amber-500/30">
                        Featured
                      </Badge>
                    </div>
                  )}

                  {/* Price Overlay */}
                  <div className="absolute bottom-3 left-3">
                    <p className="text-white font-bold text-xl">{formatPrice(property.price)}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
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
                  <div className="mt-4 pt-3 border-t border-border/50 flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 group/btn hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-600 dark:text-amber-400"
                    >
                      <Eye className="w-4 h-4 mr-1.5" />
                      Details
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </Button>
                    <a
                      href={getWhatsAppUrl(
                        `Hi Abhijeet! I'm interested in: ${property.title} - ${formatPrice(property.price)} at ${property.location}`,
                        siteConfig.whatsapp
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => { e.stopPropagation(); trackWhatsAppOpen(`Property card: ${property.title}`); }}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Property Detail Dialog */}
      <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProperty && (
            <div>
              <DialogHeader>
                <DialogTitle className="text-xl">{selectedProperty.title}</DialogTitle>
              </DialogHeader>

              <div className="mt-4 space-y-5">
                {/* Single Image */}
                <div className="relative h-56 sm:h-72 rounded-xl overflow-hidden">
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <p className="text-white font-bold text-2xl">{formatPrice(selectedProperty.price)}</p>
                  </div>
                  <Badge className={`absolute top-3 left-3 ${statusColors[selectedProperty.status] || 'bg-gray-500'} text-white border-0`}>
                    {selectedProperty.status.charAt(0).toUpperCase() + selectedProperty.status.slice(1)}
                  </Badge>
                  <Badge className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white border-0 capitalize">
                    {selectedProperty.type}
                  </Badge>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                <div className="flex items-center justify-between p-3 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-sm">{selectedProperty.location}, {selectedProperty.city}</span>
                  </div>
                  <a
                    href={selectedProperty.googleMapsUrl || getGoogleMapsUrl(selectedProperty.location + ', ' + selectedProperty.city)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-medium transition-colors shrink-0"
                  >
                    Map
                    <ExternalLink className="w-3 h-3" />
                  </a>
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
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Downloads */}
                {(selectedProperty.brochureUrl || selectedProperty.floorPlanUrl || selectedProperty.videoTourUrl) && (
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Download className="w-4 h-4 text-amber-500" />
                      Downloads
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.brochureUrl && (
                        <a href={selectedProperty.brochureUrl} target="_blank" rel="noopener noreferrer" download onClick={() => trackDownload('brochure', selectedProperty.title)}>
                          <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-0 cursor-pointer hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors text-xs gap-1">
                            <Download className="w-3 h-3" /> Brochure PDF
                          </Badge>
                        </a>
                      )}
                      {selectedProperty.floorPlanUrl && (
                        <a href={selectedProperty.floorPlanUrl} target="_blank" rel="noopener noreferrer" download onClick={() => trackDownload('floorplan', selectedProperty.title)}>
                          <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-0 cursor-pointer hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors text-xs gap-1">
                            <Download className="w-3 h-3" /> Floor Plan
                          </Badge>
                        </a>
                      )}
                      {selectedProperty.videoTourUrl && (
                        <a href={selectedProperty.videoTourUrl} target="_blank" rel="noopener noreferrer">
                          <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-0 cursor-pointer hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors text-xs gap-1">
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

                {/* CTA - Enquire on WhatsApp */}
                <a
                  href={getWhatsAppUrl(
                    `Hi Abhijeet! I'm interested in: ${selectedProperty.title} - ${formatPrice(selectedProperty.price)} at ${selectedProperty.location}`,
                    siteConfig.whatsapp
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppOpen(`Detail dialog: ${selectedProperty.title}`)}
                  className="block"
                >
                  <Button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 h-12">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Enquire on WhatsApp
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
