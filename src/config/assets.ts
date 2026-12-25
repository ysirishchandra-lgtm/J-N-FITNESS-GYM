import type { AssetRegistry } from '../types';

/**
 * Centralized static asset manifest.
 *
 * All photography currently displayed uses high-resolution studio-lit illustrative
 * assets graded to JN FIT&GYM's #0B0B0B black & #D93838 crimson palette.
 *
 * To activate the genuine facility gallery once high-resolution (>= 1400px)
 * photographs of JN FIT&GYM's Dolphin Square interior are supplied:
 * 1. Place optimized .webp files under `public/assets/images/gallery/facility/`
 * 2. Populate `authenticFacilityImages` below
 * 3. Toggle `hasAuthenticFacilityGallery` to `true`
 */
export const ASSETS: AssetRegistry = {
  hero: {
    athlete: {
      src: '/assets/images/hero/hero-athlete.webp',
      srcSet:
        '/assets/images/hero/hero-athlete-800w.webp 800w, /assets/images/hero/hero-athlete.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Athletic man in black sleeveless compression wear holding a matte black steel dumbbell in dramatic black and red studio lighting',
      category: 'hero',
      isAuthenticFacility: false,
    },
  },
  about: {
    grip: {
      src: '/assets/images/training/about-grip.webp',
      srcSet:
        '/assets/images/training/about-grip-800w.webp 800w, /assets/images/training/about-grip.webp 864w',
      width: 864,
      height: 1152,
      alt: 'Chalked hands gripping a knurled black Olympic barbell with crimson red rim lighting on a black background',
      category: 'about',
      isAuthenticFacility: false,
    },
  },
  programs: {
    strength: {
      src: '/assets/images/programs/strength-performance.webp',
      srcSet:
        '/assets/images/programs/strength-performance-800w.webp 800w, /assets/images/programs/strength-performance.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Strength athlete preparing for a heavy Olympic barbell deadlift in black and crimson studio light',
      category: 'program',
      isAuthenticFacility: false,
    },
    cardio: {
      src: '/assets/images/programs/cardio-endurance.webp',
      srcSet:
        '/assets/images/programs/cardio-endurance-800w.webp 800w, /assets/images/programs/cardio-endurance.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Athlete performing high-intensity battle rope conditioning in dark red and black lighting',
      category: 'program',
      isAuthenticFacility: false,
    },
    dance: {
      src: '/assets/images/programs/dance-movement.webp',
      srcSet:
        '/assets/images/programs/dance-movement-800w.webp 800w, /assets/images/programs/dance-movement.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Female dance-fitness athlete mid-motion in matte black athletic apparel with crimson edge lighting',
      category: 'program',
      isAuthenticFacility: false,
    },
    mindBody: {
      src: '/assets/images/programs/mind-body.webp',
      srcSet:
        '/assets/images/programs/mind-body-800w.webp 800w, /assets/images/programs/mind-body.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Athlete holding a balanced yoga posture on a matte black mat under subtle red and white studio lighting',
      category: 'program',
      isAuthenticFacility: false,
    },
    coaching: {
      src: '/assets/images/training/personal-training.webp',
      srcSet:
        '/assets/images/training/personal-training-800w.webp 800w, /assets/images/training/personal-training.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Personal trainer guiding an athlete during a dumbbell shoulder press in dark obsidian gym lighting',
      category: 'training',
      isAuthenticFacility: false,
    },
  },
  training: {
    personalTraining: {
      src: '/assets/images/training/personal-training.webp',
      srcSet:
        '/assets/images/training/personal-training-800w.webp 800w, /assets/images/training/personal-training.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Dedicated coach spotting and cueing an athlete performing seated dumbbell overhead presses in black and red studio light',
      category: 'training',
      isAuthenticFacility: false,
    },
  },
  equipment: {
    macro: {
      src: '/assets/images/equipment/dumbbell-macro.webp',
      srcSet:
        '/assets/images/equipment/dumbbell-macro-800w.webp 800w, /assets/images/equipment/dumbbell-macro.webp 1344w',
      width: 1344,
      height: 756,
      alt: 'Studio close-up of matte black hex dumbbells with knurled brushed chrome grips and calibrated red-accented weight plates',
      category: 'equipment',
      isAuthenticFacility: false,
    },
    plates: {
      src: '/assets/images/equipment/olympic-plates.webp',
      srcSet:
        '/assets/images/equipment/olympic-plates-800w.webp 800w, /assets/images/equipment/olympic-plates.webp 1280w',
      width: 1152,
      height: 864,
      alt: 'Close-up of matte black calibrated Olympic weight plates and brushed steel collar on a barbell sleeve in crimson rim light',
      category: 'equipment',
      isAuthenticFacility: false,
    },
  },
  cta: {
    backdrop: {
      src: '/assets/images/hero/cta-power-rack.webp',
      srcSet:
        '/assets/images/hero/cta-power-rack-800w.webp 800w, /assets/images/hero/cta-power-rack.webp 1344w',
      width: 1344,
      height: 756,
      alt: 'Minimalist obsidian squat rack and loaded steel barbell illuminated by a vertical crimson light shaft',
      category: 'cta',
      isAuthenticFacility: false,
    },
  },
  contact: {
    entrance: {
      src: '/assets/images/gym/gym-entrance-lounge.webp',
      srcSet:
        '/assets/images/gym/gym-entrance-lounge-1x.webp 208w, /assets/images/gym/gym-entrance-lounge.webp 416w',
      width: 416,
      height: 346,
      alt: 'Actual JN FIT&GYM entrance lounge and conditioning bay at Dolphin Square Building in Namalagundu, Secunderabad',
      category: 'gallery',
      isAuthenticFacility: true,
    },
  },
  gallery: {
    hasAuthenticFacilityGallery: true,
    authenticFacilityNotice:
      'Authentic photographs of JN FIT&GYM in Namalagundu, Padmarao Nagar, Secunderabad. Privacy-safe framing applied and EXIF metadata stripped.',
    trainingInMotion: [
      {
        id: 'motion-deadlift',
        title: 'Heavy Barbell Mechanics',
        caption: 'Strength Training · Weight Training · Progressive Force',
        aspect: 'tall',
        src: '/assets/images/programs/strength-performance.webp',
        srcSet:
          '/assets/images/programs/strength-performance-800w.webp 800w, /assets/images/programs/strength-performance.webp 1280w',
        width: 1280,
        height: 960,
        alt: 'Athlete setting up a heavy Olympic barbell deadlift in black and red studio light',
        category: 'gallery',
        isAuthenticFacility: false,
      },
      {
        id: 'motion-kickboxing',
        title: 'Combat Conditioning',
        caption: 'Kickboxing · Footwork · High-Impact Strikes',
        aspect: 'square',
        src: '/assets/images/gallery/kickboxing-strike.webp',
        srcSet:
          '/assets/images/gallery/kickboxing-strike-800w.webp 800w, /assets/images/gallery/kickboxing-strike.webp 1280w',
        width: 1280,
        height: 960,
        alt: 'Focused athlete with wrapped hands throwing a cross punch into a matte black heavy bag under red rim lighting',
        category: 'gallery',
        isAuthenticFacility: false,
      },
      {
        id: 'motion-plates',
        title: 'Calibrated Steel & Iron',
        caption: 'Olympic Sleeves · Precision Collars · Raw Load',
        aspect: 'square',
        src: '/assets/images/equipment/olympic-plates.webp',
        srcSet:
          '/assets/images/equipment/olympic-plates-800w.webp 800w, /assets/images/equipment/olympic-plates.webp 1280w',
        width: 1280,
        height: 960,
        alt: 'Close-up of matte black Olympic plates locked onto a brushed steel sleeve with crimson lighting',
        category: 'gallery',
        isAuthenticFacility: false,
      },
      {
        id: 'motion-ropes',
        title: 'Metabolic Output',
        caption: 'HIIT Exercise Classes · CrossFit · Conditioning',
        aspect: 'wide',
        src: '/assets/images/programs/cardio-endurance.webp',
        srcSet:
          '/assets/images/programs/cardio-endurance-800w.webp 800w, /assets/images/programs/cardio-endurance.webp 1280w',
        width: 1280,
        height: 960,
        alt: 'High-intensity battle rope conditioning in black and crimson studio light',
        category: 'gallery',
        isAuthenticFacility: false,
      },
      {
        id: 'motion-kettlebells',
        title: 'Iron & Conditioning',
        caption: 'Cast Iron Kettlebells · Functional Grit',
        aspect: 'square',
        src: '/assets/images/gallery/kettlebells-ropes.webp',
        srcSet:
          '/assets/images/gallery/kettlebells-ropes-800w.webp 800w, /assets/images/gallery/kettlebells-ropes.webp 1280w',
        width: 1280,
        height: 960,
        alt: 'Pair of matte black cast-iron kettlebells and braided battle ropes in dark studio lighting with crimson rim accents',
        category: 'gallery',
        isAuthenticFacility: false,
      },
      {
        id: 'motion-yoga',
        title: 'Control & Mobility',
        caption: 'Yoga Classes · Pilates · Structural Balance',
        aspect: 'tall',
        src: '/assets/images/programs/mind-body.webp',
        srcSet:
          '/assets/images/programs/mind-body-800w.webp 800w, /assets/images/programs/mind-body.webp 1280w',
        width: 1280,
        height: 960,
        alt: 'Athlete demonstrating single-leg Warrior III balance on a black mat under minimal black and red lighting',
        category: 'gallery',
        isAuthenticFacility: false,
      },
    ],
    authenticFacilityImages: [
      {
        id: 'jn-strength-floor',
        title: 'Strength & Hack Squat Floor',
        caption: 'Hack Squat · Smith Machine · Hex Ceiling Lighting',
        aspect: 'wide',
        src: '/assets/images/gym/gym-strength-floor.webp',
        srcSet:
          '/assets/images/gym/gym-strength-floor-1x.webp 203w, /assets/images/gym/gym-strength-floor.webp 406w',
        width: 406,
        height: 338,
        alt: 'Actual strength training floor at JN FIT&GYM featuring hack squat machine, Smith machine, rubber mats, and hexagonal LED ceiling lights',
        category: 'gallery',
        isAuthenticFacility: true,
      },
      {
        id: 'jn-dumbbell-rack',
        title: 'Free Weights & Dumbbell Rack',
        caption: 'Multi-Tier Rubber Dumbbells · Full Wall Mirrors',
        aspect: 'square',
        src: '/assets/images/gym/gym-dumbbell-rack.webp',
        srcSet:
          '/assets/images/gym/gym-dumbbell-rack-1x.webp 203w, /assets/images/gym/gym-dumbbell-rack.webp 406w',
        width: 406,
        height: 290,
        alt: 'Multi-tier rubber dumbbell rack and mirrored free-weight wall inside JN FIT&GYM, Secunderabad',
        category: 'gallery',
        isAuthenticFacility: true,
      },
      {
        id: 'jn-cardio-floor',
        title: 'Cardio & Cross-Training Bay',
        caption: 'Elliptical Cross-Trainers · Conditioning Floor',
        aspect: 'square',
        src: '/assets/images/gym/gym-cardio-floor.webp',
        srcSet:
          '/assets/images/gym/gym-cardio-floor-1x.webp 203w, /assets/images/gym/gym-cardio-floor.webp 406w',
        width: 406,
        height: 338,
        alt: 'Cardio elliptical machines and training floor vista inside JN FIT&GYM in Namalagundu',
        category: 'gallery',
        isAuthenticFacility: true,
      },
      {
        id: 'jn-entrance-lounge',
        title: 'Entrance & Conditioning Zone',
        caption: 'Dolphin Square Reception · Core & Back Machines',
        aspect: 'square',
        src: '/assets/images/gym/gym-entrance-lounge.webp',
        srcSet:
          '/assets/images/gym/gym-entrance-lounge-1x.webp 208w, /assets/images/gym/gym-entrance-lounge.webp 416w',
        width: 416,
        height: 346,
        alt: 'Actual JN FIT&GYM entrance lounge and conditioning bay at Dolphin Square Building',
        category: 'gallery',
        isAuthenticFacility: true,
      },
    ],
  },
};
