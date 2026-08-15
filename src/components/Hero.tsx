import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  Sparkles, 
  Smartphone, 
  Monitor, 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  ExternalLink,
  CheckCircle2,
  MapPin,
  Flame,
  Award
} from 'lucide-react';
import { portfolioProjects } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types';

interface HeroProps {
  onOpenInquiry: () => void;
  onScrollToWork: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onOpenInquiry, 
  onScrollToWork,
  onSelectProject 
}) => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const featured = portfolioProjects.slice(0, 5);
  const currentProject = featured[activeProjectIndex] || featured[0];

  // Auto-cycle through mockups gently
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveProjectIndex((prev) => (prev + 1) % featured.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, featured.length]);

  return (
    <section id="hero" className="relative pt-32 sm:pt-40 pb-24 overflow-hidden bg-[#07080c]">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-[#ccff00]/10 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/5 w-[500px] h-[350px] bg-indigo-900/15 blur-[160px] pointer-events-none rounded-full" />

      {/* Subtle fine geometric grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Eyebrow / Agency pill */}
        <div className="flex justify-center mb-7">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#12141e]/90 border border-white/15 text-xs font-mono text-zinc-300 shadow-2xl backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ccff00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ccff00]"></span>
            </span>
            <span className="text-white font-semibold tracking-wide">WEBCRAFTER PRIVATE STUDIO</span>
            <span className="text-zinc-600">|</span>
            <span className="text-[#ccff00]">CRAFTING FOR INDIA’S AMBITIOUS BRANDS</span>
          </div>
        </div>

        {/* Main Hero Typography */}
        <div className="text-center max-w-5xl mx-auto space-y-6">
          <h1 className="font-display text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter text-white leading-[0.98]">
            WE CRAFT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ccff00]">
              DIGITAL LANDMARKS.
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-zinc-300 font-light max-w-3xl mx-auto leading-relaxed">
            World-class web architecture, bespoke art direction, and conversion engineering for premier Indian restaurants, D2C pioneers, and market leaders.
          </p>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              id="hero-view-work-btn"
              onClick={onScrollToWork}
              className="px-8 py-4 rounded-full text-xs font-extrabold tracking-wider uppercase text-white bg-[#141622] hover:bg-[#1e2233] border border-white/20 hover:border-white/40 transition-all flex items-center gap-2.5 cursor-pointer active:scale-95 shadow-xl"
            >
              <span>Explore Selected Works</span>
              <ChevronRight className="w-4 h-4 text-[#ccff00]" />
            </button>

            <button
              id="hero-start-project-btn"
              onClick={onOpenInquiry}
              className="px-9 py-4 rounded-full text-xs font-black tracking-widest uppercase text-black bg-[#ccff00] hover:bg-[#b8e600] transition-all flex items-center gap-2.5 shadow-2xl shadow-[#ccff00]/30 hover:shadow-[#ccff00]/50 cursor-pointer active:scale-95"
            >
              <span>Commission Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Key Value Micro-Badges */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#ccff00]" />
              <span>0.38s Sub-Second Pan-India Edge Load</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#ccff00]" />
              <span>UPI & WhatsApp Native Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#ccff00]" />
              <span>Tiered Packages (₹4K–5K to ₹30K–35K)</span>
            </div>
          </div>
        </div>

        {/* Animated Interactive Browser Mockup Showcase */}
        <div className="mt-16 max-w-5xl mx-auto">
          {/* Project Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-[#0e1018]/95 border border-white/15 p-2.5 rounded-2xl backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto scrollbar-none">
              {featured.map((p, idx) => (
                <button
                  key={p.id}
                  id={`hero-tab-${p.id}`}
                  onClick={() => {
                    setActiveProjectIndex(idx);
                    setIsAutoPlaying(false);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2.5 ${
                    activeProjectIndex === idx
                      ? 'bg-[#ccff00] text-black font-extrabold shadow-lg shadow-[#ccff00]/20'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{p.title}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    activeProjectIndex === idx ? 'bg-black/20 text-black' : 'bg-white/10 text-zinc-400'
                  }`}>
                    {p.category}
                  </span>
                </button>
              ))}
            </div>

            {/* Desktop / Mobile view toggle */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <div className="flex items-center bg-black/50 border border-white/10 p-1 rounded-xl">
                <button
                  id="hero-viewmode-desktop-btn"
                  onClick={() => setViewMode('desktop')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'desktop' ? 'bg-white/20 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                  title="Desktop Preview"
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  id="hero-viewmode-mobile-btn"
                  onClick={() => setViewMode('mobile')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewMode === 'mobile' ? 'bg-white/20 text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                  title="Mobile Preview"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>

              <button
                id="hero-inspect-case-study-btn"
                onClick={() => onSelectProject(currentProject)}
                className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer border border-white/10"
              >
                <span>Case Architecture</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Browser Window Frame */}
          <div className="relative group">
            {/* Outer Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#ccff00]/15 via-blue-500/15 to-[#ccff00]/15 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-opacity" />

            <div className="relative rounded-3xl bg-[#0b0c12] border border-white/20 shadow-2xl overflow-hidden">
              {/* Browser Chrome Header */}
              <div className="bg-[#12141f] px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/90" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
                  <div className="w-3 h-3 rounded-full bg-green-500/90" />
                </div>

                {/* Simulated URL Bar */}
                <div className="flex items-center justify-center gap-2 bg-[#07080c] border border-white/10 px-4 py-1 rounded-full text-[11px] font-mono text-zinc-400 max-w-sm w-full mx-2 truncate">
                  <span className="text-emerald-400">https://</span>
                  <span className="text-zinc-200">{currentProject.id}.in</span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#ccff00]">
                  <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse"></span>
                  <span className="hidden sm:inline font-bold">PRODUCTION VERIFIED</span>
                </div>
              </div>

              {/* Browser Content Area */}
              <div className="relative min-h-[380px] sm:min-h-[500px] bg-[#07080c] flex items-center justify-center p-4 sm:p-7 overflow-hidden">
                {viewMode === 'desktop' ? (
                  /* Desktop Screen Mockup */
                  <div className="w-full h-full relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#0f111a]">
                    <div className="relative h-[360px] sm:h-[450px] w-full overflow-hidden">
                      <img
                        src={currentProject.heroImage}
                        alt={currentProject.title}
                        className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-[#07080c]/50 to-transparent" />

                      {/* Overlaid Case Study Teaser Card */}
                      <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-lg bg-[#0e1018]/95 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-[#ccff00] text-black">
                            {currentProject.category}
                          </span>
                          <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#ccff00]" />
                            {currentProject.location.split('&')[0]}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-1.5">
                          {currentProject.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-300 line-clamp-2 mb-4">
                          {currentProject.tagline}
                        </p>

                        <div className="flex items-center justify-between pt-3 border-t border-white/10">
                          <div className="flex items-center gap-4">
                            {currentProject.metrics.slice(0, 2).map((m, i) => (
                              <div key={i} className="text-left">
                                <div className="text-xs sm:text-sm font-black text-[#ccff00] font-mono">
                                  {m.value}
                                </div>
                                <div className="text-[10px] text-zinc-400 uppercase tracking-tight">{m.label}</div>
                              </div>
                            ))}
                          </div>

                          <button
                            id="hero-card-open-case-btn"
                            onClick={() => onSelectProject(currentProject)}
                            className="px-4 py-2 rounded-xl bg-white text-black hover:bg-[#ccff00] text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1.5"
                          >
                            <span>Explore Case</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Mobile Simulated Phone Mockup */
                  <div className="w-[280px] sm:w-[320px] rounded-[40px] bg-[#161824] p-3 border-4 border-zinc-700 shadow-2xl relative">
                    <div className="w-24 h-4 bg-zinc-800 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-zinc-950"></div>
                    </div>
                    <div className="rounded-[28px] overflow-hidden bg-[#07080c] border border-white/10 h-[400px] relative flex flex-col justify-between">
                      <img
                        src={currentProject.heroImage}
                        alt={currentProject.title}
                        className="w-full h-44 object-cover"
                      />
                      <div className="p-4 bg-[#0d0f18] flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-mono font-bold text-[#ccff00] uppercase">
                            {currentProject.category}
                          </span>
                          <h4 className="font-bold text-white text-base mt-1">
                            {currentProject.title}
                          </h4>
                          <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                            {currentProject.tagline}
                          </p>
                        </div>
                        
                        <div>
                          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between mb-2">
                            <span className="text-[11px] text-zinc-300">Conversion Metric</span>
                            <span className="text-xs font-mono font-bold text-[#ccff00]">
                              {currentProject.metrics[0].value}
                            </span>
                          </div>
                          <button
                            onClick={() => onSelectProject(currentProject)}
                            className="w-full py-2.5 bg-[#ccff00] text-black font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5"
                          >
                            <span>Inspect Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Agency Feature Highlights Bar */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-5xl mx-auto">
          {[
            { label: 'Indian Payment Stacks', desc: 'Native UPI 1-click, Razorpay, Cashfree & B2B GST compliance' },
            { label: 'Sub-0.4s Pan-India Speed', desc: 'Edge CDN nodes across Mumbai, Delhi, Bengaluru & Chennai' },
            { label: 'Zero Generic Templates', desc: 'Bespoke design systems tailored to your brand’s market authority' },
            { label: 'Full Revenue Autonomy', desc: 'Eliminate 25–35% third-party aggregator commissions' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#0d0f17] border border-white/10 text-left hover:border-[#ccff00]/40 transition-colors shadow-lg"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#ccff00] mb-1 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </div>
              <p className="text-xs text-zinc-400 leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="mt-16 border-y border-white/10 bg-[#0a0b12] py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-xs font-mono uppercase tracking-widest text-zinc-400">
          <span>• RESTAURANT & HOSPITALITY FLAGSHIPS</span>
          <span className="text-[#ccff00]">• HIGH-VELOCITY D2C E-COMMERCE (INR ₹)</span>
          <span>• BOUTIQUE CAFE & ROASTERY STORES</span>
          <span className="text-[#ccff00]">• BESPOKE CORPORATE PLATFORMS</span>
          <span>• PAN-INDIA EDGE PERFORMANCE</span>
          <span className="text-[#ccff00]">• ZERO AGGREGATOR COMMISSION</span>
          <span>• ARTISANAL BAKERY E-STORES</span>
          <span className="text-[#ccff00]">• WHATSAPP CLOUD API INTEGRATIONS</span>
        </div>
      </div>
    </section>
  );
};
