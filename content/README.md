# Content Editing Guide for Abhijeet Maurya's Real Estate Website

Welcome! This guide will help you update the website content by editing simple text files. **You do not need to know how to code** — just follow the instructions below.

---

## Table of Contents

1. [Overview](#1-overview)
2. [File-by-File Guide](#2-file-by-file-guide)
3. [Key Editing Tasks (Step-by-Step)](#3-key-editing-tasks-step-by-step)
4. [Validation](#4-validation)
5. [Important Rules](#5-important-rules)
6. [Adding Images](#6-adding-images)
7. [Quick Reference](#7-quick-reference)

---

## 1. Overview

### What is this folder?

The `content/` folder contains all the text, numbers, and settings that appear on the website. Each file controls a different part of the site. Think of these files as the "content database" — when you change something here, the website updates to show your changes.

### How editing works

Each file is a **JSON file** — a simple text format that stores information in a structured way. JSON uses curly braces `{ }`, square brackets `[ ]`, and key-value pairs like `"name": "Abhijeet Maurya"`.

Example:
```json
{
  "name": "Abhijeet Maurya",
  "phone": "+918182838799"
}
```

In this example:
- `"name"` and `"phone"` are **keys** (field names)
- `"Abhijeet Maurya"` and `"+918182838799"` are **values** (the actual content)

### The workflow: Edit → Save → Validate → Deploy

1. **Edit** the JSON file with your changes
2. **Save** the file
3. **Validate** by running `bun run validate-content` to check for errors
4. **Deploy** — push your changes and the website will update automatically

> **Tip:** Always run the validation after making changes. It catches mistakes like missing commas, wrong types, or missing required fields.

---

## 2. File-by-File Guide

Here is a complete guide to every JSON file in the `content/` folder.

---

### `site.json` — Your Core Identity

**Controls:** Your name, phone, email, and basic info used across the entire site (navbar, footer, SEO, WhatsApp button, etc.)

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `name` | Your full name shown on the site | `"Abhijeet Maurya"` |
| `title` | Your professional title | `"Real Estate Consultant"` |
| `initials` | Your initials (used in the logo) | `"AM"` |
| `tagline` | Short tagline under your name | `"Trusted Real Estate Partner"` |
| `description` | A brief about you | `"Your trusted partner for finding the perfect property..."` |
| `phone` | Phone number (no spaces, with country code) | `"+918182838799"` |
| `phoneDisplay` | Phone number as shown to visitors | `"+91 81828 38799"` |
| `email` | Your email address | `"everythingsinurmind@gmail.com"` |
| `whatsapp` | WhatsApp number (country code, no +) | `"918182838799"` |
| `location` | Full location | `"Gurgaon, Haryana, India"` |
| `locationShort` | Short location | `"Gurgaon, Haryana"` |
| `availability` | When you're available | `"Mon - Sat, 9 AM - 7 PM"` |
| `website` | Your website URL | `"https://abhijeetmaurya.com"` |
| `social.whatsapp` | WhatsApp link | `"https://wa.me/918182838799"` |
| `social.phone` | Phone call link | `"tel:+918182838799"` |
| `social.email` | Email link | `"mailto:everythingsinurmind@gmail.com"` |
| `seo.title` | Page title for Google search | `"Abhijeet Maurya - Trusted..."` |
| `seo.description` | Page description for Google | `"Trusted real estate consultant..."` |
| `seo.keywords` | Search keywords (array of strings) | `["Real Estate Consultant", ...]` |
| `copyright` | Copyright text in footer | `"© 2025 Abhijeet Maurya..."` |

**Example — Changing your email:**
```json
"email": "mynewemail@gmail.com"
```

**Common mistakes:**
- Forgetting to update `phone` in BOTH `phone` and `social.phone` fields
- Changing `whatsapp` but not `social.whatsapp` (they use different formats)
- Adding spaces in the `phone` field (it should have no spaces)

---

### `hero.json` — The Top Banner / Hero Section

**Controls:** The big banner at the very top of the website — the main headline, rotating words, call-to-action buttons, stats, and floating cards.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `badge.text` | Small badge above the headline | `"Ex-Money Tree Employee • Trusted..."` |
| `badge.highlight` | Whether the badge stands out | `true` or `false` |
| `headline.prefix` | First part of the headline | `"Find Your"` |
| `headline.suffix` | Last part of the headline | `"With Confidence"` |
| `rotatingWords` | Words that animate/rotate in the headline | `["Dream Property", "Perfect Home", ...]` |
| `subtitle` | Text below the headline | `"I'm Abhijeet Maurya — your trusted partner..."` |
| `cta.primary.text` | Main button text | `"Explore Properties"` |
| `cta.primary.section` | Where the button scrolls to | `"#properties"` |
| `cta.secondary.text` | Second button text | `"Get Connected"` |
| `cta.secondary.section` | Where it scrolls to | `"#contact"` |
| `stats` | Mini stats shown in the hero | Array of stat objects |
| `trustBadges` | Trust indicators (RERA, etc.) | Array of badge objects |
| `featuredProperty` | The featured property card | Object with image, badge, title, price |
| `floatingCards` | Floating info cards | Array of card objects |

**Example — Changing the rotating words:**
```json
"rotatingWords": ["Dream Property", "Perfect Home", "Ideal Plot", "Luxury Villa", "Smart Investment", "New Word Here"]
```

**Example — Changing the main headline:**
```json
"headline": {
  "prefix": "Discover Your",
  "suffix": "Today"
}
```

**Common mistakes:**
- Using `<strong>` or `<highlight>` tags incorrectly in `subtitle` — these are special HTML markers, leave them as-is
- Removing all `rotatingWords` — at least one word is needed
- Changing `cta.primary.section` to a non-existent section (must start with `#`)

---

### `properties.json` — Property Listings

**Controls:** All property listings shown in the Properties section — each property card with its details.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `sectionTitle` | Section title | `"Properties"` |
| `heading.prefix` | Heading first part | `"Explore Premium"` |
| `heading.highlight` | Heading highlighted part | `"Properties"` |
| `subtitle` | Section subtitle | `"Discover handpicked properties..."` |
| `types` | Filter categories available | `["all", "villa", "apartment", ...]` |
| `statuses` | Status filters | `["available", "sold", "upcoming"]` |
| `cities` | City filter options | `["All Cities", "Gurgaon", ...]` |
| `properties` | **The list of all properties** | Array of property objects |

**Each property has these fields:**

| Field | Required | Type | What it means | Example |
|---|---|---|---|---|
| `title` | Yes | String | Property name | `"Sunrise Villa - Premium 4BHK Villa"` |
| `type` | Yes | String | Must be: `villa`, `apartment`, `plot`, `flat`, or `commercial` | `"villa"` |
| `location` | Yes | String | Full location | `"Sector 45, Gurgaon"` |
| `city` | Yes | String | City name (must match `cities` list) | `"Gurgaon"` |
| `price` | Yes | Number | Price in INR (raw number, no commas) | `25000000` |
| `area` | Yes | Number | Area in square feet | `3500` |
| `bedrooms` | No | Number or null | Number of bedrooms (null for plots/commercial) | `4` or `null` |
| `bathrooms` | No | Number or null | Number of bathrooms | `4` or `null` |
| `description` | Yes | String | Detailed description | `"Luxurious 4BHK villa..."` |
| `image` | Yes | String | Image path starting with `/properties/` | `"/properties/villa-1.png"` |
| `featured` | No | Boolean | Show as featured property? | `true` or `false` |
| `status` | Yes | String | Must be: `available`, `sold`, or `upcoming` | `"available"` |
| `amenities` | No | String | Comma-separated amenities | `"Swimming Pool, Garden, Gym"` |
| `facing` | No | String | Direction the property faces | `"East"` |
| `reraId` | No | String or null | RERA registration ID | `"RERA/GGN/2024/001"` or `null` |
| `images` | No | Array of strings | Additional gallery images (paths starting with `/properties/`) | `["/properties/villa-1-living.png", "/properties/villa-1-pool.png"]` |
| `brochureUrl` | No | String or null | Downloadable brochure PDF (path starting with `/downloads/`) | `"/downloads/villa-1-brochure.pdf"` or `null` |
| `floorPlanUrl` | No | String or null | Downloadable floor plan PDF (path starting with `/downloads/`) | `"/downloads/villa-1-floorplan.pdf"` or `null` |
| `videoTourUrl` | No | String or null | External video/360° tour link | `"https://youtube.com/watch?v=..."` or `null` |
| `googleMapsUrl` | No | String or null | Direct Google Maps link (overrides auto-generated map) | `"https://maps.google.com/?q=..."` or `null` |
| `highlights` | No | Array of strings | Key property highlights shown as badges | `["Private Pool", "Garden", "Smart Home"]` |

**Example — Changing a property's price:**
```json
"price": 28000000
```
*(This means ₹2.8 Crore — the website will automatically format it as "₹2.8 Cr")*

**Common mistakes:**
- Writing price with commas: `25,000,000` ❌ → Use `25000000` ✅
- Writing price as a string: `"25000000"` ❌ → Use `25000000` (no quotes) ✅
- Using a type that's not in the allowed list
- Using `bedrooms: 0` for plots → Use `null` instead
- Missing a comma between properties in the array

---

### `testimonials.json` — Client Testimonials

**Controls:** The testimonials section showing client reviews and ratings.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `sectionTitle` | Section title | `"Client Testimonials"` |
| `heading.prefix` | Heading first part | `"What My"` |
| `heading.highlight` | Heading highlighted part | `"Clients Say"` |
| `subtitle` | Section subtitle | `"Real stories from real clients..."` |
| `testimonials` | Array of testimonial objects | See below |

**Each testimonial has:**

| Field | What it means | Example |
|---|---|---|
| `name` | Client's name | `"Rajesh Sharma"` |
| `role` | Client's profession | `"Business Owner"` |
| `location` | Client's city | `"Gurgaon"` |
| `text` | The testimonial/review text | `"Abhijeet helped us find..."` |
| `rating` | Star rating (1-5) | `5` |
| `property` | What property type they bought | `"4BHK Villa"` |
| `color` | Avatar gradient color class | `"from-amber-400 to-amber-600"` |

**Example — Adding a new testimonial:**
```json
{
  "name": "Sunita Devi",
  "role": "Teacher",
  "location": "Noida",
  "text": "Abhijeet found us the perfect apartment within our budget. Very patient and helpful!",
  "rating": 5,
  "property": "3BHK Apartment",
  "color": "from-emerald-400 to-teal-500"
}
```

**Common mistakes:**
- Setting `rating` as a string `"5"` instead of a number `5`
- Forgetting the `color` field (it's required for the avatar display)
- Using a color gradient that doesn't exist in Tailwind CSS

---

### `faq.json` — Frequently Asked Questions

**Controls:** The FAQ section with expandable questions and answers.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `sectionTitle` | Section title | `"FAQ"` |
| `heading.prefix` | Heading first part | `"Frequently Asked"` |
| `heading.highlight` | Heading highlighted part | `"Questions"` |
| `subtitle` | Section subtitle | `"Everything you need to know..."` |
| `categories` | Category filter pills | `["General", "Legal", "Process", "Pricing", "Financial"]` |
| `faqs` | Array of FAQ objects | See below |

**Each FAQ has:**

| Field | What it means | Example |
|---|---|---|
| `question` | The FAQ question | `"What types of properties do you deal in?"` |
| `answer` | The answer text | `"I specialize in a wide range..."` |
| `category` | Which category it belongs to | `"General"` |

**Example — Adding a new FAQ:**
```json
{
  "question": "Do you help with property registration?",
  "answer": "Yes! I assist with the complete registration process including documentation, stamp duty payment, and coordination with the sub-registrar office.",
  "category": "Legal"
}
```

**Common mistakes:**
- Using a `category` that's not in the `categories` list (the FAQ will still show, but the category filter won't work properly)
- Making the `answer` too short — give enough detail for the reader

---

### `recent-deals.json` — Recent Deals Timeline

**Controls:** The "Recent Deals" timeline section showing completed transactions.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `deals` | Array of deal objects | See below |

**Each deal has:**

| Field | What it means | Example |
|---|---|---|
| `type` | Property type (display text) | `"Villa"`, `"Plot"`, `"Apartment"`, `"Commercial"`, `"Flat"` |
| `location` | Property location | `"Sector 45, Gurgaon"` |
| `value` | Deal value (display text) | `"₹2.5 Cr"`, `"₹45 L"` |
| `status` | Deal status | `"Completed"` |
| `buyer` | Who bought it | `"A Family from Delhi"` |
| `highlight` | Short description | `"Premium 4BHK with private pool"` |
| `date` | When it happened | `"Jan 2025"` |

**Example — Adding a new deal:**
```json
{
  "type": "Villa",
  "location": "Sector 128, Noida",
  "value": "₹2.8 Cr",
  "status": "Completed",
  "buyer": "Corporate Executive",
  "highlight": "3BHK golf course facing villa",
  "date": "Feb 2025"
}
```

**Common mistakes:**
- `value` is a display string here (unlike `properties.json` where `price` is a raw number) — use format like `"₹2.5 Cr"` or `"₹45 L"`
- Deals are shown newest first, so add new deals at the top of the array

---

### `price-trends.json` — Market Price Trends Chart

**Controls:** The price trends chart showing property price per sqft trends across NCR cities.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `sectionTitle` | Section title | `"Market Price Trends"` |
| `sectionSubtitle` | Section subtitle | `"Track real estate price movements..."` |
| `trendData` | Array of quarterly price data | See below |
| `cityConfig` | City display configuration | See below |

**Each entry in `trendData`:**

| Field | What it means | Example |
|---|---|---|
| `quarter` | Time period | `"Q1 2024"` |
| `gurgaon` | Price per sqft in Gurgaon (number) | `5200` |
| `noida` | Price per sqft in Noida (number) | `4100` |
| `faridabad` | Price per sqft in Faridabad (number) | `3400` |
| `delhi` | Price per sqft in Delhi (number) | `7800` |

**Each entry in `cityConfig`:**

| Field | What it means | Example |
|---|---|---|
| `key` | Must match the key in `trendData` | `"gurgaon"` |
| `label` | Display name | `"Gurgaon"` |
| `color` | Chart line color (hex) | `"#f59e0b"` |

**Example — Adding a new quarter:**
```json
{ "quarter": "Q3 2025", "gurgaon": 6400, "noida": 5300, "faridabad": 4100, "delhi": 9200 }
```

**Common mistakes:**
- Using a city key in `trendData` that doesn't match a `key` in `cityConfig`
- Using prices as strings instead of numbers: `"5200"` ❌ → `5200` ✅
- Forgetting to add all 4 city prices for each quarter

---

### `stats.json` — Statistics Section

**Controls:** The "Numbers That Speak for Themselves" stats section.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `heading` | Section heading | `"Numbers That Speak for Themselves"` |
| `subtitle` | Section subtitle | `"A proven track record..."` |
| `stats` | Array of stat objects | See below |

**Each stat has:**

| Field | What it means | Example |
|---|---|---|
| `icon` | Lucide icon name | `"TrendingUp"` |
| `value` | The numeric value (number) | `10` |
| `suffix` | Text after the number | `"Cr+"` |
| `prefix` | Text before the number | `"₹"` |
| `label` | Stat label | `"Total Transactions"` |
| `description` | Short description | `"Successfully executed property deals"` |

**Example — Changing total transactions to 15 Cr:**
```json
{
  "icon": "TrendingUp",
  "value": 15,
  "suffix": "Cr+",
  "prefix": "₹",
  "label": "Total Transactions",
  "description": "Successfully executed property deals"
}
```

---

### `about.json` — About Section

**Controls:** The "About Me" section — your profile, highlights, services, timeline, and "Why Choose Me" points.

**Key fields:**

| Field | What it does |
|---|---|
| `highlights` | Key achievement cards (icon + title + description) |
| `profile` | Your profile info — badge, name, and paragraph text |
| `services` | List of services you offer (with icons) |
| `timeline` | Career milestones (year + title + description) |
| `whyChooseMe` | List of reasons to choose you (strings) |

**Example — Adding a new timeline entry:**
```json
{ "year": "2026", "title": "₹20Cr+ Milestone", "description": "On track to reach ₹20 Crore in total transaction value" }
```

**Common mistakes:**
- The `profile.paragraphs` is an array of strings (one paragraph per entry), not a single string
- Icon names must be valid Lucide icon names (see Quick Reference below)

---

### `navigation.json` — Navbar Links & Tools Menu

**Controls:** The top navigation bar links, tools dropdown menu, and call-to-action buttons.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `navLinks` | Navigation menu items (one can have `isToolsMenu: true`) | `[{ "label": "Home", "href": "#home" }, ...]` |
| `toolsMenu.label` | Tools dropdown heading | `"Real Estate Tools"` |
| `toolsMenu.items` | Array of tool items with icon, label, href, description | See below |
| `ctaButtons` | CTA buttons in the navbar | See below |

**Each tools menu item has:**

| Field | What it means | Example |
|---|---|---|
| `label` | Tool name | `"EMI Calculator"` |
| `href` | Section to scroll to | `"#emi-calculator"` |
| `iconName` | Lucide icon name | `"Calculator"` |
| `description` | Short description | `"Calculate monthly EMI for home loans"` |

**Example — Adding a new tool to the menu:**
```json
{ "label": "Property Tax Calc", "href": "#real-estate-tools", "iconName": "Receipt", "description": "Estimate annual property tax" }
```

**Common mistakes:**
- `href` must start with `#` for in-page sections
- The section name after `#` must match the actual section ID on the page
- Only ONE nav link should have `isToolsMenu: true`

---

### `contact.json` — Contact Section

**Controls:** The "Get Connected" / Contact section with your info and the social proof quote.

**Key fields:**

| Field | What it does |
|---|---|
| `info.name` | Your name |
| `info.title` | Your professional title |
| `info.phone` | Phone number (no spaces, with country code) |
| `info.phoneDisplay` | Phone as displayed to visitors |
| `info.email` | Email address |
| `info.location` | Location text |
| `info.availability` | Availability hours |
| `socialProof.quote` | A short client quote |
| `socialProof.author` | Quote attribution |

**Example — Changing the social proof quote:**
```json
"socialProof": {
  "quote": "Abhijeet made our dream home a reality. Smooth process from start to finish!",
  "author": "Happy Client, Feb 2025"
}
```

---

### `marquee.json` — Scrolling Ticker

**Controls:** The animated scrolling ticker bar below the hero section.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `items` | Array of ticker items | See below |

**Each item has:**

| Field | What it means | Example |
|---|---|---|
| `icon` | Lucide icon name | `"LandPlot"` |
| `text` | Main text | `"Residential Plots"` |
| `tag` | Small tag text | `"Starting ₹24L"` |

**Example — Adding a new ticker item:**
```json
{ "icon": "KeyRound", "text": "RERA Verified", "tag": "Trusted" }
```

---

### `cta-banner.json` — Call-to-Action Banner

**Controls:** The prominent "Let's Turn Your Property Dream Into Reality" call-to-action section.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `badgeText` | Small badge text | `"Ready to find your dream property?"` |
| `headline` | Main headline | `"Let's Turn Your Property Dream Into Reality"` |
| `subtitle` | Description text | `"Whether you're buying..."` |
| `buttons` | Array of CTA buttons | See below |
| `trustIndicators` | Trust badges below buttons | `["Free Consultation", ...]` |

**Each button has:** `text`, `variant`, `action`, and `iconName`.

---

### `footer.json` — Footer Section

**Controls:** The footer at the bottom of every page — links, property types, stats, contact info, and copyright.

**Key fields:**

| Field | What it does |
|---|---|
| `quickLinks` | Footer navigation links |
| `propertyTypes` | Property type links with icons |
| `stats` | Mini stat row in the footer |
| `contactInfo` | Contact details (phone, email, location, availability) |
| `ctaBanner` | Footer CTA banner headline and buttons |
| `copyright` | Copyright text |
| `madeIn` | "Made with ❤ in Gurgaon" text |

---

### `globe.json` — 3D Globe Section

**Controls:** The interactive 3D globe showing property cities and Noida sector data.

**Key fields:**

| Field | What it does |
|---|---|
| `cities` | City markers on the globe (name, lat, lng, property count, value) |
| `noidaSectors` | Sector data shown in the cityscape view |
| `config` | Visual configuration (radius, colors, speed) — **advanced users only** |
| `uiLabels` | Text labels on the globe UI |

> **Warning:** The `config` section controls 3D rendering parameters. Only change these if you understand what they do. Changing `globeRadius` or `cameraInitial` values incorrectly may break the 3D view.

---

### `tools.json` — Real Estate Calculator Tools

**Controls:** The real estate calculators section — stamp duty rates, area unit conversions.

**Key fields:**

| Field | What it does |
|---|---|
| `stampDutyRates` | Stamp duty percentages by state and owner category |
| `registrationFee` | Registration fee percentage |
| `areaUnits` | Area unit conversion factors |
| `commonNcrConversions` | Common conversion examples shown to users |

> **Note:** Only update stamp duty rates when official government rates change. The conversion factors are standard mathematical constants and should not be changed.

---

### `noida-analysis.json` — Noida Market Analysis

**Controls:** The detailed Noida real estate market analysis section with charts, sector data, and comparisons.

**Key fields:**

| Field | What it does |
|---|---|
| `timelineDataPriceSqft` | Historical price per sqft data by property type |
| `timelineDataTotalAvg` | Total average price data by property type (in Lakhs) |
| `propertyTypeConfig` | Configuration for property type charts (colors, icons) |
| `sectorData` | Per-sector data (average price, area, trend, amenities) |
| `pieData` | Property type distribution for pie chart |
| `typeComparison` | Comparison table across property types |
| `radarData` | Multi-dimensional comparison data for radar chart |
| `scatterData` | Data points for the price-vs-area scatter plot |
| `pricePerSqftByType` | Price per sqft by property type for bar chart |
| `scatterColors` | Color mapping for scatter plot |
| `sectorPriceColors` | Color mapping for sector price charts |

> **Warning:** This file contains a lot of interconnected data. When updating, make sure the `key` values in `propertyTypeConfig` match the keys used in `timelineDataPriceSqft` and `timelineDataTotalAvg`.

---

### `buying-process.json` — Property Buying Process Guide

**Controls:** The "How It Works" step-by-step guide showing the property buying process.

**Key fields:**

| Field | What it does | Example |
|---|---|---|
| `sectionTitle` | Section heading | `"How It Works"` |
| `sectionSubtitle` | Section subtitle | `"Simple steps to find and secure your dream property"` |
| `steps` | Array of process step objects | See below |
| `ctaText` | Bottom CTA heading | `"Ready to Start?"` |
| `ctaSubtext` | Bottom CTA description | `"Contact us for a free consultation..."` |
| `whatsappMessage` | Pre-filled WhatsApp message | `"Hi Abhijeet, I'm interested..."` |

**Each step has:**

| Field | What it means | Example |
|---|---|---|
| `number` | Step number (1-6) | `1` |
| `title` | Step title | `"Share Your Requirements"` |
| `description` | Step description | `"Tell us about your budget..."` |
| `iconName` | Lucide icon name | `"Search"` |
| `tip` | Helpful tip for this step | `"Be specific about your budget range..."` |

**Example — Adding a new step:**
```json
{
  "number": 7,
  "title": "Post-Purchase Support",
  "description": "We continue to help with property management, rental assistance, and resale guidance.",
  "iconName": "Heart",
  "tip": "Keep all property documents safely stored"
}
```

---

## 3. Key Editing Tasks (Step-by-Step)

### Task 1: Adding a New Property

**File:** `properties.json`

1. Open `properties.json`
2. Find the `"properties"` array (it starts with `[` after `"properties":`)
3. Go to the end of the last property (just before the closing `]`)
4. Add a comma after the last property's closing `}`
5. Add your new property:

```json
{
  "title": "Green Valley - 3BHK Flat",
  "type": "flat",
  "location": "Sector 78, Noida",
  "city": "Noida",
  "price": 5500000,
  "area": 1050,
  "bedrooms": 3,
  "bathrooms": 2,
  "description": "Beautiful 3BHK flat in a well-maintained society with excellent connectivity and modern amenities.",
  "image": "/properties/flat-1.png",
  "featured": false,
  "status": "available",
  "amenities": "Gym, Parking, Power Backup, Security, Park",
  "facing": "East",
  "reraId": "RERA/NOI/2025/030"
}
```

6. Make sure `city` matches one of the values in the `cities` list at the top of the file
7. Make sure `type` is one of: `villa`, `apartment`, `plot`, `flat`, `commercial`
8. Make sure `status` is one of: `available`, `sold`, `upcoming`
9. Save the file
10. Run `bun run validate-content` to check for errors

**Quick price reference:**
- ₹24 Lakh = `2400000`
- ₹55 Lakh = `5500000`
- ₹1.2 Crore = `12000000`
- ₹2.5 Crore = `25000000`
- ₹5.5 Crore = `55000000`

---

### Task 2: Changing Phone Number / Email

**You must update MULTIPLE files** — the phone and email appear in several places.

**Step 1: Update `site.json`**
```json
"phone": "+919876543210",
"phoneDisplay": "+91 98765 43210",
"email": "newemail@gmail.com",
"whatsapp": "919876543210",
"social": {
  "whatsapp": "https://wa.me/919876543210",
  "phone": "tel:+919876543210",
  "email": "mailto:newemail@gmail.com"
}
```

**Step 2: Update `contact.json`**
```json
"info": {
  "phone": "+919876543210",
  "phoneDisplay": "+91 98765 43210",
  "email": "newemail@gmail.com"
}
```

**Step 3: Update `footer.json`**
```json
"contactInfo": [
  {
    "type": "phone",
    "value": "+91 98765 43210",
    "href": "tel:+919876543210"
  },
  {
    "type": "email",
    "value": "newemail@gmail.com",
    "href": "mailto:newemail@gmail.com"
  }
]
```

**Step 4: Update `navigation.json`**
```json
"ctaButtons": [
  {
    "text": "Call Now",
    "href": "tel:+919876543210"
  }
]
```

**Step 5: Validate**
```bash
bun run validate-content
```

---

### Task 3: Updating Testimonials

**File:** `testimonials.json`

1. Open `testimonials.json`
2. Find the `"testimonials"` array
3. To **add** a new testimonial, add a comma after the last entry, then add:

```json
{
  "name": "Client Name",
  "role": "Their Profession",
  "location": "Their City",
  "text": "What they said about you...",
  "rating": 5,
  "property": "What they bought",
  "color": "from-amber-400 to-amber-600"
}
```

4. To **remove** a testimonial, delete the entire `{ ... }` block and make sure the comma before it is also removed
5. To **edit** a testimonial, just change the text inside the quotes
6. Save and validate

**Available color gradients:**
- `"from-amber-400 to-amber-600"` — Gold
- `"from-emerald-400 to-emerald-600"` — Green
- `"from-amber-500 to-emerald-500"` — Gold to Green
- `"from-amber-400 to-orange-500"` — Gold to Orange
- `"from-emerald-400 to-teal-500"` — Green to Teal

---

### Task 4: Changing Hero Text

**File:** `hero.json`

**Change the rotating headline words:**
```json
"rotatingWords": ["Dream Property", "Perfect Home", "Ideal Plot", "Luxury Villa", "Smart Investment"]
```

**Change the main headline:**
```json
"headline": {
  "prefix": "Find Your",
  "suffix": "With Confidence"
}
```

**Change the subtitle:**
```json
"subtitle": "I'm <strong>Abhijeet Maurya</strong> — your trusted partner in finding the perfect plot, flat, villa, or apartment. With over <highlight>₹10 Crore</highlight> in successful transactions, I make your property dreams a reality."
```

> **Note:** In the `subtitle`, `<strong>` makes text bold and `<highlight>` makes text highlighted. Keep these tags if you want the styling.

**Change the CTA buttons:**
```json
"cta": {
  "primary": {
    "text": "Explore Properties",
    "section": "#properties"
  },
  "secondary": {
    "text": "Get Connected",
    "section": "#contact"
  }
}
```

---

### Task 5: Adding a New FAQ

**File:** `faq.json`

1. Open `faq.json`
2. Find the `"faqs"` array
3. Add a comma after the last FAQ entry
4. Add your new FAQ:

```json
{
  "question": "Your question here?",
  "answer": "Your detailed answer here. Make it informative and helpful.",
  "category": "General"
}
```

5. Make sure `category` matches one of the values in the `categories` list
6. If you need a new category, add it to the `categories` array first:

```json
"categories": ["General", "Legal", "Process", "Pricing", "Financial", "Your New Category"]
```

7. Save and validate

---

### Task 6: Updating Property Prices

**File:** `properties.json`

1. Open `properties.json`
2. Find the property you want to update (search by `title`)
3. Change the `price` value. **Remember:** it's a raw number in INR, no commas, no quotes.

**Examples:**
- ₹32 Lakh → `"price": 3200000`
- ₹85 Lakh → `"price": 8500000`
- ₹1.5 Crore → `"price": 15000000`
- ₹3.2 Crore → `"price": 32000000`

4. If the property was `available` and is now sold, also change `"status": "sold"`
5. Save and validate

---

### Task 7: Changing Deal Information

**File:** `recent-deals.json`

1. Open `recent-deals.json`
2. Find the `"deals"` array
3. To **add** a new deal at the top (newest first):

```json
{
  "type": "Villa",
  "location": "Sector 150, Noida",
  "value": "₹1.95 Cr",
  "status": "Completed",
  "buyer": "NRI Investor",
  "highlight": "3BHK luxury apartment with golf course view",
  "date": "Mar 2025"
}
```

4. To **remove** an old deal, delete its `{ ... }` block and fix the commas
5. Save and validate

> **Note:** Unlike `properties.json`, the `value` field here is a display string (like `"₹2.5 Cr"`) not a raw number.

---

### Task 8: Updating Price Trends Data

**File:** `price-trends.json`

1. Open `price-trends.json`
2. Find the `"trendData"` array
3. To add a new quarter, add at the end of the array:

```json
{ "quarter": "Q3 2025", "gurgaon": 6400, "noida": 5300, "faridabad": 4100, "delhi": 9200 }
```

4. To update an existing quarter, find it and change the price numbers
5. All prices are **per square foot** in INR (raw numbers)
6. Save and validate

> **Tip:** Keep at least 4-6 quarters of data for the chart to look good. Don't remove old data — the chart shows trends over time.

---

## 4. Validation

### How to validate

After making any changes, run this command in the terminal:

```bash
bun run validate-content
```

### What it does

The validator checks all content files for:
- ✅ Valid JSON syntax (no missing commas, brackets, etc.)
- ✅ Required fields are present
- ✅ Fields have the correct type (string, number, boolean, array, etc.)
- ✅ Property types are valid (`villa`, `apartment`, `plot`, `flat`, `commercial`)
- ✅ Property statuses are valid (`available`, `sold`, `upcoming`)
- ✅ Phone numbers are in the correct format
- ✅ Email addresses are in the correct format
- ✅ Prices are positive numbers

### If validation passes

You'll see:
```
✅ All 10 content files validated successfully!
```

### If validation fails

You'll see something like:
```
❌ properties.json
   └─ properties[2].price: Price must be > 0, got 0
   └─ properties[5].type: Invalid type "penthouse". Must be one of: villa, apartment, plot, flat, commercial
```

**How to fix:**
1. Read the error message — it tells you the **file**, **field**, and **problem**
2. Open the file and find the field mentioned
3. Fix the issue (e.g., change the type to a valid value)
4. Save and re-run `bun run validate-content`

### Common validation errors and fixes

| Error | Cause | Fix |
|---|---|---|
| `File not found or invalid JSON` | Missing file or broken JSON syntax | Check for missing commas, extra commas, or unclosed brackets |
| `Required string field "title" is missing` | A required field was removed | Add the field back with a valid value |
| `Price must be > 0` | Price is 0 or negative | Set a valid positive price number |
| `Invalid type "penthouse"` | Type is not in the allowed list | Change to one of: `villa`, `apartment`, `plot`, `flat`, `commercial` |
| `Invalid status "pending"` | Status is not in the allowed list | Change to one of: `available`, `sold`, `upcoming` |
| `Phone does not match expected format` | Phone has wrong format | Use format like `+918182838799` (country code + digits, no spaces) |
| `Email does not match expected format` | Email is invalid | Use a valid email like `name@example.com` |
| `Field "featured" must be a boolean` | Used string instead of true/false | Change `"true"` to `true` (no quotes) |
| `Field "bedrooms" must be a number or null` | Used 0 or a string | Change to a number like `3` or `null` |

---

## 5. Important Rules

### Always keep valid JSON

JSON is very strict about syntax. Common mistakes:

| Mistake | Wrong | Right |
|---|---|---|
| Missing comma between items | `"a": "1" "b": "2"` | `"a": "1", "b": "2"` |
| Extra comma at the end | `["a", "b",]` | `["a", "b"]` |
| Single quotes instead of double | `'hello'` | `"hello"` |
| Missing closing bracket | `{ "a": "1"` | `{ "a": "1" }` |
| Comment syntax | `// comment` | `"_comment": "comment"` |

> **Tip:** Before saving, paste your JSON at [jsonlint.com](https://jsonlint.com/) to verify it's valid.

### Don't remove required fields

Every file has fields that the website expects to be there. If you remove a required field, the website may break. The validator will catch this, but it's better to avoid it.

### Price values are in INR (raw numbers)

In `properties.json`, prices are stored as raw numbers without commas, currency symbols, or units:

| What you want to show | What to write |
|---|---|
| ₹24 Lakh | `2400000` |
| ₹55 Lakh | `5500000` |
| ₹75 Lakh | `7500000` |
| ₹85 Lakh | `8500000` |
| ₹1 Crore | `10000000` |
| ₹1.2 Crore | `12000000` |
| ₹2.5 Crore | `25000000` |
| ₹5.5 Crore | `55000000` |

The website automatically formats these into readable text like "₹2.5 Cr" or "₹55 L".

### Image paths are relative to /public

Images should be referenced starting with `/properties/`:
```json
"image": "/properties/villa-1.png"
```
This means the actual file is located at `/public/properties/villa-1.png`.

### Icon names must be from the Lucide icon library

All `icon` and `iconName` fields must use names from the Lucide icon library. See the [Quick Reference](#7-quick-reference) section below for the most commonly used icons.

### Property types must be one of:

| Type | Use for |
|---|---|
| `villa` | Independent houses, luxury villas |
| `apartment` | High-rise apartments, premium apartments |
| `plot` | Residential plots, land |
| `flat` | Flats (typically smaller than apartments) |
| `commercial` | Shops, offices, commercial spaces |

### Property status must be one of:

| Status | Use for |
|---|---|
| `available` | Currently available for purchase |
| `sold` | Already sold (shown with "Sold" badge) |
| `upcoming` | Not yet available (shown with "Upcoming" badge) |

---

## 6. Adding Images

### Where to put images

Place all property images in the `/public/properties/` folder.

### How to reference images in JSON

Use a path starting with `/properties/`:
```json
"image": "/properties/your-image-name.png"
```

For additional gallery images, use the `images` array:
```json
"images": ["/properties/villa-1-living.png", "/properties/villa-1-pool.png", "/properties/villa-1-bedroom.png"]
```

### Recommended image sizes

| Use | Recommended size | Format |
|---|---|---|
| Property card image | 800 × 600 pixels | PNG or JPG |
| Hero background | 1920 × 1080 pixels | PNG or JPG |
| Property detail view | 1200 × 800 pixels | PNG or JPG |
| Gallery thumbnails | 400 × 300 pixels | PNG or JPG |

### Tips for good images

- Use **PNG** for graphics/images with text; **JPG** for photographs
- Keep file sizes under **500KB** for fast loading
- Use descriptive filenames: `villa-sector45-1.png` instead of `IMG_001.png`
- Use consistent naming: `villa-1.png`, `villa-2.png`, `apartment-1.png`, etc.

### Example: Adding a new image for a property

1. Save your image as `/public/properties/my-new-villa.png`
2. In `properties.json`, set `"image": "/properties/my-new-villa.png"`
3. Validate and deploy

---

## 6b. Downloads & Resources

### Where to put downloadable files

Place all property brochures, floor plans, and PDFs in the `/public/downloads/` folder.

### How to reference downloads in JSON

Use a path starting with `/downloads/`:
```json
"brochureUrl": "/downloads/villa-1-brochure.pdf",
"floorPlanUrl": "/downloads/villa-1-floorplan.pdf"
```

### File naming convention

Use descriptive, lowercase filenames with hyphens:
- `villa-1-brochure.pdf` — Property brochure
- `villa-1-floorplan.pdf` — Floor plan document
- `apartment-1-brochure.pdf` — Apartment brochure

### Supported formats

| Format | Use for |
|---|---|
| **PDF** | Brochures, floor plans, detailed specs |
| **PNG/JPG** | High-resolution floor plan images |

### Video tours

For external video tours (YouTube, etc.), use the `videoTourUrl` field with the full URL:
```json
"videoTourUrl": "https://www.youtube.com/watch?v=example123"
```

### Google Maps override

By default, the property detail dialog auto-generates a Google Maps embed from the `location` and `city` fields. If you want a more precise map, add a `googleMapsUrl`:
```json
"googleMapsUrl": "https://maps.google.com/?q=Sector+45+Gurgaon"
```

If `googleMapsUrl` is `null` or not provided, the auto-generated map is used.

### Example: Adding downloads for a property

1. Save your brochure as `/public/downloads/villa-1-brochure.pdf`
2. In `properties.json`, add the optional fields:
```json
{
  "brochureUrl": "/downloads/villa-1-brochure.pdf",
  "floorPlanUrl": "/downloads/villa-1-floorplan.pdf",
  "videoTourUrl": "https://www.youtube.com/watch?v=abc123",
  "highlights": ["Private Pool", "Garden", "Smart Home"]
}
```
3. Set any unavailable fields to `null`
4. Validate and deploy

---

## 7. Quick Reference

### Most Commonly Used Lucide Icons

These are the icons used throughout the website. When you see an `icon` or `iconName` field, use one of these names:

| Icon Name | What it looks like | Used for |
|---|---|---|
| `TrendingUp` | Upward arrow chart | Growth, transactions, trends |
| `Building2` | Building | Apartments, properties sold |
| `Home` | House | Flats, villas, homes |
| `Castle` | Castle | Luxury villas |
| `LandPlot` | Land plot | Plots, land |
| `Store` | Store front | Commercial spaces |
| `MapPin` | Map pin | Location, cities |
| `Shield` | Shield | RERA verification, trust |
| `Users` | People | Clients, happy clients |
| `Award` | Medal/award | Experience, achievements |
| `Handshake` | Handshake | Partnership, trust |
| `Briefcase` | Briefcase | Commercial, business |
| `Phone` | Phone | Call, contact |
| `Mail` | Envelope | Email |
| `MessageCircle` | Chat bubble | WhatsApp, messaging |
| `Clock` | Clock | Availability, time |
| `KeyRound` | Key | Admin, verified |
| `ChevronLeft` | Left arrow | Carousel navigation |
| `ChevronRight` | Right arrow | Carousel navigation |
| `Trash2` | Trash can | Delete, clear |
| `Crown` | Crown | Best value |
| `Compass` | Compass | Facing direction |
| `Tag` | Price tag | Labels |
| `Star` | Star | Ratings |
| `Landmark` | Landmark/building | Landmarks |
| `ArrowUp` | Up arrow | Scroll to top |
| `Search` | Magnifying glass | Search |
| `CheckCircle` | Checkmark circle | Verified, completed |
| `X` | X/close | Close, dismiss |

> **Full list:** You can browse all available Lucide icons at [lucide.dev/icons](https://lucide.dev/icons/)

### All Valid Property Types

```
villa | apartment | plot | flat | commercial
```

### All Valid Property Statuses

```
available | sold | upcoming
```

### Price Format Reference (for `properties.json`)

| Amount | Raw Number |
|---|---|
| ₹10 Lakh | `1000000` |
| ₹24 Lakh | `2400000` |
| ₹32 Lakh | `3200000` |
| ₹45 Lakh | `4500000` |
| ₹48 Lakh | `4800000` |
| ₹55 Lakh | `5500000` |
| ₹65 Lakh | `6500000` |
| ₹75 Lakh | `7500000` |
| ₹80 Lakh | `8000000` |
| ₹85 Lakh | `8500000` |
| ₹92 Lakh | `9200000` |
| ₹95 Lakh | `9500000` |
| ₹1 Crore | `10000000` |
| ₹1.15 Crore | `11500000` |
| ₹1.2 Crore | `12000000` |
| ₹1.45 Crore | `14500000` |
| ₹1.6 Crore | `16000000` |
| ₹1.8 Crore | `18000000` |
| ₹1.95 Crore | `19500000` |
| ₹2.5 Crore | `25000000` |
| ₹2.8 Crore | `28000000` |
| ₹3.5 Crore | `35000000` |
| ₹5.5 Crore | `55000000` |

### Deal Value Format Reference (for `recent-deals.json`)

In `recent-deals.json`, the `value` field is a **display string** (not a raw number). Use this format:

| Amount | Display String |
|---|---|
| ₹24 Lakh | `"₹24 L"` |
| ₹45 Lakh | `"₹45 L"` |
| ₹75 Lakh | `"₹75 L"` |
| ₹80 Lakh | `"₹80 L"` |
| ₹1.2 Crore | `"₹1.2 Cr"` |
| ₹2.5 Crore | `"₹2.5 Cr"` |
| ₹5.5 Crore | `"₹5.5 Cr"` |

### File Change Checklist

When you change contact info, remember to update ALL of these files:

- [ ] `site.json` — phone, email, whatsapp, social links
- [ ] `contact.json` — info.phone, info.email, info.phoneDisplay
- [ ] `footer.json` — contactInfo values and hrefs
- [ ] `navigation.json` — ctaButtons href

---

**Questions?** If you're unsure about any edit, run `bun run validate-content` after saving. It will tell you if something is wrong and how to fix it. When in doubt, don't delete anything — just edit existing values!
