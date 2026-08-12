import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryItem } from '../types';
import { Maximize2, X, Car, MapPin, Sparkles, Filter } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filters = [
    'ALL',
    'SINGLE GARAGE',
    'DOUBLE GARAGE',
    'TRIPLE GARAGE',
    'AUTOMOTIVE',
    'PREMIUM FINISHES'
  ];

  const filteredItems = activeFilter === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-[#0B0C0A] relative border-t border-[#20221F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B39A62] block mb-2 font-semibold">
            REAL GARAGE TRANSFORMATIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-tight mb-4">
            BUILT FOR CARS. <br />
            <span className="text-[#3F4A32]">FEATURED GALLERY.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#777A72] font-light leading-relaxed">
            Explore our recent client garage transformations featuring Porsche, BMW M, Corvette, and exotic automotive sanctuaries across high-end residences.
          </p>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === filter
                  ? 'bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 font-bold shadow-lg'
                  : 'bg-[#20221F] text-[#777A72] border border-[#30332E] hover:text-[#D8D5C9] hover:border-[#777A72]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative h-80 rounded-lg overflow-hidden bg-[#20221F] border border-[#30332E] hover:border-[#3F4A32] cursor-pointer transition-all duration-300 shadow-xl"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0A] via-[#0B0C0A]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Top Category Badge */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#0B0C0A]/80 border border-[#30332E] rounded text-[9px] font-mono font-bold tracking-widest text-[#B39A62] backdrop-blur-md uppercase">
                {item.category}
              </div>

              {/* Zoom Icon Button */}
              <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded bg-[#0B0C0A]/80 border border-[#30332E] text-[#F2F0E8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Bottom Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <div className="flex items-center gap-2 text-[10px] font-mono text-[#D8D5C9] mb-1">
                  <Car className="w-3 h-3 text-[#B39A62]" />
                  <span>{item.carModel || 'Custom Automotive Bay'}</span>
                </div>
                <h4 className="text-base font-bold text-[#F2F0E8] font-mono leading-snug uppercase mb-1 group-hover:text-[#F2F0E8] transition-colors">
                  {item.title}
                </h4>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#777A72]">
                  <span>FINISH: {item.finishUsed}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Zoom Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-[#0B0C0A]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8">
          <div className="relative max-w-5xl w-full bg-[#20221F] border border-[#30332E] rounded-xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            
            {/* Modal Close Button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0B0C0A] border border-[#30332E] text-[#F2F0E8] hover:text-[#B39A62] flex items-center justify-center focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Preview */}
            <div className="lg:w-2/3 h-80 sm:h-[450px] bg-black relative">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Image Metadata Panel */}
            <div className="lg:w-1/3 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#B39A62] block mb-2 font-semibold">
                  {lightboxItem.category}
                </span>
                <h3 className="text-2xl font-black text-[#F2F0E8] font-mono uppercase leading-snug mb-4">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-[#D8D5C9] font-light leading-relaxed mb-6">
                  {lightboxItem.description}
                </p>

                <div className="space-y-3 text-xs font-mono border-t border-[#30332E] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#777A72]">VEHICLE</span>
                    <span className="text-[#F2F0E8] font-semibold">{lightboxItem.carModel || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#777A72]">FINISH APPLIED</span>
                    <span className="text-[#B39A62] font-semibold">{lightboxItem.finishUsed}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#777A72]">LOCATION</span>
                    <span className="text-[#D8D5C9]">{lightboxItem.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => setLightboxItem(null)}
                  className="w-full py-3 bg-[#3F4A32] text-[#F2F0E8] font-mono font-bold text-xs uppercase tracking-widest rounded hover:bg-[#293021] transition-colors"
                >
                  CLOSE PREVIEW
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
