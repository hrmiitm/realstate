'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Loader2,
  KeyRound,
  Home,
  Building2,
  LandPlot,
  Castle,
  Store,
  MapPin,
  AlertTriangle,
  X,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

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
  createdAt: string;
  updatedAt: string;
}

interface PropertyFormData {
  title: string;
  type: string;
  price: string;
  area: string;
  location: string;
  city: string;
  bedrooms: string;
  bathrooms: string;
  facing: string;
  reraId: string;
  amenities: string;
  description: string;
  status: string;
  featured: boolean;
  image: string;
}

const emptyForm: PropertyFormData = {
  title: '',
  type: '',
  price: '',
  area: '',
  location: '',
  city: '',
  bedrooms: '',
  bathrooms: '',
  facing: '',
  reraId: '',
  amenities: '',
  description: '',
  status: 'available',
  featured: false,
  image: '',
};

const propertyTypeOptions = [
  { value: 'plot', label: 'Plot', icon: LandPlot },
  { value: 'flat', label: 'Flat', icon: Home },
  { value: 'villa', label: 'Villa', icon: Castle },
  { value: 'apartment', label: 'Apartment', icon: Building2 },
  { value: 'commercial', label: 'Commercial', icon: Store },
];

const statusOptions = [
  { value: 'available', label: 'Available' },
  { value: 'sold', label: 'Sold' },
  { value: 'upcoming', label: 'Upcoming' },
];

const facingOptions = [
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
  { value: 'east', label: 'East' },
  { value: 'west', label: 'West' },
  { value: 'north-east', label: 'North-East' },
  { value: 'north-west', label: 'North-West' },
  { value: 'south-east', label: 'South-East' },
  { value: 'south-west', label: 'South-West' },
];

const statusColorMap: Record<string, string> = {
  available: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  sold: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  upcoming: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
};

function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(1)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

// Admin Panel Dialog Component
export function AdminPanel({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('list');
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState<PropertyFormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Property | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/properties');
      const data = await res.json();
      setProperties(data.properties || []);
    } catch {
      toast({ title: 'Error', description: 'Failed to load properties', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (open) {
      fetchProperties();
    }
  }, [open, fetchProperties]);

  const filteredProperties = properties.filter((p) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.status.toLowerCase().includes(q)
    );
  });

  const handleEdit = (property: Property) => {
    setEditId(property.id);
    setFormData({
      title: property.title,
      type: property.type,
      price: property.price.toString(),
      area: property.area.toString(),
      location: property.location,
      city: property.city,
      bedrooms: property.bedrooms?.toString() || '',
      bathrooms: property.bathrooms?.toString() || '',
      facing: property.facing || '',
      reraId: property.reraId || '',
      amenities: property.amenities || '',
      description: property.description,
      status: property.status,
      featured: property.featured,
      image: property.image,
    });
    setActiveTab('form');
  };

  const handleAddNew = () => {
    setEditId(null);
    setFormData(emptyForm);
    setActiveTab('form');
  };

  const handleFormChange = (field: keyof PropertyFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    const required: (keyof PropertyFormData)[] = ['title', 'type', 'price', 'area', 'location', 'city', 'description'];
    for (const field of required) {
      if (!formData[field] || (typeof formData[field] === 'string' && !(formData[field] as string).trim())) {
        toast({
          title: 'Validation Error',
          description: `${field.charAt(0).toUpperCase() + field.slice(1)} is required`,
          variant: 'destructive',
        });
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const payload = {
        ...(editId ? { id: editId } : {}),
        title: formData.title.trim(),
        type: formData.type,
        price: parseFloat(formData.price),
        area: parseFloat(formData.area),
        location: formData.location.trim(),
        city: formData.city.trim(),
        bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
        bathrooms: formData.bathrooms ? parseInt(formData.bathrooms) : null,
        facing: formData.facing || null,
        reraId: formData.reraId || null,
        amenities: formData.amenities || null,
        description: formData.description.trim(),
        status: formData.status,
        featured: formData.featured,
        image: formData.image || '/images/property-placeholder.jpg',
      };

      const res = await fetch('/api/properties', {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Something went wrong');
      }

      toast({
        title: editId ? 'Property Updated' : 'Property Added',
        description: editId
          ? `"${formData.title}" has been updated successfully`
          : `"${formData.title}" has been added successfully`,
      });

      setEditId(null);
      setFormData(emptyForm);
      setActiveTab('list');
      fetchProperties();
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Failed to save property',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch('/api/properties', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleteTarget.id }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to delete');
      }

      toast({
        title: 'Property Deleted',
        description: `"${deleteTarget.title}" has been removed`,
      });
      setDeleteTarget(null);
      fetchProperties();
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Failed to delete property',
        variant: 'destructive',
      });
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelForm = () => {
    setEditId(null);
    setFormData(emptyForm);
    setActiveTab('list');
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-2 border-b border-border/50">
            <DialogTitle className="flex items-center gap-2 text-xl">
              <KeyRound className="w-5 h-5 text-amber-500" />
              Admin Panel
            </DialogTitle>
          </DialogHeader>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
            <div className="px-6 pt-2 flex items-center justify-between">
              <TabsList className="bg-amber-50 dark:bg-amber-900/20">
                <TabsTrigger value="list" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
                  All Properties
                </TabsTrigger>
                <TabsTrigger value="form" className="data-[state=active]:bg-amber-500 data-[state=active]:text-white">
                  {editId ? 'Edit Property' : 'Add Property'}
                </TabsTrigger>
              </TabsList>
              {activeTab === 'list' && (
                <Button
                  onClick={handleAddNew}
                  size="sm"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md shadow-amber-500/20"
                >
                  <Plus className="w-4 h-4 mr-1.5" />
                  Add New
                </Button>
              )}
            </div>

            {/* All Properties Tab */}
            <TabsContent value="list" className="flex-1 overflow-hidden mt-0">
              <div className="px-6 py-3 h-full flex flex-col">
                {/* Search Bar */}
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search properties..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-9 bg-card border-border/50"
                  />
                </div>

                {/* Properties List */}
                {loading ? (
                  <div className="flex items-center justify-center py-16">
                    <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
                  </div>
                ) : filteredProperties.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                    <Building2 className="w-12 h-12 mb-3 opacity-40" />
                    <p className="font-medium">No properties found</p>
                    <p className="text-sm mt-1">Add a new property or adjust your search</p>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">
                    {filteredProperties.map((property) => (
                      <div
                        key={property.id}
                        className="group flex items-center gap-3 p-3 rounded-xl border border-border/50 bg-card hover:border-amber-200 dark:hover:border-amber-800 transition-colors"
                      >
                        {/* Image Thumbnail */}
                        <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-muted">
                          <img
                            src={property.image}
                            alt={property.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Property Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <h4 className="font-semibold text-sm truncate">{property.title}</h4>
                            {property.featured && (
                              <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-0 text-[10px] px-1.5 py-0">
                                ★ Featured
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 capitalize">
                              {property.type}
                            </Badge>
                            <span className="flex items-center gap-0.5">
                              <MapPin className="w-3 h-3" />
                              {property.city}
                            </span>
                            <span className="font-semibold text-amber-600 dark:text-amber-400">
                              {formatPrice(property.price)}
                            </span>
                            <Badge className={`text-[10px] px-1.5 py-0 border-0 ${statusColorMap[property.status] || ''}`}>
                              {property.status}
                            </Badge>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1 shrink-0">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(property)}
                            className="h-8 w-8 p-0 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-600"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteTarget(property)}
                            className="h-8 w-8 p-0 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Count */}
                {!loading && filteredProperties.length > 0 && (
                  <div className="pt-2 text-xs text-muted-foreground text-center">
                    Showing {filteredProperties.length} of {properties.length} properties
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Add/Edit Property Form */}
            <TabsContent value="form" className="flex-1 overflow-hidden mt-0">
              <div className="px-6 py-3 h-full overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Title */}
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium mb-1.5 block">
                      Title <span className="text-red-500">*</span>
                    </label>
                    <Input
                      placeholder="e.g. Premium 3BHK in Sector 45"
                      value={formData.title}
                      onChange={(e) => handleFormChange('title', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Type */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Type <span className="text-red-500">*</span>
                    </label>
                    <Select value={formData.type} onValueChange={(v) => handleFormChange('type', v)}>
                      <SelectTrigger className="w-full bg-card border-border/50">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {propertyTypeOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            <span className="flex items-center gap-2">
                              <opt.icon className="w-3.5 h-3.5" />
                              {opt.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Status</label>
                    <Select value={formData.status} onValueChange={(v) => handleFormChange('status', v)}>
                      <SelectTrigger className="w-full bg-card border-border/50">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Price (₹) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      placeholder="e.g. 7500000"
                      value={formData.price}
                      onChange={(e) => handleFormChange('price', e.target.value)}
                      className="bg-card border-border/50"
                    />
                    {formData.price && (
                      <p className="text-xs text-muted-foreground mt-1">{formatPrice(parseFloat(formData.price) || 0)}</p>
                    )}
                  </div>

                  {/* Area */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Area (sq ft) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      placeholder="e.g. 1500"
                      value={formData.area}
                      onChange={(e) => handleFormChange('area', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Location <span className="text-red-500">*</span>
                    </label>
                    <Input
                      placeholder="e.g. Sector 45, Gurgaon"
                      value={formData.location}
                      onChange={(e) => handleFormChange('location', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      City <span className="text-red-500">*</span>
                    </label>
                    <Input
                      placeholder="e.g. Gurgaon"
                      value={formData.city}
                      onChange={(e) => handleFormChange('city', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Bedrooms */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Bedrooms</label>
                    <Input
                      type="number"
                      placeholder="e.g. 3"
                      value={formData.bedrooms}
                      onChange={(e) => handleFormChange('bedrooms', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Bathrooms */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Bathrooms</label>
                    <Input
                      type="number"
                      placeholder="e.g. 2"
                      value={formData.bathrooms}
                      onChange={(e) => handleFormChange('bathrooms', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Facing */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Facing</label>
                    <Select value={formData.facing} onValueChange={(v) => handleFormChange('facing', v)}>
                      <SelectTrigger className="w-full bg-card border-border/50">
                        <SelectValue placeholder="Select facing" />
                      </SelectTrigger>
                      <SelectContent>
                        {facingOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* RERA ID */}
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">RERA ID</label>
                    <Input
                      placeholder="e.g. RERA-1234"
                      value={formData.reraId}
                      onChange={(e) => handleFormChange('reraId', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Amenities */}
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium mb-1.5 block">Amenities (comma-separated)</label>
                    <Input
                      placeholder="e.g. Swimming Pool, Gym, Parking, Garden"
                      value={formData.amenities}
                      onChange={(e) => handleFormChange('amenities', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Description */}
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium mb-1.5 block">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      placeholder="Describe the property..."
                      value={formData.description}
                      onChange={(e) => handleFormChange('description', e.target.value)}
                      className="bg-card border-border/50 min-h-[100px]"
                    />
                  </div>

                  {/* Image URL */}
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium mb-1.5 block">Image URL</label>
                    <Input
                      placeholder="e.g. /images/property.jpg or https://..."
                      value={formData.image}
                      onChange={(e) => handleFormChange('image', e.target.value)}
                      className="bg-card border-border/50"
                    />
                  </div>

                  {/* Featured */}
                  <div className="sm:col-span-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="featured"
                        checked={formData.featured}
                        onCheckedChange={(checked) => handleFormChange('featured', checked === true)}
                      />
                      <label htmlFor="featured" className="text-sm font-medium cursor-pointer">
                        Mark as Featured
                      </label>
                    </div>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border/50">
                  <Button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {editId ? 'Updating...' : 'Adding...'}
                      </>
                    ) : (
                      <>
                        {editId ? (
                          <>
                            <Pencil className="w-4 h-4 mr-2" />
                            Update Property
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 mr-2" />
                            Add Property
                          </>
                        )}
                      </>
                    )}
                  </Button>
                  <Button variant="outline" onClick={handleCancelForm}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              Delete Property
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>&quot;{deleteTarget?.title}&quot;</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {deleting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// Admin Button Component
export function AdminButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors group"
      title="Admin Panel"
    >
      <KeyRound className="w-4 h-4 text-muted-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors" />
    </button>
  );
}
