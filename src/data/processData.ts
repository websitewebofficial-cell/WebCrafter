import { ProcessStep } from '../types';

export const agencyProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    duration: 'Days 1 – 4',
    summary: 'Deconstruct your business goals, target audience psychology, and competitive landscape.',
    details: 'We dive deep into your brand positioning, sales bottlenecks, and exact conversion goals. We audit competitor websites, map customer journeys, and define your information architecture before drawing a single pixel.',
    deliverables: [
      'Comprehensive Brand & UX Strategy Brief',
      'Conversion Architecture & Sitemap Wireframes',
      'Technical Scope & Integration Roadmap',
      'Visual Moodboard & Creative Direction'
    ],
    icon: 'Compass'
  },
  {
    step: '02',
    title: 'Design',
    duration: 'Days 5 – 12',
    summary: 'Craft high-fidelity, tailor-made Figma prototypes with custom typography and motion systems.',
    details: 'No generic cookie-cutter templates. Every layout, typography hierarchy, button interaction, and image composition is custom-crafted to elevate your brand perception and guide visitors toward high-value actions.',
    deliverables: [
      'Interactive Desktop & Mobile Prototypes in Figma',
      'Custom Design System (Colors, Typography, UI Components)',
      'Custom Iconography & Micro-interaction States',
      'Copywriting Refinements for Conversion Impact'
    ],
    icon: 'Palette'
  },
  {
    step: '03',
    title: 'Build',
    duration: 'Days 13 – 22',
    summary: 'Engineered with clean React/Next.js code, fluid animations, and sub-second load performance.',
    details: 'We develop your website using clean semantic code, strict accessibility standards, dynamic CMS integration, and rigorous cross-device testing across iOS, Android, macOS, and Windows browsers.',
    deliverables: [
      'Clean, Modular Production Codebase',
      '95+ Google Lighthouse Performance Score',
      'Full CMS & Third-Party API Integration (Stripe, Calendly, OpenTable)',
      'Comprehensive SEO Schema & Meta Architecture'
    ],
    icon: 'Code2'
  },
  {
    step: '04',
    title: 'Launch',
    duration: 'Days 23 – 28',
    summary: 'Zero-downtime deployment, analytics tracking, client CMS training, and ongoing support.',
    details: 'We perform end-to-end QA, configure custom domain routing, install analytics pixels (Google Analytics 4, Meta Pixel), hand over CMS management guides, and monitor live performance.',
    deliverables: [
      'Domain DNS Configuration & SSL Encryption',
      'Full Tracking & Conversion Event Verification',
      'Loom Video Training for Your Team to Edit Content',
      '30 Days Post-Launch Optimization & Support'
    ],
    icon: 'Rocket'
  }
];
