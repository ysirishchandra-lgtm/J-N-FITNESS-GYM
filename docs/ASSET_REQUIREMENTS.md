# Authentic Facility Gallery Status & Upgrade Notes

## Active Configuration (`src/config/assets.ts`)

- `hasAuthenticFacilityGallery: true`
- **4 verified authentic photographs** of JN FIT&GYM are active in **INSIDE JN FIT&GYM.** (`Gallery.tsx`) and the Dolphin Square location block (`Contact.tsx`).
- **Exclusions:** Out of the 5 supplied PNG attachments, 1 (`208×149` active strength-floor training view) was excluded to avoid publishing identifiable gym members mid-workout without clearance, since the empty main strength floor (`203×169`) covers the identical equipment bay cleanly.

## Future High-Resolution Replacement

Because the current supplied photographs originate at `203–208px` width, layouts cap card sizes (`~260–460px`) and Lightbox viewer width (`max-width: 520px`) so imagery stays crisp without pixelation. When full-camera (`>= 1400px`) photographs are taken:

1. Convert to WebP (`800w` and `1400w` variants) under `public/assets/images/gym/`.
2. Update `width`, `height`, and `srcSet` in `ASSETS.gallery.authenticFacilityImages` (`src/config/assets.ts`).
3. Remove the `.jn-lightbox__img-wrap--compact` constraint if full-screen zoom is desired.
