export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  subItems?: NavSubItem[];
}

export interface BubbleItem {
  id: string;
  src: string;
  alt: string;
  shape: 'circle' | 'semicircle-top';
  style: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  proofNote: string;
  iconType: 'clean' | 'human' | 'research';
}

export interface OfferCardItem {
  number: string;
  title: string;
  theme: 'dark' | 'light';
  image: string;
  summary: string;
  highlights: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface JournalPostItem {
  id: string;
  category: 'Wellness' | 'Science' | 'Nutrition';
  date: string;
  title: string;
  image: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export interface SearchableEntry {
  id: string;
  category: string;
  title: string;
  description: string;
  href: string;
}
