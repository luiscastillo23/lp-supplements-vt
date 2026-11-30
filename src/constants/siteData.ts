import {
  NavItem,
  BubbleItem,
  FeatureItem,
  OfferCardItem,
  ServiceItem,
  TestimonialItem,
  JournalPostItem,
  SearchableEntry,
} from '../types';

import heroBackdropImg from '../assets/images/hero_moss_bottle_1796068972568.jpg';
import whyAlveraCapsulesImg from '../assets/images/why_alvera_capsules_1796068975465.jpg';
import journalWomanImg from '../assets/images/journal_woman_capsule_1796068976970.jpg';
import journalHandsImg from '../assets/images/journal_hands_capsules_1796068977617.jpg';
import journalLeafImg from '../assets/images/journal_leaf_dew_1796068978959.jpg';
import footerBackdropImg from '../assets/images/footer_moss_driftwood_1796068973997.jpg';

export const ASSETS = {
  heroBackdrop: heroBackdropImg,
  whyAlveraCapsules: whyAlveraCapsulesImg,
  journalWoman: journalWomanImg,
  journalHands: journalHandsImg,
  journalLeaf: journalLeafImg,
  footerBackdrop: footerBackdropImg,
  offerJarGreen: '/images/offer-jar-green.png',
  offerJarBlack: '/images/offer-jar-black.png',
  offerJarClear: '/images/offer-jar-clear.png',
  mossDivider: '/images/moss-branch-divider.png',
  testimonialCapsule: '/images/testimonial-capsule.png',
  avatarHarry: '/images/avatar-harry.png',
  avatarElena: '/images/avatar-elena.png',
};

export const NAV_LINKS: NavItem[] = [
  {
    label: 'Home',
    href: '#home',
    hasDropdown: true,
    subItems: [
      { label: 'Overview', href: '#home' },
      { label: 'Our Mission', href: '#mission' },
      { label: 'Why Alvéra', href: '#why-alvera' },
    ],
  },
  {
    label: 'Pages',
    href: '#mission',
    hasDropdown: true,
    subItems: [
      { label: 'Mission & Standards', href: '#mission' },
      { label: 'Client Stories', href: '#testimonials' },
      { label: 'Contact Us', href: '#footer' },
    ],
  },
  {
    label: 'Portfolio',
    href: '#offers',
    hasDropdown: true,
    subItems: [
      { label: 'Daily Essentials', href: '#offers' },
      { label: 'Targeted Support', href: '#offers' },
      { label: 'Third-Party Lab', href: '#offers' },
    ],
  },
  {
    label: 'Blog',
    href: '#journal',
    hasDropdown: true,
    subItems: [
      { label: 'Wellness Notes', href: '#journal' },
      { label: 'Clinical Science', href: '#journal' },
      { label: 'Nutrition Guides', href: '#journal' },
    ],
  },
  {
    label: 'Shop',
    href: '#services',
    hasDropdown: true,
    subItems: [
      { label: 'Custom Formulas', href: '#services' },
      { label: 'Pure Sourcing', href: '#services' },
      { label: 'Quality Control', href: '#services' },
    ],
  },
  { label: 'Contacts', href: '#footer', hasDropdown: false },
];

export const HERO_DATA = {
  kicker: 'PRECISION WELLNESS',
  headline: 'Wellness,\nEngineered with\nPrecision',
  videoLabel: 'Watch Our Story',
  description:
    'Clinically dosed formulas made from traceable botanicals — third-party tested, transparently labelled, and built for the long term.',
};

export const MISSION_DATA = {
  kicker: 'OUR MISSION',
  headline: 'Our Mission: Clean,\nProven Formulas in\nEvery Capsule',
  copy: 'With roots in botanical science and a focus on clinical evidence, we develop high-purity supplements that support real, measurable wellbeing. From raw ingredient to finished capsule, we cover sourcing, formulation, independent lab testing, and fully transparent labelling — so every dose you take is one you can verify.',
  watermark: 'From Nature to Formulas . Backed by',
};

// Exact percentage coordinates measured directly from the 844x218 collage band in the reference video
export const BUBBLE_COLLAGE_ITEMS: BubbleItem[] = [
  {
    id: 'jar-capsules',
    src: '/images/bubble-1-jar.png',
    alt: 'Open frosted green jar spilling botanical capsules',
    shape: 'circle',
    style: { left: '-1.5%', top: '0%', width: '19.5%', height: '77%' },
  },
  {
    id: 'green-cells',
    src: '/images/bubble-2-cells.png',
    alt: 'Macro botanical chlorophyll cells',
    shape: 'semicircle-top',
    style: { left: '13.4%', top: '70.5%', width: '12.2%', height: '29.5%' },
  },
  {
    id: 'moss-bark',
    src: '/images/bubble-3-moss.png',
    alt: 'Natural moss growing on forest bark',
    shape: 'circle',
    style: { left: '21.1%', top: '23%', width: '8.3%', height: '32%' },
  },
  {
    id: 'woman-eye-capsule',
    src: '/images/bubble-4-eye.png',
    alt: 'Woman holding golden botanical softgel capsule near eye',
    shape: 'semicircle-top',
    style: { left: '27.5%', top: '42%', width: '18.9%', height: '58%' },
  },
  {
    id: 'leaf-macro',
    src: '/images/bubble-5-leaf.png',
    alt: 'Macro green leaf covered in morning dew drops',
    shape: 'circle',
    style: { left: '43.6%', top: '8.5%', width: '12.3%', height: '48%' },
  },
  {
    id: 'hands-oil',
    src: '/images/bubble-6-hands.png',
    alt: 'Cupped hands holding golden botanical capsules',
    shape: 'circle',
    style: { left: '48.6%', top: '63%', width: '8.3%', height: '32%' },
  },
  {
    id: 'finger-capsule',
    src: '/images/bubble-7-capsule.png',
    alt: 'Hand holding two-tone olive metallic and clear capsule',
    shape: 'semicircle-top',
    style: { left: '58.6%', top: '21%', width: '24.4%', height: '79%' },
  },
  {
    id: 'portrait-man',
    src: '/images/bubble-8-man.png',
    alt: 'Athletic wellness portrait',
    shape: 'circle',
    style: { left: '85.8%', top: '1%', width: '16.5%', height: '66%' },
  },
  {
    id: 'golden-oil-bottom',
    src: '/images/bubble-9-oil.png',
    alt: 'Translucent golden oil capsules in palm',
    shape: 'semicircle-top',
    style: { left: '86.2%', top: '75%', width: '12.1%', height: '25%' },
  },
];

export const WHY_ALVERA_DATA = {
  kicker: 'WHY ALVÉRA',
  headline: 'Smarter\nNutrition for the\nWay You Live',
  features: [
    {
      id: 'clean-ingredients',
      title: 'Clean Ingredients',
      description:
        'We source every botanical from audited growers and verify each batch for purity, potency, and contaminants before it ships.',
      proofNote: '100% single-origin botanical traceability with zero synthetic fillers or magnesium stearate.',
      iconType: 'clean',
    },
    {
      id: 'human-first',
      title: 'Human-First Approach',
      description:
        'Every formula is built around how people actually live — easy to take, easy to trust, and easy to keep up with daily.',
      proofNote: 'Delayed-release vegan beadlet capsules engineered for gentle digestion and steady absorption.',
      iconType: 'human',
    },
    {
      id: 'research-led',
      title: 'Research-Led Formulas',
      description:
        'We work with independent labs and published research to bring precision, potency, and proof to every batch.',
      proofNote: 'ISO-17025 accredited lab certificates published per lot number for heavy metals and active potency.',
      iconType: 'research',
    },
  ] as FeatureItem[],
};

export const OFFERS_DATA = {
  kicker: 'WHAT WE OFFER',
  headline: 'What a Modern Wellness\nCompany Offers',
  footerNote: 'Every formula is evidence-led, independently tested, and openly documented. ',
  footerLinkText: 'View all Offers',
  cards: [
    {
      number: '01',
      title: 'Daily Essentials\nRange',
      theme: 'dark',
      image: ASSETS.offerJarGreen,
      summary:
        'Foundational micronutrient and adaptogenic daily complexes designed for cellular resilience and sustained daily energy.',
      highlights: [
        'Bioavailable chelated minerals & methylated B-vitamins',
        '30-day UV-protective frosted dark olive glass vessel',
        'Zero artificial colors, binders, or proprietary blends',
      ],
    },
    {
      number: '02',
      title: 'Targeted Support\nBlends',
      theme: 'light',
      image: ASSETS.offerJarBlack,
      summary:
        'Goal-specific clinical formulations for cognitive clarity, restorative sleep architecture, and metabolic recovery.',
      highlights: [
        'Clinically validated standardized botanical extracts',
        'Time-release micro-granule delivery matrix',
        'Formulated with independent nutritional biochemists',
      ],
    },
    {
      number: '03',
      title: 'Third-Party Lab\nTesting',
      theme: 'light',
      image: ASSETS.offerJarClear,
      summary:
        'Full lot-level analytical verification covering active ingredient potency, microbial safety, and heavy-metal screening.',
      highlights: [
        'ISO-17025 independent analytical lab sign-off',
        'Public Certificate of Analysis (COA) for every batch',
        'Stability-verified shelf potency through expiration',
      ],
    },
  ] as OfferCardItem[],
};

export const SERVICES_DATA = {
  kicker: 'OUR SERVICES',
  headline: 'From Sourcing to Capsule —\nOur Full Service Range',
  items: [
    {
      number: '(01)',
      title: 'Custom Formulas',
      description:
        'Bespoke clinical formulations engineered for optimal bioavailability, synergistic dosing, and clean-label compliance.',
      deliverables: [
        'Biochemical synergy & clinical dosage architecture',
        'Delayed-release beadlet & softgel prototyping',
        'Full stability and organoleptic validation',
      ],
    },
    {
      number: '(02)',
      title: 'Pure Sourcing',
      description:
        'Direct-from-grower botanical supply chains audited for soil purity, sustainable harvest timing, and verified active compounds.',
      deliverables: [
        'Audited organic & wild-harvested botanical lots',
        'Full farm-to-facility chain-of-custody logs',
        'Raw material identity verification via HPLC',
      ],
    },
    {
      number: '(03)',
      title: 'Lab Testing',
      description:
        'Comprehensive independent ISO-17025 third-party assays verifying active potency, heavy metals, pesticides, and microbial safety.',
      deliverables: [
        'ICP-MS heavy-metal & contaminant screening',
        'Active botanical marker potency quantification',
        'Batch-specific scannable COA documentation',
      ],
    },
    {
      number: '(04)',
      title: 'Quality Control',
      description:
        'cGMP-certified encapsulation, cleanroom bottling, and lot-level batch retention guaranteeing consistent purity at scale.',
      deliverables: [
        'FDA-registered cGMP cleanroom encapsulation',
        'UV-shielded frosted glass packaging protocols',
        '36-month retained sample quality monitoring',
      ],
    },
  ] as ServiceItem[],
};

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: '1',
    quote: '“From the first bottle, my energy and focus felt genuinely different.”',
    author: 'Harry Oldman',
    role: 'COMPANY CLIENT',
    avatar: ASSETS.avatarHarry,
  },
  {
    id: '2',
    quote: '“Clean labels, honest testing — finally a brand I fully trust.”',
    author: 'Elena Rostova',
    role: 'WELLNESS PRACTITIONER',
    avatar: ASSETS.avatarElena,
  },
  {
    id: '3',
    quote: '“Every batch COA is transparent, consistent, and effortless to verify.”',
    author: 'Marcus Lindqvist',
    role: 'CLINICAL NUTRITIONIST',
    avatar: ASSETS.avatarHarry,
  },
];

export const JOURNAL_DATA = {
  kicker: 'OUR JOURNAL',
  headline: 'Explore Our Latest\nHealth Insights',
  posts: [
    {
      id: 'post-1',
      category: 'Wellness',
      date: 'NOVEMBER 22',
      title: 'How to Read a Supplement Label',
      image: ASSETS.journalWoman,
      readTime: '4 min read',
      excerpt:
        'Learn how to spot proprietary blends, verify standardized extract percentages, and decode clinical daily dosages.',
      body: [
        'Supplement labels often conceal sub-therapeutic dosages behind proprietary blends. At Alvéra, every botanical extract is listed individually with its exact milligram weight and standardized active marker.',
        'Look closely at the form of each nutrient — chelated minerals and methylated B-vitamins offer significantly higher cellular uptake than inexpensive oxide or synthetic salts.',
        'Finally, check for an accessible batch or lot number tied to an independent ISO-17025 Certificate of Analysis confirming the bottle matches what is printed on the panel.',
      ],
    },
    {
      id: 'post-2',
      category: 'Science',
      date: 'NOVEMBER 22',
      title: 'The Science Behind Daily Dosing',
      image: ASSETS.journalHands,
      readTime: '5 min read',
      excerpt:
        'Why steady micro-granule absorption and consistent daily timing outperform megadose capsules.',
      body: [
        'Bioavailability is not only about how much an ingredient weighs on a label — it depends on dissolution kinetics, stomach pH stability, and steady-state plasma curves.',
        'By encapsulating botanical extracts into sustained-release beadlets paired with lipid carriers where appropriate, daily dosing maintains gentler digestion and higher cellular utilization.',
        'Clinical literature consistently demonstrates that moderate, bioavailable daily intake over 8–12 weeks produces measurably stronger outcomes than sporadic high-dose regimens.',
      ],
    },
    {
      id: 'post-3',
      category: 'Nutrition',
      date: 'NOVEMBER 22',
      title: 'Why Third-Party Testing Matters',
      image: ASSETS.journalLeaf,
      readTime: '3 min read',
      excerpt:
        'Inside our four-stage independent verification process covering potency, heavy metals, and botanical purity.',
      body: [
        'Raw botanicals absorb trace minerals directly from the soil in which they grow, making rigorous contaminant screening non-negotiable for daily supplementation.',
        'Independent ISO-17025 laboratories evaluate every Alvéra production run using ICP-MS for heavy metals, LC-MS for pesticide residues, and HPLC for active potency confirmation.',
        'Transparent testing turns trust from a marketing promise into verifiable, lot-by-lot scientific evidence.',
      ],
    },
  ] as JournalPostItem[],
};

export const FOOTER_DATA = {
  tagline: 'Formulated with care. Tested with\nrigor. Made to be trusted.',
  email: 'alvera@mail.com',
  phone: '+1 800 123 46 57',
  socials: ['Instagram', 'Twitter', 'Facebook', 'LinkedIn'],
  usefulLinks: [
    { label: 'Company', href: '#mission', highlighted: true },
    { label: 'Services', href: '#services', highlighted: false },
    { label: 'Features', href: '#why-alvera', highlighted: false },
    { label: 'FAQs', href: '#offers', highlighted: false },
    { label: 'Getting Started', href: '#home', highlighted: false },
  ],
  subscribeText:
    'Join our newsletter for research notes, new formulas, and member-only offers.',
  copyright: '© 2026 Alvéra by WebGeniusLab. All Rights Reserved.',
};

export const SEARCHABLE_ENTRIES: SearchableEntry[] = [
  ...OFFERS_DATA.cards.map((c) => ({
    id: `offer-${c.number}`,
    category: 'Offer',
    title: c.title.replace('\n', ' '),
    description: c.summary,
    href: '#offers',
  })),
  ...SERVICES_DATA.items.map((s) => ({
    id: `service-${s.number}`,
    category: 'Service',
    title: s.title,
    description: s.description,
    href: '#services',
  })),
  ...JOURNAL_DATA.posts.map((p) => ({
    id: `journal-${p.id}`,
    category: `Journal · ${p.category}`,
    title: p.title,
    description: p.excerpt,
    href: '#journal',
  })),
];
