import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/process';
import { CheckCircle2, ChevronRight, ShieldCheck, Clock } from 'lucide-react';

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process" className="py-24 bg-[#0B0C0A] relative border-t border-[#20221F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B39A62] block mb-2 font-semibold">
            THE RAPIDEPOXY STANDARD
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-tight mb-4">
            FROM BARE CONCRETE <br />
            <span className="text-[#3F4A32]">TO BEAUTIFUL FLOOR.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#777A72] font-light leading-relaxed">
            Our systematic 5-stage installation methodology ensures absolute mechanical adhesion, complete surface levelling, and flawless topcoat brilliance.
          </p>
        </div>

        {/* Process Steps Tabs / Progress Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-12">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;

            return (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-lg text-left transition-all duration-200 cursor-pointer flex flex-col justify-between border ${
                  isActive
                    ? 'bg-[#20221F] border-2 border-[#3F4A32] shadow-xl shadow-[#3F4A32]/20'
                    : 'bg-[#20221F]/60 border-[#30332E] hover:border-[#777A72] hover:bg-[#20221F]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-2xl font-black font-mono ${
                    isActive ? 'text-[#B39A62]' : 'text-[#777A72]'
                  }`}>
                    {step.number}
                  </span>
                  {isActive && <CheckCircle2 className="w-4 h-4 text-[#3F4A32]" />}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#777A72] block">STAGE</span>
                  <h4 className={`text-xs font-bold font-mono tracking-wider ${
                    isActive ? 'text-[#F2F0E8]' : 'text-[#D8D5C9]'
                  }`}>
                    {step.title}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Panel */}
        <div className="bg-[#20221F] border border-[#30332E] rounded-xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Step Number & Header (4 cols) */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#30332E] pb-6 lg:pb-0 lg:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0B0C0A] border border-[#3F4A32] rounded text-[10px] font-mono font-bold text-[#B39A62] uppercase mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>{PROCESS_STEPS[activeStep].duration}</span>
              </div>

              <div className="text-6xl lg:text-7xl font-black font-mono text-[#3F4A32] mb-2">
                {PROCESS_STEPS[activeStep].number}
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#F2F0E8] uppercase font-mono tracking-wide mb-2">
                {PROCESS_STEPS[activeStep].title}
              </h3>
              <p className="text-xs text-[#B39A62] font-mono uppercase tracking-widest font-semibold">
                {PROCESS_STEPS[activeStep].subtitle}
              </p>
            </div>

            {/* Step Description & Key Actions (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#777A72] tracking-widest block mb-2 font-semibold">
                  METHODOLOGY OVERVIEW
                </span>
                <p className="text-sm sm:text-base text-[#D8D5C9] font-light leading-relaxed">
                  {PROCESS_STEPS[activeStep].description}
                </p>
              </div>

              <div className="p-4 bg-[#0B0C0A] border border-[#3F4A32]/60 rounded-lg flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-[#20221F] border border-[#30332E] flex items-center justify-center text-[#B39A62] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-[#777A72] block">CORE ACTION</span>
                  <span className="text-xs font-bold text-[#F2F0E8] font-mono uppercase tracking-wide">
                    {PROCESS_STEPS[activeStep].keyAction}
                  </span>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4">
                <button
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#D8D5C9] bg-[#0B0C0A] border border-[#30332E] rounded disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#777A72] transition-colors cursor-pointer"
                >
                  PREVIOUS STAGE
                </button>

                <div className="text-xs font-mono text-[#777A72]">
                  STAGE {activeStep + 1} OF {PROCESS_STEPS.length}
                </div>

                <button
                  disabled={activeStep === PROCESS_STEPS.length - 1}
                  onClick={() => setActiveStep(prev => Math.min(PROCESS_STEPS.length - 1, prev + 1))}
                  className="px-4 py-2 text-xs font-mono uppercase tracking-wider text-[#F2F0E8] bg-[#3F4A32] border border-[#B39A62]/40 rounded disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#293021] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>NEXT STAGE</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#B39A62]" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
