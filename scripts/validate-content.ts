// =============================================================================
// Content Validation Script
// Validates all JSON content files against their expected schemas.
// Usage: bun run validate-content
// Exit codes: 0 = all pass, 1 = validation errors found
// =============================================================================

import fs from 'fs';
import path from 'path';

// ---------------------------------------------------------------------------
// Types for validation
// ---------------------------------------------------------------------------
interface ValidationError {
  file: string;
  field: string;
  message: string;
}

interface ValidationSummary {
  totalFiles: number;
  passedFiles: number;
  failedFiles: number;
  errors: ValidationError[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const contentDir = path.join(process.cwd(), 'content');

function loadJson(filename: string): Record<string, unknown> | null {
  try {
    const raw = fs.readFileSync(path.join(contentDir, filename), 'utf-8');
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function hasField(data: Record<string, unknown>, field: string): boolean {
  return field in data && data[field] !== undefined && data[field] !== null;
}

function isString(data: Record<string, unknown>, field: string): boolean {
  return typeof data[field] === 'string';
}

function isNumber(data: Record<string, unknown>, field: string): boolean {
  return typeof data[field] === 'number';
}

function isBoolean(data: Record<string, unknown>, field: string): boolean {
  return typeof data[field] === 'boolean';
}

function isArray(data: Record<string, unknown>, field: string): boolean {
  return Array.isArray(data[field]);
}

function isObject(data: Record<string, unknown>, field: string): boolean {
  return typeof data[field] === 'object' && data[field] !== null && !Array.isArray(data[field]);
}

// ---------------------------------------------------------------------------
// Validators
// ---------------------------------------------------------------------------

function validateSite(errors: ValidationError[]): boolean {
  const data = loadJson('site.json');
  if (!data) {
    errors.push({ file: 'site.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;
  const required = ['name', 'title', 'initials', 'phone', 'email', 'whatsapp', 'location', 'website', 'copyright'];

  for (const field of required) {
    if (!hasField(data, field) || !isString(data, field)) {
      errors.push({ file: 'site.json', field, message: `Required string field "${field}" is missing or not a string` });
      hasError = true;
    }
  }

  // Validate phone format (should start with + or be digits)
  if (hasField(data, 'phone') && isString(data, 'phone')) {
    const phone = data.phone as string;
    if (!/^\+?\d{10,15}$/.test(phone.replace(/[\s-]/g, ''))) {
      errors.push({ file: 'site.json', field: 'phone', message: `Phone "${phone}" does not match expected format (+XXXXXXXXXXX or digits)` });
      hasError = true;
    }
  }

  // Validate email format
  if (hasField(data, 'email') && isString(data, 'email')) {
    const email = data.email as string;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push({ file: 'site.json', field: 'email', message: `Email "${email}" does not match expected format` });
      hasError = true;
    }
  }

  // Validate social object
  if (!hasField(data, 'social') || !isObject(data, 'social')) {
    errors.push({ file: 'site.json', field: 'social', message: 'Required object field "social" is missing or not an object' });
    hasError = true;
  } else {
    const social = data.social as Record<string, unknown>;
    for (const key of ['whatsapp', 'phone', 'email']) {
      if (!(key in social) || typeof social[key] !== 'string') {
        errors.push({ file: 'site.json', field: `social.${key}`, message: `Required string field "social.${key}" is missing or not a string` });
        hasError = true;
      }
    }
  }

  // Validate seo object
  if (!hasField(data, 'seo') || !isObject(data, 'seo')) {
    errors.push({ file: 'site.json', field: 'seo', message: 'Required object field "seo" is missing or not an object' });
    hasError = true;
  } else {
    const seo = data.seo as Record<string, unknown>;
    for (const key of ['title', 'description']) {
      if (!(key in seo) || typeof seo[key] !== 'string') {
        errors.push({ file: 'site.json', field: `seo.${key}`, message: `Required string field "seo.${key}" is missing or not a string` });
        hasError = true;
      }
    }
    if (!('keywords' in seo) || !Array.isArray(seo.keywords)) {
      errors.push({ file: 'site.json', field: 'seo.keywords', message: 'Required array field "seo.keywords" is missing or not an array' });
      hasError = true;
    }
  }

  return !hasError;
}

function validateProperties(errors: ValidationError[]): boolean {
  const data = loadJson('properties.json');
  if (!data) {
    errors.push({ file: 'properties.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  // Required top-level fields
  for (const field of ['sectionTitle', 'subtitle']) {
    if (!hasField(data, field) || !isString(data, field)) {
      errors.push({ file: 'properties.json', field, message: `Required string field "${field}" is missing or not a string` });
      hasError = true;
    }
  }

  if (!hasField(data, 'properties') || !isArray(data, 'properties')) {
    errors.push({ file: 'properties.json', field: 'properties', message: 'Required array field "properties" is missing or not an array' });
    return false;
  }

  const validTypes = ['villa', 'apartment', 'plot', 'flat', 'commercial'];
  const validStatuses = ['available', 'sold', 'upcoming'];
  const properties = data.properties as Record<string, unknown>[];

  if (properties.length === 0) {
    errors.push({ file: 'properties.json', field: 'properties', message: 'Properties array is empty — at least one property is required' });
    hasError = true;
  }

  for (let i = 0; i < properties.length; i++) {
    const p = properties[i];
    const prefix = `properties[${i}]`;

    // Required string fields
    for (const field of ['title', 'type', 'location', 'city', 'description', 'image', 'status']) {
      if (!(field in p) || typeof p[field] !== 'string') {
        errors.push({ file: 'properties.json', field: `${prefix}.${field}`, message: `Required string field "${field}" is missing or not a string` });
        hasError = true;
      }
    }

    // Required numeric fields
    if (!('price' in p) || typeof p.price !== 'number') {
      errors.push({ file: 'properties.json', field: `${prefix}.price`, message: 'Required number field "price" is missing or not a number' });
      hasError = true;
    } else if (p.price <= 0) {
      errors.push({ file: 'properties.json', field: `${prefix}.price`, message: `Price must be > 0, got ${p.price}` });
      hasError = true;
    }

    if (!('area' in p) || typeof p.area !== 'number') {
      errors.push({ file: 'properties.json', field: `${prefix}.area`, message: 'Required number field "area" is missing or not a number' });
      hasError = true;
    } else if (p.area <= 0) {
      errors.push({ file: 'properties.json', field: `${prefix}.area`, message: `Area must be > 0, got ${p.area}` });
      hasError = true;
    }

    // Featured must be boolean
    if ('featured' in p && typeof p.featured !== 'boolean') {
      errors.push({ file: 'properties.json', field: `${prefix}.featured`, message: 'Field "featured" must be a boolean' });
      hasError = true;
    }

    // Validate type enum
    if ('type' in p && typeof p.type === 'string' && !validTypes.includes(p.type)) {
      errors.push({ file: 'properties.json', field: `${prefix}.type`, message: `Invalid type "${p.type}". Must be one of: ${validTypes.join(', ')}` });
      hasError = true;
    }

    // Validate status enum
    if ('status' in p && typeof p.status === 'string' && !validStatuses.includes(p.status)) {
      errors.push({ file: 'properties.json', field: `${prefix}.status`, message: `Invalid status "${p.status}". Must be one of: ${validStatuses.join(', ')}` });
      hasError = true;
    }

    // Bedrooms/bathrooms must be number or null if present
    for (const field of ['bedrooms', 'bathrooms']) {
      if (field in p && p[field] !== null && typeof p[field] !== 'number') {
        errors.push({ file: 'properties.json', field: `${prefix}.${field}`, message: `Field "${field}" must be a number or null` });
        hasError = true;
      }
    }

    // Optional images array — must be array of strings if present
    if ('images' in p && p.images !== undefined && p.images !== null) {
      if (!Array.isArray(p.images)) {
        errors.push({ file: 'properties.json', field: `${prefix}.images`, message: 'Field "images" must be an array of strings' });
        hasError = true;
      } else {
        for (let j = 0; j < p.images.length; j++) {
          if (typeof p.images[j] !== 'string') {
            errors.push({ file: 'properties.json', field: `${prefix}.images[${j}]`, message: `images[${j}] must be a string` });
            hasError = true;
          }
        }
      }
    }

    // Optional string-or-null fields: brochureUrl, floorPlanUrl, videoTourUrl, googleMapsUrl
    for (const field of ['brochureUrl', 'floorPlanUrl', 'videoTourUrl', 'googleMapsUrl']) {
      if (field in p && p[field] !== null && p[field] !== undefined && typeof p[field] !== 'string') {
        errors.push({ file: 'properties.json', field: `${prefix}.${field}`, message: `Field "${field}" must be a string or null` });
        hasError = true;
      }
    }

    // Optional highlights array — must be array of strings if present
    if ('highlights' in p && p.highlights !== undefined && p.highlights !== null) {
      if (!Array.isArray(p.highlights)) {
        errors.push({ file: 'properties.json', field: `${prefix}.highlights`, message: 'Field "highlights" must be an array of strings' });
        hasError = true;
      } else {
        for (let j = 0; j < p.highlights.length; j++) {
          if (typeof p.highlights[j] !== 'string') {
            errors.push({ file: 'properties.json', field: `${prefix}.highlights[${j}]`, message: `highlights[${j}] must be a string` });
            hasError = true;
          }
        }
      }
    }
  }

  return !hasError;
}

function validateHero(errors: ValidationError[]): boolean {
  const data = loadJson('hero.json');
  if (!data) {
    errors.push({ file: 'hero.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  if (!hasField(data, 'rotatingWords') || !isArray(data, 'rotatingWords')) {
    errors.push({ file: 'hero.json', field: 'rotatingWords', message: 'Required array field "rotatingWords" is missing or not an array' });
    hasError = true;
  }

  if (!hasField(data, 'stats') || !isArray(data, 'stats')) {
    errors.push({ file: 'hero.json', field: 'stats', message: 'Required array field "stats" is missing or not an array' });
    hasError = true;
  }

  if (!hasField(data, 'trustBadges') || !isArray(data, 'trustBadges')) {
    errors.push({ file: 'hero.json', field: 'trustBadges', message: 'Required array field "trustBadges" is missing or not an array' });
    hasError = true;
  }

  if (!hasField(data, 'cta') || !isObject(data, 'cta')) {
    errors.push({ file: 'hero.json', field: 'cta', message: 'Required object field "cta" is missing or not an object' });
    hasError = true;
  }

  return !hasError;
}

function validateAbout(errors: ValidationError[]): boolean {
  const data = loadJson('about.json');
  if (!data) {
    errors.push({ file: 'about.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  for (const field of ['highlights', 'services', 'timeline', 'whyChooseMe']) {
    if (!hasField(data, field) || !isArray(data, field)) {
      errors.push({ file: 'about.json', field, message: `Required array field "${field}" is missing or not an array` });
      hasError = true;
    }
  }

  if (!hasField(data, 'profile') || !isObject(data, 'profile')) {
    errors.push({ file: 'about.json', field: 'profile', message: 'Required object field "profile" is missing or not an object' });
    hasError = true;
  }

  return !hasError;
}

function validateStats(errors: ValidationError[]): boolean {
  const data = loadJson('stats.json');
  if (!data) {
    errors.push({ file: 'stats.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  for (const field of ['heading', 'subtitle']) {
    if (!hasField(data, field) || !isString(data, field)) {
      errors.push({ file: 'stats.json', field, message: `Required string field "${field}" is missing or not a string` });
      hasError = true;
    }
  }

  if (!hasField(data, 'stats') || !isArray(data, 'stats')) {
    errors.push({ file: 'stats.json', field: 'stats', message: 'Required array field "stats" is missing or not an array' });
    hasError = true;
  }

  return !hasError;
}

function validateTestimonials(errors: ValidationError[]): boolean {
  const data = loadJson('testimonials.json');
  if (!data) {
    errors.push({ file: 'testimonials.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  if (!hasField(data, 'testimonials') || !isArray(data, 'testimonials')) {
    errors.push({ file: 'testimonials.json', field: 'testimonials', message: 'Required array field "testimonials" is missing or not an array' });
    hasError = true;
  } else {
    const items = data.testimonials as Record<string, unknown>[];
    for (let i = 0; i < items.length; i++) {
      for (const field of ['name', 'role', 'location', 'text', 'property', 'color']) {
        if (!(field in items[i]) || typeof items[i][field] !== 'string') {
          errors.push({ file: 'testimonials.json', field: `testimonials[${i}].${field}`, message: `Required string field "${field}" is missing or not a string` });
          hasError = true;
        }
      }
      if ('rating' in items[i] && typeof items[i].rating !== 'number') {
        errors.push({ file: 'testimonials.json', field: `testimonials[${i}].rating`, message: 'Field "rating" must be a number' });
        hasError = true;
      }
    }
  }

  return !hasError;
}

function validateFaq(errors: ValidationError[]): boolean {
  const data = loadJson('faq.json');
  if (!data) {
    errors.push({ file: 'faq.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  if (!hasField(data, 'faqs') || !isArray(data, 'faqs')) {
    errors.push({ file: 'faq.json', field: 'faqs', message: 'Required array field "faqs" is missing or not an array' });
    hasError = true;
  } else {
    const items = data.faqs as Record<string, unknown>[];
    for (let i = 0; i < items.length; i++) {
      for (const field of ['question', 'answer', 'category']) {
        if (!(field in items[i]) || typeof items[i][field] !== 'string') {
          errors.push({ file: 'faq.json', field: `faqs[${i}].${field}`, message: `Required string field "${field}" is missing or not a string` });
          hasError = true;
        }
      }
    }
  }

  if (!hasField(data, 'categories') || !isArray(data, 'categories')) {
    errors.push({ file: 'faq.json', field: 'categories', message: 'Required array field "categories" is missing or not an array' });
    hasError = true;
  }

  return !hasError;
}

function validateDeals(errors: ValidationError[]): boolean {
  const data = loadJson('recent-deals.json');
  if (!data) {
    errors.push({ file: 'recent-deals.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  if (!hasField(data, 'deals') || !isArray(data, 'deals')) {
    errors.push({ file: 'recent-deals.json', field: 'deals', message: 'Required array field "deals" is missing or not an array' });
    hasError = true;
  } else {
    const items = data.deals as Record<string, unknown>[];
    for (let i = 0; i < items.length; i++) {
      for (const field of ['type', 'location', 'value', 'status', 'buyer', 'highlight', 'date']) {
        if (!(field in items[i]) || typeof items[i][field] !== 'string') {
          errors.push({ file: 'recent-deals.json', field: `deals[${i}].${field}`, message: `Required string field "${field}" is missing or not a string` });
          hasError = true;
        }
      }
    }
  }

  return !hasError;
}

function validateMarquee(errors: ValidationError[]): boolean {
  const data = loadJson('marquee.json');
  if (!data) {
    errors.push({ file: 'marquee.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  if (!hasField(data, 'items') || !isArray(data, 'items')) {
    errors.push({ file: 'marquee.json', field: 'items', message: 'Required array field "items" is missing or not an array' });
    hasError = true;
  } else {
    const items = data.items as Record<string, unknown>[];
    for (let i = 0; i < items.length; i++) {
      for (const field of ['icon', 'text', 'tag']) {
        if (!(field in items[i]) || typeof items[i][field] !== 'string') {
          errors.push({ file: 'marquee.json', field: `items[${i}].${field}`, message: `Required string field "${field}" is missing or not a string` });
          hasError = true;
        }
      }
    }
  }

  return !hasError;
}

function validateContact(errors: ValidationError[]): boolean {
  const data = loadJson('contact.json');
  if (!data) {
    errors.push({ file: 'contact.json', field: '-', message: 'File not found or invalid JSON' });
    return false;
  }

  let hasError = false;

  if (!hasField(data, 'info') || !isObject(data, 'info')) {
    errors.push({ file: 'contact.json', field: 'info', message: 'Required object field "info" is missing or not an object' });
    hasError = true;
  } else {
    const info = data.info as Record<string, unknown>;
    for (const field of ['name', 'title', 'phone', 'email', 'location', 'availability']) {
      if (!(field in info) || typeof info[field] !== 'string') {
        errors.push({ file: 'contact.json', field: `info.${field}`, message: `Required string field "info.${field}" is missing or not a string` });
        hasError = true;
      }
    }
  }

  if (!hasField(data, 'socialProof') || !isObject(data, 'socialProof')) {
    errors.push({ file: 'contact.json', field: 'socialProof', message: 'Required object field "socialProof" is missing or not an object' });
    hasError = true;
  }

  return !hasError;
}

// ---------------------------------------------------------------------------
// Main runner
// ---------------------------------------------------------------------------
function main(): void {
  console.log('\n📋 Validating content JSON files...\n');
  console.log('─'.repeat(60));

  const errors: ValidationError[] = [];

  const validators: Array<{ file: string; fn: (errors: ValidationError[]) => boolean }> = [
    { file: 'site.json', fn: validateSite },
    { file: 'hero.json', fn: validateHero },
    { file: 'about.json', fn: validateAbout },
    { file: 'properties.json', fn: validateProperties },
    { file: 'stats.json', fn: validateStats },
    { file: 'testimonials.json', fn: validateTestimonials },
    { file: 'faq.json', fn: validateFaq },
    { file: 'recent-deals.json', fn: validateDeals },
    { file: 'marquee.json', fn: validateMarquee },
    { file: 'contact.json', fn: validateContact },
  ];

  const summary: ValidationSummary = {
    totalFiles: validators.length,
    passedFiles: 0,
    failedFiles: 0,
    errors: [],
  };

  for (const { file, fn } of validators) {
    const fileErrors: ValidationError[] = [];
    const passed = fn(fileErrors);

    if (passed) {
      console.log(`  ✅ ${file}`);
      summary.passedFiles++;
    } else {
      console.log(`  ❌ ${file}`);
      for (const err of fileErrors) {
        console.log(`     └─ ${err.field}: ${err.message}`);
      }
      summary.failedFiles++;
      summary.errors.push(...fileErrors);
    }
  }

  console.log('─'.repeat(60));
  console.log();

  if (summary.failedFiles === 0) {
    console.log(`✅ All ${summary.totalFiles} content files validated successfully!\n`);
    process.exit(0);
  } else {
    console.log(`❌ ${summary.errors.length} error${summary.errors.length === 1 ? '' : 's'} found in ${summary.failedFiles} file${summary.failedFiles === 1 ? '' : 's'}\n`);
    process.exit(1);
  }
}

main();
