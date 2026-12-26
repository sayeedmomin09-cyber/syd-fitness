import heroGym from '../assets/images/hero-gym.jpg';
import aboutGym from '../assets/images/about-gym.jpg';
import programStrength from '../assets/images/program-strength.jpg';
import programHypertrophy from '../assets/images/program-hypertrophy.jpg';
import programHiit from '../assets/images/program-hiit.jpg';
import programPt from '../assets/images/program-pt.jpg';
import trainer2 from '../assets/images/trainer-2.jpg';
import trainer3 from '../assets/images/trainer-3.jpg';
import transform1 from '../assets/images/transform-1.jpg';
import galleryCardio from '../assets/images/gallery-cardio.jpg';

export const BRAND = {
  name: 'SYD FITNESS',
  owner: 'Sayeed Momin',
  tagline: 'BUILD YOUR BODY. BUILD YOUR LEGACY.',
  email: 'concierge@sydfitness.demo',
  phone: '+91 84858 02369',
  whatsappNumber: '918485802369',
  address: 'Level 2, Goldcrest Tower, Bandra West, Mumbai 400050 (Demo Showcase)',
  hours: 'Mon – Sat: 5:30 AM – 11:00 PM | Sun: 7:00 AM – 8:00 PM',
};

export const IMAGES = {
  heroGym,
  aboutGym,
  programStrength,
  programHypertrophy,
  programHiit,
  programPt,
};

export const STATS = [
  { value: 1850, suffix: '+', label: 'Active Members' },
  { value: 14000, suffix: ' sq ft', label: 'Luxury Training Floor' },
  { value: 24, suffix: '', label: 'Certified Coaches' },
  { value: 98, suffix: '%', label: 'Goal Retention Rate' },
];

export const PROGRAMS = [
  {
    id: 'strength',
    title: 'Strength & Powerlifting',
    level: 'Intermediate – Pro',
    duration: '60 Min Sessions',
    image: programStrength,
    summary:
      'Competition-grade Eleiko racks, calibrated plates, and progressive overload programming built for raw strength.',
    highlights: ['Barbell biomechanics', '1RM cycle tracking', 'Spotting & belt mastery'],
  },
  {
    id: 'hypertrophy',
    title: 'Luxury Hypertrophy Lab',
    level: 'All Levels',
    duration: '55 Min Sessions',
    image: programHypertrophy,
    summary:
      'Sculpting symmetry and lean muscle mass using plate-loaded machines, cable resistance, and tempo precision.',
    highlights: ['Push / Pull / Legs splits', 'Volume periodization', 'Posing & symmetry prep'],
  },
  {
    id: 'hiit',
    title: 'Metabolic HIIT & Conditioning',
    level: 'All Levels',
    duration: '45 Min Sessions',
    image: programHiit,
    summary:
      'High-output turf sleds, battle ropes, and heart-rate zone intervals engineered to torch fat and elevate stamina.',
    highlights: ['VO2 max intervals', 'Sled & turf circuits', 'Caloric afterburn focus'],
  },
  {
    id: 'personal-training',
    title: '1-on-1 Elite Coaching',
    level: 'Bespoke',
    duration: 'Tailored Schedule',
    image: programPt,
    summary:
      'Dedicated private coaching with weekly body-composition check-ins, custom meal macros, and form refinement.',
    highlights: ['Custom nutrition blueprints', 'Weekly progress audits', 'Priority recovery lounge'],
  },
];

export const TRAINERS = [
  {
    id: 'trainer-1',
    name: 'Aarav Kulkarni',
    role: 'Head Strength & Power Coach',
    experience: '11 Years Experience',
    specialty: 'Powerlifting, Barbell Biomechanics & Athletic Strength',
    certifications: ['CSCS', 'ACE Certified', 'National Powerlifting Coach'],
    image: programStrength,
    bio: 'Leads SYD FITNESS strength programming with a focus on safe progressive overload and measurable PR milestones.',
  },
  {
    id: 'trainer-2',
    name: 'Zoya Merchant',
    role: 'Lead Conditioning & Mobility Coach',
    experience: '8 Years Experience',
    specialty: 'HIIT Conditioning, Core Stability & Injury Prevention',
    certifications: ['NASM-CPT', 'FRC Mobility Specialist'],
    image: trainer2,
    bio: 'Designs high-intensity metabolic blocks and functional mobility flows that keep athletes agile and injury-free.',
  },
  {
    id: 'trainer-3',
    name: 'Rohan Deshmukh',
    role: 'Physique & Nutrition Strategist',
    experience: '9 Years Experience',
    specialty: 'Body Recomposition, Hypertrophy & Macro Coaching',
    certifications: ['ISSA Master Trainer', 'Precision Nutrition L2'],
    image: trainer3,
    bio: 'Specializes in sustainable fat-loss and lean muscle transformations backed by evidence-based macro planning.',
  },
  {
    id: 'trainer-4',
    name: 'Kabir Verma',
    role: 'Executive Personal Trainer',
    experience: '7 Years Experience',
    specialty: '1-on-1 Executive Fitness & Lifestyle Rebuilding',
    certifications: ['ACSM-CPT', 'Kettlebell L2'],
    image: programPt,
    bio: 'Coaches busy founders and professionals with high-efficiency 45-minute protocols and recovery habits.',
  },
];

export const MEMBERSHIPS = [
  {
    id: 'essential',
    name: 'Gold Essential',
    monthlyPrice: 3499,
    annualPrice: 2799,
    badge: 'Foundation',
    description: 'Full access to the luxury strength floor, cardio suite, and locker amenities.',
    features: [
      'Unlimited Gym Floor Access (5:30 AM – 11 PM)',
      'Olympic Lifting & Dumbbell Zones',
      'Digital InBody Assessment (Quarterly)',
      'Luxury Locker Room & Steam Access',
    ],
    featured: false,
  },
  {
    id: 'legacy-pro',
    name: 'Legacy Pro',
    monthlyPrice: 5999,
    annualPrice: 4799,
    badge: 'Most Popular',
    description: 'Our signature membership combining group conditioning, nutrition guidance, and recovery.',
    features: [
      'Everything in Gold Essential',
      'Unlimited HIIT & Conditioning Classes',
      '2 Personal Training Sessions / Month',
      'Custom Macro & Meal Blueprint',
      'Priority Recovery & Sauna Lounge',
    ],
    featured: true,
  },
  {
    id: 'black-vip',
    name: 'SYD Black VIP',
    monthlyPrice: 11999,
    annualPrice: 9599,
    badge: 'All-Inclusive',
    description: 'Private concierge coaching, dedicated locker, and accelerated 12-week transformation tracking.',
    features: [
      'Everything in Legacy Pro',
      '12 Dedicated 1-on-1 Coaching Sessions / Month',
      'Weekly Body Composition & Lab Check-ins',
      'Dedicated Private Locker & Laundry Service',
      'Complimentary Guest Passes (4 / Month)',
    ],
    featured: false,
  },
];

export const TRANSFORMATIONS = [
  {
    id: 't1',
    client: 'Demo Case #01 — Arjun S.',
    duration: '16 Weeks',
    goal: 'Fat Loss & Lean Muscle',
    metrics: '-14 kg Body Fat | +4.2 kg Lean Mass',
    program: 'Legacy Pro + Macro Coaching',
    image: transform1,
    summary:
      'Demo showcase profile: Transitioned from sedentary desk routine to 4x/week hypertrophy splits and 10k daily steps.',
  },
  {
    id: 't2',
    client: 'Demo Case #02 — Meera K.',
    duration: '12 Weeks',
    goal: 'Athletic Conditioning & Strength',
    metrics: '-9% Body Fat | +45 kg Deadlift PR',
    program: 'HIIT + Strength Lab',
    image: programHiit,
    summary:
      'Demo showcase profile: Built lower-body strength, core endurance, and sustainable high-protein nutrition habits.',
  },
  {
    id: 't3',
    client: 'Demo Case #03 — Vikram R.',
    duration: '20 Weeks',
    goal: 'Executive Recomposition',
    metrics: '-18 kg Scale Weight | Resting HR -12 bpm',
    program: 'SYD Black VIP 1-on-1',
    image: programStrength,
    summary:
      'Demo showcase profile: Structured morning strength sessions tailored around international travel schedules.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Main Strength Arena',
    category: 'Strength Floor',
    image: heroGym,
    caption: 'Matte black dumbbell racks and custom warm-gold linear lighting.',
  },
  {
    id: 'g2',
    title: 'Olympic Lifting Platforms',
    category: 'Performance Zone',
    image: aboutGym,
    caption: 'Calibrated competition plates and 25m sprint turf.',
  },
  {
    id: 'g3',
    title: 'Powerlifting Bay',
    category: 'Strength Floor',
    image: programStrength,
    caption: 'Heavy compound barbell stations built for peak output.',
  },
  {
    id: 'g4',
    title: 'Cable & Hypertrophy Suite',
    category: 'Hypertrophy',
    image: programHypertrophy,
    caption: 'Precision dual-pulley towers and isolation machines.',
  },
  {
    id: 'g5',
    title: 'Metabolic Turf Track',
    category: 'Conditioning',
    image: programHiit,
    caption: 'Battle ropes, prowler sleds, and high-intensity conditioning rigs.',
  },
  {
    id: 'g6',
    title: 'Private Coaching Studio',
    category: 'Personal Training',
    image: programPt,
    caption: 'Dedicated 1-on-1 coaching bays for focused form and progression.',
  },
  {
    id: 'g7',
    title: 'Cardio & Recovery Lounge',
    category: 'Recovery',
    image: galleryCardio,
    caption: 'Sleek black treadmills, stairmasters, and warm-gold ambient recovery suite.',
  },
];

export const SCHEDULE_DATA = {
  Monday: [
    { time: '06:00 AM', className: 'Barbell Foundations', coach: 'Aarav Kulkarni', zone: 'Strength Arena', intensity: 'High' },
    { time: '08:00 AM', className: 'Metabolic Torch HIIT', coach: 'Zoya Merchant', zone: 'Turf Track', intensity: 'Extreme' },
    { time: '06:00 PM', className: 'Upper Hypertrophy Lab', coach: 'Rohan Deshmukh', zone: 'Machine Suite', intensity: 'Moderate-High' },
    { time: '07:30 PM', className: 'Athletic Mobility & Core', coach: 'Zoya Merchant', zone: 'Recovery Studio', intensity: 'Low-Moderate' },
  ],
  Tuesday: [
    { time: '06:30 AM', className: 'Sled & Conditioning', coach: 'Zoya Merchant', zone: 'Turf Track', intensity: 'Extreme' },
    { time: '05:30 PM', className: 'Deadlift & Posterior Chain', coach: 'Aarav Kulkarni', zone: 'Lifting Platforms', intensity: 'High' },
    { time: '07:00 PM', className: 'Executive Express 45', coach: 'Kabir Verma', zone: 'PT Studio', intensity: 'High' },
  ],
  Wednesday: [
    { time: '06:00 AM', className: 'Squat Mechanics Clinic', coach: 'Aarav Kulkarni', zone: 'Strength Arena', intensity: 'High' },
    { time: '08:00 AM', className: 'Core & Engine Conditioning', coach: 'Zoya Merchant', zone: 'Turf Track', intensity: 'High' },
    { time: '06:30 PM', className: 'Push / Pull Symmetry', coach: 'Rohan Deshmukh', zone: 'Machine Suite', intensity: 'Moderate-High' },
  ],
  Thursday: [
    { time: '06:30 AM', className: 'Kettlebell Power Flow', coach: 'Kabir Verma', zone: 'Turf Track', intensity: 'Moderate-High' },
    { time: '06:00 PM', className: 'Bench & Upper Strength', coach: 'Aarav Kulkarni', zone: 'Strength Arena', intensity: 'High' },
    { time: '07:30 PM', className: 'Deep Stretch & Recovery', coach: 'Zoya Merchant', zone: 'Recovery Studio', intensity: 'Recovery' },
  ],
  Friday: [
    { time: '06:00 AM', className: 'Friday Finisher HIIT', coach: 'Zoya Merchant', zone: 'Turf Track', intensity: 'Extreme' },
    { time: '05:30 PM', className: 'Full-Body Hypertrophy', coach: 'Rohan Deshmukh', zone: 'Machine Suite', intensity: 'High' },
    { time: '07:00 PM', className: 'PR Night — Open Lifting', coach: 'Aarav Kulkarni', zone: 'Lifting Platforms', intensity: 'High' },
  ],
  Saturday: [
    { time: '07:30 AM', className: 'Team Turf Challenge', coach: 'Zoya Merchant & Kabir', zone: 'Turf Track', intensity: 'Extreme' },
    { time: '09:30 AM', className: 'Posing & Physique Workshop', coach: 'Rohan Deshmukh', zone: 'Studio B', intensity: 'Moderate' },
    { time: '11:00 AM', className: 'Mobility Reset', coach: 'Zoya Merchant', zone: 'Recovery Studio', intensity: 'Recovery' },
  ],
};

export const DEMO_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Sample Member Review — K. Malhotra',
    tag: 'Demo Portfolio Content',
    rating: 5,
    quote:
      'The atmosphere at SYD FITNESS feels like a five-star private club. Calibrated plates, zero clutter, and coaches who actually track your numbers.',
  },
  {
    id: 'test-2',
    name: 'Sample Member Review — S. Nair',
    tag: 'Demo Portfolio Content',
    rating: 5,
    quote:
      'Having my strength block, conditioning sessions, and macro check-ins under one roof completely changed my consistency.',
  },
  {
    id: 'test-3',
    name: 'Sample Member Review — D. Kapoor',
    tag: 'Demo Portfolio Content',
    rating: 5,
    quote:
      'From the lighting to the equipment maintenance, every detail at SYD FITNESS pushes you to train with focus and discipline.',
  },
];
