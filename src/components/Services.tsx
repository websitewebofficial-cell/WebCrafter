import React, { useState } from 'react';
import { 
  Building2, 
  UtensilsCrossed, 
  ShoppingBag, 
  Coffee, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight, 
  Clock, 
  ChevronDown, 
  ChevronUp,
  Layers,
  Compass,
  FileCode2,
  ShieldCheck,
  Zap,
  SlidersHorizontal
} from 'lucide-react';
import { agencyServices } from '../data/servicesData';

interface ServicesProps {
  onOpenInquiry: (serviceName?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenInquiry }) => {
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(agencyServices[0].id);

  // Bespoke Scope & Technical Blueprint Builder
  const [selectedIndustry, setSelectedIndustry] = useState<string>('Hospitality & Dining');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Direct WhatsApp Concierge',
    'Sub-0.4s Pan-India Edge CDN',
    'Native UPI & Razorpay Stack'
  ]);
  const [targetScale, setTargetScale] = useState<string>('Pan-India High Growth');

  const industryOptions = [
    'Hospitality & Dining',
    'Artisanal Bakery & Cafe',
    'D2C E-commerce',
    'Corporate & Enterprise',
    'Digital Transformation'
  ];

  const availableModules = [
    'Direct WhatsApp Concierge',
    'Sub-0.4s Pan-India Edge CDN',
    'Native UPI & Razorpay Stack',
    'Automated B2B GST Compliance',
    'Hyperlocal Pin-Code Logistics',
    'Multi-Outlet POS Live Sync',
    'Zero-Aggregator Table Engine',
    'Bespoke Motion Design System'
  ];

  const toggleModule = (mod: string) => {
    if (selectedModules.includes(mod)) {
      setSelectedModules(selectedModules.filter((m) => m !== mod));
    } else {
      setSelectedModules([...selectedModules, mod]);
    }
  };

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'UtensilsCrossed': return <UtensilsCrossed className="w-5 h-5" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      case 'Coffee': return <Coffee className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-28 sm:py-36 bg-[#090b10] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-5">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#131520] border border-white/10 text-xs font-mono text-[#ccff00]">
            <Compass className="w-3.5 h-3.5" />
            <span>CORE PRACTICES & DISCIPLINES</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-[0.98]">
            BESPOKE ARCHITECTURE FOR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ccff00]">
              HIGH-IMPACT INDIAN BRANDS.
            </span>
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl mx-auto">
            From iconic restaurant empires in Delhi and Bengaluru to high-velocity D2C powerhouses in Mumbai, we engineer digital flagships that command market leadership.
          </p>
        </div>

        {/* Services List & Scope Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Service Practices Accordion Cards (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {agencyServices.map((service) => {
              const isExpanded = expandedServiceId === service.id;

              return (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                    isExpanded
                      ? 'bg-[#11131e] border-[#ccff00]/60 shadow-2xl'
                      : 'bg-[#0d0f17] border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Header Row */}
                  <div
                    onClick={() => setExpandedServiceId(isExpanded ? null : service.id)}
                    className="p-6 sm:p-7 cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shrink-0 ${
                        isExpanded ? 'bg-[#ccff00] text-black shadow-lg shadow-[#ccff00]/20' : 'bg-white/5 text-white border border-white/10'
                      }`}>
                        {getServiceIcon(service.iconName)}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-400 line-clamp-1 mt-0.5">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right hidden sm:block">
                        <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Engagement Tier</div>
                        <div className="text-xs font-bold text-[#ccff00] font-mono">{service.scopeTier}</div>
                      </div>

                      <div className="p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-white">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Scope Details */}
                  {isExpanded && (
                    <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-white/10 space-y-6 animate-in fade-in">
                      <p className="text-sm text-zinc-300 leading-relaxed font-light">
                        {service.fullDesc}
                      </p>

                      <div>
                        <h4 className="text-xs font-mono text-[#ccff00] uppercase tracking-wider mb-3 font-bold">
                          Technical & Strategic Deliverables:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.deliverables.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                              <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#08090f] border border-white/5 space-y-2">
                        <div className="text-[10px] font-mono text-zinc-400 uppercase">Engineered For:</div>
                        <p className="text-xs text-zinc-200">{service.idealFor}</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                        <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#ccff00]" />
                            <span>Sprint Duration: {service.estimatedTimeline}</span>
                          </div>
                        </div>

                        <button
                          id={`service-inquire-${service.id}`}
                          onClick={() => onOpenInquiry(service.title)}
                          className="px-6 py-2.5 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-[#ccff00]/20"
                        >
                          <span>Request Practice Brief</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bespoke Project Architecture & RFP Blueprint (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-[#0e1019] border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 sticky top-24 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-[#ccff00] uppercase tracking-wider font-bold">
                <FileCode2 className="w-4 h-4" />
                <span>Scope & RFP Planner</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/10">
                INDIA ENTERPRISE
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">
                Technical Architecture Blueprint
              </h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Select your core commercial focus and required Indian infrastructure modules to generate a tailored project brief.
              </p>
            </div>

            {/* Select Industry */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-300">1. Commercial Sector</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {industryOptions.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`py-2 px-3 rounded-xl text-xs font-medium text-left transition-all ${
                      selectedIndustry === ind
                        ? 'bg-[#ccff00] text-black font-bold shadow-md'
                        : 'bg-white/5 text-zinc-300 hover:text-white border border-white/5'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Scale */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-300">2. Target Market Footprint</label>
              <div className="grid grid-cols-3 gap-2">
                {['Metro Flagship', 'Multi-City Network', 'Pan-India Scale'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setTargetScale(s)}
                    className={`py-2 px-2 rounded-xl text-xs text-center font-medium transition-all ${
                      targetScale === s
                        ? 'bg-white text-black font-bold shadow'
                        : 'bg-white/5 text-zinc-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Indian Infrastructure Modules */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-300">3. Infrastructure Modules</label>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {availableModules.map((mod) => {
                  const isChecked = selectedModules.includes(mod);
                  return (
                    <button
                      key={mod}
                      onClick={() => toggleModule(mod)}
                      className={`p-2.5 rounded-xl text-xs text-left flex items-center justify-between border transition-all ${
                        isChecked
                          ? 'bg-[#151824] border-[#ccff00]/40 text-white font-medium'
                          : 'bg-white/5 border-transparent text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <span className="truncate mr-2">{mod}</span>
                      <div className={`w-4 h-4 rounded flex items-center justify-center text-[10px] shrink-0 ${
                        isChecked ? 'bg-[#ccff00] text-black font-bold' : 'border border-zinc-600'
                      }`}>
                        {isChecked ? '✓' : ''}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Output Summary Card */}
            <div className="p-4 rounded-2xl bg-[#08090f] border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Architecture Scope:</span>
                <span className="text-[#ccff00] font-bold">{selectedIndustry}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Selected Integrations:</span>
                <span className="text-white font-bold">{selectedModules.length} Modules</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Billing & GST:</span>
                <span className="text-emerald-400 font-bold">100% Tax Compliant INR (₹)</span>
              </div>
            </div>

            <button
              onClick={() => onOpenInquiry(`${selectedIndustry} (${selectedModules.length} Custom Modules)`)}
              className="w-full py-4 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl shadow-[#ccff00]/25 active:scale-95"
            >
              <span>Schedule Technical Discovery</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
