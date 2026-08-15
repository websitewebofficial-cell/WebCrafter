export type ProjectCategory = 'Restaurants' | 'Cafes' | 'Bakery' | 'E-commerce' | 'Business';

export interface ProjectMetric {
  label: string;
  value: string;
  subtext?: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  client: string;
  location: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  duration: string;
  heroImage: string;
  galleryImages: string[];
  description: string;
  challenge: string;
  solution: string;
  metrics: ProjectMetric[];
  techStack: string[];
  colorPalette: { name: string; hex: string }[];
  fontPairing: { display: string; body: string };
  features: string[];
  liveUrl?: string;
  aspectRatio?: string;
  badge?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  idealFor: string;
  estimatedTimeline: string;
  scopeTier: string;
  iconName: string;
  keyFeatures: string[];
}

export interface DemoConcept {
  id: string;
  category: 'Restaurant' | 'Cafe' | 'Bakery' | 'E-commerce' | 'Business';
  brandName: string;
  location: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  badge: string;
  previewImage: string;
  menuOrProducts: {
    name: string;
    description: string;
    price: string;
    tag?: string;
    image: string;
  }[];
  interactiveFeatureTitle: string;
  interactiveFeatureDesc: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  industry: string;
  avatar: string;
  content: string;
  rating: number;
  highlight: string;
  projectRef: string;
  isAiDemo: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  icon: string;
  details: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  subtitle: string;
  priceRange: string;
  priceNum: string;
  badge?: string;
  isPopular?: boolean;
  isFlagship?: boolean;
  deliveryTime: string;
  idealFor: string;
  features: string[];
  notIncluded?: string[];
  techStack: string[];
  ctaText: string;
}

export interface ProjectInquiryData {
  clientName: string;
  businessName: string;
  city: string;
  email: string;
  phone?: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  description: string;
}

