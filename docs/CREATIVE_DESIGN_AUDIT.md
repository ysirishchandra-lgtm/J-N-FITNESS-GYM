# Creative & Typography Design Audit (Baseline Review)

Conducted against the initial 8-phase build prior to the Extreme Typography & Anti-Template Refinement Pass.

## 1. Generic Patterns & Visual Repetition Identified

- **Repeated Section Headers**: Seven consecutive sections opened with the identical formula (`— EYEBROW LINE` + two-color split `H2` + body paragraph), flattening section rhythm.
- **Overlaid Floating Cards on Photography**:
  - `About` placed a translucent dark-glass badge (`.jn-about__tag-card`) over the lower-left of the chalked barbell grip photo.
  - `Programs` overlaid `.jn-programs__visual-caption` directly on top of active program photography.
  - `Equipment` placed `.jn-equipment__stage-hud` floating tags inside the 3D canvas corner.
  - `Gallery` stamped permanent gradient captions and square icon boxes across every photo even when resting.
- **Template Card Grids & Box Containers**:
  - `Programs` appended a 4-column boxed 17-service directory grid (`.jn-programs__directory-grid`) below the editorial split-screen.
  - `Equipment` stacked 3 bordered pillar cards next to the 3D dumbbell and 2 bordered macro figure cards beneath.
  - `Reviews` enclosed `4.9/5` and `13` inside two rectangular bordered cards with star SVG rows.
- **Cursor Trail**: Desktop `CustomCursor` added unnecessary `requestAnimationFrame` mouse-tracking circles on top of native cursor behavior.
- **Generic Copy Clichés**: Hero description contained `"Become the strongest version of yourself."`

## 2. Typography Audit Findings

- **Navbar & Buttons**: Previously used `Barlow Condensed` with wide `0.12em–0.16em` tracking; lacked crisp `Manrope SemiBold` navigation restraint and `Manrope Bold/ExtraBold` solid button authority.
- **Hero & Footer Display Scale**: Hero display impact capped at `154px` (`8.8vw`) and Footer wordmark at `100px` (`7vw`); pushing Hero up to `clamp(3.35rem, 10.2vw, 11.25rem)` (`180px` ceiling) and Footer wordmark to `clamp(3.25rem, 11.5vw, 13.75rem)` (`220px` ceiling) establishes unmistakable athletic presence.
- **Font Weights & Synthesis**: Missing explicit `font-synthesis: none` guard and `Manrope 800` weight; unused `Barlow Condensed 600` weight could be streamlined.
- **Outline Text**: Philosophy interlude used `-webkit-text-stroke` outline styling on `CONSISTENCY.`; replacing outline gimmick with solid scroll-linked tonal progression (`muted -> white -> power red`) reads stronger and higher contrast.

## 3. Refinement Strategy Applied

1. Re-architect `tokens.css` around unified fluid typography scales (`--text-display`, `--text-hero-support`, `--text-section`, `--text-subheading`, `--text-program`, `--text-stat`, `--text-body-large`, `--text-body`, `--text-button`, `--text-label`).
2. Switch Navigation to `Manrope 600` (`0.025em` tracking) and Buttons to `Manrope 700/800` (`0.04em` tracking, `54px` desktop height).
3. Strip every floating glass badge, star widget, bordered metric card, 17-box grid, and cursor trail; restore uninterrupted photography and editorial hairline architecture.
4. Reorder sections (`Hero -> About -> Equipment -> Programs -> PersonalTraining -> Philosophy -> Gallery -> Reviews -> CtaSection -> Contact -> Footer`) for true editorial contrast between quiet and dense beats.
