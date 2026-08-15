import { PricingPackage } from '../types';

export const pricingPackages: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Basic Website',
    subtitle: 'Essential Single-Page Digital Presence',
    priceRange: '₹4,000 – ₹5,000',
    priceNum: '₹4K–5K',
    badge: 'Starter Kickoff',
    isPopular: false,
    isFlagship: false,
    deliveryTime: '3–5 Business Days',
    idealFor: 'Solo entrepreneurs, local shops, home bakers, pop-up events & quick landing pages.',
    features: [
      'Clean High-Converting Single Page Layout',
      '100% Mobile & Tablet Responsive',
      'Direct WhatsApp 1-Click Chat Button',
      'Click-to-Call & Google Maps Embed',
      'Basic Contact Inquiry Form',
      'Social Media Profiles Integration',
      'Standard SSL Security & Fast Hosting Setup',
      '1 Month Free Technical Support'
    ],
    notIncluded: [
      'Multi-Page Navigation Structure',
      'Online Payment Gateway (Razorpay/UPI)',
      'Custom Motion Design & Animations',
      'E-commerce & Dynamic Cart System'
    ],
    techStack: ['React / Vite', 'Tailwind CSS', 'Mobile First', 'Fast CDN'],
    ctaText: 'Commission Basic (₹4–5K)'
  },
  {
    id: 'advance',
    name: 'Advance Website',
    subtitle: 'Dynamic Multi-Page Business Platform',
    priceRange: '₹8,000 – ₹10,000',
    priceNum: '₹8K–10K',
    badge: 'Most Popular',
    isPopular: true,
    isFlagship: false,
    deliveryTime: '7–10 Business Days',
    idealFor: 'Boutique cafes, artisanal bakeries, dining establishments, consultancies & growing startups.',
    features: [
      'Multi-Page Architecture (Up to 5–7 Custom Pages)',
      'Interactive Visual Menu / Product Catalog with Filters',
      'Table Reservation / Appointment Inquiry Engine',
      'Automated WhatsApp Inquiry Routing',
      'Sub-0.5s High Speed Mobile Optimization',
      'Full On-Page Local SEO & Google Search Console Setup',
      'Customer Testimonials & Gallery Carousel',
      'Custom Brand Typography & Color Palette',
      '3 Months Free Maintenance & Backups'
    ],
    notIncluded: [
      'Full Headless E-commerce & Cart Checkout',
      'Custom 3D WebGL / Bespoke Physics Engine',
      'Automated Multi-Outlet POS Sync'
    ],
    techStack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'Google Local SEO'],
    ctaText: 'Choose Advance (₹8–10K)'
  },
  {
    id: 'high-level',
    name: 'High Level Website',
    subtitle: 'Full D2C E-Commerce & Custom Portal',
    priceRange: '₹15,000 – ₹20,000',
    priceNum: '₹15K–20K',
    badge: 'High Performance',
    isPopular: false,
    isFlagship: false,
    deliveryTime: '2–3 Weeks',
    idealFor: 'Multi-outlet dining flagships, high-velocity D2C brands, luxury salons & established firms.',
    features: [
      'Full Custom Web Platform / Dynamic E-Commerce Store',
      'Native UPI, Razorpay, Cashfree & Card Payment Gateway',
      'Direct Table Booking / Takeaway Order Engine (Zero 30% cut)',
      'Dynamic Admin Dashboard / Content Management System (CMS)',
      'Automated GST Invoicing & Tax Calculations (₹)',
      'PIN Code Serviceability & Shipping Calculator',
      'Fluid Page Transitions & Micro-Interactions',
      'Advanced Pan-India Technical & Schema SEO',
      '6 Months VIP Priority Maintenance & Optimization'
    ],
    notIncluded: [
      'Custom 3D WebGL Virtual Showrooms',
      'Enterprise Multi-State POS / ERP Integration'
    ],
    techStack: ['React', 'TypeScript', 'Razorpay/UPI', 'Dynamic CMS', 'Edge CDN', 'GST Engine'],
    ctaText: 'Commission High Level (₹15–20K)'
  },
  {
    id: 'unbelievable',
    name: 'Unbelievable Flagship',
    subtitle: 'Bespoke Enterprise Landmark & 3D Interactive',
    priceRange: '₹30,000 – ₹35,000',
    priceNum: '₹30K–35K',
    badge: 'Ultra Luxury & Enterprise',
    isPopular: false,
    isFlagship: true,
    deliveryTime: '3–4 Weeks Sprint',
    idealFor: 'Premium national restaurant chains, marquee D2C pioneers, corporate headquarters & luxury brands.',
    features: [
      'Bespoke Swiss-Editorial Luxury Art Direction & 3D Visuals',
      'Sub-0.38s Ultra-Low Latency Pan-India Edge Architecture',
      'Custom WebGL / 3D Canvas / Framer Motion Physics Engine',
      'Multi-City Outlet Live Seat Availability & VIP Concierge',
      'Headless D2C Commerce / High-AOV Conversion Funnels',
      'Direct WhatsApp Cloud API Automated Bots & Dispatch Tracking',
      'Multi-Outlet POS / CRM Live Database Sync & Analytics',
      'Custom Interactive Budget & ROI Estimator Tools',
      '1 Full Year 24/7 Dedicated Studio Retainer & Cloud Backups',
      '100% Intellectual Property & Source Code Transfer'
    ],
    techStack: ['React + TypeScript', 'WebGL / 3D Canvas', 'Framer Motion', 'Cloudflare Edge', 'WhatsApp Cloud API', 'POS Live API'],
    ctaText: 'Commission Unbelievable (₹30–35K)'
  }
];

export const pricingComparisonFeatures = [
  { name: 'Target Investment Bracket (₹)', basic: '₹4,000 – ₹5,000', advance: '₹8,000 – ₹10,000', highLevel: '₹15,000 – ₹20,000', unbelievable: '₹30,000 – ₹35,000' },
  { name: 'Estimated Turnaround', basic: '3–5 Days', advance: '7–10 Days', highLevel: '2–3 Weeks', unbelievable: '3–4 Weeks' },
  { name: 'Pages / Structural Depth', basic: '1 High-Impact Page', advance: '5–7 Custom Pages', highLevel: 'Unlimited Dynamic Pages', unbelievable: 'Bespoke Multi-Hub Platform' },
  { name: 'Design Quality & Branding', basic: 'Clean Responsive Layout', advance: 'Custom Brand Identity & Palette', highLevel: 'Premium Visual Art Direction', unbelievable: 'Ultra-Luxury Swiss 3D Motion' },
  { name: 'Indian Payment Stack (UPI / Razorpay)', basic: '✕', advance: 'WhatsApp Pay Links', highLevel: 'Full 1-Click Gateway Checkout', unbelievable: 'Multi-Gateway + Smart Routing' },
  { name: 'Online Ordering / Table Booking', basic: 'Direct WhatsApp Button', advance: 'Interactive Menu + Inquiries', highLevel: 'Direct Ordering (Zero Cut)', unbelievable: 'Multi-Outlet Realtime POS Sync' },
  { name: 'Automated GST Invoicing', basic: '✕', advance: 'Manual Template', highLevel: 'Automated GST B2B System', unbelievable: 'Enterprise Multi-GST Portal' },
  { name: 'Performance & Edge CDN', basic: 'Standard Fast CDN', advance: 'Sub-0.5s Edge Speed', highLevel: 'Sub-0.4s Pan-India Edge Nodes', unbelievable: 'Sub-0.38s Instant Edge Cache' },
  { name: 'Maintenance & VIP Support', basic: '1 Month', advance: '3 Months', highLevel: '6 Months Priority', unbelievable: '1 Full Year 24/7 Concierge' },
  { name: 'Full Source Code & IP Ownership', basic: '✓', advance: '✓', highLevel: '✓', unbelievable: '✓ (Complete Transfer)' }
];
