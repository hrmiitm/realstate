# Abhijeet Maurya — Real Estate Portfolio

A high-performance, static real estate portfolio website built with Next.js 16, TypeScript, and Tailwind CSS. Features interactive property listings, 8 real estate calculators, and a comprehensive user interaction tracing system.

## 🏠 Live Site

Deployed as a **static site** (SSG) to Cloudflare Pages or GitHub Pages.

- **Contact**: WhatsApp (+91 8182838799) | everythingsinurmind@gmail.com
- **Stack**: Next.js 16 · TypeScript · Tailwind CSS 4 · shadcn/ui

---

## 🚀 Quick Start

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Lint
bun run lint

# Build static export (output to /out)
bun run build
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main page (single-page app)
│   ├── layout.tsx            # Root layout with metadata
│   ├── globals.css           # Global styles
│   └── robots.ts             # SEO robots
├── components/
│   ├── sections/             # Page sections
│   │   ├── navbar.tsx        # Navigation + mobile tab bar
│   │   ├── hero-section.tsx  # Hero with trust signals
│   │   ├── properties-section.tsx  # Property cards + search/filter
│   │   ├── real-estate-tools-section.tsx  # 7 calculators
│   │   ├── emi-calculator-section.tsx      # Dedicated EMI section
│   │   ├── contact-section.tsx            # Form + contact info
│   │   ├── about-section.tsx              # About + timeline
│   │   ├── testimonials-section.tsx       # Client reviews
│   │   ├── buying-process-section.tsx     # Step-by-step guide
│   │   ├── faq-section.tsx                # FAQ accordion
│   │   ├── footer.tsx                     # Footer links
│   │   ├── whatsapp-button.tsx            # Floating WhatsApp
│   │   ├── back-to-top.tsx                # Scroll to top
│   │   ├── cookie-consent.tsx             # Cookie banner
│   │   ├── marquee-section.tsx            # Stats marquee
│   │   ├── scroll-progress.tsx            # Scroll progress bar
│   │   └── structured-data.tsx            # JSON-LD for SEO
│   ├── tracer-provider.tsx   # Tracing context provider
│   ├── theme-provider.tsx    # Dark/light theme
│   └── ui/                   # shadcn/ui components
├── hooks/
│   ├── use-tracer.ts         # Main tracing API
│   ├── use-section-tracker.ts # Auto section visibility tracking
│   ├── use-page-tracker.ts   # Auto page view tracking
│   └── use-auth.ts           # Auth state hook
├── lib/
│   ├── tracer/               # 🔍 Interaction tracing system
│   │   ├── index.ts          # Tracer singleton
│   │   ├── types.ts          # Event types
│   │   ├── config.ts         # ⚙️ ONE-LINE transport switch
│   │   └── transports/
│   │       ├── console.ts    # ✅ Active: browser console
│   │       └── cloudflare-d1.ts  # 🔮 Future: Cloudflare D1
│   ├── auth/                 # 🔐 Auth abstraction
│   │   ├── index.ts          # ⚙️ ONE-LINE auth switch
│   │   ├── types.ts          # AuthProvider interface
│   │   ├── decorator.ts      # withAuth() + @requiresAuth
│   │   └── providers/
│   │       ├── anonymous.ts  # ✅ Active: no auth
│   │       └── google-oauth.ts  # 🔮 Future: Google OAuth2
│   ├── db/                   # 💾 Database abstraction
│   │   ├── index.ts          # Provider factory
│   │   ├── types.ts          # DBProvider interface
│   │   └── providers/
│   │       ├── console.ts    # ✅ Active: logs to console
│   │       └── cloudflare-d1.ts  # 🔮 Future: Cloudflare D1
│   ├── content-helpers.ts    # Price/area/URL formatters
│   ├── icon-map.tsx          # Icon name → component map
│   └── utils.ts              # cn() utility
├── types/
│   └── r3f.d.ts              # Three.js type declarations
content/                       # 📄 JSON content files
├── site.json                 # Site config (name, phone, email)
├── hero.json                 # Hero section content
├── properties.json           # Property listings
├── tools.json                # Calculator data & rates
├── navigation.json           # Nav links & tools menu
├── about.json                # About section content
├── testimonials.json         # Client testimonials
├── contact.json              # Contact info & form
├── faq.json                  # FAQ items
├── buying-process.json       # Buying guide steps
├── footer.json               # Footer content
├── stats.json                # Stats marquee
├── marquee.json              # Marquee content
├── cta-banner.json           # CTA banner content
├── globe.json                # Globe section (unused)
├── noida-analysis.json       # Noida data (unused)
└── price-trends.json         # Price trends (unused)
public/
├── properties/               # Property images
├── downloads/                # Brochures & floor plans
├── hero-bg.png               # Hero background
└── logo.svg                  # Logo
```

---

## 🔍 User Interaction Tracing System

The website includes a comprehensive interaction tracing system that tracks ALL user behavior:

### What's Tracked

| Event Type | What It Captures |
|---|---|
| **Page Views** | URL, referrer, title, time on page |
| **Section Views** | Which sections the user sees + time spent |
| **Navigation** | Which nav items clicked, mobile tab usage |
| **Property Interactions** | Search queries, filter changes, card clicks, detail views |
| **Tool Usage** | Which calculator, what inputs, what results |
| **EMI Calculator** | Loan amount, rate, tenure, calculated EMI |
| **Contact Form** | Field focus events, form submissions |
| **CTA Clicks** | WhatsApp opens, email opens, enquiry buttons |
| **Downloads** | Brochure PDFs, floor plan downloads |
| **Theme Changes** | Light/dark mode switches |
| **Mobile Interactions** | Menu toggle, tab bar navigation |

### Event Structure

Every tracked event includes:

```typescript
{
  id: string,              // Unique event ID
  timestamp: number,       // Unix milliseconds
  sessionId: string,       // Browser session (sessionStorage)
  userId: string | null,   // null = anonymous (Google sub when auth enabled)
  event: string,           // Event name (e.g., 'property_view')
  category: string,        // Section (e.g., 'properties')
  label: string,           // Human-readable label
  data: {},                // Event-specific data
  metadata: {
    userAgent,             // Browser info
    viewport,              // Screen size
    url,                   // Current URL
    referrer,              // Previous URL
    scrollY,               // Scroll position
    timeOnPage,            // Seconds since page load
    deviceType             // 'mobile' | 'tablet' | 'desktop'
  }
}
```

### Current Output (Console Transport)

Open browser DevTools → Console to see color-coded trace events:

```
[navigation] click "home → properties" 14:32:15.123
[properties] property_view "Luxury Villa - Sector 150" 14:32:18.456
  📊 { propertyId: "prop-3" }
[tools] tool_use ▶ "emi-calculator" 14:32:25.789
  📥 Inputs: { loanAmount: 5000000, rate: 8.5, tenure: 20 }
  📤 Results: { emi: 43263, totalInterest: 5383120 }
[whatsapp] ⚡ cta_click "Property Enquiry" 14:32:40.012
```

### Configuration

Edit `src/lib/tracer/config.ts`:

```typescript
const DEFAULT_CONFIG: TracerConfig = {
  enabled: true,           // Turn tracing on/off
  batchSize: 10,           // Flush after N events
  flushInterval: 5000,     // Flush every N milliseconds
  transport: 'console',    // ← CHANGE THIS to 'cloudflare-d1'
  trackScroll: false,      // Track scroll events (noisy)
  trackSectionViews: true, // Track section visibility
  trackFormInteractions: true,
  trackToolUsage: true,
  sampleRate: 1.0,         // 0-1, for load control
};
```

---

## 🔮 Future: Google OAuth2 + Cloudflare D1

The site is architected so that adding Google Authentication and Cloudflare D1 database requires **only changing 2 lines of code**.

### Step 1: Switch Transport (1 line)

In `src/lib/tracer/config.ts`:

```typescript
transport: 'cloudflare-d1',  // ← Change from 'console'
```

Then uncomment the implementation in `src/lib/tracer/transports/cloudflare-d1.ts`.

### Step 2: Switch Auth Provider (1 line)

In `src/lib/auth/index.ts`:

```typescript
providerInstance = new GoogleOAuthProvider();  // ← Change from AnonymousProvider
```

Then uncomment the implementation in `src/lib/auth/providers/google-oauth.ts`.

### Full Setup Guide: Google OAuth2

#### 1. Create Google OAuth2 Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Go to **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth client ID**
5. Application type: **Web application**
6. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (dev)
   - `https://yourdomain.com/api/auth/callback/google` (prod)
7. Copy **Client ID** and **Client Secret**

#### 2. Install Dependencies

```bash
bun add next-auth@4 @auth/core
```

#### 3. Set Environment Variables

Create `.env.local`:

```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
NEXTAUTH_SECRET=your-random-secret-key
NEXTAUTH_URL=http://localhost:3000
```

#### 4. Uncomment GoogleOAuthProvider

In `src/lib/auth/providers/google-oauth.ts`, uncomment the class implementation and fill in your logic.

#### 5. Create Auth API Routes

Since the site uses `output: 'export'`, auth API routes need a **separate service** or **Cloudflare Functions**:

**Option A: Cloudflare Functions** (recommended for Cloudflare Pages)

Create `functions/api/auth/[...nextauth].ts`:

```typescript
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

export const onRequest = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
});
```

**Option B: Separate Backend Service**

Create a mini service in `mini-services/auth-service/` that handles auth.

#### 6. Restrict Features with Decorators

Once auth is enabled, use `withAuth()` to gate features:

```typescript
import { withAuth } from '@/lib/auth';

// This function will require authentication when auth is enabled
const gatedToolUse = withAuth(trackToolUse, { 
  requireAuth: true,
  redirectTo: '#contact' 
});
```

Or use the `@requiresAuth` decorator:

```typescript
import { requiresAuth } from '@/lib/auth';

@requiresAuth('Premium calculator requires login')
class AdvancedROIAnalyzer { ... }
```

### Full Setup Guide: Cloudflare D1

#### 1. Create D1 Database

```bash
# Install wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Create D1 database
npx wrangler d1 create real-estate-tracer
```

Copy the `database_id` from the output.

#### 2. Create the Events Table

```bash
npx wrangler d1 execute real-estate-tracer --command "
  CREATE TABLE IF NOT EXISTS trace_events (
    id TEXT PRIMARY KEY,
    timestamp INTEGER NOT NULL,
    session_id TEXT NOT NULL,
    user_id TEXT,
    event TEXT NOT NULL,
    category TEXT NOT NULL,
    label TEXT NOT NULL,
    data TEXT NOT NULL DEFAULT '{}',
    metadata TEXT NOT NULL DEFAULT '{}',
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  );
  CREATE INDEX IF NOT EXISTS idx_events_session ON trace_events(session_id);
  CREATE INDEX IF NOT EXISTS idx_events_category ON trace_events(category);
  CREATE INDEX IF NOT EXISTS idx_events_timestamp ON trace_events(timestamp);
  CREATE INDEX IF NOT EXISTS idx_events_user ON trace_events(user_id);
"
```

#### 3. Create Cloudflare Worker API

Create `workers/tracer-api/index.ts`:

```typescript
interface Env {
  DB: D1Database;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    // CORS headers
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    try {
      const events = await request.json() as Array<Record<string, unknown>>;
      
      const stmt = env.DB.prepare(
        'INSERT INTO trace_events (id, timestamp, session_id, user_id, event, category, label, data, metadata, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, unixepoch())'
      );
      
      const batch = events.map((e) =>
        stmt.bind(
          e.id, e.timestamp, e.sessionId, e.userId, 
          e.event, e.category, e.label, 
          JSON.stringify(e.data), JSON.stringify(e.metadata)
        )
      );
      
      await env.DB.batch(batch);
      
      return new Response(JSON.stringify({ ok: true, count: events.length }), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Invalid request' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  },
};
```

#### 4. Create `wrangler.toml`

```toml
name = "tracer-api"
main = "workers/tracer-api/index.ts"
compatibility_date = "2024-01-01"

[[d1_databases]]
binding = "DB"
database_name = "real-estate-tracer"
database_id = "your-database-id-from-step-1"
```

#### 5. Deploy the Worker

```bash
npx wrangler deploy
```

#### 6. Set Environment Variable

```env
NEXT_PUBLIC_CF_D1_API_URL=https://tracer-api.your-subdomain.workers.dev
```

#### 7. Activate D1 Transport

In `src/lib/tracer/config.ts`:

```typescript
transport: 'cloudflare-d1',
```

And uncomment the `CloudflareD1Transport` class in `src/lib/tracer/transports/cloudflare-d1.ts`.

---

## 🚢 Deployment

### Static Export (Current)

The site uses `output: 'export'` in `next.config.ts`, generating a fully static build.

```bash
bun run build
# Output: /out directory
```

### Deploy to Cloudflare Pages

1. Connect your GitHub repo to Cloudflare Pages
2. Build command: `bun run build`
3. Output directory: `out`
4. Add environment variables (when D1/auth is enabled)

### Deploy to GitHub Pages

1. Build the site: `bun run build`
2. Deploy the `out` directory to GitHub Pages

---

## 🛠 Content Management

All content is in the `content/` directory as JSON files. Edit these files to update:

- **Property listings**: `content/properties.json`
- **Site info**: `content/site.json`
- **Hero section**: `content/hero.json`
- **Calculator rates**: `content/tools.json`
- **Navigation**: `content/navigation.json`
- **Contact info**: `content/contact.json`
- **FAQ items**: `content/faq.json`

### Adding a New Property

Add an entry to `content/properties.json`:

```json
{
  "title": "New Property Name",
  "type": "villa",
  "location": "Sector 150, Noida",
  "city": "Noida",
  "price": 15000000,
  "area": 3000,
  "bedrooms": 4,
  "bathrooms": 3,
  "description": "Description here",
  "image": "/properties/new-property.png",
  "featured": false,
  "status": "available",
  "amenities": "Swimming Pool, Gym, Garden",
  "facing": "East",
  "reraId": "UPRERAPRJ123456",
  "brochureUrl": "/downloads/new-property-brochure.pdf",
  "floorPlanUrl": "/downloads/new-property-floorplan.pdf",
  "highlights": ["RERA Verified", "Ready to Move"]
}
```

---

## 🎨 Design System

- **Primary**: Amber (#f59e0b) — trust, warmth, premium
- **Accent**: Emerald (#10b981) — growth, verification, CTA
- **Typography**: Geist Sans + Geist Mono
- **Spacing**: 8px grid (py-16 sm:py-24 for sections)
- **Border radius**: rounded-lg (8px) and rounded-2xl (16px)
- **Dark mode**: Supported via next-themes

---

## 📊 Architecture Decisions

### Why Static Export?

- **Performance**: No server, instant loading from CDN
- **Cost**: Free hosting on Cloudflare Pages / GitHub Pages
- **SEO**: Pre-rendered HTML, perfect for search engines
- **Security**: No attack surface (no backend)

### Why Tracer with Adapter Pattern?

- **Phase 1 (Now)**: Works as static site, logs to browser console
- **Phase 2 (Future)**: Swap 1 line to send data to Cloudflare D1
- **No rewrite needed**: The entire tracing infrastructure stays the same

### Why Auth with Decorator Pattern?

- **Phase 1 (Now)**: All features open, no auth required
- **Phase 2 (Future)**: Add `withAuth()` or `@requiresAuth` to gate specific tools/features
- **Granular control**: Restrict individual calculators or property details without changing component code

---

## 📝 License

Private — Abhijeet Maurya Real Estate
