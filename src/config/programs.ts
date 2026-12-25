import type { ProgramCategory } from '../types';

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    id: 'strength-performance',
    index: '01',
    title: 'STRENGTH & PERFORMANCE',
    subtitle: 'Foundational Iron, Hypertrophy & Functional Power',
    summary:
      'Build real-world muscular output, structural resilience and progressive barbell proficiency through structured strength sessions.',
    imageKey: 'strength',
    imageAlt:
      'Adult athlete preparing for a heavy Olympic barbell deadlift in black and red studio lighting',
    services: [
      {
        id: 'strength-training',
        name: 'Strength Training',
        categoryId: 'strength-performance',
        shortDescription:
          'Progressive compound lifting focused on raw force production, posture control and measurable long-term progression.',
        trainingFocus: 'Compound Lifts · Progressive Overload',
        imageKey: 'strength',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Strength Training. Could you please share the available timings and fees?',
      },
      {
        id: 'weight-training',
        name: 'Weight Training',
        categoryId: 'strength-performance',
        shortDescription:
          'Targeted free-weight and resistance work engineered to build lean muscle, balanced symmetry and joint stability.',
        trainingFocus: 'Hypertrophy · Free Weights & Resistance',
        imageKey: 'strength',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Weight Training. Could you please share the available timings and fees?',
      },
      {
        id: 'crossfit',
        name: 'CrossFit',
        categoryId: 'strength-performance',
        shortDescription:
          'High-output functional conditioning uniting weightlifting, bodyweight mechanics and metabolic work capacity.',
        trainingFocus: 'Functional Conditioning · Power Endurance',
        imageKey: 'strength',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in CrossFit. Could you please share the available timings and fees?',
      },
    ],
  },
  {
    id: 'cardio-endurance',
    index: '02',
    title: 'CARDIO & ENDURANCE',
    subtitle: 'High-Output Conditioning & Stamina Systems',
    summary:
      'Push aerobic capacity, sprint recovery and sustained energy output through high-tempo group and individual cardio sessions.',
    imageKey: 'cardio',
    imageAlt:
      'Athlete training intensely with heavy battle ropes in dramatic black and crimson studio lighting',
    services: [
      {
        id: 'cycling',
        name: 'Cycling',
        categoryId: 'cardio-endurance',
        shortDescription:
          'Rhythm-driven and cadence-controlled indoor cycling engineered for lower-body stamina and cardiovascular drive.',
        trainingFocus: 'Aerobic Threshold · Cadence Intervals',
        imageKey: 'cardio',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Cycling. Could you please share the available timings and fees?',
      },
      {
        id: 'hiit-exercise-classes',
        name: 'HIIT Exercise Classes',
        categoryId: 'cardio-endurance',
        shortDescription:
          'Structured high-intensity interval rounds alternating maximal work bursts with timed active recovery.',
        trainingFocus: 'Anaerobic Conditioning · Metabolic Output',
        imageKey: 'cardio',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in HIIT Exercise Classes. Could you please share the available timings and fees?',
      },
      {
        id: 'aerobics',
        name: 'Aerobics',
        categoryId: 'cardio-endurance',
        shortDescription:
          'Accessible rhythmic endurance sessions designed to elevate heart rate, coordination and sustained stamina.',
        trainingFocus: 'Cardiovascular Endurance · Rhythm Flow',
        imageKey: 'cardio',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Aerobics. Could you please share the available timings and fees?',
      },
    ],
  },
  {
    id: 'dance-movement',
    index: '03',
    title: 'DANCE & MOVEMENT',
    subtitle: 'Expressive Tempo, Coordination & Athletic Flow',
    summary:
      'Turn music-driven choreography and athletic footwork into high-energy conditioning built for stamina and agility.',
    imageKey: 'dance',
    imageAlt:
      'Adult female dance-fitness athlete mid-movement against a pitch-black and red-lit studio backdrop',
    services: [
      {
        id: 'dance-fitness-classes',
        name: 'Dance Fitness Classes',
        categoryId: 'dance-movement',
        shortDescription:
          'Dynamic choreography-led workouts blending athletic movement, sustained tempo and full-body energy expenditure.',
        trainingFocus: 'Dynamic Tempo · Full-Body Coordination',
        imageKey: 'dance',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Dance Fitness Classes. Could you please share the available timings and fees?',
      },
      {
        id: 'jazzercise',
        name: 'Jazzercise',
        categoryId: 'dance-movement',
        shortDescription:
          'Classic dance-based cardio-strength fusion pairing choreographed sequences with upbeat muscular toning.',
        trainingFocus: 'Choreographed Cardio · Muscular Tone',
        imageKey: 'dance',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Jazzercise. Could you please share the available timings and fees?',
      },
    ],
  },
  {
    id: 'mind-body',
    index: '04',
    title: 'MIND & BODY',
    subtitle: 'Mobility, Breath Control & Core Alignment',
    summary:
      'Balance heavy training days with deliberate mobility, deep core control and restorative muscular precision.',
    imageKey: 'mindBody',
    imageAlt:
      'Adult female athlete holding a controlled balance posture on a black mat under black and red studio lighting',
    services: [
      {
        id: 'yoga-classes',
        name: 'Yoga Classes',
        categoryId: 'mind-body',
        shortDescription:
          'Breath-anchored posture sequences that expand joint range of motion, postural stability and mental clarity.',
        trainingFocus: 'Mobility · Breath & Flexibility',
        imageKey: 'mindBody',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Yoga Classes. Could you please share the available timings and fees?',
      },
      {
        id: 'pilates-classes',
        name: 'Pilates Classes',
        categoryId: 'mind-body',
        shortDescription:
          'Controlled low-impact core conditioning targeting spinal alignment, pelvic stability and muscular endurance.',
        trainingFocus: 'Core Stability · Precision Control',
        imageKey: 'mindBody',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Pilates Classes. Could you please share the available timings and fees?',
      },
    ],
  },
  {
    id: 'coaching-sports',
    index: '05',
    title: 'COACHING & SPORTS',
    subtitle: 'Guided Coaching, Combat Conditioning & Athletic Pathways',
    summary:
      'From focused one-on-one coaching and nutrition guidance to kickboxing and structured youth & adult sports development.',
    imageKey: 'coaching',
    imageAlt:
      'Coach guiding an athlete through dumbbell shoulder press form in black and crimson lighting',
    services: [
      {
        id: 'personal-training',
        name: 'Personal Training',
        categoryId: 'coaching-sports',
        shortDescription:
          'Individualized training programming with hands-on technique feedback tailored around your schedule and goals.',
        trainingFocus: '1-on-1 Programming · Technique Mastery',
        imageKey: 'coaching',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Personal Training. Could you please share the available timings and fees?',
      },
      {
        id: 'private-lessons',
        name: 'Private Lessons',
        categoryId: 'coaching-sports',
        shortDescription:
          'Dedicated private coaching sessions focused on mastering specific lifts, movement mechanics or skill drills.',
        trainingFocus: 'Private Skill Focus · Form Coaching',
        imageKey: 'coaching',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Private Lessons. Could you please share the available timings and fees?',
      },
      {
        id: 'nutrition-consulting',
        name: 'Nutrition Consulting',
        categoryId: 'coaching-sports',
        shortDescription:
          'Practical dietary guidance structured to support training recovery, body composition goals and daily energy.',
        trainingFocus: 'Fueling Strategy · Recovery Habits',
        imageKey: 'coaching',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Nutrition Consulting. Could you please share the available timings and fees?',
      },
      {
        id: 'kickboxing',
        name: 'Kickboxing',
        categoryId: 'coaching-sports',
        shortDescription:
          'High-intensity striking drills, footwork and bag conditioning that sharpen reflexes, power and endurance.',
        trainingFocus: 'Striking Conditioning · Footwork & Power',
        imageKey: 'coaching',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Kickboxing. Could you please share the available timings and fees?',
      },
      {
        id: 'adult-sports',
        name: 'Adult Sports',
        categoryId: 'coaching-sports',
        shortDescription:
          'Athletic conditioning and movement-focused sports training crafted to keep adults agile, durable and competitive.',
        trainingFocus: 'Agility · Speed & Conditioning',
        imageKey: 'coaching',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Adult Sports. Could you please share the available timings and fees?',
      },
      {
        id: 'youth-classes',
        name: 'Youth Classes',
        categoryId: 'coaching-sports',
        shortDescription:
          'Structured movement literacy, balance and foundational fitness habits taught safely for young participants.',
        trainingFocus: 'Movement Literacy · Confidence & Form',
        imageKey: 'coaching',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Youth Classes. Could you please share the available timings and fees?',
      },
      {
        id: 'youth-sports',
        name: 'Youth Sports',
        categoryId: 'coaching-sports',
        shortDescription:
          'Youth athletic coordination, agility mechanics and sport-ready stamina built through structured training sessions.',
        trainingFocus: 'Youth Agility · Athletic Fundamentals',
        imageKey: 'coaching',
        whatsappMessage:
          'Hello JN FIT&GYM, I am interested in Youth Sports. Could you please share the available timings and fees?',
      },
    ],
  },
];

export const ALL_17_SERVICES = PROGRAM_CATEGORIES.flatMap((category) => category.services);
