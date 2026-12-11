# Newa Khaja Restaurant

A dark fine-dining restaurant landing page built with **Next.js 16 (App Router + TypeScript)**, featuring a synchronized leaf color-fill intro loader, scroll-driven parallax basil leaf, auto-rotating orbital dish showcase, animated stats, interactive menu modals, and table reservations.

![Newa Khaja Restaurant Preview](./public/preview.jpg)

## Highlights

- **Color-Fill Leaf Loading Screen**: A monochrome basil leaf fills smoothly from bottom to top with vivid color, then enlarges in place behind the hero content and hands off directly to scroll parallax.
- **Scroll-Driven Parallax Leaf**: Glides smoothly from the hero center to park at the top-left corner of the About section polaroid collage, where it anchors naturally.
- **Interactive Orbital Dish Showcase**: Auto-rotating circular dish carousel with counter-rotating scroll rings, clickable dish plates, and a frosted-glass floating dish info card.
- **About & Animated Metrics**: Scroll-triggered slide-in story layout with tilted polaroid gallery (lightbox-enabled) and full-width count-up metrics (Happy Customers, Expert Staff, Signature Dishes, Years of Craft).
- **Signature Dishes & Full Menu Modal**: 4-card signature dishes grid plus a category-filtered full dining menu modal (Signature, Khaja & Starters, Desserts).
- **Table Reservation Form**: Split candlelit dining room showcase with interactive validation and instant booking confirmation.
- **Responsive Frosted Navbar**: Active section scroll-spy, mobile drawer, and dark frosted-glass elevation on scroll.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript + React 19
- **Typography**: `Playfair Display` & `Plus Jakarta Sans` via `next/font/google`
- **Styling**: Custom CSS (`src/app/globals.css`) with smooth `requestAnimationFrame` scroll animations

## Project Structure

```text
├── public/
│   ├── preview.jpg               # README preview screenshot
│   └── assets/                   # Food, interior, basil, and hero background images
├── src/
│   ├── app/
│   │   ├── globals.css           # Dark luxury theme, parallax & responsive styles
│   │   ├── layout.tsx            # Root layout, Google Fonts, and metadata
│   │   ├── not-found.tsx         # Custom 404 page
│   │   └── page.tsx              # Main entry page
│   ├── components/
│   │   ├── Footer.tsx            # Brand mark, navigation links, and social icons
│   │   ├── HeroSection.tsx       # Split hero with auto-rotating orbital dish showcase
│   │   ├── Icons.tsx             # Custom SVG brand mark, UI icons, and leaf line-art
│   │   ├── LoadingScreen.tsx     # Synchronized intro loading curtain
│   │   ├── Modals.tsx            # Full Dining Menu, Heritage Story, and Lightbox modals
│   │   ├── Navbar.tsx            # Frosted sticky header with active scroll-spy
│   │   ├── ParallaxLeaf.tsx      # 60fps scroll-driven basil leaf with About anchor lock
│   │   ├── ReservationSection.tsx# Split dining interior + interactive booking form
│   │   ├── RestaurantClient.tsx  # Client orchestrator for loader, modals & scroll reveal
│   │   └── StorySection.tsx      # About story, polaroid collage & count-up stats
│   └── data/
│       └── menu.ts               # Typed navigation, signature dishes & full menu data
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

