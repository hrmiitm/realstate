# Task 2-a: Fix performance, improve navigation, add tools, and optimize rendering

## Agent: subagent

## Summary of Changes

### 1. Performance Optimization (CRITICAL - Completed)
- **Lazy loaded ALL 14 below-fold sections** with `dynamic()` imports + `ssr: false`
  - Only HeroSection remains eagerly loaded (above the fold)
  - Previously only 3 sections were lazy; now all 14 non-hero sections use dynamic imports
- **Added `section-lazy` CSS class** (`content-visibility: auto; contain-intrinsic-size: auto 500px`) wrapper around each below-fold section
- **Created reusable `SectionSkeleton`** component for consistent loading states
- **Verified Hero animations** - ParticleContainer already uses `useInView` to only render particles when visible

### 2. Navigation Improvements (Completed)
- **"NEW" sparkle badge** on Tools nav item (both desktop and mobile)
- **"NEW" badges** on new tool items in dropdown (Property Tax, Loan Eligibility, Rental Yield)
- **Mobile tools EXPANDED by default** (`mobileToolsOpen: true`)
- **EMI Calculator direct link** in tools dropdown that scrolls to #emi-calculator
- **Added `handleToolClick()`** that routes EMI to dedicated section vs other tools to tabs

### 3. New Real Estate Tools (Completed)
- **Property Tax Calculator**: City selection (4 cities), property type, annual/monthly tax, comparison bar chart
- **Home Loan Eligibility Calculator**: Income + co-applicant, FOIR calculation, max loan/down payment/EMI
- **Rental Yield Calculator**: Gross yield, net yield, total ROI with appreciation, bar chart
- **EMI Calculator Shortcut Tab**: Scrolls to dedicated EMI section rather than duplicating

### 4. Content JSON Updates (Completed)
- `tools.json`: Added `propertyTaxRates`, `homeLoanEligibility`, `rentalYield` data
- `navigation.json`: Added 3 new items with `isNew: true` and proper icon names

### 5. Rendering Fixes (Completed)
- Added `mt-auto` to Footer for sticky bottom
- GlobeSection already has error boundary + fallback
- PageLoader optimized (simpler, faster dismiss, less animation overhead)

### 6. Lint & Build (Completed)
- `bun run lint` passes with 0 errors
- Site compiles and serves (200 status)

## Files Modified
- `/home/z/my-project/src/app/page.tsx` - Lazy loading + section-lazy wrappers
- `/home/z/my-project/src/components/sections/navbar.tsx` - NEW badge, mobile tools expanded, EMI link
- `/home/z/my-project/src/components/sections/real-estate-tools-section.tsx` - 3 new calculators + EMI shortcut
- `/home/z/my-project/src/components/sections/footer.tsx` - mt-auto
- `/home/z/my-project/src/components/sections/page-loader.tsx` - Simplified and optimized
- `/home/z/my-project/content/tools.json` - New calculator data
- `/home/z/my-project/content/navigation.json` - New tool menu items
- `/home/z/my-project/worklog.md` - Updated work log
