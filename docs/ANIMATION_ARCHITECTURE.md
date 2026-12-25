# Animation & 3D Motion Architecture

## Unified Motion Language

- **Smooth Scrolling**: `Lenis` synchronized cleanly with `gsap.ticker` and `ScrollTrigger.update` (`src/animations/scrollManager.ts`). Automatically bypassed when `prefers-reduced-motion: reduce` is enabled.
- **Hero Entrance Timeline**: Non-blocking 7-stage GSAP reveal animating eyebrow -> white supporting headline -> masked crimson headline lines -> athlete scale-in -> actions & highlights -> vertical scroll cue.
- **Scroll-Driven Reveals**: `ImageReveal` applies controlled `clip-path` curtains and subtle depth parallax without stretching athlete proportions. `Philosophy` shifts oversized typographic words horizontally on scroll scrub.
- **3D Opening Experience (`LoadingExperience`)**: Renders once per browser session (`sessionStorage`), features a rotating knurled dumbbell under sweeping key light and crimson rim glow, guarantees completion within `<= 1.95s`, offers an instant `SKIP INTRO` button, and immediately bypasses under reduced-motion or WebGL loss.
- **3D Scroll-Controlled Equipment (`EquipmentShowcaseCanvas`)**: ScrollTrigger updates a mutable progress ref (`0..1`) without triggering React re-renders. Camera glides from establishing profile -> knurled grip (`PRECISION.`) -> beveled matte rubber weight head (`POWER.`) -> full pull-out with Olympic plate (`PERFORMANCE.`), augmented by damped desktop pointer parallax. Offscreen and hidden-tab rendering automatically pauses via `frameloop="never"`.
