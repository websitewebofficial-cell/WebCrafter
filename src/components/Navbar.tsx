import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Sparkles, Layers, Globe2 } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry, onScrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Selected Works', href: 'portfolio' },
    { label: 'Packages (₹)', href: 'pricing' },
    { label: 'Practices', href: 'services' },
    { label: 'The Advantage', href: 'why-us' },
    { label: 'Interactive Sandbox', href: 'ai-demo' },
    { label: 'Methodology', href: 'process' },
  ];

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08090d]/90 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="nav-logo-btn"
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold shadow-xl shadow-white/5 transition-transform group-hover:scale-105 border border-white/20">
            <span className="font-display font-black text-lg tracking-tighter">WC</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-xl tracking-tight text-white group-hover:text-[#ccff00] transition-colors">
                WebCrafter
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-[#ccff00] border border-white/10">
                STUDIO
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-mono">
              India’s Bespoke Web Engineering
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav-menu" className="hidden md:flex items-center gap-1 bg-[#12141d]/85 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md shadow-inner">
          {navLinks.map((link) => (
            <button
              key={link.href}
              id={`nav-link-${link.href}`}
              onClick={() => handleNavClick(link.href)}
              className="px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right CTA & Studio Hub Status */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Mumbai • Bengaluru • Delhi NCR</span>
          </div>

          <button
            id="nav-start-project-btn"
            onClick={onOpenInquiry}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-black bg-[#ccff00] hover:bg-[#b8e600] active:scale-95 rounded-full transition-all shadow-lg shadow-[#ccff00]/25 cursor-pointer"
          >
            <span>Commission Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#0a0b12] border-b border-white/10 px-4 pt-4 pb-6 mt-3 space-y-3 animate-in slide-in-from-top duration-200"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left py-2.5 px-4 text-sm font-medium text-zinc-200 hover:text-[#ccff00] hover:bg-white/5 rounded-xl transition-all"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 px-1">
              <span>Studio Availability</span>
              <span className="text-emerald-400 font-bold">2 Slots for Q3/Q4</span>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-3 rounded-full text-xs font-extrabold uppercase tracking-wider text-black bg-[#ccff00] flex items-center justify-center gap-2"
            >
              <span>Commission Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
