import React, { useState } from 'react';
import { 
  X, 
  ArrowUpRight, 
  CheckCircle2, 
  Smartphone, 
  Tablet, 
  Monitor, 
  Sparkles, 
  Layers, 
  ChevronLeft, 
  ChevronRight, 
  MapPin,
  Zap,
  TrendingUp
} from 'lucide-react';
import { ProjectCaseStudy } from '../types';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onOpenInquiry: (projectName?: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenInquiry,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!project) return null;

  const allImages = [project.heroImage, ...(project.galleryImages || [])];
  const currentImg = allImages[activeImageIndex] || project.heroImage;

  return (
    <div 
      id="project-case-study-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-xl overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl bg-[#090b10] border border-white/20 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="bg-[#11131c] px-6 py-4 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#ccff00] text-black">
              {project.category}
            </span>
            <h3 className="font-display font-extrabold text-white text-lg sm:text-xl truncate">
              {project.title}
            </h3>
            <span className="text-xs text-zinc-400 font-mono hidden sm:inline">• {project.year}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="modal-start-similar-btn"
              onClick={() => onOpenInquiry(project.title)}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ccff00] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#b8e600] transition-colors cursor-pointer shadow-md shadow-[#ccff00]/20"
            >
              <span>Commission Similar Build</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-10 custom-scrollbar">
          {/* Hero Showcase Frame with Device Preview Switcher */}
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-zinc-400 uppercase">Architecture Prototype</span>
                <span className="text-xs font-mono text-[#ccff00]">({activeImageIndex + 1} of {allImages.length})</span>
              </div>

              {/* Device switcher */}
              <div className="flex items-center bg-[#131520] p-1 rounded-xl border border-white/10">
                <button
                  id="device-switch-desktop"
                  onClick={() => setDevicePreview('desktop')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    devicePreview === 'desktop' ? 'bg-white/20 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
                <button
                  id="device-switch-tablet"
                  onClick={() => setDevicePreview('tablet')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    devicePreview === 'tablet' ? 'bg-white/20 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Tablet className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Tablet</span>
                </button>
                <button
                  id="device-switch-mobile"
                  onClick={() => setDevicePreview('mobile')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    devicePreview === 'mobile' ? 'bg-white/20 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
              </div>
            </div>

            {/* Container for the simulated device */}
            <div className="p-4 sm:p-8 rounded-3xl bg-[#06070a] border border-white/10 flex items-center justify-center min-h-[380px] sm:min-h-[460px] relative overflow-hidden">
              {/* Device Frame */}
              <div
                className={`transition-all duration-300 overflow-hidden relative shadow-2xl ${
                  devicePreview === 'desktop'
                    ? 'w-full rounded-xl border border-white/15 h-[340px] sm:h-[440px]'
                    : devicePreview === 'tablet'
                    ? 'w-[480px] rounded-2xl border-4 border-zinc-700 h-[380px]'
                    : 'w-[280px] rounded-3xl border-4 border-zinc-700 h-[420px]'
                }`}
              >
                <img
                  src={currentImg}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Prev / Next controls */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))}
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 transition-all cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))}
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 transition-all cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Gallery Thumbnail Selector */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`h-16 w-24 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === i ? 'border-[#ccff00] scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Key Metrics in ₹ Banner */}
          <div className="p-6 rounded-3xl bg-[#0f111a] border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-[#ccff00]" />
              <span className="text-xs font-mono text-[#ccff00] font-bold uppercase tracking-wider">
                Verified Business Outcomes
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#08090f] border border-white/5">
                  <div className="text-2xl sm:text-3xl font-black text-white font-mono text-[#ccff00]">
                    {m.value}
                  </div>
                  <div className="text-xs font-bold text-zinc-300 mt-1">{m.label}</div>
                  {m.subtext && (
                    <div className="text-[11px] text-zinc-500 font-mono mt-0.5">{m.subtext}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Overview, Location, Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-xs text-[#ccff00] uppercase tracking-wider mb-1">
                  Location & Client Context
                </h4>
                <div className="flex items-center gap-2 text-zinc-300 font-mono text-xs mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#ccff00]" />
                  <span>{project.location}</span>
                </div>
                <h4 className="font-display text-2xl font-bold text-white mb-2">
                  Client Brief & Market Context
                </h4>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0f111a] border border-white/5">
                <h5 className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2 font-bold">
                  The Bottleneck & Challenge
                </h5>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#0f111a] border border-white/5">
                <h5 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 font-bold">
                  The WebCrafter Engineered Solution
                </h5>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Design System Tokens & Key Features */}
            <div className="space-y-6">
              {/* Features List */}
              <div className="p-6 rounded-3xl bg-[#0f111a] border border-white/10 space-y-4">
                <h4 className="font-display text-lg font-bold text-white">
                  Signature Custom Features
                </h4>
                <div className="space-y-2.5">
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Design Tokens: Palette & Fonts */}
              <div className="p-6 rounded-3xl bg-[#0f111a] border border-white/10 space-y-4">
                <h4 className="font-display text-lg font-bold text-white">
                  Brand Design Tokens
                </h4>

                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-mono text-zinc-400">Palette Tokens:</span>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      {project.colorPalette.map((col, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#08090f] border border-white/10"
                        >
                          <div
                            className="w-4 h-4 rounded-full border border-white/20"
                            style={{ backgroundColor: col.hex }}
                          />
                          <div className="text-[10px] font-mono">
                            <span className="text-white block">{col.name}</span>
                            <span className="text-zinc-500">{col.hex}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400">Typography Pairing:</span>
                    <span className="text-[#ccff00] font-bold">
                      {project.fontPairing.display} + {project.fontPairing.body}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Row */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-mono text-zinc-400">
              Tech Stack: <span className="text-white">{project.techStack.join(' • ')}</span>
            </div>

            <button
              onClick={() => onOpenInquiry(project.title)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#ccff00]/20"
            >
              <span>Inquire for Similar Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
