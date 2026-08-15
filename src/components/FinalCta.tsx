import React, { useState } from 'react';
import { ArrowUpRight, ChevronRight, Copy, Check, Mail, Sparkles, MessageSquare, Clock } from 'lucide-react';

interface FinalCtaProps {
  onOpenInquiry: () => void;
  onScrollToWork: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenInquiry, onScrollToWork }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const agencyEmail = 'hello@webcrafter.studio';

  const handleCopy = () => {
    navigator.clipboard.writeText(agencyEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-28 sm:py-36 bg-[#090a0f] relative overflow-hidden text-center">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#ccff00]/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#151724] border border-white/10 text-xs font-mono text-[#ccff00]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>LET'S CRAFT TOGETHER</span>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.02]">
            YOUR BUSINESS. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ccff00]">
              OUR CRAFT.
            </span>
          </h2>

          <p className="font-display text-2xl sm:text-4xl text-zinc-300 font-medium italic pt-2">
            “Let’s build something worth clicking.”
          </p>
        </div>

        {/* Buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            id="final-cta-start-project-btn"
            onClick={onOpenInquiry}
            className="px-9 py-4 rounded-full text-sm font-extrabold tracking-wider uppercase text-black bg-[#ccff00] hover:bg-[#bbf000] transition-all flex items-center gap-2.5 shadow-2xl shadow-[#ccff00]/30 hover:shadow-[#ccff00]/50 cursor-pointer active:scale-95"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            id="final-cta-view-work-btn"
            onClick={onScrollToWork}
            className="px-8 py-4 rounded-full text-sm font-bold tracking-wide uppercase text-white bg-[#151824] hover:bg-[#1f2334] border border-white/15 hover:border-white/30 transition-all flex items-center gap-2.5 cursor-pointer active:scale-95 shadow-xl"
          >
            <span>View Our Work</span>
            <ChevronRight className="w-4 h-4 text-[#ccff00]" />
          </button>
        </div>

        {/* Quick Contact Bar & Availability info */}
        <div className="pt-10 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#10121a] border border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Mail className="w-4 h-4 text-[#ccff00]" />
            <span>Direct Inquiries:</span>
            <span className="text-white font-bold">{agencyEmail}</span>
          </div>

          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer border border-white/5"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#ccff00]" />
                <span className="text-[#ccff00]">Email Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Typical response time: under 4 hours</span>
          </div>
          <span>•</span>
          <span>Zero pressure discovery consultations</span>
        </div>
      </div>
    </section>
  );
};
