import React from 'react';
import { Layers, ArrowUp, ArrowUpRight, Github, Twitter, Linkedin, Instagram, Heart, MapPin, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection, onOpenInquiry }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050609] border-t border-white/10 pt-20 pb-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white text-black flex items-center justify-center font-bold shadow-lg border border-white/20">
                <span className="font-display font-black text-sm tracking-tighter">WC</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-xl text-white tracking-tight">
                  WebCrafter
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-[#ccff00]">
                  STUDIO
                </span>
              </div>
            </div>

            <p className="text-zinc-300 text-xs leading-relaxed max-w-sm font-light">
              India's premier bespoke web design & engineering studio. We build category-defining digital flagships for restaurants, artisanal roasteries, high-growth D2C brands, and modern enterprises.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available for Q3/Q4 Indian Client Commissions</span>
            </div>

            <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ccff00]" />
              <span>100% Tax Compliant B2B GST Invoicing across India</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="font-mono text-white text-xs font-bold uppercase tracking-wider">
              Selected Works
            </h5>
            <ul className="space-y-2">
              {['Pind Balluchi', 'Dhunki Lounge', 'Hassan Iyengar', 'Romeo Lane', 'NDS Cafe', 'DriveMoto'].map((p) => (
                <li key={p}>
                  <button
                    onClick={() => onScrollToSection('portfolio')}
                    className="hover:text-[#ccff00] transition-colors cursor-pointer text-left"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Packages Links */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="font-mono text-white text-xs font-bold uppercase tracking-wider">
              Packages & Pricing (₹)
            </h5>
            <ul className="space-y-2">
              {[
                { name: 'Basic Website', price: '₹4,000 – ₹5,000' },
                { name: 'Advance Website', price: '₹8,000 – ₹10,000' },
                { name: 'High Level Portal', price: '₹15,000 – ₹20,000' },
                { name: 'Unbelievable Flagship', price: '₹30,000 – ₹35,000' },
              ].map((pkg) => (
                <li key={pkg.name}>
                  <button
                    onClick={() => onScrollToSection('pricing')}
                    className="hover:text-[#ccff00] transition-colors cursor-pointer text-left flex items-center justify-between w-full pr-2"
                  >
                    <span>{pkg.name}</span>
                    <span className="text-[10px] font-mono text-[#ccff00]">{pkg.price}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Info & Action */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="font-mono text-white text-xs font-bold uppercase tracking-wider">
              Indian Hubs
            </h5>
            <div className="text-zinc-300 text-xs font-mono space-y-1">
              <p>Mumbai • BKC & Worli</p>
              <p>Bengaluru • Indiranagar</p>
              <p>Delhi NCR • CyberCity & CP</p>
              <p>Hyderabad • HITEC City</p>
            </div>

            <div className="pt-3">
              <button
                id="footer-start-project-btn"
                onClick={onOpenInquiry}
                className="w-full py-2.5 px-4 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black text-xs font-extrabold font-mono uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-[#ccff00]/20"
              >
                <span>Commission</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono">
          <p>© {new Date().getFullYear()} WebCrafter Studio Pvt. Ltd. All rights reserved. Registered in India.</p>

          <div className="flex items-center gap-4">
            <span className="text-zinc-400">Currency: <strong className="text-white">INR (₹)</strong></span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3 text-[#ccff00]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
