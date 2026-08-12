import React from 'react';
import { Star, Check, Shield, Calculator, ChevronRight, Zap, Award } from 'lucide-react';
import { GARAGE_PACKAGES } from '../data/packages';

interface PackagesPageProps {
  onSelectPackageForQuote: (packageName: string) => void;
  onOpenCalculator: () => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({
  onSelectPackageForQuote,
  onOpenCalculator,
}) => {
  return (
    <div className="pt-28 pb-24 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#B39A62] tracking-widest mb-3">
            <span>RAPIDEPOXY.COM</span>
            <span>/</span>
            <span className="text-[#F2F0E8]">POPULAR PACKAGES</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-[#F2F0E8] leading-tight mb-4">
            GARAGE PACKAGES & <br />
            <span className="text-[#3F4A32]">FULL SYSTEM PRICING</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777A72] max-w-3xl font-light leading-relaxed">
            All-inclusive coating packages tailored for Single, Double, and Triple bay garages. Every package includes heavy planetary diamond grinding prep, 100% solids epoxy base, full flake broadcast, and polyaspartic topcoat.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {GARAGE_PACKAGES.map((pkg) => {
            const isPopular = pkg.isPopular;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-[#20221F] border-2 border-[#3F4A32] shadow-2xl shadow-[#3F4A32]/30 lg:-translate-y-2'
                    : 'bg-[#20221F]/80 border border-[#30332E] hover:border-[#777A72]'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#3F4A32] border border-[#B39A62]/60 rounded-full text-[10px] font-mono font-bold tracking-[0.25em] text-[#F2F0E8] uppercase shadow-lg flex items-center gap-1.5">
                    <Star className="w-3 h-3 text-[#B39A62] fill-[#B39A62]" />
                    <span>MOST POPULAR</span>
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="mb-6 pt-2">
                    <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#777A72] block mb-1">
                      {pkg.idealFor}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-[#F2F0E8] font-mono uppercase mb-2">
                      {pkg.name}
                    </h2>
                    <p className="text-xs text-[#D8D5C9] font-light leading-relaxed min-h-[36px]">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Price Estimate Box */}
                  <div className="p-4 bg-[#0B0C0A] border border-[#30332E] rounded-lg mb-6 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-mono uppercase text-[#777A72] block">ESTIMATED COVERAGE</span>
                      <span className="text-xs font-semibold text-[#F2F0E8] font-mono">{pkg.estimatedSqFt}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-mono uppercase text-[#B39A62] block">ESTIMATE RANGE</span>
                      <span className="text-base font-bold text-[#F2F0E8] font-mono">{pkg.priceEstimate}</span>
                    </div>
                  </div>

                  {/* Included Features List */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[10px] font-mono uppercase text-[#777A72] tracking-widest block mb-2 font-semibold">
                      PACKAGE INCLUDES:
                    </span>
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-4 h-4 rounded-full bg-[#3F4A32]/40 border border-[#3F4A32] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-[#B39A62]" />
                        </div>
                        <span className="text-xs text-[#D8D5C9] font-light leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onSelectPackageForQuote(pkg.name)}
                  className={`w-full py-4 rounded-lg font-mono font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 group cursor-pointer ${
                    isPopular
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 hover:bg-[#293021] shadow-xl'
                      : 'bg-[#0B0C0A] text-[#D8D5C9] border border-[#30332E] hover:border-[#3F4A32] hover:text-[#F2F0E8]'
                  }`}
                >
                  <span>SELECT {pkg.name} PACKAGE</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#B39A62] group-hover:translate-x-1 transition-transform" />
                </button>

              </div>
            );
          })}
        </div>

        {/* Custom Estimate Banner */}
        <div className="p-8 bg-[#20221F] border border-[#30332E] rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-[#0B0C0A] border border-[#3F4A32] flex items-center justify-center text-[#B39A62] shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold font-mono uppercase text-[#F2F0E8] mb-1">
                HAVE A CUSTOM GARAGE SIZE OR OVERSIZED SHOP?
              </h3>
              <p className="text-xs text-[#777A72] font-light">
                Calculate exact pricing based on length x width dimensions using our interactive estimator.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenCalculator}
            className="px-6 py-3 bg-[#0B0C0A] text-[#D8D5C9] border border-[#30332E] hover:border-[#B39A62] hover:text-[#F2F0E8] text-xs font-mono font-bold tracking-widest uppercase rounded shrink-0 transition-all cursor-pointer"
          >
            OPEN ESTIMATE CALCULATOR
          </button>
        </div>

      </div>
    </div>
  );
};
