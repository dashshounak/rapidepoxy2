import React, { useState, useRef, useCallback } from 'react';
import { Sliders, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      let percentage = (x / rect.width) * 100;
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;
      setSliderPos(percentage);
    },
    []
  );

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  return (
    <section className="py-20 bg-[#0B0C0A] border-t border-[#20221F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#20221F] border border-[#30332E] rounded-full mb-4">
            <Sliders className="w-3.5 h-3.5 text-[#B39A62]" />
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#D8D5C9]">
              INTERACTIVE TRANSFORMATION
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-none mb-4">
            FROM CONCRETE <br />
            <span className="text-[#3F4A32]">TO CONVERSATION STARTER.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#777A72] font-light">
            Slide to see how our industrial diamond grinding and multi-layer polyaspartic epoxy system elevates raw, oil-stained concrete into a pristine automotive sanctuary.
          </p>
        </div>

        {/* Interactive Before / After Slider Container */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={handleTouchMove}
          className="relative w-full h-[380px] sm:h-[500px] md:h-[600px] rounded-xl overflow-hidden border border-[#30332E] shadow-2xl cursor-ew-resize select-none group"
        >
          
          {/* AFTER Image (Full background layer) */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="/src/assets/images/rapidepoxy_after_1786522786229.jpg"
              alt="After - Rapidepoxy High Gloss Epoxy Garage Floor"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* After Tag Label */}
            <div className="absolute top-6 right-6 z-20 px-4 py-2 bg-[#293021]/90 border border-[#3F4A32] rounded text-xs font-mono font-bold tracking-[0.2em] text-[#F2F0E8] backdrop-blur-md shadow-lg flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#B39A62]" />
              <span>AFTER — RAPIDEPOXY FINISH</span>
            </div>
          </div>

          {/* BEFORE Image (Clipped overlay layer) */}
          <div
            className="absolute top-0 bottom-0 left-0 overflow-hidden z-10"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="relative w-full h-full min-w-[100vw] sm:min-w-[1200px]">
              <img
                src="/src/assets/images/rapidepoxy_before_1786522769934.jpg"
                alt="Before - Stained Dusty Concrete Garage Floor"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Before Tag Label */}
              <div className="absolute top-6 left-6 z-20 px-4 py-2 bg-[#0B0C0A]/90 border border-[#30332E] rounded text-xs font-mono font-bold tracking-[0.2em] text-[#777A72] backdrop-blur-md shadow-lg flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                <span>BEFORE — RAW CONCRETE</span>
              </div>
            </div>
          </div>

          {/* Draggable Divider Handle Line */}
          <div
            className="absolute top-0 bottom-0 z-30 w-1 bg-[#B39A62] shadow-[0_0_15px_rgba(179,154,98,0.8)]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0B0C0A] border-2 border-[#B39A62] flex items-center justify-center text-[#B39A62] shadow-2xl transition-transform group-hover:scale-110">
              <Sliders className="w-5 h-5" />
            </div>
          </div>

        </div>

        {/* Feature Matrix Breakdown Table */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#20221F] border border-[#30332E] rounded-lg">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#777A72] block mb-1">SURFACE RESISTANCE</span>
            <h4 className="text-base font-bold text-[#F2F0E8] uppercase tracking-wider mb-2">OIL & AUTOMOTIVE SPILLS</h4>
            <p className="text-xs text-[#D8D5C9] font-light leading-relaxed">
              Raw concrete absorbs engine oil, brake fluid, and battery acid permanently. Rapidepoxy polyaspartic barrier repels fluids for effortless wipedown.
            </p>
          </div>

          <div className="p-6 bg-[#20221F] border border-[#3F4A32] rounded-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-[#3F4A32] text-[9px] font-mono font-bold uppercase text-[#F2F0E8] rounded-bl">
              ENGINEERED
            </div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#B39A62] block mb-1">MECHANICAL BOND</span>
            <h4 className="text-base font-bold text-[#F2F0E8] uppercase tracking-wider mb-2">HOT TIRE PICKUP PROOF</h4>
            <p className="text-xs text-[#D8D5C9] font-light leading-relaxed">
              Hot high-performance tires melt cheap garage paints. Our 100% solids epoxy fuses deep into the concrete profile to prevent peeling under hot rubber.
            </p>
          </div>

          <div className="p-6 bg-[#20221F] border border-[#30332E] rounded-lg">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#777A72] block mb-1">MAINTENANCE</span>
            <h4 className="text-base font-bold text-[#F2F0E8] uppercase tracking-wider mb-2">DUST-FREE CLEANLINESS</h4>
            <p className="text-xs text-[#D8D5C9] font-light leading-relaxed">
              Unsealed concrete constantly generates concrete lime dust that sits on car paint. Epoxy seals 100% of concrete pores for a clean-room garage experience.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
