import React from 'react';
import { User, ShieldCheck, Award, Wrench, Check, Clock, Phone, MessageSquare } from 'lucide-react';

interface AboutOwnerPageProps {
  onOpenCalculator: () => void;
  onOpenContactWhatsapp: () => void;
}

export const AboutOwnerPage: React.FC<AboutOwnerPageProps> = ({
  onOpenCalculator,
  onOpenContactWhatsapp,
}) => {
  return (
    <div className="pt-28 pb-24 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#B39A62] tracking-widest mb-3">
            <span>RAPIDEPOXY.COM</span>
            <span>/</span>
            <span className="text-[#F2F0E8]">ABOUT THE OWNER</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-[#F2F0E8] leading-tight mb-4">
            CRAFTSMANSHIP & <br />
            <span className="text-[#3F4A32]">FOUNDER PROFILE</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777A72] max-w-3xl font-light leading-relaxed">
            Meet Marcus Vance, Founder & Lead Application Master at Rapidepoxy. Dedicated to zero-compromise surface preparation, heavy diamond planetary grinding, and lifetime guaranteed epoxy coatings.
          </p>
        </div>

        {/* Owner Bio Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Owner Image / Card */}
          <div className="lg:col-span-5 bg-[#20221F] border border-[#30332E] p-6 rounded-2xl shadow-2xl relative">
            <div className="relative h-96 rounded-xl overflow-hidden mb-6 bg-[#0B0C0A]">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
                alt="Marcus Vance Founder"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#20221F] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#0B0C0A]/90 border border-[#30332E] rounded-lg">
                <span className="text-[10px] font-mono text-[#B39A62] uppercase tracking-widest block font-bold">
                  FOUNDER & CHIEF APPLICATOR
                </span>
                <span className="text-lg font-black font-mono text-[#F2F0E8] block">
                  MARCUS VANCE
                </span>
                <span className="text-[11px] font-mono text-[#777A72] block">
                  12+ Years Concrete Surface Specialist
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center text-xs font-mono">
              <div className="p-3 bg-[#0B0C0A] border border-[#30332E] rounded">
                <span className="text-[#B39A62] font-black text-lg block">100%</span>
                <span className="text-[#777A72] text-[10px] uppercase">DIAMOND PREP</span>
              </div>
              <div className="p-3 bg-[#0B0C0A] border border-[#30332E] rounded">
                <span className="text-[#B39A62] font-black text-lg block">LIFETIME</span>
                <span className="text-[#777A72] text-[10px] uppercase">BOND WARRANTY</span>
              </div>
            </div>
          </div>

          {/* Owner Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block px-3 py-1 bg-[#3F4A32]/40 border border-[#B39A62]/50 text-[#B39A62] text-[10px] font-mono font-bold tracking-widest uppercase rounded">
              MEET THE OWNER
            </div>

            <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#F2F0E8] leading-tight">
              "WE NEVER ACID ETCH. WE GRIND CONCRETE FOR A LIFETIME BOND."
            </h2>

            <p className="text-sm text-[#D8D5C9] font-light leading-relaxed">
              When I founded Rapidepoxy, I saw too many homeowners being sold DIY acid-etching kits or quick-coat painters who skipped real surface profiling. Acid washing leaves moisture trapped deep in concrete pores, causing topcoats to bubble and peel within 18 months.
            </p>

            <p className="text-sm text-[#D8D5C9] font-light leading-relaxed">
              At Rapidepoxy, every single residential, commercial, and garage job is personally overseen by me. We invest in 800lb heavy planetary diamond grinding equipment equipped with HEPA vacuum dust extraction. We open concrete pores to an exact CSP 2-3 mechanical profile before applying a single drop of 100% solids epoxy.
            </p>

            {/* Core Commitments */}
            <div className="space-y-3 pt-2">
              {[
                'Zero Acid Etching - Only Heavy Industrial Planetary Grinding',
                '100% High-Build Solids Base Coats (No diluted water-based epoxies)',
                'Dual Polyaspartic UV Topcoats (Never turns yellow or peels under hot tires)',
                'Clean 24-Hour Return to Service Guarantee',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded bg-[#3F4A32] border border-[#B39A62]/50 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#F2F0E8]" />
                  </div>
                  <span className="text-xs font-mono text-[#F2F0E8] font-bold">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#30332E] flex flex-wrap gap-4">
              <button
                onClick={onOpenContactWhatsapp}
                className="px-6 py-3.5 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 rounded font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#293021] transition-all flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>TALK DIRECTLY TO MARCUS</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
