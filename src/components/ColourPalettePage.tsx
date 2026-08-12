import React, { useState } from 'react';
import { Palette, Check, Sparkles, Filter, ChevronRight, Eye } from 'lucide-react';
import { FINISHES, FinishOption } from '../data/finishes';

interface ColourPalettePageProps {
  onSelectFinishForQuote: (finishName: string) => void;
  onOpenCalculator: () => void;
}

export const ColourPalettePage: React.FC<ColourPalettePageProps> = ({
  onSelectFinishForQuote,
  onOpenCalculator,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [previewFinishModal, setPreviewFinishModal] = useState<FinishOption | null>(null);

  const categories = ['All', 'Olive', 'Charcoal', 'Graphite', 'Slate', 'Sandstone', 'Metallic'];

  const filteredFinishes = selectedCategory === 'All'
    ? FINISHES
    : FINISHES.filter(f => f.category.toLowerCase().includes(selectedCategory.toLowerCase()) || f.name.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="pt-28 pb-24 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#B39A62] tracking-widest mb-3">
            <span>RAPIDEPOXY.COM</span>
            <span>/</span>
            <span className="text-[#F2F0E8]">COLOUR PALETTE & DESIGNS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-[#F2F0E8] leading-tight mb-4">
            FEW COLOURS & <br />
            <span className="text-[#3F4A32]">SIGNATURE DESIGNS</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777A72] max-w-3xl font-light leading-relaxed">
            Explore our curated color matrix ranging from Earthy Olive and Gunmetal Charcoal to Liquid Metallic brass. Designed specifically for garage luxury, heavy vehicle traffic, and high-contrast ambient lighting.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-[#30332E]">
          <div className="flex items-center gap-2 mr-3 text-xs font-mono text-[#777A72] uppercase font-semibold">
            <Filter className="w-3.5 h-3.5 text-[#B39A62]" />
            <span>FILTER PALETTE:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#3F4A32] text-[#F2F0E8] font-bold border border-[#B39A62]/60 shadow-md'
                  : 'bg-[#20221F] text-[#777A72] border border-[#30332E] hover:border-[#777A72] hover:text-[#D8D5C9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Finish Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredFinishes.map((finish) => (
            <div
              key={finish.id}
              className="group bg-[#20221F] border border-[#30332E] rounded-xl overflow-hidden hover:border-[#3F4A32] transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Image & Overlay */}
                <div className="relative h-56 overflow-hidden bg-[#0B0C0A]">
                  <img
                    src={finish.imageUrl}
                    alt={finish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20221F] via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#0B0C0A]/90 border border-[#30332E] rounded text-[10px] font-mono text-[#B39A62] font-bold uppercase tracking-wider">
                    {finish.category}
                  </div>

                  <button
                    onClick={() => setPreviewFinishModal(finish)}
                    className="absolute bottom-3 right-3 p-2 bg-[#0B0C0A]/80 hover:bg-[#3F4A32] text-[#D8D5C9] hover:text-[#F2F0E8] rounded border border-[#30332E] transition-all"
                    aria-label="Inspect finish detail"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-xl font-black font-mono uppercase text-[#F2F0E8] mb-1">
                    {finish.name}
                  </h3>
                  <p className="text-xs text-[#777A72] font-light leading-relaxed mb-4">
                    {finish.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 p-3 bg-[#0B0C0A] border border-[#30332E] rounded text-[10px] font-mono mb-4">
                    <div>
                      <span className="text-[#777A72] block">FLAKE DENSITY</span>
                      <span className="text-[#F2F0E8] font-bold">{finish.flakeDensity}</span>
                    </div>
                    <div>
                      <span className="text-[#777A72] block">GLOSS RATING</span>
                      <span className="text-[#B39A62] font-bold">{finish.glossLevel}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6 pt-0">
                <button
                  onClick={() => onSelectFinishForQuote(finish.name)}
                  className="w-full py-3 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#293021] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>SELECT FOR QUOTE</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#B39A62] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Colour Request Box */}
        <div className="p-8 bg-[#20221F] border border-[#3F4A32] rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-[#0B0C0A] border border-[#3F4A32] flex items-center justify-center text-[#B39A62] shrink-0">
              <Palette className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-mono uppercase text-[#F2F0E8] mb-1">
                NEED A CUSTOM RAL COLOR OR SPECIFIC CHIP MIX?
              </h3>
              <p className="text-xs text-[#777A72] font-light">
                We accommodate custom corporate showroom colors, dual-tone borders, and custom vinyl chip percentages.
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectFinishForQuote('Custom RAL Color Request')}
            className="px-6 py-3 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 rounded font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#293021] shrink-0 transition-all cursor-pointer"
          >
            REQUEST CUSTOM COLOUR
          </button>
        </div>

      </div>

      {/* Quick Inspection Modal */}
      {previewFinishModal && (
        <div className="fixed inset-0 z-50 bg-[#0B0C0A]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#20221F] border border-[#30332E] rounded-xl max-w-lg w-full p-6 shadow-2xl relative">
            <div className="relative h-64 rounded-lg overflow-hidden mb-4">
              <img
                src={previewFinishModal.imageUrl}
                alt={previewFinishModal.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-black font-mono text-[#F2F0E8] uppercase mb-2">
              {previewFinishModal.name}
            </h3>
            <p className="text-xs text-[#D8D5C9] font-light mb-6">
              {previewFinishModal.description}
            </p>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#30332E]">
              <button
                onClick={() => setPreviewFinishModal(null)}
                className="px-4 py-2 text-xs font-mono uppercase text-[#777A72]"
              >
                CLOSE
              </button>
              <button
                onClick={() => {
                  onSelectFinishForQuote(previewFinishModal.name);
                  setPreviewFinishModal(null);
                }}
                className="px-6 py-2.5 bg-[#3F4A32] text-[#F2F0E8] rounded text-xs font-mono uppercase font-bold"
              >
                APPLY TO QUOTE
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
