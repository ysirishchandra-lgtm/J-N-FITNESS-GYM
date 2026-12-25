# Mobile Optimization

## Mobile-Specific Engineering

- **Dedicated Mobile Hero**: Replaces desktop split overlay with a top-framed portrait (`object-position: 80% 10%`) fading seamlessly into `#0B0B0B` before text begins, guaranteeing zero text ever obscures the athlete's face while keeping `BUILD YOUR LEGACY.` / `UNLEASH YOUR POWER.` and primary CTAs immediately readable.
- **Hover-Free Programs UX**: On viewports `< 960px`, the desktop split panel switches to touch-friendly expandable accordion sections (`aria-expanded` / `aria-controls`) exposing category imagery, descriptions, and direct service WhatsApp buttons for all 17 services.
- **Mobile Quick-Action Bar (`MobileQuickBar`)**: Fixed bottom 3-column dock (`Call | WhatsApp | Directions`) visible exclusively `< 768px`, paired with matching `body { padding-bottom: 68px; }` clearance so footer content is never obscured.
- **Touch Scroll Protection**: Interactive 3D canvas enforces `touch-action: pan-y` so swiping vertically past the equipment stage never stalls scrolling, and low-power device detection clamps WebGL DPR (`[1, 1.2]`) and disables anti-aliasing automatically when needed.
