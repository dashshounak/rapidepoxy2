import React, { useState } from 'react';
import { Shield, Sparkles, Layers, Flame, Droplets, CheckCircle2, ChevronRight, Palette, ArrowUpRight, Zap, Check } from 'lucide-react';
import { finishOptions } from '../data/finishes';
import { FinishOption } from '../types';

interface ProductsPageProps {
  onSelectFinishForQuote: (finishName: string) => void;
  onOpenCalculator: () => void;
  onOpenQuote: () => void;
  initialSection?: 'types-of-epoxy' | 'colour-palette';
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onSelectFinishForQuote,
  onOpenCalculator,
  onOpenQuote,
  initialSection,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeFinishModal, setActiveFinishModal] = useState<FinishOption | null>(null);

  React.useEffect(() => {
    if (initialSection) {
      setTimeout(() => {
        const el = document.getElementById(initialSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [initialSection]);

  const categories = ['All', 'Olive', 'Charcoal', 'Graphite', 'Slate', 'Sandstone'];

  const filteredFinishes = selectedCategory === 'All'
    ? finishOptions
    : finishOptions.filter((f) => f.category === selectedCategory);

  const epoxyTypes = [
    {
      id: '100-solids',
      name: '100% Solids Industrial Epoxy',
      subtitle: 'HEAVY-DUTY BASECOAT',
      badge: 'Maximum Bond Strength',
      description: 'Zero-VOC, industrial-grade 100% solids epoxy basecoat that deeply penetrates and cross-links with diamond-ground concrete, delivering unmatched tensile strength and moisture tolerance.',
      specs: [
        { label: 'Tensile Strength', value: '9,800 PSI' },
        { label: 'Adhesion to Concrete', value: '450+ PSI (Concrete Fails First)' },
        { label: 'Vapor Tolerance', value: 'Up to 15 lbs / 1000 sq ft' },
        { label: 'Cure Time to Foot Traffic', value: '12-18 Hours' },
      ],
      idealFor: 'High-torque automotive lifts, heavy toolbox rolling, hot tires, chemical storage.',
      accentColor: '#3F4A32',
    },
    {
      id: 'polyaspartic-topcoat',
      name: 'Dual Polyaspartic Clear Topcoat',
      subtitle: 'ARMOR-PLATE SHIELD',
      badge: 'UV-Proof & Hot Tire Safe',
      description: 'Rapid-curing, 100% UV-stable polyaspartic topcoat engineered to resist hot-tire pickup, brake fluid spills, road salt, and harsh yellowing from sunlight exposure.',
      specs: [
        { label: 'Abrasion Resistance', value: '4x Higher Than Standard Epoxy' },
        { label: 'UV Resistance', value: '100% Non-Yellowing Grade' },
        { label: 'Thermal Resistance', value: '-30°F to 220°F Continuous' },
        { label: 'Chemical Immunity', value: 'Motor Oil, Gasoline, Skydrol, Salt' },
      ],
      idealFor: 'Showroom garages, high-exposure glass garage doors, active car enthusiast bays.',
      accentColor: '#B39A62',
    },
    {
      id: 'flake-matrix',
      name: 'Full Broadcast Vinyl Flake Matrix',
      subtitle: 'DECORATIVE & SLIP-RESISTANT',
      badge: 'Most Popular Finish',
      description: 'Hand-broadcast multi-sized vinyl flakes embedded between the epoxy base and polyaspartic clear shield. Provides high visual depth, hides dirt/dust, and delivers natural slip resistance.',
      specs: [
        { label: 'Coverage Density', value: '100% Full Broadcast to Refusal' },
        { label: 'Texture Rating', value: 'Medium Slip-Resistant (R10 Standard)' },
        { label: 'Color Retention', value: 'Fade-proof pigmented vinyl' },
        { label: 'Thickness', value: '60 - 80 Mils Total System' },
      ],
      idealFor: 'Residential 1, 2, 3-car garages, car detailing bays, workshop floors.',
      accentColor: '#30332E',
    },
    {
      id: 'metallic-3d',
      name: '3D Metallic Liquid Epoxy System',
      subtitle: 'CUSTOM SHOWROOM ARTISTRY',
      badge: 'High-Gloss Luxury',
      description: 'Self-leveling clear epoxy infused with reflective metallic nano-pigments that flow dynamically to create one-of-a-kind marble and lava flow patterns with mirror depth.',
      specs: [
        { label: 'Visual Effect', value: 'Deep 3D Marble / Liquid Metal' },
        { label: 'Gloss Level', value: 'High Gloss (95+ Gloss Units)' },
        { label: 'Customization', value: '100% Unique Handcrafted Flow' },
        { label: 'Layering', value: '3-Layer High Build System' },
      ],
      idealFor: 'Exotic car garages, luxury vehicle displays, home lounge garages, indoor showrooms.',
      accentColor: '#B39A62',
    },
    {
      id: 'anti-slip-quartz',
      name: 'Industrial Quartz Non-Slip System',
      subtitle: 'EXTREME TRACTION & IMPACT',
      badge: 'Commercial Grade',
      description: 'Color-coated silica quartz granules embedded into high-build epoxy for maximum traction in wet environments, extreme impact zones, and heavy industrial vehicle bays.',
      specs: [
        { label: 'Slip Coefficient', value: 'COF > 0.85 (OSHA Compliant)' },
        { label: 'Impact Resistance', value: '160 in-lbs (ASTM D2794)' },
        { label: 'Moisture Barrier', value: '100% Seamless Impervious Shield' },
        { label: 'Longevity Rating', value: '20+ Years Heavy Industrial' },
      ],
      idealFor: 'Commercial repair bays, wash bays, detailing facilities, heavy duty boat/RV garages.',
      accentColor: '#777A72',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      {/* Page Header & Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#777A72] mb-4 font-mono">
          <a href="#" className="hover:text-[#B39A62] transition-colors">Rapidepoxy.com</a>
          <span>/</span>
          <span className="text-[#B39A62]">Products & Coating Systems</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#30332E] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3F4A32]/30 border border-[#3F4A32] rounded text-[11px] font-mono text-[#B39A62] uppercase tracking-widest mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>PRODUCTS & COATING CATALOG</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-sora tracking-tight text-[#F2F0E8] uppercase">
              EPOXY <span className="text-[#3F4A32]">FLOORING</span> SYSTEMS
            </h1>
            <p className="mt-3 text-base text-[#D8D5C9] max-w-2xl font-light leading-relaxed">
              Engineered specifically for homes, basements, patios, commercial showrooms, and garages. Explore our commercial-grade epoxy types and signature color palettes.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onOpenCalculator}
              className="px-4 py-2.5 bg-[#20221F] border border-[#30332E] text-[#D8D5C9] hover:border-[#777A72] rounded text-xs font-mono uppercase tracking-widest flex items-center gap-2"
            >
              <span>Estimate Calculator</span>
            </button>
            <button
              onClick={onOpenQuote}
              className="px-5 py-2.5 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#293021] transition-all flex items-center gap-2 shadow-lg"
            >
              <span>Get Custom Quote</span>
              <ChevronRight className="w-4 h-4 text-[#B39A62]" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Jump Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="p-4 bg-[#20221F] border border-[#30332E] rounded-lg flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase font-mono tracking-widest text-[#777A72]">Jump to Section:</span>
            <a href="#types-of-epoxy" className="px-3 py-1.5 bg-[#30332E] hover:bg-[#3F4A32] text-xs font-mono text-[#F2F0E8] rounded transition-colors">
              1. Types of Epoxy Flooring
            </a>
            <a href="#colour-palette" className="px-3 py-1.5 bg-[#30332E] hover:bg-[#3F4A32] text-xs font-mono text-[#F2F0E8] rounded transition-colors">
              2. Colour Palette & Designs
            </a>
          </div>
          <div className="text-xs font-mono text-[#B39A62] flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            <span>Lifetime Commercial Guarantee</span>
          </div>
        </div>
      </div>

      {/* SECTION 1: TYPES OF EPOXY FLOORING */}
      <section id="types-of-epoxy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-28">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#B39A62] uppercase tracking-widest mb-2">
            <span>BRANCH 2.1</span>
            <span>—</span>
            <span>SPECIFICATIONS & MATERIALS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-sora tracking-tight uppercase text-[#F2F0E8]">
            TYPES OF <span className="text-[#3F4A32]">EPOXY FLOORING</span>
          </h2>
          <p className="mt-2 text-sm text-[#D8D5C9] max-w-xl font-light">
            Every layer in a Rapidepoxy installation serves a specific engineering function—from chemical penetration to extreme impact resistance.
          </p>
        </div>

        <div className="space-y-8">
          {epoxyTypes.map((item, idx) => (
            <div
              key={item.id}
              className="bg-[#20221F] border border-[#30332E] hover:border-[#3F4A32] rounded-xl p-6 sm:p-8 transition-all relative overflow-hidden group shadow-xl"
            >
              {/* Top Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#30332E]">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded bg-[#30332E] text-[#B39A62] font-mono font-bold text-sm flex items-center justify-center border border-[#3F4A32]">
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#B39A62] block">
                      {item.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-sora text-[#F2F0E8]">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3F4A32]/40 border border-[#3F4A32] rounded text-xs font-mono text-[#F2F0E8] w-fit">
                  <Sparkles className="w-3.5 h-3.5 text-[#B39A62]" />
                  {item.badge}
                </span>
              </div>

              {/* Description & Specs Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm text-[#D8D5C9] leading-relaxed font-light">
                    {item.description}
                  </p>

                  <div className="p-4 bg-[#0B0C0A] border border-[#30332E] rounded-lg">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#B39A62] block mb-1">
                      IDEAL APPLICATION:
                    </span>
                    <p className="text-xs text-[#F2F0E8] font-medium">
                      {item.idealFor}
                    </p>
                  </div>
                </div>

                {/* Specs Box */}
                <div className="lg:col-span-5 bg-[#0B0C0A] border border-[#30332E] p-4 sm:p-5 rounded-lg">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#777A72] block mb-3 border-b border-[#30332E] pb-2">
                    TECHNICAL PERFORMANCE SPECS
                  </span>
                  <div className="space-y-2.5">
                    {item.specs.map((spec) => (
                      <div key={spec.label} className="flex items-center justify-between text-xs">
                        <span className="text-[#777A72] font-mono">{spec.label}:</span>
                        <span className="font-mono font-semibold text-[#F2F0E8] text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="mt-6 pt-4 border-t border-[#30332E] flex items-center justify-between">
                <span className="text-xs font-mono text-[#777A72]">
                  Formulated for Rapidepoxy Standards
                </span>
                <button
                  onClick={onOpenQuote}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-[#B39A62] hover:text-[#F2F0E8] flex items-center gap-1 group-hover:translate-x-1 transition-all"
                >
                  <span>Request Spec Details</span>
                  <ChevronRight className="w-4 h-4 text-[#3F4A32]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: COLOUR PALETTE & DESIGNS */}
      <section id="colour-palette" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-[#30332E] pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#B39A62] uppercase tracking-widest mb-2">
              <span>BRANCH 2.2</span>
              <span>—</span>
              <span>FINISH CATALOG</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-sora tracking-tight uppercase text-[#F2F0E8]">
              COLOUR PALETTE <span className="text-[#3F4A32]">& DESIGNS</span>
            </h2>
            <p className="mt-2 text-sm text-[#D8D5C9] max-w-xl font-light">
              Select your finish palette below. Every option includes full flake broadcast and UV-resistant polyaspartic protection.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 font-bold'
                    : 'bg-[#20221F] text-[#777A72] border border-[#30332E] hover:text-[#F2F0E8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Finish Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFinishes.map((finish) => (
            <div
              key={finish.id}
              className="bg-[#20221F] border border-[#30332E] rounded-xl overflow-hidden hover:border-[#3F4A32] transition-all group flex flex-col justify-between"
            >
              {/* Image / Swatch Preview */}
              <div className="relative h-48 bg-[#0B0C0A] overflow-hidden">
                <img
                  src={finish.imageUrl}
                  alt={finish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-3 left-3 bg-[#0B0C0A]/85 backdrop-blur-md px-2.5 py-1 rounded border border-[#30332E] text-[10px] font-mono text-[#B39A62] uppercase tracking-wider">
                  {finish.category} SERIES
                </div>

                {/* Color Swatch Circle */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-[#0B0C0A]/90 p-1.5 rounded-full border border-[#30332E]">
                  <div
                    className="w-5 h-5 rounded-full border border-white/20 shadow-inner"
                    style={{ backgroundColor: finish.hexColor }}
                  />
                  <div
                    className="w-5 h-5 rounded-full border border-white/20 shadow-inner"
                    style={{ backgroundColor: finish.secondaryHex }}
                  />
                </div>
              </div>

              {/* Finish Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold font-sora text-[#F2F0E8] group-hover:text-[#B39A62] transition-colors">
                    {finish.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#D8D5C9] font-light line-clamp-2">
                    {finish.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#30332E] grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div>
                      <span className="text-[#777A72] block">FLAKE STYLE</span>
                      <span className="text-[#F2F0E8] font-semibold">{finish.flakeType}</span>
                    </div>
                    <div>
                      <span className="text-[#777A72] block">GLOSS LEVEL</span>
                      <span className="text-[#B39A62] font-semibold">{finish.shineLevel}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#30332E] flex items-center gap-2">
                  <button
                    onClick={() => setActiveFinishModal(finish)}
                    className="flex-1 py-2 bg-[#30332E] hover:bg-[#3F4A32] text-[#F2F0E8] text-xs font-mono uppercase tracking-wider rounded transition-colors text-center"
                  >
                    View Specs
                  </button>
                  <button
                    onClick={() => onSelectFinishForQuote(finish.name)}
                    className="px-3 py-2 bg-[#3F4A32] hover:bg-[#293021] border border-[#B39A62]/40 text-[#F2F0E8] text-xs font-mono uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Quote</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#B39A62]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Finish Details Modal */}
      {activeFinishModal && (
        <div className="fixed inset-0 z-50 bg-[#0B0C0A]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#20221F] border border-[#3F4A32] max-w-lg w-full rounded-xl p-6 relative shadow-2xl space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono text-[#B39A62] uppercase tracking-widest block">
                  {activeFinishModal.category} COLLECTION
                </span>
                <h3 className="text-2xl font-bold font-sora text-[#F2F0E8]">
                  {activeFinishModal.name}
                </h3>
              </div>
              <button
                onClick={() => setActiveFinishModal(null)}
                className="text-[#777A72] hover:text-[#F2F0E8] text-xl font-bold font-mono px-2"
              >
                ✕
              </button>
            </div>

            <div className="h-48 rounded-lg overflow-hidden relative border border-[#30332E]">
              <img
                src={activeFinishModal.imageUrl}
                alt={activeFinishModal.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-[#0B0C0A]/90 px-3 py-1.5 rounded border border-[#30332E] flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full border border-white/20"
                  style={{ backgroundColor: activeFinishModal.hexColor }}
                />
                <div
                  className="w-4 h-4 rounded-full border border-white/20"
                  style={{ backgroundColor: activeFinishModal.secondaryHex }}
                />
                <span className="text-xs font-mono text-[#F2F0E8] uppercase tracking-wider">
                  Color Formula Verified
                </span>
              </div>
            </div>

            <p className="text-sm text-[#D8D5C9] font-light leading-relaxed">
              {activeFinishModal.description}
            </p>

            <div className="grid grid-cols-2 gap-3 bg-[#0B0C0A] p-3 border border-[#30332E] rounded text-xs font-mono">
              <div>
                <span className="text-[#777A72] block">Flake Type:</span>
                <span className="text-[#F2F0E8] font-bold">{activeFinishModal.flakeType}</span>
              </div>
              <div>
                <span className="text-[#777A72] block">Shine / Sheen:</span>
                <span className="text-[#B39A62] font-bold">{activeFinishModal.shineLevel}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setActiveFinishModal(null)}
                className="flex-1 py-2.5 bg-[#30332E] text-[#D8D5C9] text-xs font-mono uppercase tracking-wider rounded"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const finishName = activeFinishModal.name;
                  setActiveFinishModal(null);
                  onSelectFinishForQuote(finishName);
                }}
                className="flex-1 py-2.5 bg-[#3F4A32] text-[#F2F0E8] text-xs font-mono font-bold uppercase tracking-wider rounded border border-[#B39A62]/40 hover:bg-[#293021]"
              >
                Select for Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
