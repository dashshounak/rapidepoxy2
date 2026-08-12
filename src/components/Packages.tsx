import React, { useState } from 'react';
import { Check, Star, Shield, ArrowRight, Calculator, ChevronRight } from 'lucide-react';
import { GARAGE_PACKAGES } from '../data/packages';

interface PackagesProps {
  onSelectPackage: (packageName: string) => void;
  onOpenCalculator: () => void;
}

export const Packages: React.FC<PackagesProps> = ({ onSelectPackage, onOpenCalculator }) => {
  return (
    <section id="packages" className="py-24 bg-[#0B0C0A] relative border-t border-[#20221F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B39A62] block mb-2 font-semibold">
            TRANSPARENT SYSTEM SELECTION
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-tight mb-4">
            CHOOSE YOUR GARAGE. <br />
            <span className="text-[#3F4A32]">WE'LL HANDLE THE FLOOR.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#777A72] font-light leading-relaxed">
            Tailored surface coating systems engineered for single, double, and triple-bay residential garages. All packages include industrial prep, multi-layer epoxy, and polyaspartic topcoat.
          </p>
        </div>

        {/* Pricing Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {GARAGE_PACKAGES.map((pkg) => {
            const isPopular = pkg.isPopular;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-xl p-8 flex flex-col justify-between transition-all duration-300 ${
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
                    <h3 className="text-2xl font-black tracking-wider text-[#F2F0E8] font-mono uppercase mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#D8D5C9] font-light leading-relaxed min-h-[36px]">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Price Estimate Placeholder */}
                  <div className="p-4 bg-[#0B0C0A] border border-[#30332E] rounded mb-6 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-mono uppercase text-[#777A72] block">ESTIMATED COVERAGE</span>
                      <span className="text-xs font-semibold text-[#F2F0E8] font-mono">{pkg.estimatedSqFt}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-mono uppercase text-[#B39A62] block">ESTIMATE</span>
                      <span className="text-sm font-bold text-[#F2F0E8] font-mono">{pkg.priceEstimate}</span>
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
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full py-4 rounded font-mono font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 group cursor-pointer ${
                    isPopular
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 hover:bg-[#293021] hover:border-[#B39A62] shadow-xl shadow-[#3F4A32]/30'
                      : 'bg-[#0B0C0A] text-[#D8D5C9] border border-[#30332E] hover:border-[#3F4A32] hover:text-[#F2F0E8]'
                  }`}
                >
                  <span>GET {pkg.name} QUOTE</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#B39A62] group-hover:translate-x-1 transition-transform" />
                </button>

              </div>
            );
          })}
        </div>

        {/* Quick Estimator Callout */}
        <div className="p-6 sm:p-8 bg-[#20221F] border border-[#30332E] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-[#0B0C0A] border border-[#3F4A32] flex items-center justify-center text-[#B39A62] shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#F2F0E8] font-mono uppercase tracking-wider mb-1">
                NEED A CUSTOM SQUARE FOOTAGE ESTIMATE?
              </h4>
              <p className="text-xs text-[#777A72] font-light">
                Use our interactive garage size calculator to estimate your square footage and pick custom flake densities.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenCalculator}
            className="px-6 py-3 bg-[#0B0C0A] text-[#D8D5C9] border border-[#30332E] hover:border-[#B39A62] hover:text-[#F2F0E8] text-xs font-mono font-bold tracking-widest uppercase rounded shrink-0 transition-all cursor-pointer"
          >
            LAUNCH CALCULATOR
          </button>
        </div>

      </div>
    </section>
  );
};
