export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface BubbleItem {
  id: string;
  src: string;
  alt: string;
  shape: 'circle' | 'semicircle-top' | 'semicircle-bottom' | 'pill';
  className: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconType: 'clean' | 'human' | 'research';
}

export interface OfferCardItem {
  number: string;
  title: string;
  theme: 'dark' | 'light';
  image: string;
  jarTone: 'green' | 'black' | 'clear';
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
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
}
