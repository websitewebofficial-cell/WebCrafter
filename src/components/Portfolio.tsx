import React, { useState, useMemo } from 'react';
import { 
  ArrowUpRight, 
  Layers, 
  Sparkles, 
  ExternalLink, 
  CheckCircle2, 
  Zap, 
  SlidersHorizontal,
  MapPin 
} from 'lucide-react';
import { portfolioProjects, allFilterCategories } from '../data/portfolioData';
import { ProjectCaseStudy } from '../types';

interface PortfolioProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onOpenInquiry: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject, onOpenInquiry }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <section id="portfolio" className="py-28 sm:py-36 bg-[#07080c] relative overflow-hidden border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[#ccff00]/5 blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-indigo-600/5 blur-[180px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141622] border border-white/10 text-xs font-mono text-[#ccff00] mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>SELECTED WORKS & ARCHITECTURE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-[0.98]">
              CRAFTED FOR <br />
              <span className="text-zinc-500">CATEGORY LEADERS.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-light">
              Bespoke digital flagships engineered for India's leading dining institutions, artisanal roasteries, and high-velocity D2C brands. Zero generic templates.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-14 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none w-full sm:w-auto">
            {allFilterCategories.map((cat) => {
              const count = cat === 'All' 
                ? portfolioProjects.length 
                : portfolioProjects.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  id={`filter-btn-${cat.toLowerCase()}`}
                  onClick={() => setSelectedFilter(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center gap-2.5 ${
                    selectedFilter === cat
                      ? 'bg-[#ccff00] text-black font-extrabold shadow-xl shadow-[#ccff00]/25'
                      : 'bg-[#10121a] text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    selectedFilter === cat ? 'bg-black/20 text-black font-bold' : 'bg-white/10 text-zinc-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-zinc-400 hidden lg:flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#ccff00]" />
            <span>Showing {filteredProjects.length} Verified Production Cases</span>
          </div>
        </div>

        {/* Big Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {filteredProjects.map((project) => {
            const isHovered = hoveredProjectId === project.id;

            return (
              <div
                key={project.id}
                id={`portfolio-card-${project.id}`}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className="group relative rounded-3xl bg-[#0d0f17] border border-white/15 overflow-hidden flex flex-col justify-between hover:border-[#ccff00]/50 transition-all duration-500 shadow-2xl hover:shadow-[#ccff00]/10"
              >
                {/* Visual Media Showcase */}
                <div className="relative h-[300px] sm:h-[400px] overflow-hidden bg-[#12141e]">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f17] via-[#0d0f17]/30 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-black/80 text-white backdrop-blur-md border border-white/20">
                      {project.badge || project.category}
                    </span>

                    <span className="px-3 py-1 rounded-full text-xs font-mono text-zinc-300 bg-black/80 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-[#ccff00]" />
                      <span>{project.location.split('&')[0]}</span>
                    </span>
                  </div>

                  {/* Hover Inspect Case Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="px-6 py-3 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-2xl shadow-[#ccff00]/40 transform scale-95 group-hover:scale-100 transition-transform cursor-pointer"
                    >
                      <span>Deconstruct Architecture</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Project Details Content */}
                <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-zinc-400">
                        {project.client} • {project.year}
                      </span>
                      <span className="text-xs font-mono text-[#ccff00]">
                        Production Timeline: {project.duration}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#ccff00] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-zinc-300 text-sm leading-relaxed mt-2 line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Highlight Metrics in ₹ */}
                  <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#08090d] border border-white/10">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="text-left">
                        <div className="text-sm sm:text-base font-black text-white font-mono group-hover:text-[#ccff00] transition-colors">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-zinc-400 uppercase tracking-tight mt-0.5 line-clamp-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack and Action Link */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {project.techStack.slice(0, 3).map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[11px] font-mono text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-extrabold font-mono text-[#ccff00] hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Explore Case</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Portfolio Inquire Bar */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-[#0d0f18] border border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-display text-2xl font-bold text-white">
              Have a hospitality flagship, D2C store, or enterprise build in mind?
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              We take on a maximum of 3 client commissions per quarter to maintain artisanal standards.
            </p>
          </div>

          <button
            onClick={onOpenInquiry}
            className="px-8 py-3.5 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider whitespace-nowrap shadow-xl shadow-[#ccff00]/20 cursor-pointer active:scale-95 transition-all"
          >
            Commission Studio
          </button>
        </div>
      </div>
    </section>
  );
};
