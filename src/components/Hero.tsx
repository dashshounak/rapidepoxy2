import React, { useState } from 'react';
import { Shield, ChevronRight, Award, Sparkles, CheckCircle2, Home, Building2, Warehouse, Compass, Calculator } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
  onExploreFinishes: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote, onExploreFinishes }) => {
  const [selectedSpace, setSelectedSpace] = useState<'home' | 'basement' | 'garage' | 'commercial'>('home');

  const spaces = [
    { id: 'home', label: 'Residential Homes', desc: 'Living areas, kitchens & interiors', icon: Home, highlight: '100% Odorless & Seamless' },
    { id: 'basement', label: 'Basements & Patios', desc: 'Moisture-sealed high gloss', icon: Compass, highlight: '100% Waterproof Shield' },
    { id: 'garage', label: 'Custom Garages', desc: 'Heavy vehicle & oil resistant', icon: Warehouse, highlight: 'Polyaspartic UV Guard' },
    { id: 'commercial', label: 'Commercial & Retail', desc: 'Heavy foot traffic & durability', icon: Building2, highlight: 'High Traffic Certified' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-20 pb-12 overflow-hidden bg-[#0B0C0A]">
      
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/rapidepoxy_hero_1786522751303.jpg"
          alt="Luxury floor with high gloss epoxy finish"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0A] via-[#0B0C0A]/80 to-[#0B0C0A]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0A] via-transparent to-[#0B0C0A]/70" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-14 flex-1 flex flex-col justify-center">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Headline & Description Column */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Trust Indicator Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#20221F]/90 border border-[#3F4A32] backdrop-blur-md mb-4 w-fit">
              <Award className="w-3.5 h-3.5 text-[#B39A62]" />
              <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-[0.2em] uppercase text-[#D8D5C9]">
                HOMES • BASEMENTS • GARAGES • COMMERCIAL
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-6xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-[1.05] mb-5">
              ELEVATE YOUR FLOORS. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F2F0E8] via-[#D8D5C9] to-[#3F4A32]">
                HOMES, GARAGES & BEYOND.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base md:text-lg text-[#D8D5C9] max-w-xl font-light leading-relaxed mb-6">
              Industrial-grade epoxy and polyaspartic surface coatings designed for residential interiors, basements, commercial showrooms, and custom garages.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 max-w-md sm:max-w-none mb-8">
              <button
                onClick={onOpenQuote}
                className="px-6 py-3.5 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 rounded-md font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#293021] hover:border-[#B39A62] transition-all shadow-xl shadow-[#3F4A32]/40 flex items-center justify-center gap-2.5 group cursor-pointer"
              >
                <span>GET FREE QUOTE</span>
                <ChevronRight className="w-4 h-4 text-[#B39A62] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreFinishes}
                className="px-6 py-3.5 bg-[#20221F]/90 text-[#D8D5C9] border border-[#30332E] rounded-md font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#30332E] hover:text-[#F2F0E8] hover:border-[#777A72] transition-all backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#B39A62]" />
                <span>EXPLORE FINISHES</span>
              </button>
            </div>

            {/* Key Quick Value Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[#30332E]/60 max-w-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3F4A32] shrink-0" />
                <span className="text-[11px] uppercase tracking-wider text-[#D8D5C9] font-mono">100% Oil & Stain Shield</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3F4A32] shrink-0" />
                <span className="text-[11px] uppercase tracking-wider text-[#D8D5C9] font-mono">Dual Polyaspartic UV Seal</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3F4A32] shrink-0" />
                <span className="text-[11px] uppercase tracking-wider text-[#D8D5C9] font-mono">Heavy Diamond Grind Prep</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3F4A32] shrink-0" />
                <span className="text-[11px] uppercase tracking-wider text-[#D8D5C9] font-mono">10-Year Wear Guarantee</span>
              </div>
            </div>

          </div>

          {/* Interactive Space Selector Panel (Dedicated space for new features) */}
          <div className="lg:col-span-5">
            <div className="bg-[#141613]/90 border border-[#30332E] rounded-2xl p-5 sm:p-6 backdrop-blur-xl shadow-2xl space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#30332E]">
                <div>
                  <span className="text-[9px] font-mono text-[#B39A62] uppercase tracking-[0.2em] font-bold block">
                    APPLICATION SELECTOR
                  </span>
                  <h3 className="text-sm font-mono font-bold text-[#F2F0E8] uppercase">
                    CHOOSE YOUR SPACE
                  </h3>
                </div>
                <div className="px-2.5 py-1 bg-[#3F4A32]/40 border border-[#B39A62]/40 rounded text-[10px] font-mono font-bold text-[#D8D5C9] flex items-center gap-1">
                  <Calculator className="w-3 h-3 text-[#B39A62]" />
                  <span>ESTIMATOR</span>
                </div>
              </div>

              {/* Space Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {spaces.map((sp) => {
                  const Icon = sp.icon;
                  const isSelected = selectedSpace === sp.id;
                  return (
                    <button
                      key={sp.id}
                      onClick={() => setSelectedSpace(sp.id as any)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#3F4A32] border-[#B39A62] text-[#F2F0E8] shadow-lg'
                          : 'bg-[#20221F]/70 border-[#30332E] hover:border-[#777A72] text-[#D8D5C9]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#F2F0E8]' : 'text-[#B39A62]'}`} />
                        <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${isSelected ? 'bg-[#20221F] text-[#B39A62]' : 'bg-[#0B0C0A] text-[#777A72]'}`}>
                          {sp.highlight}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold font-mono uppercase">{sp.label}</h4>
                        <p className="text-[10px] font-mono text-[#D8D5C9]/80 line-clamp-1 mt-0.5">{sp.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Launch Quote Action from Selector */}
              <div className="pt-2">
                <button
                  onClick={onOpenQuote}
                  className="w-full py-3 bg-[#3F4A32] hover:bg-[#293021] text-[#F2F0E8] border border-[#B39A62] rounded-xl font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <span>CALCULATE ESTIMATE FOR {spaces.find(s => s.id === selectedSpace)?.label.toUpperCase()}</span>
                  <ChevronRight className="w-4 h-4 text-[#B39A62]" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Decorative Bottom Line */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6">
        <div className="flex items-center justify-between text-[10px] uppercase font-mono tracking-[0.25em] text-[#777A72]">
          <span>RAPIDEPOXY COATING TECH</span>
          <span className="hidden sm:inline">HIGH PERFORMANCE SURFACE SYSTEMS</span>
          <span>RAPIDEPOXY.COM</span>
        </div>
      </div>

    </section>
  );
};

