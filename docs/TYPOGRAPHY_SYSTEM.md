# Typography System — JN FIT&GYM

## Selected Font Stack (Self-Hosted Latin WOFF2 via `@fontsource`)

1. **Primary Display (`--font-display`)**: `Anton`, `'Arial Narrow'`, `sans-serif` (Weight `400`, naturally heavy condensed proportions, `font-synthesis: none`, `font-kerning: normal`).
2. **Secondary Condensed Subheads & Stats (`--font-heading`)**: `Barlow Condensed`, `sans-serif` (Weights `700` & `800`).
3. **Body, Navigation & Buttons (`--font-body`)**: `Manrope`, `-apple-system`, `sans-serif` (Weights `400`, `500`, `600`, `700`, `800`).

> Only Latin WOFF2/WOFF subsets are imported in `src/main.tsx`, minimizing bundled font requests and avoiding unused Unicode script files while keeping `font-display: swap`.

## Centralized Scale (`src/styles/tokens.css`)

| Token                    | CSS Formula                           | Computed at 1440px | Mobile (<768px)      | Role                                        |
| ------------------------ | ------------------------------------- | ------------------ | -------------------- | ------------------------------------------- |
| `--text-display`         | `clamp(3.35rem, 10vw, 11.25rem)`      | `144px`            | `52px–82.4px`        | Hero impact display (`UNLEASH YOUR POWER.`) |
| `--text-hero-support`    | `clamp(1.45rem, 3.1vw, 3.4rem)`       | `44.64px`          | `22px–32px`          | Hero white lead (`BUILD YOUR LEGACY.`)      |
| `--text-section`         | `clamp(2.65rem, 6.8vw, 7.25rem)`      | `97.92px`          | `40px–64px`          | Major section display titles                |
| `--text-program`         | `clamp(1.75rem, 3.7vw, 4.35rem)`      | `53.28px`          | `28px–40.8px`        | Category titles                             |
| `--text-stat`            | `clamp(2.5rem, 5.8vw, 6.25rem)`       | `83.52px`          | `38.4px–56px`        | Numerical snapshots (`4.9/5`, `13`, `17`)   |
| `--text-interlude`       | `clamp(2.85rem, 9.8vw, 10.5rem)`      | `141.12px`         | `44px–76px`          | Philosophy statements                       |
| `--text-footer-wordmark` | `clamp(3.15rem, 11.4vw, 13.5rem)`     | `164.16px`         | `50.4px–88px`        | Monumental closing wordmark                 |
| `--text-body`            | `clamp(1rem, 1.18vw, 1.1875rem)`      | `16.992px`         | `16px`               | Body paragraphs (`44–56ch` measure)         |
| `--text-nav`             | `clamp(0.875rem, 0.96vw, 0.96875rem)` | `14px`             | `32px–48px` (drawer) | Navbar & full-screen mobile drawer          |
| `--text-button`          | `clamp(0.875rem, 0.98vw, 0.98rem)`    | `14.11px`          | `14px`               | Interactive CTA labels                      |

## Optical & Accessibility Rules

- `font-synthesis: none` prevents synthetic faux bolding on `Anton`.
- `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs prevent single-word orphans.
- `font-variant-numeric: tabular-nums` stabilizes hero and review statistics.
- Zero `transform: scaleX()` horizontal stretching anywhere in the codebase.
