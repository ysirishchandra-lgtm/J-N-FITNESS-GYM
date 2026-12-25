# JN FIT&GYM — Cinematic Fitness Showcase Website

A static, interactive single-page fitness showcase website built for **JN FIT&GYM** in Namalagundu, Padmarao Nagar, Secunderabad, Telangana 500061, India.

> **Purely Static Frontend:** Zero backend servers, zero databases, zero authentication, zero payment gateways, and zero visitor data collection. All enquiries connect directly to WhatsApp (`https://wa.me/917993973636`), telephone (`tel:+917993973636`), and Google Maps.

## Highlights
- **Black, Red & White Visual Identity:** `#0B0B0B` deep obsidian canvas, `#F5F5F5` primary white, and `#D93838` Power Red accents.
- **Editorial Typography System:** Self-hosted Latin WOFF2 `Anton`, `Barlow Condensed`, and `Manrope` with fluid `clamp()` scaling.
- **Interactive 3D Equipment Showcase:** Procedural Three.js Pro Dumbbell and Olympic Weight Plate assembly (`@react-three/fiber` + `@react-three/drei`) with Canvas2D diamond-knurling and rubber micro-textures, scroll choreography, pointer parallax, offscreen pause, and WebGL error fallback.
- **Authentic Gym Photography (`INSIDE JN FIT&GYM.`):** Optimized WebP photography of the Dolphin Square training floor, free-weight dumbbell rack, cardio bay, and entrance lounge with EXIF/GPS metadata stripped and privacy-safe framing applied.
- **All 17 Fitness Services:** Interactive 5-category desktop split index and touch-friendly mobile accordions with direct service-specific URL-encoded WhatsApp enquiry links.
- **Responsive Design:** Verified across 14 viewport sizes (`320×568` to `2560×1440`) and zoom levels up to `200%`.

## Technology Stack
- **Frontend:** React 19, TypeScript (strict), Vite 6
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP, ScrollTrigger, Lenis
- **Icons & Tooling:** `lucide-react`, ESLint 9, Prettier, Playwright, `sharp`

## Project Structure
```text
.
├── public/
│   ├── assets/images/
│   │   ├── gym/          # Optimized authentic JN FIT&GYM interior photographs (WebP)
│   │   ├── hero/         # Hero athlete & power rack backdrop
│   │   ├── equipment/    # Macro dumbbell & Olympic plate imagery
│   │   ├── programs/     # Program category studio photography
│   │   └── training/     # About & Personal Training spreads
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── animations/       # Lenis + GSAP ScrollTrigger scroll manager
│   ├── components/       # Navbar, MobileMenu, MobileQuickBar, Wordmark, Button, LoadingExperience, Footer
│   ├── config/           # Centralized static data: business.ts, programs.ts, navigation.ts, assets.ts
│   ├── hooks/            # useReducedMotion, useMediaQuery, useWebGLSupport
│   ├── sections/         # Hero, About, Equipment, Programs, PersonalTraining, Philosophy, Gallery, Reviews, CtaSection, Contact
│   ├── styles/           # Design tokens, global layout rules, keyframe animations
│   ├── three/            # Procedural ProDumbbellModel, OlympicPlateAssembly, StudioLighting, Scenes
│   └── types/            # Shared TypeScript interfaces
├── docs/                 # Technical architecture, audit, verification & deployment guides
├── tests/                # Playwright E2E, responsive & screenshot verification suite
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## Installation & Local Development
```bash
npm ci
npm run dev
```

## Verification & Production Build
```bash
npm run typecheck
npm run lint
npm run build
npm run preview
npm run test:e2e
```
Static production artifacts are generated in `dist/`.

## Vercel Deployment Configuration
| Setting | Value |
|---|---|
| Framework Preset | `Vite` |
| Root Directory | `./` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | None required |

After attaching your custom production domain, update the placeholder relative URLs in `public/robots.txt` and `public/sitemap.xml` to your canonical HTTPS domain.

## Business & Contact Information
- **Address:** Sri Gayatri Associates, Dolphin Square Building, 12-11-250/1, Namalagundu, Padmarao Nagar, Secunderabad, Telangana 500061, India
- **Phone:** `+91 79939 73636`
- **Listed Closing Time:** `10:30 PM`

## Asset Attribution
- Authentic facility photographs under `public/assets/images/gym/` depict **JN FIT&GYM** (Secunderabad) and remain the property of the business (do not redistribute separately without permission).
- Supporting editorial visuals under `public/assets/images/{hero,programs,training,equipment}/` are studio-lit campaign assets; all 3D models and PBR textures are procedurally authored.
- Typography: `Anton`, `Barlow Condensed`, and `Manrope` under SIL Open Font License 1.1; icons via `lucide-react` (ISC).
