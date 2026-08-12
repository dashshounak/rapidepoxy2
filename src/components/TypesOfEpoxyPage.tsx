import React, { useState } from 'react';
import { Layers, ShieldCheck, Sparkles, Zap, Shield, CheckCircle, ArrowRight, Wrench, Droplets } from 'lucide-react';

interface TypesOfEpoxyPageProps {
  onOpenQuote: (packageName?: string) => void;
  onOpenCalculator: () => void;
}

export const TypesOfEpoxyPage: React.FC<TypesOfEpoxyPageProps> = ({ onOpenQuote, onOpenCalculator }) => {
  const [selectedType, setSelectedType] = useState<string>('100-solids');

  const epoxyTypes = [
    {
      id: '100-solids',
      name: '100% Solids Industrial Epoxy',
      subtitle: 'Heavy-Duty Base Coat System',
      description: 'Zero volatile organic compounds (VOCs), extreme film thickness per pass, and unmatched compressive adhesion. Engineered as the core structural body coat that bonds chemically with prepared concrete.',
      durability: '25+ Years',
      cureTime: '12-18 Hours',
      chemicalResistance: 'High (Gasoline, Brake Fluid, Skydrol, Salts)',
      features: [
        '100% non-shrinking high-build polymer matrix',
        'Chemical mechanical lock to diamond-profiled concrete',
        'Fills surface hairline fractures & micro-cracks automatically',
        'Zero toxic fumes or offensive installation odors',
      ],
      idealFor: 'Garages, Commercial Automotive Bays, Warehouses',
      badge: 'CORE BODY COAT'
    },
    {
      id: 'polyaspartic',
      name: 'Dual Polyaspartic UV Topcoat',
      subtitle: 'Rapid-Cure & Non-Yellowing Armour',
      description: '4x more abrasion-resistant than standard epoxy. Completely UV stable—will never turn yellow under sunlight or UV glare. Enables 1-day garage installation with 24-hour full vehicle return to service.',
      durability: 'Lifetime Structural Guarantee',
      cureTime: '2-4 Hours (Walkable in 4h, Drive in 24h)',
      chemicalResistance: 'Extreme (Hot Tires, Acids, Oil, Solvents)',
      features: [
        '100% UV stable non-yellowing clear topcoat layer',
        'High thermal stability - zero hot-tire pickup or peeling',
        'Flexible elongation properties to resist cold-climate thermal shock',
        'High-gloss or semi-satin optical clarity finish options',
      ],
      idealFor: 'Residential Garages, Sunlit Showrooms, Outdoor Patios',
      badge: 'UV PROTECTED'
    },
    {
      id: 'vinyl-flake',
      name: 'Full Broadcast Vinyl Flake Matrix',
      subtitle: 'Textured Slip-Resistant Aesthetic',
      description: 'Vinyl flake chips broadcasted to 100% saturation over pigmented epoxy base. Creates a decorative multi-tone granite or slate appearance that hides dirt, oil spots, and concrete imperfections effortlessly.',
      durability: '20+ Years',
      cureTime: '24 Hours Total Process',
      chemicalResistance: 'High (Impact, Abrasion, Scratches)',
      features: [
        '100% full chip coverage (zero bare epoxy exposure)',
        'Built-in ergonomic slip resistance and micro-traction',
        'Masks dust, footprints, and road grime effortlessly',
        'Custom color blends including Signature Olive, Charcoal & Slate',
      ],
      idealFor: 'High-Traffic Garages, Workshops, Basement Rec Rooms',
      badge: 'MOST POPULAR'
    },
    {
      id: 'metallic-3d',
      name: '3D Liquid Metallic Epoxy',
      subtitle: 'Luxurious Marbled & Flowing Artistry',
      description: 'Self-leveling clear resin infused with nano-metallic pigments that move dynamically during cure. Produces a 3D glass-like marbled floor with deep visual dimension and custom flowing veins.',
      durability: '15-20 Years',
      cureTime: '36 Hours',
      chemicalResistance: 'High (Stains, Water, Oils)',
      features: [
        'One-of-a-kind handcrafted liquid metallic artwork',
        'High gloss glass-like seamless reflective surface',
        'Seamless perimeter-to-perimeter clean surface',
        'Available in Brass, Liquid Copper, Titanium, and Cobalt',
      ],
      idealFor: 'Showrooms, Luxury Vehicle Garages, Retail Studios',
      badge: 'PREMIUM ARTISTIC'
    },
    {
      id: 'quartz-system',
      name: 'Anti-Slip Broadcast Quartz System',
      subtitle: 'Maximum Traction Industrial Coating',
      description: 'Color quartz granules encapsulated in clear epoxy and polyaspartic resins. Engineered for extreme wet traction, oil containment, and intense impact resistance in harsh working environments.',
      durability: '25+ Years',
      cureTime: '24 Hours',
      chemicalResistance: 'Maximum Heavy Industrial Grade',
      features: [
        'Heavy-duty slip resistance under oil, water, or soap',
        'Extremely dense quartz ceramic granule structure',
        'Thermal shock and pressure washer resistant',
        'Ideal for sloped garage aprons and wash bays',
      ],
      idealFor: 'Wash Bays, Heavy Equipment Garages, Commercial Kitchens',
      badge: 'MAX TRACTION'
    }
  ];

  const currentTypeData = epoxyTypes.find(t => t.id === selectedType) || epoxyTypes[0];

  return (
    <div className="pt-28 pb-24 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#B39A62] tracking-widest mb-3">
            <span>RAPIDEPOXY.COM</span>
            <span>/</span>
            <span className="text-[#F2F0E8]">TYPES OF EPOXY FLOORING</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-[#F2F0E8] leading-tight mb-4">
            ENGINEERED EPOXY & <br />
            <span className="text-[#3F4A32]">POLYASPARTIC SYSTEMS</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777A72] max-w-3xl font-light leading-relaxed">
            Not all floor coatings are created equal. We utilize industrial 100% solids base coats combined with dual-polyaspartic clear layers for maximum impact, chemical, and UV protection across homes, commercial spaces, and garages.
          </p>
        </div>

        {/* System Selector Tab Bar */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 bg-[#20221F] p-2 rounded-xl border border-[#30332E] mb-10">
          {epoxyTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`p-3 rounded text-left transition-all cursor-pointer flex flex-col justify-between ${
                selectedType === type.id
                  ? 'bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/60 shadow-lg'
                  : 'bg-[#0B0C0A]/60 text-[#777A72] border border-[#30332E] hover:border-[#777A72] hover:text-[#D8D5C9]'
              }`}
            >
              <span className="text-[9px] font-mono font-bold uppercase text-[#B39A62] tracking-wider mb-1">
                {type.badge}
              </span>
              <span className="text-xs font-mono font-bold leading-snug">
                {type.name}
              </span>
            </button>
          ))}
        </div>

        {/* Detailed Selected Epoxy Type Feature Card */}
        <div className="bg-[#20221F] border border-[#30332E] rounded-2xl p-6 sm:p-10 mb-16 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            
            {/* Left Column: Spec Overview */}
            <div className="lg:w-7/12">
              <div className="inline-block px-3 py-1 bg-[#3F4A32]/40 border border-[#B39A62]/50 text-[#B39A62] text-[10px] font-mono font-bold tracking-widest uppercase rounded mb-4">
                {currentTypeData.badge} • SPECIFICATION SHEET
              </div>

              <h2 className="text-2xl sm:text-4xl font-black font-mono uppercase text-[#F2F0E8] mb-2">
                {currentTypeData.name}
              </h2>
              <p className="text-xs font-mono uppercase text-[#B39A62] tracking-wider mb-6">
                {currentTypeData.subtitle}
              </p>

              <p className="text-sm text-[#D8D5C9] font-light leading-relaxed mb-8">
                {currentTypeData.description}
              </p>

              <div className="space-y-3 mb-8">
                <span className="text-[10px] font-mono uppercase text-[#777A72] tracking-widest block font-semibold">
                  KEY PERFORMANCE FEATURES:
                </span>
                {currentTypeData.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#B39A62] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#F2F0E8] font-light">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4 border-t border-[#30332E]">
                <button
                  onClick={() => onOpenQuote()}
                  className="px-6 py-3 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#293021] transition-all flex items-center gap-2"
                >
                  <span>REQUEST THIS SYSTEM QUOTE</span>
                  <ArrowRight className="w-4 h-4 text-[#B39A62]" />
                </button>
                <button
                  onClick={onOpenCalculator}
                  className="px-6 py-3 bg-[#0B0C0A] text-[#D8D5C9] border border-[#30332E] hover:border-[#777A72] rounded font-mono font-bold text-xs uppercase tracking-widest transition-all"
                >
                  ESTIMATE COST FOR GARAGE
                </button>
              </div>
            </div>

            {/* Right Column: Technical Stats Box */}
            <div className="lg:w-5/12 w-full bg-[#0B0C0A] p-6 rounded-xl border border-[#30332E]">
              <h3 className="text-xs font-mono font-bold uppercase text-[#B39A62] tracking-widest mb-6 border-b border-[#30332E] pb-3">
                TECHNICAL BENCHMARKS
              </h3>

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#777A72] block">ESTIMATED LIFESPAN</span>
                  <span className="text-lg font-mono font-bold text-[#F2F0E8]">{currentTypeData.durability}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-[#777A72] block">CURING & RETURN TO SERVICE</span>
                  <span className="text-sm font-mono text-[#D8D5C9]">{currentTypeData.cureTime}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-[#777A72] block">CHEMICAL & SOLVENT RATING</span>
                  <span className="text-xs font-mono text-[#D8D5C9]">{currentTypeData.chemicalResistance}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-[#777A72] block">RECOMMENDED APPLICATIONS</span>
                  <span className="text-xs font-mono text-[#B39A62]">{currentTypeData.idealFor}</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-[#20221F] border border-[#3F4A32] rounded flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#B39A62] shrink-0" />
                <span className="text-[11px] font-mono text-[#D8D5C9] leading-snug">
                  100% Diamond Prepared Substrate & Lifetime Bond Warranty Included.
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* System Layer Cross-Section Guide */}
        <div className="p-8 bg-[#20221F]/60 border border-[#30332E] rounded-2xl">
          <h3 className="text-xl font-bold font-mono uppercase text-[#F2F0E8] mb-6 text-center">
            THE 4-LAYER RAPIDEPOXY ANATOMY
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { num: '01', title: 'Planetary Diamond Grinded Concrete', desc: 'CSP 2-3 surface profile for 100% mechanical keying lock.' },
              { num: '02', title: '100% Solids Moisture Primer', desc: 'Deep-penetrating epoxy primer stopping hydrostatic pressure.' },
              { num: '03', title: 'Full Broadcast Flake/Pigment Layer', desc: '100% density chip saturation for texture and color.' },
              { num: '04', title: 'Polyaspartic UV Clear Topcoat', desc: 'Extreme chemical, scratch, and hot-tire protection layer.' },
            ].map((layer, idx) => (
              <div key={idx} className="p-5 bg-[#0B0C0A] border border-[#30332E] rounded-lg">
                <span className="text-2xl font-black font-mono text-[#3F4A32] block mb-1">{layer.num}</span>
                <h4 className="text-xs font-mono font-bold text-[#F2F0E8] uppercase mb-2">{layer.title}</h4>
                <p className="text-[11px] text-[#777A72] font-light leading-relaxed">{layer.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
