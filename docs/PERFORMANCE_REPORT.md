# Performance Report — Measured Results

## Production Bundle Sizes (`vite build` after Final Polish)

- `dist/index.html`: `3.36 kB` (`1.22 kB` gzip)
- `dist/assets/index-*.css`: `42.08 kB` (`7.94 kB` gzip) — down from `75.87 kB` after pruning unused font subsets
- `dist/assets/index-*.js`: `103.98 kB` (`33.73 kB` gzip)
- `dist/assets/motion-vendor-*.js`: `95.63 kB` (`34.73 kB` gzip)
- `dist/assets/icons-vendor-*.js`: `14.32 kB` (`4.69 kB` gzip)
- **Lazy-Loaded 3D Chunks** (deferred out of critical path):
  - `OpeningIntroScene`: `3.22 kB` (`1.62 kB` gzip, pure `three` without R3F overhead)
  - `EquipmentShowcaseCanvas`: `8.00 kB` (`2.96 kB` gzip)
  - `r3f-drei`: `459.14 kB` (`146.11 kB` gzip)
  - `three`: `764.50 kB` (`195.97 kB` gzip)

## Photography Optimization

- All 12 WebP hero/editorial assets range between `26.6 KB` (`mind-body.webp`) and `109.8 KB` (`kettlebells-ropes.webp`), with `hero/hero-athlete.webp` at `34.8 KB` (`1152×864`) and `<link rel="preload">` active.
- Explicit `width` and `height` dimensions on every `<img>` maintain zero image-induced layout shift.

## Runtime GPU & Rendering Safeguards

- `<ContactShadows frames={1} resolution={256} />` bakes ground contact shadow once instead of re-blurring every frame.
- `IntersectionObserver` + `document.visibilityState` pause `frameloop="never"` whenever the 3D Equipment section is offscreen or the browser tab is hidden.
- Low-power detection clamps `dpr` and disables heavy anti-aliasing automatically.

## Note on Lighthouse / Field Web Vitals

Headless Playwright verified `domContentLoaded`, zero runtime errors, and crisp rendering under software SwiftShader; formal Google Lighthouse CLI scoring against a live network CDN was not run in this local sandbox and is documented accurately as not independently measured via Lighthouse CLI.
