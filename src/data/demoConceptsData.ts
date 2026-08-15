import { DemoConcept } from '../types';

export const demoConcepts: DemoConcept[] = [
  {
    id: 'concept-restaurant',
    category: 'Restaurant',
    brandName: 'Angaar & Oudh',
    location: 'Connaught Place, New Delhi & Indiranagar, Bengaluru',
    tagline: 'Modern Awadhi Charcoal Grill & Botanical Bar',
    heroHeadline: 'Royal Awadhi Tandoor. Contemporary Nights.',
    heroSubheadline: 'An opulent dining sanctuary pairing slow-dum cooking with artisanal botanical Indian mixology.',
    primaryColor: '#e11d48',
    secondaryColor: '#18181b',
    accentColor: '#fbbf24',
    badge: 'Fine Dining Flagship',
    previewImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop',
    menuOrProducts: [
      {
        name: 'Galouti Kebab on Sheermal',
        description: 'Melt-in-mouth smoked lamb patties infused with 24 secret spices on saffron sheermal',
        price: '₹850',
        tag: 'Chef Signature',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Smoked Cardamom Old Fashioned',
        description: 'Small-batch single malt, toasted Kerala cardamom bitters, orange peel mist',
        price: '₹750',
        tag: 'Mixology',
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Dum Pukht Gosht Biryani',
        description: 'Aged long-grain basmati, tender shank, saffron, sealed in earthen pot dough',
        price: '₹950',
        tag: 'Dum Heritage',
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=400&auto=format&fit=crop'
      }
    ],
    interactiveFeatureTitle: 'Instant 1-Tap Table & Gazebo Reservation',
    interactiveFeatureDesc: 'Guests select date, party size, and zone (Courtyard / Private Cabana) with instant WhatsApp confirmation.'
  },
  {
    id: 'concept-cafe',
    category: 'Cafe',
    brandName: 'Malabar & Co. Roastery',
    location: 'Indiranagar, Bengaluru & Banjara Hills, Hyderabad',
    tagline: 'Single Origin Chikmagalur Roasts & Artisanal Bakes',
    heroHeadline: 'Direct Farm-to-Cup Specialty Coffee.',
    heroSubheadline: 'Micro-lot shade grown Arabica roasted in small batches for unmistakable sweetness and clarity.',
    primaryColor: '#059669',
    secondaryColor: '#1c1917',
    accentColor: '#34d399',
    badge: 'Specialty Roastery Concept',
    previewImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=900&auto=format&fit=crop',
    menuOrProducts: [
      {
        name: 'Chikmagalur Honey Process Pour-Over',
        description: 'Floral jasmine, raw cane sugar, red apple notes from Baba Budangiri hills',
        price: '₹280',
        tag: 'Single Origin',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Coorg Robusta Cold Brew Tonic',
        description: '18-hour cold steeped dark roast over botanical citrus tonic water',
        price: '₹320',
        tag: 'Signature Chill',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Cardamom Pistachio Cruffin',
        description: 'Laminated flaky brioche pastry filled with silky roasted pistachio custard',
        price: '₹240',
        tag: 'Fresh Daily',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400&auto=format&fit=crop'
      }
    ],
    interactiveFeatureTitle: 'Coffee Bean Quiz & Pan-India Subscription',
    interactiveFeatureDesc: 'Finds your exact bean profile in 3 questions and ships freshly roasted bags pan-India every 14 days.'
  },
  {
    id: 'concept-bakery',
    category: 'Bakery',
    brandName: 'The Crust & Crumb Studio',
    location: 'Bandra West, Mumbai & Koregaon Park, Pune',
    tagline: 'Artisanal Sourdough, Viennoiserie & Celebration Gateaux',
    heroHeadline: 'Fresh Out of the Stone Oven at 6:30 AM.',
    heroSubheadline: 'Natural 72-hour sourdough, European cultured butter croissants, and bespoke wedding patisserie.',
    primaryColor: '#ea580c',
    secondaryColor: '#292524',
    accentColor: '#fde047',
    badge: 'Artisan Patisserie',
    previewImage: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=900&auto=format&fit=crop',
    menuOrProducts: [
      {
        name: '72-Hour Wild Wheat Country Sourdough',
        description: 'Stone-milled organic flour with deep blistered caramelized crust and open crumb',
        price: '₹340',
        tag: 'Daily Batch',
        image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Valrhona Dark Chocolate Babka',
        description: 'Twisted brioche loaf swirled with 70% French dark ganache and sea salt flakes',
        price: '₹480',
        tag: 'Bestseller',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Alphonso Mango & Vanilla Tart',
        description: 'Sweet shortcrust tart filled with vanilla diplomat cream and fresh Ratnagiri mango rose',
        price: '₹380',
        tag: 'Seasonal',
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=400&auto=format&fit=crop'
      }
    ],
    interactiveFeatureTitle: 'Real-Time Batch Tracker & Express Click-and-Collect',
    interactiveFeatureDesc: 'Shows live oven batch status and reserves items before evening sell-outs with instant UPI pickup.'
  },
  {
    id: 'concept-ecommerce',
    category: 'E-commerce',
    brandName: 'Veloce Dynamics',
    location: 'Mumbai & Pan-India Fulfillment',
    tagline: 'High-Performance Automotive Engineering & EV Upgrades',
    heroHeadline: 'Engineered for Pure Driving Performance.',
    heroSubheadline: 'Precision forged carbon parts, aerodynamic body kits, and smart high-speed EV chargers.',
    primaryColor: '#ccff00',
    secondaryColor: '#0a0a0f',
    accentColor: '#38bdf8',
    badge: 'D2C Storefront Concept',
    previewImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=900&auto=format&fit=crop',
    menuOrProducts: [
      {
        name: 'Forged Dry Carbon Fiber Spoiler',
        description: 'Wind-tunnel tested downforce wing with 100% precision CAD fitment guarantee',
        price: '₹38,500',
        tag: 'Aerodynamics',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Smart 22kW Dual-Port EV Fast Charger',
        description: 'IP65 waterproof wallbox with RFID security and smartphone power telemetry app',
        price: '₹54,000',
        tag: 'EV Solutions',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Track-Spec Stainless Cat-Back Exhaust',
        description: 'TIG-welded T304 stainless steel with valvetronic dual-tone acoustics',
        price: '₹68,000',
        tag: 'Exhaust',
        image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=400&auto=format&fit=crop'
      }
    ],
    interactiveFeatureTitle: '100% Vehicle Make & Model Fitment Guarantee',
    interactiveFeatureDesc: 'Customers select their exact vehicle year & trim to ensure zero returns and instant 1-click UPI checkout.'
  },
  {
    id: 'concept-business',
    category: 'Business',
    brandName: 'Vertex Capital Advisors',
    location: 'BKC, Mumbai & Golf Course Road, Gurugram',
    tagline: 'Cross-Border M&A Advisory & Growth Private Equity',
    heroHeadline: 'Strategic Counsel for High-Impact Enterprises.',
    heroSubheadline: 'Advising industry leaders and founder-led unicorns across emerging market acquisitions.',
    primaryColor: '#3b82f6',
    secondaryColor: '#0f172a',
    accentColor: '#60a5fa',
    badge: 'Enterprise Advisory Flagship',
    previewImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=900&auto=format&fit=crop',
    menuOrProducts: [
      {
        name: 'Cross-Border M&A Advisory',
        description: 'End-to-end deal origination, valuation modeling, and regulatory competition clearances',
        price: 'Retainer Scope',
        tag: 'Deal Advisory',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Growth Capital Syndication',
        description: 'Structured equity and venture debt syndication for Series B+ technology market leaders',
        price: 'Deal Mandate',
        tag: 'Private Equity',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop'
      },
      {
        name: 'Special Situations & Restructuring',
        description: 'Operational turnaround counsel and debt restructuring frameworks under IBC code',
        price: 'Advisory Retainer',
        tag: 'Turnaround',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400&auto=format&fit=crop'
      }
    ],
    interactiveFeatureTitle: 'Interactive Transaction Tracker & Institutional Portal',
    interactiveFeatureDesc: 'Live database of closed deal metrics, sector reports, and private board room client briefs.'
  }
];
