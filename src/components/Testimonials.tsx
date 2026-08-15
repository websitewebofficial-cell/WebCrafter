import React from 'react';
import { Star, MessageSquare, ShieldAlert, Sparkles, CheckCircle2, Quote } from 'lucide-react';
import { agencyTestimonials } from '../data/testimonialsData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-[#090a0f] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#161824] border border-white/10 text-xs font-mono text-[#ccff00]">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>CASE VALIDATION</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05]">
            CONCEPT REVIEWS & <br />
            <span className="text-zinc-400">TESTIMONIALS.</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Layout presentation cards illustrating feedback typography and conversion outcome reports for our project portfolio.
          </p>

          {/* Mandatory Transparent AI-Generated Demo Notice */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs font-mono text-left max-w-xl mx-auto">
            <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400" />
            <span>
              <strong>Transparency Disclosure:</strong> Testimonials in this showcase are labeled <strong>AI-GENERATED DEMO</strong> to demonstrate layout formatting and client review structures.
            </span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {agencyTestimonials.map((item) => (
            <div
              key={item.id}
              id={`testimonial-card-${item.id}`}
              className="p-6 sm:p-7 rounded-2xl bg-[#10121a] border border-white/10 hover:border-[#ccff00]/40 transition-all duration-300 flex flex-col justify-between group shadow-xl relative"
            >
              <div>
                {/* Top Row: AI DEMO Badge & Star Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Explicit AI-GENERATED DEMO badge */}
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    AI-GENERATED DEMO
                  </span>
                </div>

                {/* Metric Highlight Pill */}
                <div className="inline-block px-3 py-1 rounded-lg bg-[#161928] border border-white/10 text-xs font-bold text-[#ccff00] mb-4 font-mono">
                  {item.highlight}
                </div>

                {/* Content quote */}
                <p className="text-zinc-300 text-sm leading-relaxed mb-6 italic">
                  "{item.content}"
                </p>
              </div>

              {/* Author Row */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-11 h-11 rounded-full object-cover border border-white/15"
                />
                <div>
                  <h4 className="font-bold text-white text-sm leading-tight">
                    {item.author}
                  </h4>
                  <p className="text-xs text-zinc-400">
                    {item.role}, <span className="text-zinc-300">{item.company}</span>
                  </p>
                  <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
                    Ref: {item.projectRef}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
