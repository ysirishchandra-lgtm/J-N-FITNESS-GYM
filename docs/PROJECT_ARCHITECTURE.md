# Project Architecture — JN FIT&GYM

## Overview

JN FIT&GYM is a purely static, client-side frontend showcase website built with React 19, TypeScript, Vite, Three.js (`@react-three/fiber` + `@react-three/drei`), GSAP + ScrollTrigger, and Lenis. Zero backend servers, APIs, authentication, databases, or visitor data collection are used.

## Directory Layout

```text
JN-FIT-GYM/
  public/
    assets/images/
      hero/        # Hero portrait & closing power-rack backdrop (.webp + 800w)
      programs/    # Category studio photography (.webp + 800w)
      training/    # About grip & Personal Training coaching photography
      equipment/   # Studio dumbbell macro & Olympic plates macro
      gallery/     # Kickboxing & kettlebell editorial frames
    favicon.svg
    robots.txt
    sitemap.xml
  src/
    animations/    # Lenis + GSAP ScrollTrigger integration (scrollManager.ts)
    components/    # Reusable UI primitives (Navbar, MobileMenu, Wordmark, Button, Cursor, Progress, Loader, ErrorBoundary, Footer, MobileQuickBar)
    config/        # Typed static configs: business.ts, programs.ts, navigation.ts, assets.ts
    hooks/         # useReducedMotion, useMediaQuery, useWebGLSupport
    sections/      # Single-page architectural sections (Hero -> Contact)
    styles/        # Design tokens, global layout rules, keyframe & reveal animations
    three/         # Procedural Three.js ProDumbbell, OlympicPlateAssembly, Canvas2D PBR textures, self-contained StudioLighting, and Scenes
    types/         # Shared TypeScript interfaces
    utils/         # Utility helpers
  tests/           # Playwright E2E, 12-viewport layout, and screenshot verification
  docs/            # Technical architecture, verification, and handoff documentation
```

## Key Architectural Decisions

- **Centralized Data Config**: Business address, phone, WhatsApp URI builder, and all 17 fitness services live exclusively in `src/config/business.ts` and `src/config/programs.ts`.
- **Lazy 3D Code Splitting**: `OpeningIntroScene` and `EquipmentShowcaseCanvas` load asynchronously via `React.lazy`, keeping Three.js out of the initial critical paint path and providing seamless WebGL error/context-loss fallbacks.
- **No Unverified Claims**: Authentic low-res facility thumbnails are kept excluded behind `ASSETS.gallery.hasAuthenticFacilityGallery = false`, presenting editorial photography under `TRAINING IN MOTION.` until high-resolution floor photographs are supplied.
