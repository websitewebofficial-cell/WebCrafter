import React, { useState } from 'react';
import { 
  Compass, 
  Palette, 
  Code2, 
  Rocket, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Sparkles 
} from 'lucide-react';
import { agencyProcess } from '../data/processData';

export const Process: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'Rocket': return <Rocket className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#0c0e15] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#161824] border border-white/10 text-xs font-mono text-[#ccff00]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HOW WE WORK</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05]">
            FROM BRIEF TO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ccff00]">
              LIVE IN PRODUCTION.
            </span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Discover → Design → Build → Launch. Transparent milestones with zero surprises.
          </p>
        </div>

        {/* 4-Step Interactive Timeline Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {agencyProcess.map((item, idx) => {
            const isActive = activeStepIndex === idx;

            return (
              <button
                key={item.step}
                id={`process-tab-${item.step}`}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-5 rounded-2xl text-left border transition-all cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'bg-[#151824] border-[#ccff00] shadow-xl shadow-[#ccff00]/10'
                    : 'bg-[#10121a] border-white/10 hover:border-white/20'
                }`}
              >
                {/* Active Indicator Strip */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#ccff00]" />
                )}

                <div className="flex items-center justify-between mb-3">
                  <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                    isActive ? 'bg-[#ccff00] text-black' : 'bg-white/10 text-zinc-400'
                  }`}>
                    STEP {item.step}
                  </span>
                  <div className={isActive ? 'text-[#ccff00]' : 'text-zinc-400'}>
                    {getStepIcon(item.icon)}
                  </div>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  {item.duration}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Deep-Dive Card */}
        {(() => {
          const current = agencyProcess[activeStepIndex];
          return (
            <div className="p-8 sm:p-10 rounded-3xl bg-[#10121a] border border-white/10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#ccff00] text-black font-black text-sm flex items-center justify-center font-mono">
                      {current.step}
                    </span>
                    <div>
                      <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                        Phase {current.step}: {current.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                        <Clock className="w-3.5 h-3.5 text-[#ccff00]" />
                        <span>Timeline: {current.duration}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {current.details}
                  </p>
                </div>

                <div className="lg:col-span-6 bg-[#090a0f] p-6 rounded-2xl border border-white/5 space-y-3">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-[#ccff00] mb-2">
                    Phase Deliverables & Client Milestones
                  </h5>
                  <div className="space-y-2.5">
                    {current.deliverables.map((del, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200">
                        <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
};
