# ACJ Freight Forwarding — Premium Website Strategy & Build Plan

> **Version:** 1.0
> **Date:** 2026-03-24
> **Prepared for:** ACJ Freight Forwarding
> **Status:** Strategy & Pre-Development

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Full Page-by-Page Breakdown](#2-full-page-by-page-breakdown)
3. [Homepage Wireframe Structure](#3-homepage-wireframe-structure)
4. [Recommended Design Direction](#4-recommended-design-direction)
5. [Feature List](#5-feature-list)
6. [Content Section Outline](#6-content-section-outline)
7. [UI/UX Recommendations](#7-uiux-recommendations)
8. [Tech Stack Recommendation](#8-tech-stack-recommendation)
9. [Conversion Strategy](#9-conversion-strategy)
10. [Premium Differentiation Strategy](#10-premium-differentiation-strategy)

---

## 1. Executive Summary

### Vision

ACJ Freight Forwarding's digital presence will be a **luxury-grade corporate logistics website** — one that immediately communicates trust, professionalism, and premium service quality. The website breaks away from the typical blue-and-orange cargo template aesthetic and instead presents a **white-and-gold visual identity** with refined charcoal and warm gray supporting tones, creating an experience that feels more like a high-end financial services firm than a standard shipping company.

### Strategic Objectives

| Objective | How We Achieve It |
|---|---|
| **Build instant trust** | Premium visual design, trust metrics, testimonials, professional tone |
| **Drive conversions** | Strategically placed CTAs, frictionless booking/inquiry forms, clear service presentation |
| **Simplify shipment actions** | Dedicated tracking page, booking form, proof-of-payment upload, step-by-step importing guide |
| **Establish brand authority** | Consistent premium design language, sophisticated content, polished UX |
| **Maximize accessibility** | Mobile-first responsive design, fast load times, clean navigation |

### Design Philosophy

```
Luxurious  ·  Spacious  ·  Trustworthy  ·  Conversion-Focused  ·  Modern
```

Every design decision — from the 80px+ section padding to the restrained gold accent usage to the serif/sans-serif font pairing — serves the goal of making ACJ feel like the **premium choice** in freight forwarding. The website will use generous whitespace, deliberate typography hierarchy, and subtle motion to create an experience that feels expensive, organized, and effortlessly professional.

### Core Metrics for Success

- Inquiry/booking form submissions (primary conversion)
- Quote request completions
- Shipment tracking engagement
- Average time on site > 2.5 minutes
- Mobile bounce rate < 40%
- Page load time < 2 seconds (LCP)

---

## 2. Full Page-by-Page Breakdown

### Page 1: Home

**Purpose:** First impression. Establish brand, build trust, present services, drive action.
**URL:** `/`

| Section | Content | Design Notes |
|---|---|---|
| Announcement Bar | Service update, promo, or contact number | Charcoal background, gold text, dismissible |
| Hero | Headline, subheadline, dual CTAs, optional tracking input | Full-width premium freight visual, dark overlay, white/gold text |
| Trust Bar | 6 trust metrics with icons | Light beige background, gold icon accents, animated counters |
| Services Overview | 8 service cards | White cards on off-white background, gold hover accents |
| Why Choose ACJ | 6 value propositions with icons | Split layout: image left, content right |
| Process Flow | 5-step visual timeline | Horizontal on desktop, vertical on mobile, gold connectors |
| Testimonials | 3 rotating client testimonials | Large quotation marks, client photos, clean carousel |
| Final CTA Banner | Booking/inquiry call-to-action | Charcoal background, gold accent line, white text |

**CTAs on this page:** Book Shipment, Track Shipment, Get a Quote, View Services, Contact Us

---

### Page 2: About Us / Company Profile

**Purpose:** Build credibility. Tell the ACJ story. Humanize the brand.
**URL:** `/about`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "About ACJ Freight Forwarding" with refined background | Shorter hero (40vh), charcoal overlay on logistics image |
| Company Story | Origin, mission, growth narrative | Two-column: text left, professional image right |
| Mission & Vision | Mission statement, vision statement, core values | Three elegant cards with gold top borders |
| Key Milestones | Timeline of company achievements | Vertical timeline with gold markers |
| Team / Leadership | Key team members (optional) | Clean grid, professional headshots, subtle hover reveal |
| Certifications & Partners | Logos of partners, certifications, affiliations | Logo bar on light gray background |
| CTA Section | "Ready to Ship?" with booking link | Gold-accented banner |

**Tone:** Confident but warm. Emphasize reliability, experience, and professionalism.

---

### Page 3: Services

**Purpose:** Present full service offering clearly. Drive inquiries per service.
**URL:** `/services`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Our Services" headline | Short hero with subtle freight background |
| Service Grid | 8 service categories | Large cards, icon + title + description + "Learn More" |
| Sea Freight Detail | Dedicated content block | Alternating layout: image/content sections |
| Air Freight Detail | Dedicated content block | Reverse layout from above |
| Customs Assistance | Dedicated content block | Emphasize compliance and expertise |
| Import Handling | Dedicated content block | Process-oriented presentation |
| Door-to-Door Delivery | Dedicated content block | Map or route visual |
| Warehousing / Consolidation | Dedicated content block | Facility imagery |
| Cargo Insurance Assistance | Dedicated content block | Trust and safety emphasis |
| Documentation Support | Dedicated content block | Checklist-style presentation |
| Comparison Table | Side-by-side service features | Clean table with gold checkmarks |
| CTA Section | "Get a Quote for Your Shipment" | Inline quote request form or link to booking |

**Each service block includes:** Icon, heading, 2-3 paragraph description, key benefits list, relevant CTA button.

---

### Page 4: Book Your Shipment

**Purpose:** Primary conversion page. Make booking/inquiry frictionless.
**URL:** `/book`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Book Your Shipment" | Clean, minimal hero — focus goes to the form |
| Booking Form | Multi-step or single-page inquiry form | White card on light beige background, gold accents on active fields |
| Form Fields | See below | Organized in logical groups |
| Process Reminder | "What happens next?" 3-step mini flow | Below the form, reassuring the user |
| Contact Alternative | "Prefer to speak with us?" with phone/email/WhatsApp | Below process reminder |

**Form Fields (grouped):**

```
Group 1 — Contact Information
  - Full Name
  - Email Address
  - Phone Number
  - Company Name (optional)

Group 2 — Shipment Details
  - Origin Country / City
  - Destination Country / City
  - Cargo Type (dropdown: General, Hazardous, Perishable, Fragile, Vehicle, Other)
  - Estimated Weight (kg)
  - Estimated Dimensions (optional)
  - Number of Packages / Containers

Group 3 — Service Preference
  - Service Type (Sea Freight, Air Freight, Door-to-Door, etc.)
  - Urgency (Standard, Express, Flexible)
  - Insurance Required? (Yes/No)
  - Additional Notes (textarea)

Group 4 — Submission
  - Consent checkbox
  - Submit button: "Request Booking"
```

**Design:** The form should feel spacious — generous padding between fields, clear labels, subtle gold focus rings, no visual clutter. Consider a multi-step wizard with a progress indicator for mobile.

---

### Page 5: Shipment Tracking

**Purpose:** Allow customers to track shipments. Reduce support inquiries.
**URL:** `/track`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Track Your Shipment" | Minimal hero, large tracking input centered |
| Tracking Input | Tracking number field + "Track" button | Prominent, centered, gold-accented button |
| Results Area | Status timeline / progress visualization | Vertical timeline with status icons, gold active state |
| Status Details | Origin, destination, current location, ETA, status | Clean data presentation in card format |
| No Results State | "Tracking number not found" with support contact | Friendly messaging, link to contact page |
| Help Section | FAQ about tracking, support contact | Accordion or simple list |

**Tracking UI Approach:**
- Phase 1 (MVP): Form submits tracking number, backend looks up status from internal system or spreadsheet, returns status display
- Phase 2: Integration with carrier APIs (MSC, Maersk, etc.) for real-time tracking
- Phase 3: Customer portal with login for full shipment history

**Status Timeline States:**
1. Booking Confirmed
2. Cargo Received / Collected
3. In Transit (with location)
4. Customs Clearance
5. Out for Delivery
6. Delivered

---

### Page 6: Rates / Pricing Guide

**Purpose:** Set expectations. Pre-qualify leads. Build transparency.
**URL:** `/rates`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Rates & Pricing Guide" | Clean hero, transparency messaging |
| Pricing Philosophy | "Transparent, competitive, no hidden fees" | Short intro paragraph |
| Rate Categories | Sea Freight, Air Freight, Door-to-Door, etc. | Cards or table format |
| Rate Factors | What affects pricing (weight, dimensions, origin, destination, urgency) | Icon list or infographic |
| Indicative Rate Table | Starting-from prices or rate ranges | Clean table, gold header row |
| Custom Quote CTA | "Every shipment is unique — get your personalized quote" | Prominent form or link to booking page |
| FAQs about Pricing | Common pricing questions | Accordion section |

**Important note:** Display rate *ranges* or *starting from* prices, never fixed prices (freight rates fluctuate). Always drive toward a custom quote.

---

### Page 7: Step-by-Step Importing Guide

**Purpose:** Educate customers. Position ACJ as helpful experts. SEO value.
**URL:** `/importing-guide`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Your Step-by-Step Importing Guide" | Educational, approachable hero |
| Introduction | Who this guide is for, what it covers | Warm, informative tone |
| Step 1 | Identify Your Product & Supplier | Numbered card with icon |
| Step 2 | Understand Import Regulations & Requirements | Numbered card |
| Step 3 | Choose Your Freight Method | Sea vs. Air comparison |
| Step 4 | Prepare Documentation | Checklist format |
| Step 5 | Customs Clearance Process | Process flow |
| Step 6 | Payment & Duties | Explanation of costs |
| Step 7 | Cargo Collection or Delivery | Final step |
| Documents Checklist | Required documents list | Downloadable PDF option |
| Common Mistakes | What to avoid when importing | Warning-style callout cards |
| CTA Section | "Need help importing? Let ACJ handle it." | Link to booking + contact |

**Design:** Use a vertical numbered flow with connecting lines. Each step is a generous, well-padded card. Gold step numbers. Optional progress sidebar on desktop that highlights the current step as user scrolls.

---

### Page 8: Upload Proof of Payment

**Purpose:** Allow customers to submit payment confirmation easily.
**URL:** `/upload-payment`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Upload Proof of Payment" | Minimal, functional hero |
| Upload Form | File upload + reference details | Clean form, drag-and-drop zone |
| Form Fields | See below | Minimal required fields |
| Confirmation | Success message after upload | Green checkmark, next-steps info |
| Support Contact | Issues with payment? Contact us | Phone, email, WhatsApp |

**Form Fields:**

```
- Full Name
- Email Address
- Phone Number
- Booking Reference / Invoice Number
- Payment Method (dropdown: Bank Transfer, Mobile Money, Cash Deposit, Other)
- Amount Paid
- Payment Date
- Upload File (drag-and-drop zone — accepts PDF, JPG, PNG, max 10MB)
- Additional Notes (optional)
- Submit button: "Submit Payment Proof"
```

**Design:** The drag-and-drop zone should have a dashed gold border, a subtle upload icon, and clear instructions. Show file preview after upload. Display a progress bar during upload.

---

### Page 9: Customer Reviews / Testimonials

**Purpose:** Social proof. Build trust through real customer experiences.
**URL:** `/reviews`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "What Our Clients Say" | Warm, credible hero |
| Featured Review | One standout testimonial, prominently displayed | Large quote, client photo, company name |
| Review Grid | 6-12 client reviews | Cards with star ratings, quote, client name, shipment type |
| Stats Bar | "500+ shipments handled", "98% satisfaction", etc. | Gold numbers, charcoal text |
| Video Testimonial | Optional embedded video review | Clean player, premium frame |
| Submit Review CTA | "Share your experience with ACJ" | Link to Google Reviews or internal form |
| Booking CTA | "Ready to experience ACJ?" | Link to booking page |

**Design:** Use large, elegant quotation marks (gold). Each review card has subtle shadow, ample padding. Star ratings in gold. Client photos in circular frames with subtle gold borders.

---

### Page 10: FAQs

**Purpose:** Answer common questions. Reduce support load. SEO value.
**URL:** `/faqs`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Frequently Asked Questions" | Clean, minimal |
| Category Tabs | General, Shipping, Pricing, Customs, Tracking, Payments | Horizontal tab navigation |
| Accordion | Questions and answers per category | Clean accordion, gold expand icon, smooth animation |
| Still Have Questions? | Contact form or link | Below the FAQ section |

**FAQ Categories & Sample Questions:**

```
General:
- What is freight forwarding?
- What areas does ACJ service?
- How do I get started?

Shipping:
- What is the difference between sea freight and air freight?
- How long does shipping take?
- Can you handle oversized cargo?

Pricing:
- How are rates calculated?
- Are there hidden fees?
- Do you offer insurance?

Customs:
- What documents do I need for importing?
- How does customs clearance work?
- What duties and taxes should I expect?

Tracking:
- How do I track my shipment?
- How often is tracking updated?
- What do the status updates mean?

Payments:
- What payment methods do you accept?
- How do I upload proof of payment?
- When is payment due?
```

---

### Page 11: Contact Us

**Purpose:** Make it easy to reach ACJ through any channel.
**URL:** `/contact`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Get In Touch" | Warm, inviting hero |
| Contact Methods | Phone, Email, WhatsApp, Office Address | Icon cards, gold accents |
| Contact Form | Name, email, phone, subject, message | Clean form, white card on beige background |
| Office Location | Embedded map | Styled Google Map (grayscale with gold marker) |
| Business Hours | Operating hours table | Clean, minimal table |
| Social Media | Links to all platforms | Icon row with hover effects |

**Design:** Two-column layout on desktop — contact form on the left, contact details + map on the right. On mobile, stack vertically with form first.

---

### Page 12: Cargo Care / Why Choose Us

**Purpose:** Differentiate ACJ. Address objections. Build confidence.
**URL:** `/why-choose-us`

| Section | Content | Design Notes |
|---|---|---|
| Page Hero | "Why Choose ACJ Freight Forwarding" | Strong, confident hero with brand imagery |
| Value Propositions | 6 key differentiators | Large icon cards, two-column grid |
| Cargo Care Details | How ACJ handles and protects cargo | Image-text alternating sections |
| Safety Standards | Handling, packaging, storage practices | Checklist or certification display |
| Insurance Info | Cargo insurance options | Clean info section |
| Comparison | ACJ vs. typical freight forwarders | Comparison table with gold checkmarks |
| Client Logos | Companies that trust ACJ | Logo carousel |
| CTA Section | "Ship with confidence" | Booking link + contact |

**Value Propositions:**
1. **Reliability** — Consistent, on-time delivery you can count on
2. **Transparency** — Real-time tracking and clear pricing with no hidden fees
3. **Professionalism** — Expert team with years of industry experience
4. **Responsiveness** — Dedicated support when you need it
5. **Security** — Your cargo is protected at every stage
6. **Experience** — Proven track record across hundreds of shipments

---

## 3. Homepage Wireframe Structure

```
┌──────────────────────────────────────────────────────────────┐
│ ANNOUNCEMENT BAR                                             │
│ "Now offering consolidated sea freight — Get a quote today"  │
│ [charcoal bg, gold text, dismiss ×]                         │
├──────────────────────────────────────────────────────────────┤
│ HEADER                                                       │
│ [Logo]    Home About Services ··· FAQs Contact    [Book][Track]│
│ [white bg, subtle bottom shadow, sticky on scroll]           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                     HERO SECTION                             │
│              [Full-width premium visual]                      │
│            [Dark overlay on freight image]                    │
│                                                              │
│         "Your Cargo. Our Commitment."                        │
│                                                              │
│     Reliable freight forwarding with the care,               │
│     precision, and transparency your business                │
│     deserves.                                                │
│                                                              │
│      [ Book Shipment ]   [ Track Shipment ]                  │
│            (gold bg)         (white outline)                  │
│                                                              │
│     ┌─────────────────────────────────────┐                  │
│     │ Enter tracking number...   [Track →]│                  │
│     └─────────────────────────────────────┘                  │
│                                                              │
│                       100vh                                   │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                  TRUST METRICS BAR                            │
│              [light beige background]                         │
│                                                              │
│   ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐           │
│   │  10+   │  │  500+  │  │  15+   │  │  24/7  │           │
│   │ Years  │  │Shipments│  │Countries│  │Support │           │
│   │  Exp.  │  │Handled │  │ Served │  │  Team  │           │
│   └────────┘  └────────┘  └────────┘  └────────┘           │
│                                                              │
│   ┌────────┐  ┌────────┐                                    │
│   │ 100%   │  │ Full   │                                    │
│   │Customs │  │ Cargo  │                                    │
│   │Compli. │  │ Safety │                                    │
│   └────────┘  └────────┘                                    │
│                                                              │
│      [gold icon accents, animated number counters]           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                  SERVICES OVERVIEW                            │
│              "What We Offer"                                 │
│    "Comprehensive freight solutions tailored                 │
│     to your business needs."                                 │
│                                                              │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│   │ 🚢       │ │ ✈️       │ │ 📋       │ │ 📦       │      │
│   │Sea       │ │Air       │ │Customs   │ │Import    │      │
│   │Freight   │ │Freight   │ │Assistance│ │Handling  │      │
│   │          │ │          │ │          │ │          │      │
│   │ Learn →  │ │ Learn →  │ │ Learn →  │ │ Learn →  │      │
│   └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                              │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│   │ 🚚       │ │ 🏭       │ │ 🛡️       │ │ 📄       │      │
│   │Door-to-  │ │Warehouse │ │Cargo     │ │Document. │      │
│   │Door      │ │& Consol. │ │Insurance │ │Support   │      │
│   │          │ │          │ │          │ │          │      │
│   │ Learn →  │ │ Learn →  │ │ Learn →  │ │ Learn →  │      │
│   └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                              │
│   [white cards, off-white bg, gold hover border-top]         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                  WHY CHOOSE ACJ                              │
│                                                              │
│   ┌──────────────────────┬───────────────────────────┐      │
│   │                      │ "Why Businesses Trust ACJ" │      │
│   │                      │                           │      │
│   │   [Premium image:    │  ✓ Proven Reliability     │      │
│   │    cargo handling    │  ✓ Full Transparency      │      │
│   │    or port scene]    │  ✓ Expert Professionalism │      │
│   │                      │  ✓ Rapid Responsiveness   │      │
│   │                      │  ✓ Cargo Security         │      │
│   │                      │  ✓ Industry Experience    │      │
│   │                      │                           │      │
│   │                      │  [ Learn More → ]         │      │
│   └──────────────────────┴───────────────────────────┘      │
│                                                              │
│   [white bg, gold checkmark icons]                           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                  HOW IT WORKS                                │
│            "Your Shipment in 5 Simple Steps"                 │
│                                                              │
│    ①─────────②─────────③─────────④─────────⑤               │
│  Inquiry   Cargo    Documents  Shipment  Delivery           │
│  & Book   Assess.  & Process  Dispatch  & Track            │
│                                                              │
│  [gold numbered circles, thin gold connecting line]          │
│  [each step has short description below]                     │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                  TESTIMONIALS                                │
│            "What Our Clients Say"                            │
│                                                              │
│   ┌──────────────────────────────────────────────────┐      │
│   │                                                    │      │
│   │   "ACJ handled our entire import process            │      │
│   │    with professionalism and care. Our cargo          │      │
│   │    arrived on time and in perfect condition."        │      │
│   │                                                    │      │
│   │    — Sarah M., Operations Manager                  │      │
│   │      ★★★★★                                        │      │
│   │                                                    │      │
│   │    ○  ●  ○  (carousel dots)                       │      │
│   └──────────────────────────────────────────────────┘      │
│                                                              │
│   [large gold quotation marks, subtle card shadow]           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                  FINAL CTA BANNER                            │
│              [charcoal background]                            │
│                                                              │
│     "Ready to Ship with Confidence?"                         │
│                                                              │
│     Let ACJ Freight Forwarding handle your next              │
│     shipment with precision and care.                        │
│                                                              │
│       [ Book Your Shipment ]  [ Get a Quote ]                │
│          (gold button)        (white outline)                │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                     FOOTER                                   │
│   [charcoal/dark background]                                 │
│                                                              │
│   [Logo]          Quick Links    Services     Contact        │
│   ACJ Freight     Home           Sea Freight  Phone          │
│   Forwarding      About          Air Freight  Email          │
│   "Your trusted   Services       Customs      WhatsApp       │
│   freight         Book           Door-to-Door Address        │
│   partner."       Track          Warehousing                 │
│                   Rates          Insurance    Hours:          │
│   [Social icons]  Guide          Documents   Mon-Fri 8-5     │
│   FB TW IG LI    Reviews                    Sat 9-1          │
│                   FAQs                                       │
│                   Contact                                    │
│                                                              │
│   ──────────────────────────────────────────                 │
│   © 2026 ACJ Freight Forwarding. All rights reserved.        │
│   Privacy Policy  ·  Terms & Conditions                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 4. Recommended Design Direction

### 4.1 Color Palette

```
┌─────────────────────────────────────────────────────────────┐
│ TOKEN NAME          │ HEX       │ USAGE                      │
├─────────────────────┼───────────┼────────────────────────────┤
│ --color-white       │ #FFFFFF   │ Page backgrounds, cards     │
│ --color-off-white   │ #FAF8F5   │ Alternate section bgs      │
│ --color-cream       │ #F5F0EB   │ Subtle warm backgrounds    │
│ --color-gold        │ #C9A84C   │ Primary accent, CTAs       │
│ --color-gold-light  │ #D4B96A   │ Hover states, soft accents │
│ --color-gold-dark   │ #B8942F   │ Active states, emphasis    │
│ --color-charcoal    │ #2B2B2B   │ Primary text, headers      │
│ --color-dark        │ #1A1A1A   │ Footer bg, dark sections   │
│ --color-gray-warm   │ #6B6560   │ Body text                  │
│ --color-gray-medium │ #9B9590   │ Secondary text, captions   │
│ --color-gray-light  │ #E8E4E0   │ Borders, dividers          │
│ --color-gray-pale   │ #F2EFEC   │ Subtle backgrounds         │
│ --color-success     │ #4A7C59   │ Success states             │
│ --color-error       │ #C44A4A   │ Error states               │
│ --color-info        │ #4A6A8C   │ Info states                │
└─────────────────────┴───────────┴────────────────────────────┘
```

**Gold usage rules:**
- Gold is an *accent*, not a dominant color. It should occupy no more than 10-15% of any viewport.
- Use gold for: CTA buttons, icon accents, border-top on cards, active states, section divider lines, star ratings, step numbers.
- Never use gold for large background fills (except CTAs). Gold backgrounds should be reserved for buttons and small highlight elements.
- The gold should feel like **brushed metal**, not shiny or gaudy.

### 4.2 Typography

```
Headings: "Playfair Display" (serif)
  - Elegant, authoritative, premium feel
  - Use for H1, H2, and key display text only
  - Weight: 700 (Bold) for H1, 600 (SemiBold) for H2

Body / UI: "Inter" (sans-serif)
  - Clean, highly legible, modern
  - Use for body text, navigation, buttons, form labels, captions
  - Weights: 400 (Regular), 500 (Medium), 600 (SemiBold)

Fallback Stack:
  Serif: "Playfair Display", "Georgia", "Times New Roman", serif
  Sans:  "Inter", "system-ui", "-apple-system", "Segoe UI", sans-serif
```

**Typography Scale:**

```
H1 (Hero):         48px / 56px line-height / 700 / Playfair Display
                    Mobile: 32px / 40px
H2 (Section):      36px / 44px / 600 / Playfair Display
                    Mobile: 28px / 36px
H3 (Subsection):   24px / 32px / 600 / Inter
                    Mobile: 20px / 28px
H4 (Card title):   20px / 28px / 600 / Inter
                    Mobile: 18px / 26px
Body Large:         18px / 28px / 400 / Inter
Body:               16px / 26px / 400 / Inter
Body Small:         14px / 22px / 400 / Inter
Caption:            12px / 18px / 500 / Inter (uppercase tracking: 0.05em)
Button:             14px / 20px / 600 / Inter (uppercase tracking: 0.08em)
Nav:                15px / 20px / 500 / Inter
```

### 4.3 Spacing System

Use an 8px base grid:

```
--space-1:   4px    (micro adjustments)
--space-2:   8px    (tight padding)
--space-3:   12px   (compact)
--space-4:   16px   (default element gap)
--space-5:   24px   (comfortable)
--space-6:   32px   (section inner padding)
--space-8:   48px   (medium section gap — mobile)
--space-10:  64px   (standard section gap — mobile)
--space-12:  80px   (section padding — desktop)
--space-16:  96px   (large section padding — desktop)
--space-20:  120px  (hero-level spacing)
```

**Key principle:** Sections should breathe. Use 80-120px vertical padding between major homepage sections on desktop. This is what makes it feel "expensive."

### 4.4 Buttons

```
Primary (Gold):
  Background: #C9A84C
  Text: #FFFFFF
  Padding: 14px 32px
  Border-radius: 6px
  Font: 14px / 600 / Inter / uppercase / tracking 0.08em
  Shadow: 0 2px 8px rgba(201, 168, 76, 0.3)
  Hover: background #B8942F, shadow 0 4px 16px rgba(201, 168, 76, 0.4)
  Transition: all 0.3s ease

Secondary (Outline):
  Background: transparent
  Border: 1.5px solid #C9A84C
  Text: #C9A84C
  Padding: 14px 32px
  Border-radius: 6px
  Hover: background #C9A84C, text #FFFFFF

Tertiary (Ghost):
  Background: transparent
  Text: #C9A84C
  Padding: 14px 16px
  Hover: background rgba(201, 168, 76, 0.08)
  With arrow icon →

Dark (for dark backgrounds):
  Background: #FFFFFF
  Text: #2B2B2B
  Hover: background #F5F0EB
```

### 4.5 Cards

```
Default Card:
  Background: #FFFFFF
  Border: 1px solid #E8E4E0
  Border-radius: 12px
  Padding: 32px
  Shadow: 0 1px 3px rgba(0, 0, 0, 0.04)
  Hover: shadow 0 8px 24px rgba(0, 0, 0, 0.08), border-color #C9A84C

Service Card (variant):
  Same as default, plus:
  Border-top: 3px solid transparent
  Hover border-top: 3px solid #C9A84C
  Transform hover: translateY(-4px)
  Transition: all 0.3s ease

Testimonial Card:
  Same as default, plus:
  Large gold quotation mark (decorative, top-left, opacity 0.15)
```

### 4.6 Surface & Shadow System

```
--shadow-xs:    0 1px 2px rgba(0, 0, 0, 0.04)
--shadow-sm:    0 1px 3px rgba(0, 0, 0, 0.06)
--shadow-md:    0 4px 12px rgba(0, 0, 0, 0.08)
--shadow-lg:    0 8px 24px rgba(0, 0, 0, 0.08)
--shadow-xl:    0 16px 48px rgba(0, 0, 0, 0.10)
--shadow-gold:  0 4px 16px rgba(201, 168, 76, 0.25)

--radius-sm:    6px   (buttons, inputs)
--radius-md:    12px  (cards, modals)
--radius-lg:    16px  (large cards, sections)
--radius-full:  9999px (pills, avatar circles)
```

### 4.7 Imagery Direction

- **Hero images:** Premium freight/logistics photography — container ships at golden hour, aerial port views, clean warehouse interiors. Always with a dark gradient overlay (black 50-70% opacity) so white/gold text remains legible.
- **Section images:** High-quality, warm-toned photos. Avoid cold, sterile stock photos. Prefer images with natural lighting.
- **Icons:** Use a consistent line-icon set (Lucide Icons or Phosphor Icons) in 24px size, charcoal color with gold variants for emphasis.
- **No clip-art, no cartoonish illustrations, no cheap stock photos.** The imagery should match the luxury positioning.

---

## 5. Feature List

### 5.1 Core Features

| # | Feature | Page(s) | Priority |
|---|---|---|---|
| 1 | Responsive navigation with mobile hamburger | All | P0 |
| 2 | Sticky header with scroll-aware background | All | P0 |
| 3 | Shipment booking / inquiry form | Book | P0 |
| 4 | Shipment tracking tool | Track | P0 |
| 5 | Quote request form | Rates, Home | P0 |
| 6 | Proof of payment upload form (with file upload) | Upload Payment | P0 |
| 7 | Contact form | Contact | P0 |
| 8 | FAQ accordion with category tabs | FAQs | P0 |
| 9 | Testimonials carousel | Home, Reviews | P0 |
| 10 | Importing guide (step-by-step) | Importing Guide | P0 |
| 11 | Mobile-optimized layout | All | P0 |
| 12 | SEO metadata per page | All | P0 |

### 5.2 Premium UX Features

| # | Feature | Page(s) | Priority |
|---|---|---|---|
| 13 | Top announcement bar (dismissible) | All | P1 |
| 14 | Floating WhatsApp button | All | P1 |
| 15 | Scroll-triggered animations (fade-in, count-up) | Home, About | P1 |
| 16 | Smooth scroll between sections | Home | P1 |
| 17 | Hover interactions on cards and buttons | All | P1 |
| 18 | Tracking number input in hero section | Home | P1 |
| 19 | Multi-step form wizard (booking) | Book | P1 |
| 20 | File drag-and-drop with preview | Upload Payment | P1 |
| 21 | Animated trust counter numbers | Home | P1 |
| 22 | Downloadable importing guide PDF | Importing Guide | P2 |
| 23 | Live chat integration placeholder | All | P2 |
| 24 | Customer portal placeholder | Track | P2 |
| 25 | Cookie consent banner | All | P2 |
| 26 | Back-to-top button | All | P2 |
| 27 | Page transition animations | All | P2 |
| 28 | Dark mode toggle (future) | All | P3 |

### 5.3 Forms Summary

| Form | Location | Key Fields | File Upload | Notifications |
|---|---|---|---|---|
| Booking / Inquiry | `/book` | Contact, shipment details, service pref | No | Email to ACJ + confirmation to client |
| Quote Request | `/rates`, `/home` | Contact, origin, dest, cargo type, weight | No | Email to ACJ |
| Contact | `/contact` | Name, email, phone, subject, message | No | Email to ACJ |
| Proof of Payment | `/upload-payment` | Name, email, ref number, amount, file | Yes (PDF/IMG) | Email to ACJ + confirmation |
| Review Submission | `/reviews` | Name, rating, testimonial text | No | Email to ACJ for moderation |

---

## 6. Content Section Outline

### 6.1 Site-Wide Content

**Brand Tagline Options:**
- "Your Cargo. Our Commitment."
- "Freight Forwarding. Elevated."
- "Moving Your Business Forward."
- "Precision Freight. Premium Service."

**Brand Description (short):**
> ACJ Freight Forwarding is a trusted logistics partner specializing in sea freight, air freight, customs assistance, and end-to-end import handling. We combine industry expertise with personalized service to ensure your cargo arrives safely, on time, and without hassle.

### 6.2 Page-by-Page Content Needs

| Page | Content Required | Word Count (est.) |
|---|---|---|
| Home | Headlines, descriptions for each section, CTA copy | 800-1,200 |
| About | Company story, mission, vision, values, milestones | 600-1,000 |
| Services | 8 service descriptions, benefits per service | 1,500-2,000 |
| Book | Form labels, helper text, confirmation copy | 300-400 |
| Track | Instructions, status explanations, helper text | 300-400 |
| Rates | Pricing philosophy, rate factors, rate table, FAQs | 600-800 |
| Importing Guide | 7 detailed steps, documents checklist, tips | 1,500-2,500 |
| Upload Payment | Instructions, form labels, confirmation | 200-300 |
| Reviews | 6-12 testimonials (can be placeholder initially) | 400-600 |
| FAQs | 20-30 Q&A pairs across 6 categories | 2,000-3,000 |
| Contact | Contact details, form labels, business hours | 200-300 |
| Why Choose Us | 6 value propositions, cargo care details | 800-1,200 |

**Total estimated content:** ~9,000-13,000 words

### 6.3 Content Tone Examples

**Do this:**
> "We handle every shipment with the precision and care it deserves — from documentation to delivery."

**Not this:**
> "We are the BEST freight forwarders!! Ship with us NOW for AMAZING rates!!!"

**Do this:**
> "Track your cargo in real time. Enter your tracking number below to see your shipment's current status."

**Not this:**
> "Welcome to our state-of-the-art tracking system leveraging cutting-edge technology..."

---

## 7. UI/UX Recommendations

### 7.1 Header Behavior

```
Desktop:
┌────────────────────────────────────────────────────────────┐
│ 📞 +XX XXX XXX XXXX  ·  ✉ info@acjfreight.com  ·  Mon-Fri│ ← Topbar (optional)
├────────────────────────────────────────────────────────────┤
│ [ACJ Logo]  Home About Services ▾ Rates Guide FAQs Contact│ ← Main nav
│                                    [Book] [Track]          │ ← CTA buttons
└────────────────────────────────────────────────────────────┘

Scroll behavior:
- On scroll > 80px: topbar hides, main nav becomes sticky
- Background transitions from transparent (on hero) to white with shadow
- Logo can switch from white version (on hero) to dark version (scrolled)
- Transition: 0.3s ease

Mobile:
┌────────────────────────────────────────────────────────────┐
│ [ACJ Logo]                              [Book] [☰ Menu]   │
└────────────────────────────────────────────────────────────┘

Mobile menu:
- Full-screen overlay, charcoal background
- Large nav links, centered
- Book Shipment + Track Shipment CTAs at bottom
- Social links
- Smooth open/close animation
```

### 7.2 Navigation Architecture

```
Home
About
Services
  ├── Sea Freight
  ├── Air Freight
  ├── Customs Assistance
  ├── Import Handling
  ├── Door-to-Door Delivery
  ├── Warehousing & Consolidation
  ├── Cargo Insurance
  └── Documentation Support
Book Shipment ★
Track Shipment ★
Rates
Importing Guide
Reviews
FAQs
Contact

★ = highlighted CTA buttons in nav (not regular text links)
```

### 7.3 Scroll Animation Strategy

Use `Framer Motion` or `AOS` for scroll-triggered animations. Keep animations subtle and purposeful:

| Element | Animation | Trigger | Duration |
|---|---|---|---|
| Section headings | Fade up + slight translateY(20px) | Enter viewport | 0.6s |
| Cards (grid) | Staggered fade up | Enter viewport | 0.4s each, 0.1s stagger |
| Trust counters | Count up from 0 | Enter viewport | 2s |
| Process steps | Sequential reveal left-to-right | Enter viewport | 0.5s each, 0.2s delay |
| Images | Subtle scale(1.02) → scale(1) | Enter viewport | 0.8s |
| CTA banners | Fade in | Enter viewport | 0.6s |

**Rules:**
- Animations play only once (not on every scroll pass)
- No animation on mobile that causes jank (avoid transform on scroll)
- Maximum animation duration: 0.8s for any single element
- Respect `prefers-reduced-motion` media query

### 7.4 Form UX Guidelines

- Labels always visible above field (no placeholder-only labels)
- Gold focus ring (`box-shadow: 0 0 0 3px rgba(201, 168, 76, 0.2)`)
- Inline validation with friendly error messages
- Required fields marked with subtle asterisk
- Submit buttons full-width on mobile
- Success state: show confirmation message inline (no redirect), green checkmark, next steps
- Loading state: button shows spinner, disabled to prevent double-submit

### 7.5 Responsive Breakpoints

```
Mobile:        0 – 639px    (single column, stacked)
Tablet:        640 – 1023px (two columns where needed)
Desktop:       1024 – 1279px (full layout)
Large Desktop: 1280px+       (max-width container: 1200px, centered)
```

### 7.6 Floating Elements

```
WhatsApp Button (bottom-right):
  - Fixed position, 60px circle, green (#25D366)
  - WhatsApp icon, white
  - Subtle pulse animation on idle
  - Opens WhatsApp chat link
  - Appears after scrolling 300px
  - Z-index: 40

Back-to-Top (bottom-right, above WhatsApp):
  - Appears after scrolling 600px
  - Gold circle, arrow-up icon
  - Smooth scroll to top
  - Z-index: 39
```

---

## 8. Tech Stack Recommendation

### 8.1 Recommended Stack

```
┌────────────────────────────────────────────────────────────┐
│ Layer              │ Technology           │ Justification   │
├────────────────────┼──────────────────────┼─────────────────┤
│ Framework          │ Next.js 15 (App Router)│ SSR/SSG, SEO,  │
│                    │                      │ performance     │
│ Language           │ TypeScript           │ Type safety     │
│ Styling            │ Tailwind CSS 4       │ Rapid, utility  │
│ Animations         │ Framer Motion        │ Premium motion  │
│ Icons              │ Lucide React         │ Clean, consistent│
│ Forms              │ React Hook Form +    │ Validation,     │
│                    │ Zod                  │ type-safe       │
│ File Upload        │ React Dropzone       │ Drag-and-drop   │
│ CMS (content)      │ Sanity.io            │ Flexible, real- │
│                    │                      │ time, hosted    │
│ Email              │ Resend               │ Transactional   │
│                    │                      │ email delivery  │
│ Hosting            │ Vercel               │ Edge, fast,     │
│                    │                      │ Next.js native  │
│ Analytics          │ Vercel Analytics or  │ Privacy-friendly│
│                    │ Plausible            │                 │
│ Maps               │ Google Maps Embed    │ Contact page    │
│ Fonts              │ Google Fonts (next/  │ Optimized       │
│                    │ font)                │ loading         │
└────────────────────┴──────────────────────┴─────────────────┘
```

### 8.2 Why This Stack

**Next.js 15 (App Router):** Server-side rendering for SEO, static generation for speed, API routes for form handling, image optimization built-in, and first-class Vercel deployment.

**Tailwind CSS 4:** Utility-first for rapid development, design token configuration via `tailwind.config`, responsive design built into class names, and excellent developer experience.

**Sanity.io (over Strapi):** Hosted (no self-hosting burden), real-time collaborative editing, flexible schema, excellent media handling, generous free tier, and a powerful query language (GROQ). ACJ can update testimonials, FAQs, service descriptions, and rates without developer involvement.

**Vercel:** Zero-config deployment for Next.js, edge network for global speed, automatic HTTPS, preview deployments for PRs, and serverless functions for form handling.

### 8.3 Project Structure

```
acj-freight/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── services/
│   │   ├── about/
│   │   ├── icons/
│   │   └── og/              (Open Graph images)
│   ├── fonts/               (if self-hosting)
│   ├── downloads/           (PDF guides)
│   ├── favicon.ico
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── layout.tsx       (root layout: header, footer, fonts)
│   │   ├── page.tsx         (homepage)
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── book/
│   │   │   └── page.tsx
│   │   ├── track/
│   │   │   └── page.tsx
│   │   ├── rates/
│   │   │   └── page.tsx
│   │   ├── importing-guide/
│   │   │   └── page.tsx
│   │   ├── upload-payment/
│   │   │   └── page.tsx
│   │   ├── reviews/
│   │   │   └── page.tsx
│   │   ├── faqs/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── why-choose-us/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   ├── booking/
│   │   │   │   └── route.ts
│   │   │   ├── contact/
│   │   │   │   └── route.ts
│   │   │   ├── quote/
│   │   │   │   └── route.ts
│   │   │   ├── upload-payment/
│   │   │   │   └── route.ts
│   │   │   └── track/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── AnnouncementBar.tsx
│   │   │   └── FloatingButtons.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── FileUpload.tsx
│   │   │   ├── Accordion.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Tabs.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   ├── ServicesGrid.tsx
│   │   │   ├── WhyChooseUs.tsx
│   │   │   ├── ProcessFlow.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── CTABanner.tsx
│   │   │   ├── PageHero.tsx
│   │   │   └── StatsBar.tsx
│   │   ├── forms/
│   │   │   ├── BookingForm.tsx
│   │   │   ├── ContactForm.tsx
│   │   │   ├── QuoteForm.tsx
│   │   │   ├── PaymentUploadForm.tsx
│   │   │   └── TrackingInput.tsx
│   │   └── shared/
│   │       ├── SectionHeading.tsx
│   │       ├── Container.tsx
│   │       ├── AnimateOnScroll.tsx
│   │       └── CounterAnimation.tsx
│   │
│   ├── lib/
│   │   ├── sanity/
│   │   │   ├── client.ts
│   │   │   ├── queries.ts
│   │   │   └── schemas/
│   │   ├── email.ts          (Resend integration)
│   │   ├── validation.ts     (Zod schemas)
│   │   └── utils.ts
│   │
│   └── types/
│       └── index.ts
│
├── sanity/                   (Sanity Studio — optional co-located)
│   ├── schemas/
│   │   ├── testimonial.ts
│   │   ├── faq.ts
│   │   ├── service.ts
│   │   └── siteSettings.ts
│   └── sanity.config.ts
│
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
├── .env.local
├── .gitignore
├── logs.md
└── plan.md
```

### 8.4 Tailwind Configuration (Design Tokens)

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          offwhite: "#FAF8F5",
          cream: "#F5F0EB",
          gold: {
            DEFAULT: "#C9A84C",
            light: "#D4B96A",
            dark: "#B8942F",
          },
          charcoal: "#2B2B2B",
          dark: "#1A1A1A",
          gray: {
            warm: "#6B6560",
            medium: "#9B9590",
            light: "#E8E4E0",
            pale: "#F2EFEC",
          },
        },
        success: "#4A7C59",
        error: "#C4434A",
        info: "#4A6A8C",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        "display": ["48px", { lineHeight: "56px", fontWeight: "700" }],
        "h2":      ["36px", { lineHeight: "44px", fontWeight: "600" }],
        "h3":      ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "h4":      ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body":    ["16px", { lineHeight: "26px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "22px", fontWeight: "400" }],
        "caption": ["12px", { lineHeight: "18px", fontWeight: "500", letterSpacing: "0.05em" }],
        "button":  ["14px", { lineHeight: "20px", fontWeight: "600", letterSpacing: "0.08em" }],
      },
      spacing: {
        "18": "4.5rem",  // 72px
        "22": "5.5rem",  // 88px
        "26": "6.5rem",  // 104px
        "30": "7.5rem",  // 120px
      },
      borderRadius: {
        "sm": "6px",
        "md": "12px",
        "lg": "16px",
      },
      boxShadow: {
        "xs":   "0 1px 2px rgba(0, 0, 0, 0.04)",
        "sm":   "0 1px 3px rgba(0, 0, 0, 0.06)",
        "md":   "0 4px 12px rgba(0, 0, 0, 0.08)",
        "lg":   "0 8px 24px rgba(0, 0, 0, 0.08)",
        "xl":   "0 16px 48px rgba(0, 0, 0, 0.10)",
        "gold": "0 4px 16px rgba(201, 168, 76, 0.25)",
      },
      maxWidth: {
        "container": "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
```

### 8.5 Form Handling Architecture

```
Client (React Hook Form + Zod)
  ↓ validated data
Next.js API Route (/api/booking, /api/contact, etc.)
  ↓ server-side validation (same Zod schema)
  ├── Resend API → email notification to ACJ
  ├── Resend API → confirmation email to customer
  └── (Optional) Sanity → store submission record
  ↓
Return success/error JSON response
  ↓
Client shows inline success message or error
```

**File uploads (proof of payment):**
- Client: React Dropzone → validate file type/size → convert to FormData
- Server: Next.js API route → stream to Vercel Blob Storage or Cloudinary
- Store file URL + metadata → send notification email with link

### 8.6 Shipment Tracking Architecture

**Phase 1 (MVP):**
```
User enters tracking number
  ↓
POST /api/track { trackingNumber }
  ↓
API route queries internal data source:
  Option A: Sanity document (ACJ manually updates statuses)
  Option B: Google Sheets API (ACJ updates a spreadsheet)
  Option C: Simple JSON/database
  ↓
Return tracking status object
  ↓
Client renders status timeline
```

**Phase 2 (Carrier Integration):**
```
POST /api/track { trackingNumber }
  ↓
Identify carrier from tracking number prefix
  ↓
Query carrier API (Maersk, MSC, etc.)
  ↓
Normalize response → return unified status format
```

### 8.7 SEO Strategy

**Per-page metadata:**

```typescript
// Example: src/app/services/page.tsx
export const metadata: Metadata = {
  title: "Freight Forwarding Services | ACJ Freight Forwarding",
  description: "Sea freight, air freight, customs assistance, and door-to-door delivery. ACJ Freight Forwarding offers reliable, transparent logistics solutions.",
  openGraph: {
    title: "Our Services | ACJ Freight Forwarding",
    description: "Comprehensive freight forwarding services...",
    images: ["/images/og/services.jpg"],
  },
};
```

**SEO checklist:**
- [ ] Unique `<title>` and `<meta description>` per page
- [ ] Open Graph and Twitter Card images per page
- [ ] Structured data (JSON-LD): Organization, LocalBusiness, FAQPage, BreadcrumbList
- [ ] Semantic HTML: proper heading hierarchy, landmark roles
- [ ] `next/image` for optimized images with alt text
- [ ] `sitemap.xml` (auto-generated via Next.js)
- [ ] `robots.txt` with sitemap reference
- [ ] Canonical URLs
- [ ] Internal linking between related pages
- [ ] Fast Core Web Vitals (LCP < 2s, CLS < 0.1, INP < 200ms)

### 8.8 Performance Optimization

| Optimization | Implementation |
|---|---|
| Image optimization | `next/image` with WebP/AVIF, lazy loading, blur placeholder |
| Font optimization | `next/font/google` — self-hosted, preloaded, swap display |
| Code splitting | Next.js App Router auto-splits per route |
| Static generation | Use `generateStaticParams` for known pages |
| API caching | Cache Sanity responses with `revalidate` |
| Bundle size | Dynamic imports for heavy components (map, carousel) |
| CSS | Tailwind purges unused styles in production |
| Compression | Vercel auto-applies Brotli/Gzip |
| Prefetching | Next.js `<Link>` prefetches on viewport entry |

### 8.9 Security Best Practices

- HTTPS enforced (Vercel default)
- Environment variables for all secrets (API keys, Resend key, Sanity token)
- Server-side validation on all form submissions (never trust client-only)
- Rate limiting on API routes (via Vercel Edge or `next-rate-limit`)
- CSRF protection on forms
- File upload validation: type whitelist (PDF, JPG, PNG), size limit (10MB)
- Sanitize all user input before email rendering
- Content Security Policy headers
- No sensitive data in client-side code

---

## 9. Conversion Strategy

### 9.1 CTA Placement Map

| CTA | Placement | Style |
|---|---|---|
| **Book Shipment** | Header (always visible), Hero, Final CTA banner, every service detail, about page bottom, rates page, why-choose-us bottom | Primary gold button |
| **Track Shipment** | Header (always visible), Hero (inline input), Final CTA banner | Secondary outline button |
| **Get a Quote** | Hero (optional), Rates page (prominent), Services page bottom, homepage services section | Primary gold button |
| **Contact Sales / Support** | Header topbar, Contact page, all form fallback sections ("prefer to speak with us?"), footer | Tertiary link or secondary button |
| **Upload Payment** | Dedicated nav link or within booking confirmation flow, footer quick links | Standard link |
| **WhatsApp** | Floating button (all pages), contact page, form fallback sections | Floating green circle |

### 9.2 Conversion Flow Strategy

```
Visitor lands on Homepage
  ├── Sees hero → clicks "Book Shipment" → /book (form)
  ├── Sees hero → enters tracking number → /track (results)
  ├── Scrolls → sees services → clicks service → /services (detail)
  │     └── Bottom of service → "Get a Quote" → /rates or /book
  ├── Scrolls → sees trust metrics → builds confidence
  ├── Scrolls → sees process → understands simplicity
  ├── Scrolls → sees testimonials → builds trust
  └── Scrolls → sees final CTA → "Book Your Shipment" → /book

Every page ends with:
  Either a CTA banner → /book or /contact
  Or a contextual next step
```

### 9.3 Conversion Principles

1. **Never more than one scroll away from a CTA.** Every major section has a clear next action.
2. **Two CTA maximum per section.** Primary (gold) + secondary (outline or link). No CTA overload.
3. **Always offer an alternative.** Below every form: "Prefer to speak with us? Call or WhatsApp."
4. **Reduce friction.** Booking form asks only what's necessary. Optional fields are clearly marked.
5. **Build trust before asking.** Trust metrics and testimonials appear before the final CTA.
6. **Use micro-copy to reassure.** Below submit buttons: "We'll respond within 24 hours" or "No commitment — just a conversation."

### 9.4 Mobile Conversion Specifics

- Sticky mobile CTA bar at bottom of screen (on key pages): "Book Now" button
- Click-to-call phone number
- Click-to-WhatsApp button
- Forms adapt to full-width, larger touch targets (min 48px)
- Simplified navigation with prominent Book/Track CTAs

---

## 10. Premium Differentiation Strategy

### What Makes This NOT Look Like a Generic Freight Website

| Typical Logistics Website | ACJ Premium Approach |
|---|---|
| Blue and orange color scheme | White and gold with charcoal depth |
| Cramped layout, small padding | 80-120px section padding, generous whitespace |
| Generic stock photos of containers | Curated, warm-toned premium freight photography |
| System fonts or basic sans-serif | Playfair Display (serif) + Inter (sans) pairing |
| Flat design, no depth | Subtle shadows, layered surfaces, refined borders |
| All information on one page | Strategic 12-page architecture with clear hierarchy |
| Blinking animations, auto-play videos | Subtle scroll-triggered fades, count-up animations |
| Cluttered navigation with dropdowns | Clean, spacious nav with only 2 highlighted CTAs |
| Generic contact form | Multi-step booking wizard with progress indicator |
| No social proof | Dedicated reviews page + homepage testimonial carousel |
| Basic footer with links | Rich 4-column footer with brand description, hours, social |

### 10 Specific Premium Touches

1. **Serif headlines.** Playfair Display gives headings an editorial, high-end quality that sans-serif-only sites lack.

2. **Gold as accent, not feature.** The gold is used like a luxury brand uses metallic — sparingly, on borders, icons, buttons, and focus states. Never as a background fill.

3. **80px+ section padding.** The single biggest differentiator between "cheap" and "expensive" design is whitespace. Every section breathes.

4. **Dark hero overlay with white text.** Instead of text on a busy image, a 60% dark gradient ensures the headline is cinematic and legible.

5. **Animated counter numbers.** The trust bar counters animate from 0 to their final value on scroll. This creates a moment of delight and draws attention to credibility metrics.

6. **Card hover elevation.** Service cards lift 4px on hover with an expanding shadow and a gold top-border reveal. This micro-interaction feels polished.

7. **Scroll-aware header.** The header transitions from transparent (over the hero) to solid white with shadow on scroll. This is a hallmark of premium web design.

8. **Process flow with gold connectors.** Instead of a boring numbered list, the process section uses connected gold circles with thin gold lines, creating an elegant visual flow.

9. **Custom-styled Google Map.** The contact page map uses a grayscale + gold marker style that matches the brand, not the default Google colors.

10. **Testimonial design with oversized quotation marks.** Large, semi-transparent gold quotation marks as decorative elements behind the testimonial text — a classic premium design pattern.

---

## Implementation Phases

### Phase 1 — Foundation (Week 1-2)
- Project setup: Next.js, Tailwind, TypeScript, folder structure
- Design tokens configured in Tailwind
- Layout components: Header, Footer, AnnouncementBar, Container
- UI components: Button, Card, Input, SectionHeading
- Homepage: Hero, TrustBar, ServicesGrid, ProcessFlow, CTABanner
- Responsive framework

### Phase 2 — Core Pages (Week 3-4)
- About page
- Services page (all 8 service sections)
- Contact page with form
- Why Choose Us page
- FAQ page with accordion + category tabs
- Reviews / Testimonials page

### Phase 3 — Functional Pages (Week 5-6)
- Booking form page (multi-step wizard)
- Shipment tracking page (UI + MVP backend)
- Rates / Pricing Guide page
- Upload Proof of Payment page (with file upload)
- Importing Guide page (step-by-step)
- All API routes for form handling
- Email integration (Resend)

### Phase 4 — Polish & Launch (Week 7-8)
- Scroll animations (Framer Motion)
- Floating WhatsApp button
- SEO metadata, sitemap, structured data
- Performance audit (Lighthouse 90+)
- Cross-browser / cross-device testing
- Content population (copy, images)
- Sanity CMS setup for dynamic content
- Deployment to Vercel
- Domain connection + SSL

---

## Verification Plan

After each phase, verify:

1. **Visual:** Does it match the premium design direction? Check spacing, colors, typography.
2. **Responsive:** Test on iPhone SE, iPhone 14, iPad, 1440px desktop.
3. **Performance:** Run Lighthouse — target 90+ on all metrics.
4. **Forms:** Submit each form, verify email delivery and validation.
5. **Navigation:** Every link works, every CTA goes to the right page.
6. **SEO:** Check metadata, heading hierarchy, alt texts, structured data.
7. **Accessibility:** Keyboard navigation, screen reader basics, color contrast (WCAG AA).

---

*This document serves as the single source of truth for the ACJ Freight Forwarding website project. Both designers and developers should reference this plan throughout the build process.*
