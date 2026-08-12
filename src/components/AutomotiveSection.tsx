import React from 'react';
import { ChevronRight, Shield, Sparkles } from 'lucide-react';

interface AutomotiveSectionProps {
  onOpenQuote: () => void;
}

export const AutomotiveSection: React.FC<AutomotiveSectionProps> = ({ onOpenQuote }) => {
  return (
    <section className="relative py-28 bg-[#0B0C0A] overflow-hidden border-t border-[#20221F]">
      
      {/* Background Automotive Showcase Image with Dark Gradient Mask */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/rapidepoxy_automotive_1786522809445.jpg"
          alt="Luxury supercar on Rapidepoxy floor"
          className="w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0A] via-[#0B0C0A]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0A] via-transparent to-[#0B0C0A]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-[#20221F] border border-[#3F4A32] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#B39A62]" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D8D5C9] font-bold">
              HOMES, BASEMENTS, SHOWROOMS & GARAGES
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-[0.95] mb-6">
            YOUR SPACE DESERVES PERFECTION. <br />
            <span className="text-[#3F4A32]">WHY SETTLE FOR ORDINARY CONCRETE?</span>
          </h2>

          <p className="text-base sm:text-lg text-[#D8D5C9] font-light leading-relaxed mb-8">
            Whether it's your home living space, basement, patio, commercial showroom, or high-end garage—our multi-layer epoxy systems transform dusty, cracked concrete into seamless, durable luxury.
          </p>

          <button
            onClick={onOpenQuote}
            className="px-8 py-4 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded font-mono font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#293021] hover:border-[#B39A62] transition-all shadow-2xl shadow-[#3F4A32]/50 flex items-center gap-3 group cursor-pointer"
          >
            <span>UPGRADE YOUR FLOORS</span>
            <ChevronRight className="w-4 h-4 text-[#B39A62] group-hover:translate-x-1 transition-transform" />
          </button>

        </div>
      </div>

    </section>
  );
};
