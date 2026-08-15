import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Smartphone, 
  Zap, 
  Target, 
  Check, 
  X, 
  ArrowUpRight, 
  Layers,
  Sparkles,
  Gauge,
  Flame,
  Award,
  CircleDollarSign
} from 'lucide-react';

interface WhyWebCrafterProps {
  onOpenInquiry: () => void;
}

export const WhyWebCrafter: React.FC<WhyWebCrafterProps> = ({ onOpenInquiry }) => {
  const [activeTab, setActiveTab] = useState<'speed' | 'design' | 'conversion'>('speed');

  const pillars = [
    {
      title: '100% Bespoke Code',
      icon: <Layers className="w-6 h-6 text-[#ccff00]" />,
      summary: 'Every line of code is tailored to your brand’s prestige. Zero off-the-shelf templates, zero AI-slop layout generation, and zero bloated plugins.',
      benefits: ['Custom art direction & typography hierarchy', 'Clean TypeScript & modern React stack', 'Exclusive intellectual property ownership']
    },
    {
      title: 'Indian Market Native',
      icon: <Smartphone className="w-6 h-6 text-[#ccff00]" />,
      summary: 'Engineered specifically for how Indian consumers buy: instant UPI 1-click payments, WhatsApp Cloud direct concierge, and Delhivery/Shiprocket tracking.',
      benefits: ['Instant UPI QR & Intent checkout flows', 'Direct WhatsApp ordering without 30% aggregator cut', 'Automated GST B2B invoice generation']
    },
    {
      title: 'Sub-0.4s Edge Speed',
      icon: <Zap className="w-6 h-6 text-[#ccff00]" />,
      summary: 'Lightning-fast load performance across Tier 1, 2, and 3 Indian cities with edge POPs in Mumbai, Delhi, Bengaluru, and Chennai. 98+ Google Core Web Vitals.',
      benefits: ['0.38s median page response in India', 'Optimized WebP/AVIF media pipelines', 'Zero render-blocking scripts']
    },
    {
      title: 'Revenue Autonomy',
      icon: <Target className="w-6 h-6 text-[#ccff00]" />,
      summary: 'Stop surrendering 25–35% margins to food delivery and marketplace aggregators. Convert patrons directly into high-margin repeat customers.',
      benefits: ['Direct VIP reservations & table bookings', 'Dedicated loyalty & customer database', 'Measurable pipeline and CAC tracking']
    }
  ];

  return (
    <section id="why-us" className="py-28 sm:py-36 bg-[#07080c] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#131520] border border-white/10 text-xs font-mono text-[#ccff00]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>THE WEBCRAFTER STUDIO DISCIPLINE</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-black text-white tracking-tighter leading-[0.98]">
            WHY TOP INDIAN BRANDS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ccff00]">
              TRUST WEBCRAFTER.
            </span>
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
            Custom Architecture • Indian Commerce Native • Sub-Second Edge Speed • Conversion Focused
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((p, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-[#0d0f17] border border-white/10 hover:border-[#ccff00]/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 group-hover:bg-[#ccff00]/20 flex items-center justify-center mb-5 transition-colors border border-white/10">
                  {p.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                  {p.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2">
                {p.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                    <Check className="w-3.5 h-3.5 text-[#ccff00] shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Comparison Card: Template Website vs. WebCrafter Custom Engine */}
        <div className="rounded-3xl bg-[#0b0d14] border border-white/15 p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono text-[#ccff00] uppercase tracking-wider block mb-1">
                Head-to-Head Architecture Audit
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Generic Indian Market Themes vs. WebCrafter Bespoke Engineering
              </h3>
            </div>

            <div className="flex items-center gap-2 bg-[#12141e] p-1.5 rounded-2xl border border-white/10">
              <button
                onClick={() => setActiveTab('speed')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'speed' ? 'bg-[#ccff00] text-black font-extrabold shadow' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Speed & Edge Infrastructure
              </button>
              <button
                onClick={() => setActiveTab('design')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'design' ? 'bg-[#ccff00] text-black font-extrabold shadow' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Brand Art Direction
              </button>
              <button
                onClick={() => setActiveTab('conversion')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'conversion' ? 'bg-[#ccff00] text-black font-extrabold shadow' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Commercial ROI (₹)
              </button>
            </div>
          </div>

          {/* Comparison Matrix Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Old / Template Way */}
            <div className="p-6 sm:p-7 rounded-2xl bg-red-950/10 border border-red-900/30 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                  <X className="w-5 h-5" />
                  <span>Generic Theme / AI Website Builders</span>
                </div>
                <span className="text-[10px] font-mono text-red-400/90 bg-red-900/30 px-2.5 py-0.5 rounded-full border border-red-800/40">
                  Hidden Revenue Bleed
                </span>
              </div>

              {activeTab === 'speed' && (
                <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-400">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Loads in 4.8s – 9.2s on standard 4G/5G Indian mobile networks due to unoptimized assets</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Fails Google Core Web Vitals (Red score 30–50), losing high-intent local SEO traffic in your city</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Servers hosted in US/EU with 300ms+ round-trip latency to Indian visitors</span>
                  </li>
                </ul>
              )}

              {activeTab === 'design' && (
                <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-400">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Looks identical to 2,000 other Indian businesses using the same cheap theme or AI generator</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Unreadable PDF menus that force customers to download 15MB files on mobile</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Zero custom art direction, bespoke typography, or distinctive visual luxury</span>
                  </li>
                </ul>
              )}

              {activeTab === 'conversion' && (
                <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-400">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>68%+ bounce rate without making a table reservation, inquiry, or purchase</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Forces customers over to Zomato/Swiggy, bleeding 25–35% margin on every order</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>No automated WhatsApp follow-ups, no B2B GST invoices, no customer retention data</span>
                  </li>
                </ul>
              )}
            </div>

            {/* The WebCrafter Way */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0f121d] border border-[#ccff00]/40 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#ccff00] font-bold text-sm">
                  <Check className="w-5 h-5" />
                  <span>WebCrafter Bespoke Engineering</span>
                </div>
                <span className="text-[10px] font-mono text-[#ccff00] bg-[#ccff00]/10 px-2.5 py-0.5 rounded-full border border-[#ccff00]/30 font-bold">
                  Compounding Asset
                </span>
              </div>

              {activeTab === 'speed' && (
                <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-200">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>Sub-0.4s instant page response with edge CDN nodes across Mumbai, Delhi, Bengaluru, and Chennai</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>98+ Google Lighthouse and flawless Core Web Vitals to dominate local city search rankings</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>Hand-crafted, lightweight modern React architecture with zero unnecessary scripts</span>
                  </li>
                </ul>
              )}

              {activeTab === 'design' && (
                <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-200">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>Signature Swiss-inspired art direction custom-crafted for your brand's market authority</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>Interactive visual menus with live dietary filters, wine pairings, and chef specials</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>Fluid motion design and tactile mobile micro-interactions that elevate brand perception</span>
                  </li>
                </ul>
              )}

              {activeTab === 'conversion' && (
                <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-200">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>1-Tap direct WhatsApp reservation & order concierge that recovers 100% gross margin</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>Frictionless UPI QR, Razorpay, and Cashfree checkouts with automated GST billing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#ccff00] font-bold">✓</span>
                    <span>Complete ownership of your customer data, CRM integration, and direct remarketing channels</span>
                  </li>
                </ul>
              )}
            </div>
          </div>

          {/* Bottom Callout */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-mono text-zinc-400 text-center sm:text-left">
              Engineered with <span className="text-white font-bold">React • TypeScript • Tailwind • Framer Motion • Edge CDN</span>
            </div>

            <button
              onClick={onOpenInquiry}
              className="px-6 py-2.5 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#ccff00]/20"
            >
              <span>Build With WebCrafter</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
