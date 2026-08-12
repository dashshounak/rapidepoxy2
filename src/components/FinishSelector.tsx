import React, { useState } from 'react';
import { Sparkles, Check, Eye, ChevronRight, Layers, Paintbrush } from 'lucide-react';
import { FINISHES } from '../data/finishes';
import { FinishOption } from '../types';

interface FinishSelectorProps {
  onSelectFinishForQuote: (finishName: string) => void;
}

export const FinishSelector: React.FC<FinishSelectorProps> = ({ onSelectFinishForQuote }) => {
  const [selectedFinish, setSelectedFinish] = useState<FinishOption>(FINISHES[2]); // Default to Rapide Olive Signature
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Charcoal', 'Graphite', 'Olive', 'Slate', 'Sandstone', 'Custom'];

  const filteredFinishes = activeCategory === 'ALL'
    ? FINISHES
    : FINISHES.filter(f => f.category === activeCategory);

  return (
    <section id="finishes" className="py-24 bg-[#0B0C0A] relative border-t border-[#20221F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B39A62] block mb-2 font-semibold">
            AUTOMOTIVE GRADE SELECTION
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-tight mb-4">
            PICK YOUR FINISH. <br />
            <span className="text-[#3F4A32]">MAKE IT YOURS.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#777A72] font-light leading-relaxed">
            Choose from custom vinyl flake matrixes, industrial quartz, and 3D liquid metallic pigments. Formulated to match your vehicle's aesthetic.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 font-bold shadow-lg'
                  : 'bg-[#20221F] text-[#777A72] border border-[#30332E] hover:text-[#D8D5C9] hover:border-[#777A72]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Finish Chooser Showcase Grid & Interactive Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left Column: Finish Thumbnails Catalog (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredFinishes.map((finish) => {
              const isSelected = selectedFinish.id === finish.id;

              return (
                <div
                  key={finish.id}
                  onClick={() => setSelectedFinish(finish)}
                  className={`p-5 rounded-lg bg-[#20221F] border transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
                    isSelected
                      ? 'border-2 border-[#3F4A32] ring-1 ring-[#B39A62] shadow-xl shadow-[#3F4A32]/30 bg-[#20221F]'
                      : 'border-[#30332E] hover:border-[#777A72] hover:bg-[#20221F]/90'
                  }`}
                >
                  <div>
                    {/* Swatch & Title Bar */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full border border-[#30332E] shadow-inner relative overflow-hidden"
                          style={{
                            background: `linear-gradient(135deg, ${finish.hexColor} 0%, ${finish.secondaryHex} 100%)`
                          }}
                        >
                          {finish.accentHex && (
                            <div
                              className="absolute inset-0 opacity-40"
                              style={{
                                backgroundImage: `radial-gradient(${finish.accentHex} 1px, transparent 1px)`,
                                backgroundSize: '4px 4px'
                              }}
                            />
                          )}
                        </div>
                        <div>
                          <span className="text-[9px] font-mono uppercase text-[#777A72] block">
                            {finish.category}
                          </span>
                          <h4 className="text-sm font-bold text-[#F2F0E8] font-mono tracking-wide">
                            {finish.name}
                          </h4>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-[#3F4A32] text-[#B39A62] flex items-center justify-center">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-[#D8D5C9] font-light leading-relaxed mb-4 line-clamp-2">
                      {finish.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#30332E]/60 flex items-center justify-between text-[10px] font-mono text-[#777A72]">
                    <span>{finish.shineLevel}</span>
                    <span className="text-[#B39A62] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      VIEW SPEC <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Selected Finish Interactive Visualizer Display (5 cols) */}
          <div className="lg:col-span-5 bg-[#20221F] border border-[#30332E] rounded-xl p-6 sm:p-8 sticky top-24 shadow-2xl">
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#B39A62] font-semibold flex items-center gap-1.5">
                <Paintbrush className="w-3.5 h-3.5" />
                SELECTED SPECIFICATION
              </span>
              <span className="px-2.5 py-1 bg-[#0B0C0A] border border-[#3F4A32] rounded text-[10px] font-mono font-bold text-[#F2F0E8]">
                {selectedFinish.category.toUpperCase()}
              </span>
            </div>

            {/* Visualizer Floor Texture Preview Box */}
            <div className="relative h-64 sm:h-72 rounded-lg overflow-hidden border border-[#30332E] mb-6 shadow-2xl group">
              
              {/* Simulated Epoxy Floor Texture Background */}
              <div
                className="absolute inset-0 transition-all duration-500"
                style={{
                  background: `linear-gradient(180deg, ${selectedFinish.secondaryHex} 0%, ${selectedFinish.hexColor} 50%, #0B0C0A 100%)`
                }}
              >
                {/* Flake/Texture overlay effect */}
                <div
                  className="absolute inset-0 opacity-30 mix-blend-overlay"
                  style={{
                    backgroundImage: `radial-gradient(${selectedFinish.accentHex || '#FFFFFF'} 1.5px, transparent 1.5px), radial-gradient(#000000 1.5px, transparent 1.5px)`,
                    backgroundSize: '12px 12px',
                    backgroundPosition: '0 0, 6px 6px'
                  }}
                />
                
                {/* Gloss Light Reflection */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-transparent transform -skew-y-12" />
              </div>

              {/* Car Overlay Graphic inside Visualizer */}
              <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/20 backdrop-blur-[1px]">
                <img
                  src="/src/assets/images/rapidepoxy_hero_1786522751303.jpg"
                  alt="Vehicle on Selected Finish Floor"
                  className="w-full h-full object-cover rounded border border-[#3F4A32]/40 opacity-90 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Finish Name Badge overlay */}
              <div className="absolute bottom-4 left-4 right-4 p-3 bg-[#0B0C0A]/90 border border-[#30332E] rounded backdrop-blur-md flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono uppercase text-[#777A72] block">FINISH</span>
                  <span className="text-sm font-bold text-[#F2F0E8] font-mono">{selectedFinish.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono uppercase text-[#B39A62] block">SHINE</span>
                  <span className="text-xs font-semibold text-[#D8D5C9] font-mono">{selectedFinish.shineLevel}</span>
                </div>
              </div>

            </div>

            {/* Spec Details Table */}
            <div className="space-y-3 mb-6 text-xs font-mono">
              <div className="flex items-center justify-between py-2 border-b border-[#30332E]">
                <span className="text-[#777A72]">FLAKE MATRIX TYPE</span>
                <span className="text-[#F2F0E8] font-semibold">{selectedFinish.flakeType}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[#30332E]">
                <span className="text-[#777A72]">CHEMICAL RESISTANCE</span>
                <span className="text-[#3F4A32] font-bold">100% AUTOMOTIVE SEALED</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[#30332E]">
                <span className="text-[#777A72]">TOPCOAT PROTECTION</span>
                <span className="text-[#F2F0E8] font-semibold">DUAL POLYASPARTIC</span>
              </div>
            </div>

            {/* Select Finish CTA Button */}
            <button
              onClick={() => onSelectFinishForQuote(selectedFinish.name)}
              className="w-full py-4 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded font-mono font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#293021] hover:border-[#B39A62] transition-all shadow-xl shadow-[#3F4A32]/30 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>LOCK IN THIS FINISH FOR QUOTE</span>
              <ChevronRight className="w-4 h-4 text-[#B39A62] group-hover:translate-x-1 transition-transform" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
