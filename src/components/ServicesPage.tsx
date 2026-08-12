import React from 'react';
import { Wrench, Shield, CheckCircle2, ChevronRight, Clock, ShieldCheck, Flame, Droplets, Sparkles, AlertCircle, Phone } from 'lucide-react';

interface ServicesPageProps {
  onOpenQuote: () => void;
  onOpenCalculator: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuote, onOpenCalculator }) => {
  const allServices = [
    {
      id: 'residential-garage',
      num: '01',
      title: 'Residential Garage Floor Transformation',
      subtitle: 'SHOWROOM QUALITY AT HOME',
      badge: 'Most Popular',
      description: 'Turn your standard stained concrete garage floor into a pristine, oil-resistant, high-gloss showroom finish. Our 5-step polyaspartic & epoxy system withstands heavy hot tires, jacks, and tool drops.',
      highlights: [
        'Complete 1-day or 2-day installation timeline',
        'Includes stem walls and steps coating',
        '100% full flake broadcast for max depth & durability',
        'Hot-tire pickup lifetime guarantee',
      ],
      idealFor: '1-Car, 2-Car, 3-Car, and Custom Home Garages.',
      turnaround: '1-2 Days (Foot traffic in 12 hours)',
      warranty: '15-Year Residential Warranty',
    },
    {
      id: 'surface-prep',
      num: '02',
      title: 'Diamond Grinding & Moisture Mitigation',
      subtitle: 'FOUNDATION ENGINEERING',
      badge: 'Core Service',
      description: 'Superior coatings require superior preparation. We utilize industrial heavy-weight planetary diamond grinders attached to HEPA dust extractors to open concrete pores to an optimal CSP-2/CSP-3 profile.',
      highlights: [
        '99.9% dust-free diamond grinding system',
        'Concrete moisture testing (MVER & RH testing)',
        'Hydrostatic moisture barrier primer application',
        'Laitance, paint, and sealer removal',
      ],
      idealFor: 'New & existing concrete slabs with moisture or spalling issues.',
      turnaround: 'Included in Day 1 Prep Phase',
      warranty: 'Precision Bond Guarantee',
    },
    {
      id: 'automotive-commercial',
      num: '03',
      title: 'Automotive Bay & Commercial Workshop Coating',
      subtitle: 'HEAVY-DUTY INDUSTRIAL GRADE',
      badge: 'Commercial Grade',
      description: 'Engineered for commercial auto shops, detailing studios, dealership service bays, and aviation hangars. Formulated to resist Skydrol, brake fluid, engine oil, and heavy vehicle lifts.',
      highlights: [
        'Resistant to continuous chemical & oil exposure',
        'OSHA-compliant non-slip safety line marking options',
        'High impact resistance for rolling 5-ton tool chests',
        'Seamless perimeter curb and stem wall encapsulation',
      ],
      idealFor: 'Auto detailing studios, service centers, race shops, commercial bays.',
      turnaround: '2-3 Days depending on square footage',
      warranty: '10-Year Commercial Warranty',
    },
    {
      id: 'crack-spall-repair',
      num: '04',
      title: 'Concrete Crack, Spall & Joint Reconstruction',
      subtitle: 'STRUCTURAL RESTORATION',
      badge: 'Restoration',
      description: 'Don’t let cracked, pitted, or sunken concrete ruin your garage investment. We repair structural floor cracks and deep spalling using heavy-duty elastomeric polyurea fillers before applying epoxy.',
      highlights: [
        'Deep v-groove crack routing for maximum mechanical keying',
        'High-density polyurea micro-trench filler',
        'Control joint expansion filling and leveling',
        'Seamless flush finish transition across the slab',
      ],
      idealFor: 'Pitted, salt-damaged, or cracked concrete garage floors.',
      turnaround: 'Executed prior to basecoat application',
      warranty: 'Crack Bridge Guarantee',
    },
    {
      id: 'metallic-3d-epoxy',
      num: '05',
      title: '3D Metallic & Exotic Designer Liquid Epoxy',
      subtitle: 'CUSTOM LUXURY ARTISTRY',
      badge: 'Bespoke Design',
      description: 'For vehicle collectors and luxury garage lounges. Metallic nano-pigment liquid epoxy is hand-swirled into self-leveling resin, forming depth patterns reminiscent of molten metal or marble.',
      highlights: [
        'Custom color blending & multi-tone swirl designs',
        'Mirror-like 95+ gloss level reflection',
        'Includes high-durability polyaspartic clear topcoat',
        'Seamless edge-to-edge liquid artwork',
      ],
      idealFor: 'Exotic car displays, luxury home garages, man caves, showrooms.',
      turnaround: '2-3 Days',
      warranty: '10-Year Designer Warranty',
    },
    {
      id: 'maintenance-reseal',
      num: '06',
      title: 'Floor Maintenance, Re-Sealing & Anti-Slip Refresh',
      subtitle: 'LONG-TERM CARE',
      badge: 'Maintenance',
      description: 'Protect and revive older epoxy or polyaspartic coatings with a professional topcoat refresh, deep mechanical cleaning, and anti-slip quartz re-application.',
      highlights: [
        'Deep mechanical solvent scrub and degreasing',
        'Polyaspartic clear coat re-application',
        'Anti-slip aggregate renewal for wet grip',
        'Surface scratch buffing and gloss renewal',
      ],
      idealFor: 'Garages with existing epoxy older than 5-10 years.',
      turnaround: '1 Day Service',
      warranty: '5-Year Refresh Guarantee',
    },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      {/* Header & Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#777A72] mb-4 font-mono">
          <a href="#" className="hover:text-[#B39A62] transition-colors">Rapidepoxy.com</a>
          <span>/</span>
          <span className="text-[#B39A62]">Services & Installation</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#30332E] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#3F4A32]/30 border border-[#3F4A32] rounded text-[11px] font-mono text-[#B39A62] uppercase tracking-widest mb-3">
              <Wrench className="w-3.5 h-3.5" />
              <span>BRANCH 3 — ALL TYPES OF SERVICES</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-sora tracking-tight text-[#F2F0E8] uppercase">
              PROFESSIONAL <span className="text-[#3F4A32]">COATING SERVICES</span>
            </h1>
            <p className="mt-3 text-base text-[#D8D5C9] max-w-2xl font-light leading-relaxed">
              From residential 2-car garages to high-traffic commercial automotive bays, explore our comprehensive floor preparation, installation, and maintenance services.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onOpenCalculator}
              className="px-4 py-2.5 bg-[#20221F] border border-[#30332E] text-[#D8D5C9] hover:border-[#777A72] rounded text-xs font-mono uppercase tracking-widest flex items-center gap-2"
            >
              <span>Instant Estimator</span>
            </button>
            <button
              onClick={onOpenQuote}
              className="px-5 py-2.5 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#293021] transition-all flex items-center gap-2 shadow-lg"
            >
              <span>Request Service Quote</span>
              <ChevronRight className="w-4 h-4 text-[#B39A62]" />
            </button>
          </div>
        </div>
      </div>

      {/* Services List Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {allServices.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="bg-[#20221F] border border-[#30332E] hover:border-[#3F4A32] rounded-xl p-6 sm:p-8 transition-all relative overflow-hidden group shadow-2xl"
          >
            {/* Service Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#30332E]">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded bg-[#30332E] text-[#B39A62] font-mono font-bold text-base flex items-center justify-center border border-[#3F4A32]">
                  {service.num}
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#B39A62] block">
                    {service.subtitle}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-sora text-[#F2F0E8]">
                    {service.title}
                  </h2>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3F4A32]/40 border border-[#3F4A32] rounded text-xs font-mono text-[#F2F0E8] w-fit">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B39A62]" />
                {service.badge}
              </span>
            </div>

            {/* Description & Key Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm text-[#D8D5C9] font-light leading-relaxed">
                  {service.description}
                </p>

                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#B39A62] block mb-2.5">
                    SERVICE HIGHLIGHTS & INCLUSIONS:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.highlights.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#D8D5C9]">
                        <CheckCircle2 className="w-4 h-4 text-[#3F4A32] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service Details Card */}
              <div className="lg:col-span-5 bg-[#0B0C0A] border border-[#30332E] p-5 rounded-lg flex flex-col justify-between space-y-4">
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-[#30332E]">
                    <span className="text-[#777A72]">Ideal Application:</span>
                    <span className="text-[#F2F0E8] font-medium text-right max-w-[200px]">{service.idealFor}</span>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#30332E]">
                    <span className="text-[#777A72]">Project Timeline:</span>
                    <span className="text-[#B39A62] font-semibold">{service.turnaround}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#777A72]">Warranty Coverage:</span>
                    <span className="text-[#F2F0E8] font-bold">{service.warranty}</span>
                  </div>
                </div>

                <button
                  onClick={onOpenQuote}
                  className="w-full py-2.5 bg-[#3F4A32] hover:bg-[#293021] text-[#F2F0E8] text-xs font-mono font-bold uppercase tracking-widest rounded border border-[#B39A62]/40 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Book This Service</span>
                  <ChevronRight className="w-4 h-4 text-[#B39A62]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Direct Contact Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-graphite-olive p-8 rounded-xl border border-[#3F4A32] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold font-sora text-[#F2F0E8]">
              NEED A CUSTOM COMMERCIAL OR RESIDENTIAL SERVICE?
            </h3>
            <p className="text-xs text-[#D8D5C9] font-light mt-1">
              Speak directly with lead coating specialists regarding custom floor preparation, repair, or tight scheduling requirements.
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="px-6 py-3 bg-[#B39A62] hover:bg-[#967F4D] text-[#0B0C0A] font-sora font-bold text-xs uppercase tracking-widest rounded transition-all shrink-0"
          >
            CONTACT SPECIALIST
          </button>
        </div>
      </div>
    </div>
  );
};
