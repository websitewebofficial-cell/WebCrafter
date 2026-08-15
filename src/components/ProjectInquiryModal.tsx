import React, { useState, useEffect } from 'react';
import { 
  X, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Send, 
  Clock, 
  Building, 
  Mail, 
  Phone, 
  User, 
  MapPin,
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import { ProjectInquiryData } from '../types';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProjectOrService?: string;
}

export const ProjectInquiryModal: React.FC<ProjectInquiryModalProps> = ({
  isOpen,
  onClose,
  initialProjectOrService,
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const [formData, setFormData] = useState<ProjectInquiryData>({
    clientName: '',
    businessName: '',
    email: '',
    phone: '',
    projectType: 'Advance Website (₹8K–10K)',
    budgetRange: '₹8,000 – ₹10,000 (Advance)',
    timeline: '7–10 Business Days',
    description: '',
  });

  const [city, setCity] = useState('Mumbai');

  useEffect(() => {
    if (initialProjectOrService) {
      let matchedBudget = '₹8,000 – ₹10,000 (Advance)';
      if (initialProjectOrService.includes('4,000') || initialProjectOrService.includes('Basic')) {
        matchedBudget = '₹4,000 – ₹5,000 (Basic)';
      } else if (initialProjectOrService.includes('8,000') || initialProjectOrService.includes('Advance')) {
        matchedBudget = '₹8,000 – ₹10,000 (Advance)';
      } else if (initialProjectOrService.includes('15,000') || initialProjectOrService.includes('High Level')) {
        matchedBudget = '₹15,000 – ₹20,000 (High Level)';
      } else if (initialProjectOrService.includes('30,000') || initialProjectOrService.includes('Unbelievable')) {
        matchedBudget = '₹30,000 – ₹35,000 (Unbelievable Flagship)';
      }

      setFormData((prev) => ({
        ...prev,
        budgetRange: matchedBudget,
        description: `Inquiry regarding: ${initialProjectOrService}`,
      }));
    }
  }, [initialProjectOrService]);

  if (!isOpen) return null;

  const projectTypes = [
    'Basic Website (₹4,000–₹5,000)',
    'Advance Website (₹8,000–₹10,000)',
    'High Level Portal / D2C (₹15,000–₹20,000)',
    'Unbelievable Flagship (₹30,000–₹35,000)',
    'Dining & Restaurant Flagship',
    'Specialty Cafe & Roastery Store',
    'Artisanal Bakery & Patisserie',
    'High-Velocity D2C E-commerce'
  ];

  const budgetRanges = [
    '₹4,000 – ₹5,000 (Basic)',
    '₹8,000 – ₹10,000 (Advance)',
    '₹15,000 – ₹20,000 (High Level)',
    '₹30,000 – ₹35,000 (Unbelievable Flagship)',
    '₹35,000+ (Custom Enterprise)'
  ];

  const timelines = [
    'Rapid Kickoff (3–5 Days)',
    '1–2 Weeks (Standard Sprint)',
    '2–4 Weeks (Full Build)',
    'Flexible Schedule',
  ];

  const indianCities = [
    'Mumbai',
    'Delhi NCR',
    'Bengaluru',
    'Hyderabad',
    'Pune',
    'Chennai',
    'Kolkata',
    'Ahmedabad',
    'Jaipur',
    'Goa',
    'Other Pan-India'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const savedInquiries = JSON.parse(localStorage.getItem('webcrafter_inquiries') || '[]');
      savedInquiries.push({ ...formData, city, submittedAt: new Date().toISOString() });
      localStorage.setItem('webcrafter_inquiries', JSON.stringify(savedInquiries));
    }, 900);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello WebCrafter Studio! I would like to inquire about a project.\nName: ${formData.clientName || 'Partner'}\nBusiness: ${formData.businessName || 'Business'}\nType: ${formData.projectType}\nBudget Bracket: ${formData.budgetRange}\nCity: ${city}`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
  };

  const handleReset = () => {
    setIsSuccess(false);
    setStep(1);
    onClose();
  };

  return (
    <div 
      id="project-inquiry-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[#090b10] border border-white/20 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#11131c] px-6 sm:px-8 py-5 border-b border-white/10 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-ping" />
              <span className="text-xs font-mono text-[#ccff00] font-bold uppercase tracking-wider">
                WEBCRAFTER PRIVATE STUDIO
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-0.5">
              Commission an Engagement
            </h3>
          </div>

          <button
            id="inquiry-modal-close-btn"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {isSuccess ? (
            /* Success State */
            <div className="text-center py-10 space-y-6 animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-3xl bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] flex items-center justify-center mx-auto shadow-2xl shadow-[#ccff00]/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Brief Received Successfully
                </h4>
                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  Our principal partner will review your requirements and respond within 4 business hours with an architectural roadmap and calendar link.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#11131c] border border-white/10 max-w-sm mx-auto text-xs font-mono text-left space-y-1.5 text-zinc-300">
                <div><span className="text-zinc-500">Target Scale:</span> {formData.projectType}</div>
                <div><span className="text-zinc-500">Budget Bracket:</span> {formData.budgetRange} (₹)</div>
                <div><span className="text-zinc-500">Location:</span> {city}, India</div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleWhatsAppDirect}
                  className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Immediately on WhatsApp</span>
                </button>

                <button
                  onClick={handleReset}
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Return to Studio
                </button>
              </div>
            </div>
          ) : (
            /* Multi-step or Tabbed Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step indicator */}
              <div className="flex items-center justify-between text-xs font-mono border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full ${step === 1 ? 'bg-[#ccff00] text-black font-bold' : 'bg-white/10 text-zinc-400'}`}>
                    1. Architecture Scope
                  </span>
                  <span className="text-zinc-600">→</span>
                  <span className={`px-2.5 py-0.5 rounded-full ${step === 2 ? 'bg-[#ccff00] text-black font-bold' : 'bg-white/10 text-zinc-400'}`}>
                    2. Business Coordinates
                  </span>
                </div>

                <span className="text-zinc-500 font-mono">INR (₹) Billing</span>
              </div>

              {step === 1 ? (
                /* Step 1: Project Scope & Budget in ₹ */
                <div className="space-y-6">
                  {/* Category Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-300">Select Practice Category</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          className={`p-3 rounded-2xl text-xs text-left font-medium border transition-all cursor-pointer ${
                            formData.projectType === type
                              ? 'bg-[#151824] border-[#ccff00] text-white shadow-md shadow-[#ccff00]/10'
                              : 'bg-white/5 border-transparent text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Bracket in ₹ */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-300">Estimated Project Investment Bracket</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {budgetRanges.map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setFormData({ ...formData, budgetRange: range })}
                          className={`p-3 rounded-2xl text-xs font-mono text-left border transition-all cursor-pointer ${
                            formData.budgetRange === range
                              ? 'bg-[#151824] border-[#ccff00] text-[#ccff00] font-bold'
                              : 'bg-white/5 border-transparent text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Indian City Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#ccff00]" />
                      <span>Primary Business Metro / City</span>
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#11131c] border border-white/10 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-[#ccff00]"
                    >
                      {indianCities.map((c) => (
                        <option key={c} value={c} className="bg-[#11131c] text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full py-4 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl shadow-[#ccff00]/25 active:scale-95"
                    >
                      <span>Continue to Contact Info</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                /* Step 2: Contact Details */
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#ccff00]" />
                        <span>Your Name *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Vikram Singhania"
                        value={formData.clientName}
                        onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                        className="w-full bg-[#11131c] border border-white/10 rounded-2xl p-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ccff00]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-[#ccff00]" />
                        <span>Brand / Business Name *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Olive Bar & Kitchen"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className="w-full bg-[#11131c] border border-white/10 rounded-2xl p-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ccff00]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#ccff00]" />
                        <span>Work Email *</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="vikram@brand.in"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#11131c] border border-white/10 rounded-2xl p-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ccff00]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#ccff00]" />
                        <span>Phone / WhatsApp (+91) *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#11131c] border border-white/10 rounded-2xl p-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ccff00]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300">
                      Project Objective / Key Features Needed
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Looking to build a flagship website for our 3 restaurant outlets in Mumbai with WhatsApp table reservations, interactive menu, and 0.4s load speed."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-[#11131c] border border-white/10 rounded-2xl p-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>

                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Non-Disclosure & Data Confidentiality guaranteed. GST invoicing provided.</span>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-mono transition-colors cursor-pointer"
                    >
                      ← Back
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-4 rounded-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xl shadow-[#ccff00]/25 active:scale-95 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Processing Brief...</span>
                      ) : (
                        <>
                          <span>Submit Project Brief</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
