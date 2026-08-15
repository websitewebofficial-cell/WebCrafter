import { ProjectCaseStudy } from '../types';

export const portfolioProjects: ProjectCaseStudy[] = [
  {
    id: 'pind-balluchi',
    title: 'Pind Balluchi',
    client: 'Pind Balluchi Heritage Dining',
    location: 'Connaught Place, New Delhi & 18 Outlets Pan-India',
    tagline: 'North Indian Culinary Heritage Reimagined for Modern Multi-City Dining',
    category: 'Restaurants',
    year: '2025',
    duration: '4 Weeks',
    heroImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'A bespoke, immersive digital experience for iconic Indian heritage dining chain Pind Balluchi. Features interactive table reservations across Delhi NCR and northern cities, seasonal tandoor tasting menus, and corporate banquet inquiries.',
    challenge: 'The legacy portal suffered from high mobile bounce rates (68%), slow page loads (5.8s), and fragmented multi-city outlet table booking workflows that lost direct reservations to third-party aggregators.',
    solution: 'Engineered an ultra-fast custom web architecture with instant WhatsApp/SMS booking confirmations, dynamic city-based outlet selectors, and zero aggregator commission friction.',
    metrics: [
      { label: 'Direct Table Bookings', value: '+142%', subtext: 'Month-over-month increase' },
      { label: 'Direct Banquet Inquiries', value: '₹48.5L', subtext: 'Quarterly pipeline generated' },
      { label: 'Mobile Page Speed', value: '0.38s', subtext: '99/100 Google Core Web Vitals' }
    ],
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Razorpay Payments', 'WhatsApp Cloud API'],
    colorPalette: [
      { name: 'Heritage Amber', hex: '#d97706' },
      { name: 'Imperial Charcoal', hex: '#141416' },
      { name: 'Tandoori Ochre', hex: '#f59e0b' },
      { name: 'Silk Ivory', hex: '#faf7f2' }
    ],
    fontPairing: { display: 'Playfair Display', body: 'Plus Jakarta Sans' },
    features: [
      'Multi-city restaurant outlet locator with live seating availability',
      'Interactive visual menu with dietary tags (Jain, Vegan, Gluten-Free)',
      'Private banqueting & catering customized RFP engine',
      'One-tap WhatsApp concierge integration for VIP reservations'
    ],
    badge: 'Heritage Dining'
  },
  {
    id: 'dhunki',
    title: 'Dhunki',
    client: 'Dhunki Gastro Lounge & Bar',
    location: 'Indiranagar, Bengaluru & Koregaon Park, Pune',
    tagline: 'High-Energy Music & Contemporary Tapas Lounge Experience',
    category: 'Restaurants',
    year: '2025',
    duration: '3.5 Weeks',
    heroImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'A mood-shifting digital destination for Dhunki Gastro Lounge. Blends electronic nightlife art direction with an interactive mixology showcase and instant weekend DJ guestlist passes.',
    challenge: 'Dhunki needed to command authority as Bengaluru and Pune’s top weekend nightlife destination while driving high-ticket weekday dinner and corporate lounge tables.',
    solution: 'Designed a kinetic dark-mode portal featuring interactive cocktail tasting profiles, live DJ weekend lineups, and one-tap table deposit reservation via UPI & credit cards.',
    metrics: [
      { label: 'Weekend Guestlist RSVPs', value: '+210%', subtext: 'Direct digital passes' },
      { label: 'Online Table Covers', value: '₹32.4L', subtext: 'Monthly direct reservations' },
      { label: 'Session Engagement', value: '3m 42s', subtext: 'Zero churn experience' }
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Razorpay UPI', 'Dynamic QR Engine'],
    colorPalette: [
      { name: 'Neon Acid', hex: '#ccff00' },
      { name: 'Midnight Obsidian', hex: '#08090d' },
      { name: 'Electric Violet', hex: '#9333ea' },
      { name: 'Pure White', hex: '#ffffff' }
    ],
    fontPairing: { display: 'Cabinet Grotesk', body: 'Plus Jakarta Sans' },
    features: [
      'Dynamic day-to-night ambient lighting transitions',
      'Weekly live artist & DJ schedule with instant QR entry pass generation',
      'Bespoke craft mixology tasting catalog & pairing guide',
      'VIP lounge cabana booking with pre-fixed minimum covers'
    ],
    badge: 'Luxury Gastro Lounge'
  },
  {
    id: 'hassan-iyengar-bakery',
    title: 'Hassan Iyengar Bakery',
    client: 'Hassan Iyengar Artisanal Bakes',
    location: 'Bengaluru & Mysuru Heritage Outlets',
    tagline: 'Legacy South Indian Bakery Heritage Meets Modern Click-and-Collect',
    category: 'Bakery',
    year: '2024',
    duration: '3 Weeks',
    heroImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'Modernizing a 40-year-old Bengaluru bakery institution. Features fresh-out-of-the-oven live batch schedules, pre-ordered butter cookies, potato buns, and same-day city delivery checkout.',
    challenge: 'Long store queues and high sell-outs on iconic items caused lost revenue and customer frustration during peak evening hours.',
    solution: 'Created a warm, nostalgia-rich digital storefront featuring real-time "Oven Timer" batch releases and instant express UPI checkout.',
    metrics: [
      { label: 'Morning Pre-orders', value: '+320%', subtext: 'Same-day click & collect' },
      { label: 'Monthly Direct Sales', value: '₹18.6L', subtext: 'Via zero-commission store' },
      { label: 'Repeat Customer Rate', value: '78%', subtext: 'Saved favorite one-tap checkout' }
    ],
    techStack: ['React', 'Tailwind CSS', 'Razorpay UPI Integration', 'Dunzo / Porter API'],
    colorPalette: [
      { name: 'Warm Cardamom', hex: '#b45309' },
      { name: 'Artisan Crust', hex: '#78350f' },
      { name: 'Buttermilk Cream', hex: '#fffbeb' },
      { name: 'Oven Charcoal', hex: '#1c1917' }
    ],
    fontPairing: { display: 'Playfair Display', body: 'Plus Jakarta Sans' },
    features: [
      'Real-time fresh batch oven timing notifications',
      'Custom celebratory cake & bulk festival gift box pre-orders',
      'Hyperlocal same-day Bengaluru delivery integration',
      'Instant UPI QR pay with WhatsApp order confirmation'
    ],
    badge: 'Artisanal Bakery'
  },
  {
    id: 'romeo-lane',
    title: 'Romeo Lane',
    client: 'Romeo Lane Luxury Dining & Speakeasy',
    location: 'Civil Lines, Delhi & Vagator, Goa',
    tagline: 'High-Society Experiential Dining & Handcrafted Cocktail Sanctuary',
    category: 'Restaurants',
    year: '2024',
    duration: '4 Weeks',
    heroImage: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'An opulent, cinematic digital platform for Romeo Lane. Reflects the bohemian-luxe architecture of the Goa and Delhi properties with private gazebo reservations and bespoke culinary previews.',
    challenge: 'High-net-worth patrons required a VIP reservation experience that matched the physical grandeur and exclusivity of the venue.',
    solution: 'Designed an editorial-grade web portal with panoramic video backdrops, private table concierge, and tailored corporate gala booking.',
    metrics: [
      { label: 'Private Gazebo Covers', value: '100%', subtext: 'Booked 3 weeks in advance' },
      { label: 'Average Spend Per Cover', value: '₹4,800', subtext: 'Highest in local segment' },
      { label: 'Luxury Brand Inquiries', value: '₹65L+', subtext: 'Quarterly event hosting revenue' }
    ],
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Vimeo Player API', 'Concierge CRM'],
    colorPalette: [
      { name: 'Imperial Gold', hex: '#eab308' },
      { name: 'Emerald Velvet', hex: '#064e3b' },
      { name: 'Noir Night', hex: '#050505' },
      { name: 'Warm Alabaster', hex: '#f8fafc' }
    ],
    fontPairing: { display: 'Cinzel / Playfair', body: 'Plus Jakarta Sans' },
    features: [
      'Cinematic full-screen architectural video walkthrough',
      'Private gazebo & sunset terrace table selection interface',
      'Exclusive sommelier wine & single-malt vault catalog',
      'Dedicated wedding after-party & corporate gala booking flow'
    ],
    badge: 'Luxury Speakeasy'
  },
  {
    id: 'nds-cafe',
    title: 'NDS Cafe & Roastery',
    client: 'NDS Specialty Coffee Roasters',
    location: 'Koramangala, Bengaluru & Jubilee Hills, Hyderabad',
    tagline: 'Farm-to-Cup Specialty Coffee & Minimalist Artisanal Workspace',
    category: 'Cafes',
    year: '2025',
    duration: '3 Weeks',
    heroImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'A Scandinavian-inspired minimalist digital platform for NDS Specialty Roasters. Features Chikmagalur estate single-origin coffee subscription builder and barista workshop ticketing.',
    challenge: 'NDS wanted to expand beyond local cafe footfall to a nationwide recurring direct-to-consumer (D2C) coffee bean subscription model.',
    solution: 'Crafted a clean, high-precision e-commerce flow with flavor wheel grind selectors, recurring monthly bean deliveries, and local cafe desk reservations.',
    metrics: [
      { label: 'Recurring Subscriptions', value: '1,450+', subtext: 'Pan-India monthly subscribers' },
      { label: 'D2C Coffee Bean GMV', value: '₹22.8L', subtext: 'Monthly online sales' },
      { label: 'Checkout Conversion', value: '6.4%', subtext: '3.2x industry average' }
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'Razorpay Recurring UPI', 'Shiprocket API'],
    colorPalette: [
      { name: 'Espresso Roast', hex: '#3e2723' },
      { name: 'Raw Sand', hex: '#d7ccc8' },
      { name: 'Clean White', hex: '#ffffff' },
      { name: 'Nordic Slate', hex: '#263238' }
    ],
    fontPairing: { display: 'Space Grotesk', body: 'Plus Jakarta Sans' },
    features: [
      'Interactive roast & grind preference coffee subscription configurator',
      'Tasting notes flavor profile matrix with estate origin traceability',
      'Weekend manual brewing masterclass booking with instant calendar sync',
      'Express click-and-collect barista pickup for busy professionals'
    ],
    badge: 'Specialty Coffee Roasters'
  },
  {
    id: 'drive-moto',
    title: 'DriveMoto',
    client: 'DriveMoto Performance & EV Accessories',
    location: 'Mumbai & Pune Metro Hub',
    tagline: 'High-Performance Automotive Engineering & Direct-to-Consumer Platform',
    category: 'E-commerce',
    year: '2025',
    duration: '5 Weeks',
    heroImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=900&auto=format&fit=crop'
    ],
    description: 'An aggressive, high-octane e-commerce powerhouse for premium automobile upgrades and EV charging solutions. Complete with 3D model configurator and pan-India express fulfillment.',
    challenge: 'Complex vehicle fitment compatibility caused high order returns and cart abandonment on standard marketplace platforms.',
    solution: 'Engineered an instant "Vehicle Fitment Guarantee" selector that filters parts exclusively engineered for the buyer’s exact car model, year, and trim.',
    metrics: [
      { label: 'Monthly GMV', value: '₹1.85 Cr', subtext: 'Direct store revenue' },
      { label: 'Fitment Return Rate', value: '< 0.8%', subtext: 'Reduced from 14.5%' },
      { label: 'Average Order Value', value: '₹14,200', subtext: 'High-margin bundling' }
    ],
    techStack: ['React', 'Tailwind CSS', 'Razorpay & Cashfree', 'Delhivery Express API', 'Algolia Search'],
    colorPalette: [
      { name: 'Acid Lime', hex: '#ccff00' },
      { name: 'Carbon Fiber', hex: '#0a0a0c' },
      { name: 'Titanium Silver', hex: '#e2e8f0' },
      { name: 'Track Red', hex: '#ef4444' }
    ],
    fontPairing: { display: 'Syne / Cabinet Grotesk', body: 'Plus Jakarta Sans' },
    features: [
      'Intelligent vehicle make/model/year compatibility filter engine',
      'Instant UPI 1-click checkout with automated GST invoice generation',
      'Live pan-India PIN code delivery estimator with COD & EMI options',
      'B2B mechanic & workshop wholesale bulk procurement portal'
    ],
    badge: 'D2C E-commerce'
  }
];

export const allFilterCategories = ['All', 'Restaurants', 'Cafes', 'Bakery', 'E-commerce'];
