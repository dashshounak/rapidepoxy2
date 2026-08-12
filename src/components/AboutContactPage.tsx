import React, { useState } from 'react';
import { MessageSquare, Phone, Mail, ShieldCheck, MapPin, Clock, ExternalLink, ChevronRight, CheckCircle2, User, Award, Wrench, ArrowUpRight, Send } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

interface AboutContactPageProps {
  preselectedPackage?: string;
  preselectedFinish?: string;
  onOpenCalculator: () => void;
  initialTab?: 'about' | 'contact' | 'whatsapp';
}

export const AboutContactPage: React.FC<AboutContactPageProps> = ({
  preselectedPackage,
  preselectedFinish,
  onOpenCalculator,
  initialTab = 'about',
}) => {
  const [activeTab, setActiveTab] = useState<'about' | 'contact' | 'whatsapp'>(initialTab);
  const [whatsappTemplate, setWhatsappTemplate] = useState<string>('Double Garage Package Quote');

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const whatsappPhoneNumber = '15557274337'; // Demo business number format

  const getWhatsappUrl = () => {
    const text = encodeURIComponent(
      `Hello Rapidepoxy! I am interested in an estimate for a ${whatsappTemplate}. Could you please share availability and pricing details?`
    );
    return `https://wa.me/${whatsappPhoneNumber}?text=${text}`;
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      {/* Header & Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#777A72] mb-4 font-mono">
          <a href="#" className="hover:text-[#B39A62] transition-colors">Rapidepoxy.com</a>
          <span>/</span>
          <span className="text-[#B39A62]">About & Contact Us</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#30332E] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3F4A32]/30 border border-[#3F4A32] rounded text-[11px] font-mono text-[#B39A62] uppercase tracking-widest mb-3">
              <User className="w-3.5 h-3.5" />
              <span>BRANCH 5 — ABOUT & CONTACT US</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-sora tracking-tight text-[#F2F0E8] uppercase">
              ABOUT THE <span className="text-[#3F4A32]">OWNER & INQUIRIES</span>
            </h1>
            <p className="mt-3 text-base text-[#D8D5C9] max-w-2xl font-light leading-relaxed">
              Meet the craftsman behind Rapidepoxy, explore our automotive passion, or reach out instantly via WhatsApp, phone, or direct online inquiry form.
            </p>
          </div>

          {/* Tab Navigation Switches */}
          <div className="flex flex-wrap gap-2 bg-[#20221F] p-1.5 border border-[#30332E] rounded-lg">
            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                activeTab === 'about'
                  ? 'bg-[#3F4A32] text-[#F2F0E8] font-bold border border-[#B39A62]/40'
                  : 'text-[#777A72] hover:text-[#F2F0E8]'
              }`}
            >
              About the Owner
            </button>
            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === 'whatsapp'
                  ? 'bg-[#25D366]/20 text-[#25D366] font-bold border border-[#25D366]/50'
                  : 'text-[#777A72] hover:text-[#25D366]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp Inquiry</span>
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                activeTab === 'contact'
                  ? 'bg-[#3F4A32] text-[#F2F0E8] font-bold border border-[#B39A62]/40'
                  : 'text-[#777A72] hover:text-[#F2F0E8]'
              }`}
            >
              Quote & Contact Form
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 5.1: ABOUT THE OWNER */}
      {activeTab === 'about' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Owner Profile Hero Grid */}
          <div className="bg-[#20221F] border border-[#30332E] rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
            <div className="lg:col-span-5 relative">
              <div className="aspect-square rounded-xl overflow-hidden border-2 border-[#3F4A32] relative shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                  alt="Marcus Vance - Founder of Rapidepoxy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0A] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 bg-[#0B0C0A]/90 p-3 rounded border border-[#30332E] text-center">
                  <span className="text-xs font-mono font-bold text-[#F2F0E8] uppercase tracking-wider block">
                    MARCUS VANCE
                  </span>
                  <span className="text-[10px] font-mono text-[#B39A62] uppercase tracking-widest block">
                    FOUNDER & MASTER COATING CRAFTSMAN
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3F4A32]/40 border border-[#3F4A32] rounded text-xs font-mono text-[#B39A62] uppercase tracking-widest">
                <Award className="w-3.5 h-3.5" />
                <span>12+ YEARS AUTOMOTIVE COATING EXPERIENCE</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black font-sora uppercase text-[#F2F0E8] leading-tight">
                "A CAR ENTHUSIAST’S GARAGE SHOULD BE AS <span className="text-[#3F4A32]">IMMACULATE</span> AS THE CAR INSIDE."
              </h2>

              <p className="text-sm text-[#D8D5C9] font-light leading-relaxed">
                Rapidepoxy was founded by Marcus Vance out of pure frustration with generic epoxy installers who cut corners with acid washing instead of diamond grinding. As a lifelong car collector and track enthusiast, Marcus built Rapidepoxy to bring industrial-grade coating standards to private automotive garages.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#0B0C0A] border border-[#30332E] rounded-lg">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B39A62] uppercase mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#3F4A32]" />
                    <span>ZERO ACID WASHING</span>
                  </div>
                  <p className="text-xs text-[#777A72]">
                    We use 100% planetary diamond grinding machines with HEPA dust extraction to guarantee mechanical concrete bond.
                  </p>
                </div>

                <div className="p-4 bg-[#0B0C0A] border border-[#30332E] rounded-lg">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B39A62] uppercase mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#3F4A32]" />
                    <span>UV POLYASPARTIC SHIELD</span>
                  </div>
                  <p className="text-xs text-[#777A72]">
                    Every installation is sealed with a dual UV-stable topcoat resistant to hot tires, brake fluid, and road salts.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#30332E] flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setActiveTab('whatsapp')}
                  className="px-5 py-2.5 bg-[#25D366] text-[#0B0C0A] font-sora font-bold text-xs uppercase tracking-widest rounded flex items-center gap-2 hover:bg-[#1eb956] transition-all shadow-lg"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat with Marcus on WhatsApp</span>
                </button>
                <button
                  onClick={() => setActiveTab('contact')}
                  className="px-5 py-2.5 bg-[#3F4A32] text-[#F2F0E8] font-sora font-bold text-xs uppercase tracking-widest rounded border border-[#B39A62]/40 hover:bg-[#293021] transition-all"
                >
                  Request Online Estimate
                </button>
              </div>
            </div>
          </div>

          {/* Craftsman Guarantee Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#20221F] border border-[#30332E] rounded-xl space-y-3">
              <ShieldCheck className="w-8 h-8 text-[#B39A62]" />
              <h3 className="text-base font-bold font-sora text-[#F2F0E8] uppercase">
                100% Precision Guarantee
              </h3>
              <p className="text-xs text-[#D8D5C9] font-light leading-relaxed">
                Marcus personally oversees concrete preparation and flake distribution on every single project to ensure zero peeling.
              </p>
            </div>

            <div className="p-6 bg-[#20221F] border border-[#30332E] rounded-xl space-y-3">
              <Wrench className="w-8 h-8 text-[#3F4A32]" />
              <h3 className="text-base font-bold font-sora text-[#F2F0E8] uppercase">
                Commercial Equipment
              </h3>
              <p className="text-xs text-[#D8D5C9] font-light leading-relaxed">
                Equipped with heavy 300-lb planetary grinders and industrial moisture barrier sealers.
              </p>
            </div>

            <div className="p-6 bg-[#20221F] border border-[#30332E] rounded-xl space-y-3">
              <Clock className="w-8 h-8 text-[#B39A62]" />
              <h3 className="text-base font-bold font-sora text-[#F2F0E8] uppercase">
                Fast 24-Hour Return
              </h3>
              <p className="text-xs text-[#D8D5C9] font-light leading-relaxed">
                Step back into your garage within 12 hours for foot traffic and 24-36 hours for full vehicle parking.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5.2: INQUIRY REDIRECT TO WHATSAPP */}
      {activeTab === 'whatsapp' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#20221F] border border-[#25D366]/40 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#25D366]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#25D366]/20 border border-[#25D366] flex items-center justify-center text-[#25D366]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#25D366] font-bold block">
                  FASTEST RESPONSE CHANNEL
                </span>
                <h2 className="text-2xl sm:text-3xl font-black font-sora text-[#F2F0E8] uppercase">
                  DIRECT WHATSAPP INQUIRY
                </h2>
              </div>
            </div>

            <p className="text-sm text-[#D8D5C9] font-light leading-relaxed mb-8">
              Send us photo of your current garage floor or ask a quick question. Our lead coating team typically responds within <span className="text-[#25D366] font-semibold">15 minutes</span> on WhatsApp.
            </p>

            {/* Template Selector */}
            <div className="space-y-4 mb-8">
              <label className="text-xs font-mono uppercase tracking-wider text-[#777A72] block">
                Select Your Inquiry Topic for WhatsApp:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Single Car Garage Package Quote',
                  'Double Car Garage Package Quote',
                  'Triple Car Garage Package Quote',
                  'Commercial Automotive Workshop Bay',
                  '3D Metallic Liquid Epoxy Design',
                  'Schedule On-Site Diamond Prep Inspection',
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setWhatsappTemplate(item)}
                    className={`p-3 text-left rounded-lg border text-xs font-mono transition-all flex items-center justify-between ${
                      whatsappTemplate === item
                        ? 'bg-[#25D366]/20 border-[#25D366] text-[#F2F0E8] font-bold'
                        : 'bg-[#0B0C0A] border-[#30332E] text-[#777A72] hover:text-[#D8D5C9]'
                    }`}
                  >
                    <span>{item}</span>
                    {whatsappTemplate === item && <CheckCircle2 className="w-4 h-4 text-[#25D366]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp Message Preview */}
            <div className="bg-[#0B0C0A] border border-[#30332E] p-4 rounded-lg mb-8 font-mono text-xs">
              <span className="text-[#777A72] block mb-1">PREFILLED MESSAGE PREVIEW:</span>
              <p className="text-[#25D366]">
                "Hello Rapidepoxy! I am interested in an estimate for a <span className="underline font-bold">{whatsappTemplate}</span>. Could you please share availability and pricing details?"
              </p>
            </div>

            {/* Action Launch Button */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href={getWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 py-4 px-8 bg-[#25D366] hover:bg-[#1eb956] text-[#0B0C0A] font-sora font-extrabold text-sm uppercase tracking-widest rounded-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-[#25D366]/20"
              >
                <MessageSquare className="w-5 h-5" />
                <span>OPEN IN WHATSAPP NOW</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={() => setActiveTab('contact')}
                className="w-full sm:w-auto py-4 px-6 bg-[#30332E] hover:bg-[#3F4A32] text-[#F2F0E8] font-sora text-xs uppercase tracking-wider rounded-lg border border-[#30332E]"
              >
                Or Use Web Form
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-[#30332E] flex flex-wrap items-center justify-between text-xs text-[#777A72] font-mono gap-2">
              <span>Direct Hotline: +1 (555) 727-4337</span>
              <span>Available Mon - Sat (7:00 AM - 7:00 PM)</span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5.3: DIRECT ONLINE QUOTE FORM */}
      {activeTab === 'contact' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteForm
            preselectedPackage={preselectedPackage || 'Double'}
            preselectedFinish={preselectedFinish || 'Rapide Olive Signature'}
          />
        </div>
      )}
    </div>
  );
};
