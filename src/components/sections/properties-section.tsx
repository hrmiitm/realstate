'use client';

import { useState, useEffect, useCallback } from 'react';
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
  Loader2,
  Share2,
  MessageCircle,
  Copy,
  Check,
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

export default function PropertiesSection() {
  const { toast } = useToast();
  const [properties, setProperties] = useState<Property[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [city, setCity] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (type !== 'all') params.set('type', type);
      if (city !== 'all') params.set('city', city);

      const res = await fetch(`/api/properties?${params.toString()}`);
      const data = await res.json();
      setProperties(data.properties || []);
      if (data.cities) setCities(data.cities);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  }, [search, type, city]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="properties" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent dark:via-amber-950/10" />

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
            Featured Properties
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Explore My{' '}
            <span className="gradient-text">Property Listings</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked properties across premium locations. Find your perfect investment or dream home.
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
                <div className="flex flex-wrap gap-3 p-4 rounded-xl bg-card border border-border/50">
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger className="w-[160px] h-9">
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

                  <Select value={city} onValueChange={setCity}>
                    <SelectTrigger className="w-[160px] h-9">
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
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-card border border-border/50 animate-pulse">
                <div className="h-52 bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                  <div className="flex gap-4">
                    <div className="h-4 bg-muted rounded w-16" />
                    <div className="h-4 bg-muted rounded w-16" />
                    <div className="h-4 bg-muted rounded w-16" />
                  </div>
                  <div className="h-10 bg-muted rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20">
            <Building2 className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No properties found</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl overflow-hidden bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedProperty(property)}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Status Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-white ${statusColors[property.status] || 'bg-gray-500'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                    </span>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                    {property.featured && (
                      <Badge className="bg-amber-500 text-white border-0 text-xs">
                        ★ Featured
                      </Badge>
                    )}
                    <Badge className="bg-black/50 backdrop-blur-sm text-white border-0 text-xs capitalize">
                      {property.type}
                    </Badge>
                  </div>

                  {/* Price Overlay */}
                  <div className="absolute bottom-3 left-3">
                    <p className="text-white font-bold text-xl">{formatPrice(property.price)}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                    {property.title}
                  </h3>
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
                      className="w-full group/btn hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-600 dark:text-amber-400"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </motion.div>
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

              <div className="mt-4 space-y-6">
                {/* Image */}
                <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden">
                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-bold text-2xl">{formatPrice(selectedProperty.price)}</p>
                  </div>
                  <Badge className={`absolute top-4 left-4 ${statusColors[selectedProperty.status] || 'bg-gray-500'} text-white border-0`}>
                    {selectedProperty.status.charAt(0).toUpperCase() + selectedProperty.status.slice(1)}
                  </Badge>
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
                      <Building2 className="w-5 h-5 mx-auto text-amber-600 dark:text-amber-400 mb-1" />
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
                      setSelectedProperty(null);
                      scrollToContact();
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
                      href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hi Abhijeet! I'm interested in: ${selectedProperty.title} - ${formatPrice(selectedProperty.price)} at ${selectedProperty.location}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full h-10 text-xs border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
                        <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Shield({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
