import {
  NavItem,
  BubbleItem,
  FeatureItem,
  OfferCardItem,
  ServiceItem,
  TestimonialItem,
  JournalPostItem,
} from '../types';

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#home', hasDropdown: true },
  { label: 'Pages', href: '#mission', hasDropdown: true },
  { label: 'Portfolio', href: '#offers', hasDropdown: true },
  { label: 'Blog', href: '#journal', hasDropdown: true },
  { label: 'Shop', href: '#services', hasDropdown: true },
  { label: 'Contacts', href: '#footer', hasDropdown: false },
];

export const HERO_DATA = {
  kicker: 'TAILORED WELLNESS',
  headline: 'Wellness,\nEngineered with\nPrecision',
  videoLabel: 'Watch Our Story',
  description:
    'Clinically rooted formulas, cleanly sourced botanicals, verified third-party tested — built for transparency, efficacy, and trust for the long term.',
};

export const MISSION_DATA = {
  kicker: 'OUR MISSION',
  headline: 'Our Mission: Clean, Proven Formulas in Every Capsule',
  copy: 'With roots in botanical science and a focus on clinical evidence, we develop high-purity supplements that support real, measurable wellbeing. From raw ingredient to finished capsule, we cover sourcing, formulation, independent lab testing, and fully transparent labeling — so every dose you take is one you can verify.',
  watermark: 'From Nature to Formulas . Backed by',
};

export const BUBBLE_COLLAGE_ITEMS: BubbleItem[] = [
  {
    id: 'jar-capsules',
    src: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    alt: 'Open jar with green capsules',
    shape: 'circle',
    className: 'w-28 h-28 md:w-44 md:h-44',
  },
  {
    id: 'green-arch',
    src: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80',
    alt: 'Botanical moss texture',
    shape: 'semicircle-top',
    className: 'w-28 h-16 md:w-44 md:h-24 rounded-t-full',
  },
  {
    id: 'dropper-hand',
    src: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
    alt: 'Hands holding dropper bottle and capsule',
    shape: 'circle',
    className: 'w-28 h-28 md:w-44 md:h-44',
  },
  {
    id: 'leaf-macro',
    src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    alt: 'Macro botanical leaf',
    shape: 'circle',
    className: 'w-28 h-28 md:w-40 md:h-40 -mt-10',
  },
  {
    id: 'finger-capsule',
    src: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=600&q=80',
    alt: 'Fingers holding a green capsule',
    shape: 'circle',
    className: 'w-32 h-32 md:w-48 md:h-48',
  },
  {
    id: 'portrait-man',
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    alt: 'Athletic wellness portrait',
    shape: 'circle',
    className: 'w-32 h-32 md:w-48 md:h-48',
  },
  {
    id: 'petri-dish',
    src: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80',
    alt: 'Botanical lab sample',
    shape: 'semicircle-bottom',
    className: 'w-24 h-16 md:w-36 md:h-20 rounded-b-full',
  },
  {
    id: 'golden-oil',
    src: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=600&q=80',
    alt: 'Golden oil capsules',
    shape: 'semicircle-top',
    className: 'w-28 h-16 md:w-44 md:h-24 rounded-t-full',
  },
  {
    id: 'herbal-blend',
    src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    alt: 'Natural green extract',
    shape: 'circle',
    className: 'w-24 h-24 md:w-36 md:h-36',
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
        'We source pure botanicals from audited growers and verify each batch for purity, potency, and contaminants before it ships.',
      iconType: 'clean',
    },
    {
      id: 'human-first',
      title: 'Human-First Approach',
      description:
        'Every formula is built around how people actually live — easy to take, easy to trust, and easy to keep up with daily.',
      iconType: 'human',
    },
    {
      id: 'research-led',
      title: 'Research-Led Formulas',
      description:
        'We work with independent labs and published research to bring precision, potency, and proof to every batch.',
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
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
      jarTone: 'green',
    },
    {
      number: '02',
      title: 'Targeted Support\nBlends',
      theme: 'light',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      jarTone: 'black',
    },
    {
      number: '03',
      title: 'Third-Party Lab\nTesting',
      theme: 'light',
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80',
      jarTone: 'clear',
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
      description: 'Bespoke clinical formulations tailored to targeted bioavailability and synergy.',
    },
    {
      number: '(02)',
      title: 'Pure Sourcing',
      description: 'Traceable botanical extracts harvested from certified sustainable growers.',
    },
    {
      number: '(03)',
      title: 'Lab Testing',
      description: 'Comprehensive third-party verification for heavy metals, microbes, and active potency.',
    },
    {
      number: '(04)',
      title: 'Quality Control',
      description: 'cGMP-certified encapsulation with full batch transparency and QR verification.',
    },
  ] as ServiceItem[],
};

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: '1',
    quote: '“From the first bottle, my energy and focus felt genuinely different.”',
    author: 'Harry Oldman',
    role: 'COMPANY CLIENT',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '2',
    quote: '“Clean labels, honest testing — finally a brand I fully trust.”',
    author: 'Elena Rostova',
    role: 'WELLNESS PRACTITIONER',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
];

export const JOURNAL_DATA = {
  kicker: 'OUR JOURNAL',
  headline: 'Explore Our Latest\nHealth Insights',
  posts: [
    {
      id: 'post-1',
      category: 'Wellness',
      date: 'NOVEMBER 23',
      title: 'How to Read a Supplement Label',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'post-2',
      category: 'Science',
      date: 'NOVEMBER 23',
      title: 'The Science Behind Daily Dosing',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'post-3',
      category: 'Nutrition',
      date: 'NOVEMBER 23',
      title: 'Why Third-Party Testing Matters',
      image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    },
  ] as JournalPostItem[],
};

export const FOOTER_DATA = {
  tagline: 'Formulated with care. Tested with rigor. Made to be trusted.',
  email: 'alvera@mail.com',
  phone: '+ 1 800 123 46 57',
  socials: ['Instagram', 'Twitter', 'Facebook', 'LinkedIn'],
  usefulLinks: ['Company', 'Services', 'Features', 'FAQs', 'Getting Started'],
  subscribeText:
    'Join our newsletter for research notes, new formulas, and members-only offers.',
  copyright: '© 2026 Alvéra by WebGeniusLab. All Rights Reserved.',
};
