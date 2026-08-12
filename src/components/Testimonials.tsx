import React from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { Star, ShieldCheck, Car, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#0B0C0A] relative border-t border-[#20221F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B39A62] block mb-2 font-semibold">
            CLIENT SATISFACTION
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-tight mb-4">
            TRUSTED BY CAR ENTHUSIASTS.
          </h2>
          <p className="text-sm sm:text-base text-[#777A72] font-light leading-relaxed">
            Read how homeowners and collectors transformed their dark concrete garages into showroom sanctuaries.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#20221F] border border-[#30332E] hover:border-[#3F4A32] rounded-xl p-8 transition-all duration-300 relative flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Rating & Verified Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#B39A62]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#B39A62]" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#0B0C0A] border border-[#30332E] rounded text-[9px] font-mono font-bold text-[#3F4A32] uppercase">
                    <ShieldCheck className="w-3 h-3 text-[#3F4A32]" />
                    <span>VERIFIED OWNER</span>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-[#D8D5C9] font-light italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              {/* Author & Vehicle Info */}
              <div className="pt-4 border-t border-[#30332E] flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#F2F0E8] font-mono uppercase">
                    — {t.name}
                  </h4>
                  <span className="text-[10px] font-mono text-[#777A72]">
                    {t.location}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-[#B39A62] block flex items-center gap-1 justify-end">
                    <Car className="w-3 h-3" /> {t.carOwned}
                  </span>
                  <span className="text-[9px] font-mono text-[#777A72] block">
                    {t.garageType} • {t.finishSelected}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
