import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Smartphone, 
  Monitor, 
  Check, 
  ArrowUpRight, 
  UtensilsCrossed, 
  Coffee, 
  Croissant, 
  ShoppingBag, 
  Briefcase, 
  RefreshCw,
  Palette,
  Eye,
  Sliders,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { demoConcepts } from '../data/demoConceptsData';
import { DemoConcept } from '../types';

interface AiDemoShowcaseProps {
  onOpenInquiry: (conceptName?: string) => void;
}

export const AiDemoShowcase: React.FC<AiDemoShowcaseProps> = ({ onOpenInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Restaurant' | 'Cafe' | 'Bakery' | 'E-commerce' | 'Business'>('Restaurant');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [customAccent, setCustomAccent] = useState<string | null>(null);
  const [interactiveOrderItems, setInteractiveOrderItems] = useState<string[]>([]);
  const [simulatedActionSuccess, setSimulatedActionSuccess] = useState(false);

  const activeConcept = demoConcepts.find((c) => c.category === selectedCategory) || demoConcepts[0];
  const currentAccent = customAccent || activeConcept.primaryColor;

  const colorPalettes = [
    { name: 'Original', hex: activeConcept.primaryColor },
    { name: 'Neon Volt', hex: '#ccff00' },
    { name: 'Crimson', hex: '#f43f5e' },
    { name: 'Emerald', hex: '#10b981' },
    { name: 'Sky Cyan', hex: '#06b6d4' },
    { name: 'Royal Gold', hex: '#eab308' },
  ];

  const handleToggleItem = (itemName: string) => {
    if (interactiveOrderItems.includes(itemName)) {
      setInteractiveOrderItems(interactiveOrderItems.filter((i) => i !== itemName));
    } else {
      setInteractiveOrderItems([...interactiveOrderItems, itemName]);
    }
  };

  const handleSimulateAction = () => {
    setSimulatedActionSuccess(true);
    setTimeout(() => setSimulatedActionSuccess(false), 3500);
  };

  return (
    <section id="ai-demo" className="py-24 sm:py-32 bg-[#08090e] relative overflow-hidden border-t border-white/5">
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-purple-600/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#161824] border border-white/10 text-xs font-mono text-[#ccff00]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE PROTOTYPE LAB</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.05]">
            AI DEMO SHOWCASE
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Select your industry below to test-drive bespoke design concepts, interactive ordering, and conversion layouts.
          </p>
        </div>

        {/* Industry Category Switcher Tabs */}
        <div className="flex justify-center mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2 bg-[#12141c] p-1.5 rounded-2xl border border-white/10 max-w-full">
            {[
              { id: 'Restaurant', icon: <UtensilsCrossed className="w-4 h-4" /> },
              { id: 'Cafe', icon: <Coffee className="w-4 h-4" /> },
              { id: 'Bakery', icon: <Croissant className="w-4 h-4" /> },
              { id: 'E-commerce', icon: <ShoppingBag className="w-4 h-4" /> },
              { id: 'Business', icon: <Briefcase className="w-4 h-4" /> },
            ].map((cat) => (
              <button
                key={cat.id}
                id={`demo-tab-${cat.id.toLowerCase()}`}
                onClick={() => {
                  setSelectedCategory(cat.id as any);
                  setCustomAccent(null);
                  setInteractiveOrderItems([]);
                }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#ccff00] text-black shadow-lg shadow-[#ccff00]/20'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.icon}
                <span>{cat.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Concept Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls & Concept Story (Left 4 Cols) */}
          <div className="lg:col-span-4 bg-[#10121a] border border-white/10 rounded-2xl p-6 sm:p-7 space-y-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#ccff00] bg-[#ccff00]/10 border border-[#ccff00]/20 px-2.5 py-1 rounded-md">
                {activeConcept.badge}
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-3">
                {activeConcept.brandName}
              </h3>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">
                {activeConcept.tagline}
              </p>
            </div>

            {/* Custom Accent Palette Swapper */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#ccff00]" />
                <span>Live Brand Palette Switcher</span>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {colorPalettes.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCustomAccent(p.hex)}
                    className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                      currentAccent === p.hex ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: p.hex }}
                    title={p.name}
                  >
                    {currentAccent === p.hex && <Check className="w-3 h-3 text-black" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Feature Highlight */}
            <div className="p-4 rounded-xl bg-[#141724] border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Sparkles className="w-4 h-4 text-[#ccff00]" />
                <span>{activeConcept.interactiveFeatureTitle}</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {activeConcept.interactiveFeatureDesc}
              </p>
            </div>

            {/* Interactive Cart/Booking counter in Demo */}
            {interactiveOrderItems.length > 0 && (
              <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-300 flex items-center justify-between">
                <span>Selected {interactiveOrderItems.length} concept items</span>
                <span className="font-bold text-[#ccff00]">Ready to test</span>
              </div>
            )}

            {/* Action CTA */}
            <div className="pt-2">
              <button
                id="demo-adopt-concept-btn"
                onClick={() => onOpenInquiry(`${activeConcept.brandName} (${activeConcept.category} Concept)`)}
                className="w-full py-3.5 rounded-xl bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl shadow-[#ccff00]/20"
              >
                <span>Build Website with this Concept</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-zinc-500 text-center font-mono mt-2">
                Customized for your logo, branding & copy
              </p>
            </div>
          </div>

          {/* Live Simulated Browser Mockup Frame (Right 8 Cols) */}
          <div className="lg:col-span-8 bg-[#10121a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            {/* Mockup Toolbar */}
            <div className="bg-[#151824] px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs font-mono text-zinc-400 ml-2 hidden sm:inline truncate max-w-xs">
                  demo.{selectedCategory.toLowerCase()}.webcrafter.studio
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center bg-black/40 border border-white/10 p-0.5 rounded-lg">
                  <button
                    onClick={() => setPreviewDevice('desktop')}
                    className={`p-1.5 rounded text-xs font-medium cursor-pointer ${
                      previewDevice === 'desktop' ? 'bg-white/20 text-white' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                    title="Desktop Mode"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setPreviewDevice('mobile')}
                    className={`p-1.5 rounded text-xs font-medium cursor-pointer ${
                      previewDevice === 'mobile' ? 'bg-white/20 text-white' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                    title="Mobile Mode"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Live Web App View */}
            <div className="p-4 sm:p-6 bg-[#090a0f] min-h-[460px] flex items-center justify-center">
              <div 
                className={`transition-all duration-300 rounded-2xl overflow-hidden border border-white/10 bg-[#0e1017] shadow-2xl w-full ${
                  previewDevice === 'mobile' ? 'max-w-[340px]' : 'max-w-full'
                }`}
              >
                {/* Simulated Mini Navbar */}
                <div className="px-4 py-3 bg-[#131622] border-b border-white/10 flex items-center justify-between">
                  <div className="font-display font-black text-sm text-white tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentAccent }} />
                    <span>{activeConcept.brandName}</span>
                  </div>
                  <button
                    onClick={handleSimulateAction}
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold text-black cursor-pointer hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: currentAccent }}
                  >
                    {activeConcept.category === 'Restaurant' ? 'Reserve Table' :
                     activeConcept.category === 'Cafe' ? 'Order Ahead' :
                     activeConcept.category === 'Bakery' ? 'Fresh Batch' :
                     activeConcept.category === 'E-commerce' ? 'Shop Parts' : 'Book Call'}
                  </button>
                </div>

                {/* Simulated Hero Banner */}
                <div className="relative p-6 sm:p-8 overflow-hidden bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to right, rgba(9,10,15,0.92), rgba(9,10,15,0.75)), url(${activeConcept.previewImage})` }}>
                  <div className="relative z-10 max-w-lg space-y-3">
                    <div className="inline-block text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-white/10 text-white">
                      {activeConcept.tagline}
                    </div>
                    <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                      {activeConcept.heroHeadline}
                    </h4>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {activeConcept.heroSubheadline}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        onClick={handleSimulateAction}
                        className="px-4 py-2 rounded-lg text-xs font-bold text-black transition-transform active:scale-95 cursor-pointer shadow-lg"
                        style={{ backgroundColor: currentAccent }}
                      >
                        {activeConcept.category === 'Restaurant' ? 'Book a Table' :
                         activeConcept.category === 'Cafe' ? 'Explore Roasts' :
                         activeConcept.category === 'Bakery' ? 'View Daily Bakes' :
                         activeConcept.category === 'E-commerce' ? 'Select Vehicle' : 'Schedule Consultation'}
                      </button>

                      <button
                        onClick={() => onOpenInquiry(activeConcept.brandName)}
                        className="px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-300 bg-white/10 hover:bg-white/20 transition-colors"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>

                {/* Simulated Interactive Cards */}
                <div className="p-5 sm:p-6 bg-[#0c0e15] space-y-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {activeConcept.category === 'Restaurant' ? 'Signature Menu' :
                       activeConcept.category === 'Cafe' ? 'Current Roasts & Specials' :
                       activeConcept.category === 'Bakery' ? 'Hot From The Oven' :
                       activeConcept.category === 'E-commerce' ? 'Performance Lineup' : 'Core Advisory Services'}
                    </h5>
                    <span className="text-[10px] text-zinc-500 font-mono">Click item to test interact</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeConcept.menuOrProducts.map((item, idx) => {
                      const isSelected = interactiveOrderItems.includes(item.name);

                      return (
                        <div
                          key={idx}
                          onClick={() => handleToggleItem(item.name)}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'bg-[#151824] border-white/40 shadow-lg'
                              : 'bg-[#10121a] border-white/5 hover:border-white/20'
                          }`}
                        >
                          <div>
                            <div className="h-24 rounded-lg overflow-hidden mb-2.5 bg-black/40">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex items-center justify-between gap-1 mb-1">
                              <h6 className="font-bold text-xs text-white truncate">{item.name}</h6>
                              {item.tag && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded font-mono text-black font-bold" style={{ backgroundColor: currentAccent }}>
                                  {item.tag}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-zinc-400 line-clamp-2">{item.description}</p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between">
                            <span className="text-xs font-mono font-bold text-white">{item.price}</span>
                            <span className="text-[10px] font-bold text-zinc-400 hover:text-white">
                              {isSelected ? '✓ Selected' : '+ Add'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Simulated Success Toast */}
                {simulatedActionSuccess && (
                  <div className="p-3 bg-emerald-900/90 text-white text-xs font-mono text-center flex items-center justify-center gap-2 animate-in slide-in-from-bottom-2">
                    <CheckCircle2 className="w-4 h-4 text-[#ccff00]" />
                    <span>Simulated action triggered successfully! Real websites connect to your live booking/ordering API.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
