import React, { useState } from 'react';
import { 
  Check, 
  X, 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Clock, 
  CreditCard, 
  HelpCircle,
  Smartphone,
  ChevronDown,
  ChevronUp,
  Layers,
  Flame,
  Award,
  Crown
} from 'lucide-react';
import { pricingPackages, pricingComparisonFeatures } from '../data/pricingData';
import { PricingPackage } from '../types';

interface PricingProps {
  onOpenInquiry: (packageName?: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenInquiry }) => {
  const [activePackageId, setActivePackageId] = useState<string>('advance');
  const [showComparisonTable, setShowComparisonTable] = useState<boolean>(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Which plan is right for my Indian business?',
      a: 'If you need a quick, sharp single-page presence with WhatsApp and calling, choose Basic (₹4K–5K). For cafes, restaurants, bakeries, or consultancies wanting a multi-page dynamic menu and Google local search dominance, the Advance (₹8K–10K) is our most popular choice. If you sell products online or want automated table booking & payment gateways, choose High Level (₹15K–20K). For national restaurant chains or high-scale D2C brands wanting bespoke 3D visuals and custom POS integrations, choose Unbelievable (₹30K–35K).'
    },
    {
      q: 'Are there any hidden monthly charges or aggregator commissions?',
      a: 'Zero. You own 100% of your source code and customer data. Unlike Zomato or Swiggy which deduct 25% to 35% on every single order, your WebCrafter platform allows you to keep 100% of your revenue directly into your bank account via UPI/Razorpay.'
    },
    {
      q: 'Can you integrate Indian Payment Gateways like Razorpay, Cashfree & UPI?',
      a: 'Yes, our High Level and Unbelievable tiers include full setup for instant 1-click UPI (Google Pay, PhonePe, Paytm), NetBanking, Credit/Debit cards, and Cashfree/Razorpay with automated GST tax invoicing.'
    },
    {
      q: 'How fast will my website be delivered?',
      a: 'Basic websites are completed in 3–5 business days. Advance websites take 7–10 days. High Level platforms take 2–3 weeks, and Unbelievable flagships take 3–4 weeks for complete artisanal polish and edge performance testing.'
    }
  ];

  return (
    <section id="pricing" className="py-28 sm:py-36 bg-[#06070a] relative overflow-hidden border-t border-white/5">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-[#ccff00]/5 blur-[200px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-900/10 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121420] border border-white/10 text-xs font-mono text-[#ccff00] shadow-md">
            <Crown className="w-3.5 h-3.5" />
            <span>TRANSPARENT INR (₹) PACKAGES</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-[0.98]">
            PRICED FOR IMPACT. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ccff00]">
              BUILT FOR GROWTH.
            </span>
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
            Clear, transparent investment tiers for Indian businesses with 100% intellectual property ownership, sub-second speed, and zero generic templates.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-16">
          {pricingPackages.map((pkg) => {
            const isSelected = activePackageId === pkg.id;

            return (
              <div
                key={pkg.id}
                id={`pricing-card-${pkg.id}`}
                onClick={() => setActivePackageId(pkg.id)}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  pkg.isPopular
                    ? 'bg-[#0e111a] border-2 border-[#ccff00] shadow-2xl shadow-[#ccff00]/15 lg:-translate-y-2'
                    : pkg.isFlagship
                    ? 'bg-[#0f1118] border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/10'
                    : 'bg-[#0b0c13] border border-white/10 hover:border-white/25'
                }`}
              >
                {/* Popular or Flagship Badge */}
                {pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className={`px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-lg ${
                      pkg.isPopular
                        ? 'bg-[#ccff00] text-black'
                        : pkg.isFlagship
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                        : 'bg-white/10 text-zinc-300 border border-white/20'
                    }`}>
                      {pkg.badge}
                    </span>
                  </div>
                )}

                {/* Top Section: Title & Price */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-xl font-extrabold text-white">
                      {pkg.name}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-400 min-h-[32px] leading-snug mb-5">
                    {pkg.subtitle}
                  </p>

                  {/* Main Price Tag */}
                  <div className="p-4 rounded-2xl bg-[#07080d] border border-white/5 mb-5">
                    <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white flex items-baseline gap-1">
                      <span className={pkg.isPopular ? 'text-[#ccff00]' : 'text-white'}>
                        {pkg.priceRange}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mt-1">
                      <span>Timeline: {pkg.deliveryTime}</span>
                      <span className="text-emerald-400">All Inclusive</span>
                    </div>
                  </div>

                  {/* Ideal For */}
                  <div className="text-[11px] text-zinc-300 bg-white/5 border border-white/5 p-3 rounded-xl mb-6 leading-relaxed">
                    <span className="text-zinc-400 font-mono block text-[10px] uppercase">Best For:</span>
                    {pkg.idealFor}
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                      Included Deliverables:
                    </span>
                    {pkg.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-zinc-200">
                        <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                          pkg.isPopular ? 'text-[#ccff00]' : 'text-emerald-400'
                        }`} />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}

                    {pkg.notIncluded && pkg.notIncluded.length > 0 && (
                      <div className="pt-2 mt-2 border-t border-white/5 space-y-1.5">
                        {pkg.notIncluded.slice(0, 2).map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-[11px] text-zinc-500">
                            <X className="w-3 h-3 text-zinc-600 shrink-0 mt-0.5" />
                            <span className="line-through">{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="pt-4 border-t border-white/10 mt-auto">
                  <button
                    id={`btn-choose-plan-${pkg.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenInquiry(`${pkg.name} (${pkg.priceRange})`);
                    }}
                    className={`w-full py-3.5 rounded-full text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 ${
                      pkg.isPopular
                        ? 'bg-[#ccff00] hover:bg-[#b8e600] text-black shadow-[#ccff00]/25'
                        : pkg.isFlagship
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 text-white shadow-indigo-500/25'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                    }`}
                  >
                    <span>{pkg.ctaText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Matrix Toggle */}
        <div className="bg-[#0b0d14] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono text-[#ccff00] uppercase tracking-wider block">
                Detailed Breakdown
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                Head-to-Head Package Feature Comparison
              </h3>
            </div>

            <button
              id="toggle-comparison-table-btn"
              onClick={() => setShowComparisonTable(!showComparisonTable)}
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono text-zinc-200 transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto border border-white/10"
            >
              <span>{showComparisonTable ? 'Hide Comparison Matrix' : 'View Full Feature Matrix'}</span>
              {showComparisonTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Collapsible Comparison Table */}
          {showComparisonTable && (
            <div className="mt-6 overflow-x-auto animate-in fade-in">
              <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-white/10 text-zinc-400 font-mono">
                    <th className="py-3 px-4 font-semibold">Capabilities & Specifications</th>
                    <th className="py-3 px-3 text-center font-bold text-white bg-white/5 rounded-t-xl">
                      Basic <br /><span className="text-[#ccff00] font-mono">₹4K–5K</span>
                    </th>
                    <th className="py-3 px-3 text-center font-bold text-[#ccff00] bg-[#ccff00]/10 rounded-t-xl">
                      Advance <br /><span className="text-white font-mono">₹8K–10K</span>
                    </th>
                    <th className="py-3 px-3 text-center font-bold text-white bg-white/5 rounded-t-xl">
                      High Level <br /><span className="text-[#ccff00] font-mono">₹15K–20K</span>
                    </th>
                    <th className="py-3 px-3 text-center font-bold text-purple-400 bg-purple-950/20 rounded-t-xl">
                      Unbelievable <br /><span className="text-white font-mono">₹30K–35K</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {pricingComparisonFeatures.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4 font-medium text-zinc-300">{row.name}</td>
                      <td className="py-3 px-3 text-center font-mono text-zinc-400 bg-white/5">
                        {row.basic}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-semibold text-white bg-[#ccff00]/5">
                        {row.advance}
                      </td>
                      <td className="py-3 px-3 text-center font-mono text-zinc-200 bg-white/5">
                        {row.highLevel}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-[#ccff00] bg-purple-950/10">
                        {row.unbelievable}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="pt-6 flex justify-end">
                <button
                  onClick={() => onOpenInquiry('Custom Package Consultation')}
                  className="px-6 py-3 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-[#ccff00]/20 cursor-pointer"
                >
                  <span>Commission a Custom Scope</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Pricing FAQs Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl font-bold text-white">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Everything you need to know about our Indian billing, development, and timelines.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#0b0c13] border border-white/10 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-[#ccff00] transition-colors"
                  >
                    <span className="font-semibold text-sm text-white">{faq.q}</span>
                    <div className="p-1.5 rounded-lg bg-white/5 text-zinc-400">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-zinc-300 leading-relaxed border-t border-white/5 pt-3 animate-in fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
