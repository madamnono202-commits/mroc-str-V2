# Zidni Store - Moroccan E-Commerce Platform

A production-ready, full-featured website targeting the Moroccan market. Built with Next.js 14+, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Bilingual Support** - French (primary) and Arabic with full RTL support
- **Dark/Light Mode** - Theme toggle with system preference detection
- **14 Complete Sections** - Header, Hero, About, Services, How It Works, Testimonials, Stats, Pricing, Portfolio, Blog, FAQ, Contact, Newsletter, Footer
- **Moroccan-Inspired Design** - Terracotta, royal blue, emerald, gold color palette
- **Responsive Design** - Mobile-first approach, works on all devices
- **Smooth Animations** - Framer Motion scroll reveals, hover effects, micro-interactions
- **SEO Optimized** - Meta tags, Open Graph, JSON-LD structured data, sitemap, robots.txt
- **WhatsApp Integration** - Floating button (critical for Moroccan market)
- **Cookie Consent** - GDPR/CNDP compliant banner
- **Custom Error Pages** - Styled 404 and 500 pages
- **Accessible** - WCAG 2.1 AA compliant components

## Tech Stack

- **Framework**: Next.js 16 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 with custom Moroccan theme
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Fonts**: Cairo (Arabic + Latin), Geist Mono
- **Theme**: next-themes for dark/light mode
- **State**: Zustand (available), React Context for language

## Getting Started

### Prerequisites

- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/groupsmix/mroc-str.git
cd mroc-str

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
  app/              # Next.js App Router pages & layouts
    layout.tsx      # Root layout with providers, SEO metadata
    page.tsx        # Main page assembling all sections
    providers.tsx   # Theme + Language providers
    sitemap.ts      # Auto-generated sitemap
    robots.ts       # Robots.txt configuration
    not-found.tsx   # Custom 404 page
    error.tsx       # Custom error boundary
  components/
    layout/         # Header, Footer
    sections/       # All 14 page sections
    shared/         # WhatsApp button, Cookie consent, Error boundary
    ui/             # Reusable UI components (Button, Badge, SectionHeading)
  content/
    fr.ts           # French translations & content
    ar.ts           # Arabic translations & content
  hooks/            # Custom React hooks
  lib/              # Utilities & language context
  types/            # TypeScript interfaces
```

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Terracotta | `#C65D3E` | Primary / CTA |
| Royal Blue | `#1E3A8A` | Secondary |
| Emerald | `#047857` | Success states |
| Gold | `#D4A843` | Accent / Highlights |
| Sand | `#F5E6D3` | Light backgrounds |
| Midnight | `#1A1A2E` | Dark backgrounds |

## Deployment

Deploy on [Vercel](https://vercel.com) for the best Next.js experience:

```bash
npx vercel
```

Or use any platform that supports Next.js (Railway, Netlify, etc.).

## License

All rights reserved.
