# QR Code Nutrition Scanner - Design Guidelines

## Design Approach

**Selected Framework:** Material Design with influences from modern health/nutrition apps (MyFitnessPal, Yuka)

**Rationale:** This is a mobile-first utility application where speed, clarity, and accuracy are paramount. The camera scanning feature and nutritional data display require clear visual hierarchy and instant comprehension. Material Design provides robust patterns for mobile interactions while maintaining visual appeal.

**Core Principles:**
- Mobile-first responsive design (primary use case is phone camera)
- Instant clarity for nutritional information
- One-tap access to scanning functionality
- Progressive disclosure of product details
- Fast loading states and clear error handling

---

## Typography System

**Font Family:** 
- Primary: 'Inter' from Google Fonts (clean, highly legible for data)
- Fallback: system-ui, -apple-system, sans-serif

**Type Scale:**
- Hero/Product Names: text-3xl font-bold (30px) - md:text-4xl (36px)
- Section Headers: text-xl font-semibold (20px) - md:text-2xl (24px)
- Nutritional Values (large): text-2xl font-bold (24px)
- Labels/Categories: text-sm font-medium uppercase tracking-wide (14px)
- Body Text: text-base (16px)
- Small Text/Metadata: text-sm (14px)
- Micro Text: text-xs (12px)

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 3, 4, 6, 8, 12, 16**
- Component padding: p-4, p-6, p-8
- Section spacing: space-y-6, space-y-8
- Card gaps: gap-4, gap-6
- Margins: m-2, m-4, m-8

**Container Strategy:**
- Mobile: Full width with px-4 padding
- Tablet/Desktop: max-w-2xl mx-auto (optimized for vertical content)
- Scanner view: Full viewport (w-screen h-screen)

**Grid Layouts:**
- Nutrition facts: 2-column grid (grid-cols-2 gap-4)
- Product metadata: Single column stack on mobile
- Scan history: Single column cards with horizontal internal layout

---

## Component Library

### 1. Scanner Interface (Primary View)

**Camera Viewfinder:**
- Full-screen camera feed (w-full h-full)
- Semi-transparent overlay with scanning frame indicator
- Centered scanning guide box (w-64 h-64 border-4 rounded-2xl)
- Instructions text overlaid at top: "Position barcode within frame"
- Flash toggle button (top-right corner, rounded-full p-3)
- Back/Cancel button (top-left corner, rounded-full p-3)

**Scan Button (if manual trigger needed):**
- Large circular button at bottom center (h-16 w-16)
- Elevated shadow (shadow-xl)
- Positioned mb-8 from bottom edge

### 2. Product Results Card

**Card Container:**
- Rounded-2xl container with shadow-lg
- Full mobile width (mx-4), max-w-2xl on larger screens
- Padding: p-6 md:p-8

**Product Header:**
- Product image: aspect-square w-32 h-32 rounded-xl (top-left or centered)
- Product name: text-2xl font-bold mb-2
- Brand name: text-lg text-muted
- Category badges: Inline flex gap-2, rounded-full px-3 py-1 text-xs

**Nutrition Facts Panel:**
- Bold header: "Nutrition Facts" text-xl font-bold mb-4
- Serving size info: text-sm mb-6
- Grid layout (grid-cols-2 gap-y-4 gap-x-6):
  - Calories: Prominent (text-3xl font-bold)
  - Fats: text-xl
  - Saturated Fats: text-base (indented/secondary)
  - Carbohydrates: text-xl
  - Sugars: text-base (indented/secondary)
  - Proteins: text-xl
  - Fiber: text-base
  - Salt/Sodium: text-base

**Visual Structure:**
- Divider lines (border-t) between major sections
- Per 100g and per serving toggle tabs (if available)
- Progress bars for nutritional scores (optional enrichment)

### 3. Navigation & Actions

**Primary Actions:**
- Floating Action Button (FAB): "Scan Product" 
  - Position: fixed bottom-6 right-6
  - Size: h-14 w-14 rounded-full
  - Icon: Camera/QR code from Heroicons
  - Shadow: shadow-2xl

**Secondary Navigation:**
- Top app bar (sticky top-0):
  - Logo/App name (left)
  - History icon button (right)
  - Height: h-16
  - Padding: px-4

### 4. Scan History List

**List Container:**
- Vertical stack with space-y-4
- Each item: rounded-xl shadow-md p-4

**History Item Layout:**
- Horizontal flex (flex items-center gap-4)
- Thumbnail: w-16 h-16 rounded-lg
- Product info: flex-1
  - Name: text-base font-semibold
  - Calories: text-sm
  - Timestamp: text-xs text-muted
- Chevron/Arrow icon: w-5 h-5

**Empty State:**
- Centered vertically (min-h-[60vh] flex items-center justify-center)
- Icon: Large QR code/barcode icon (h-24 w-24)
- Headline: text-xl font-semibold
- Subtext: text-base text-muted
- CTA: "Scan your first product" button

### 5. Loading & Error States

**Loading Spinner:**
- Centered spinner during API fetch
- Size: h-12 w-12
- Underneath: "Fetching product data..." text-sm

**Error State:**
- Alert-style card with rounded-xl border-l-4
- Error icon (Heroicons: ExclamationTriangle)
- Message: "Product not found" or "Scanning failed"
- Retry button: Full-width rounded-lg py-3

---

## Icons

**Library:** Heroicons (via CDN)

**Icon Usage:**
- Camera: Scanner trigger
- QrCode: Alternative scanner icon
- ClockIcon: History section
- ChartBar: Nutritional breakdown
- ExclamationTriangle: Errors
- CheckCircle: Success states
- XMark: Close/dismiss actions
- InformationCircle: Product info details

**Size Standards:**
- Action buttons: h-6 w-6
- List items: h-5 w-5
- FAB icons: h-7 w-7

---

## Images

**Product Images:**
- Source: Open Food Facts API provides product images
- Display: Square aspect ratio (aspect-square) with rounded-xl corners
- Sizes: 
  - Thumbnail in history: w-16 h-16
  - Main product card: w-32 h-32 md:w-40 md:h-40
- Fallback: Placeholder with food/package icon if no image available

**No Hero Image Required** - This is a utility app focused on scanning functionality, not marketing.

---

## Responsive Behavior

**Mobile (< 768px):**
- Full-width scanner interface
- Single-column nutrition facts
- Bottom sheet-style results cards
- FAB positioned for thumb reach

**Tablet/Desktop (≥ 768px):**
- Centered max-w-2xl container
- Side-by-side product image and nutrition panel
- Persistent sidebar with scan history
- Larger typography for readability

---

## Animations

**Minimal, Purposeful Motion:**
- Scanner frame pulse animation (subtle scale breathing effect)
- Card slide-up transition when results appear (translate-y-4 opacity-0 → translate-y-0 opacity-100)
- Loading spinner rotation
- Success checkmark scale-in animation

**NO excessive hover effects, parallax, or decorative animations**

---

## Accessibility

- High contrast ratios for all nutritional data text
- Large touch targets (min h-12) for all interactive elements
- Camera permission prompts with clear explanations
- Keyboard navigation support for all actions
- ARIA labels for icon-only buttons
- Focus indicators on all interactive elements (ring-2 ring-offset-2)