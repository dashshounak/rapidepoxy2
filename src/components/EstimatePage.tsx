import React, { useState } from 'react';
import { Calculator, ChevronRight, CheckCircle, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface EstimatePageProps {
  onApplyEstimateToQuote: (pkgName: string, finishName: string, sqFt: number) => void;
}

export const EstimatePage: React.FC<EstimatePageProps> = ({ onApplyEstimateToQuote }) => {
  const [bays, setBays] = useState<number>(2);
  const [lengthFt, setLengthFt] = useState<number>(22);
  const [widthFt, setWidthFt] = useState<number>(22);
  const [concreteCondition, setConcreteCondition] = useState<'New' | 'Minor Cracks' | 'Heavy Oil/Pitted'>('Minor Cracks');
  const [finishTier, setFinishTier] = useState<'Standard Flake' | 'Signature Rapide' | '3D Metallic'>('Signature Rapide');

  const calculatedSqFt = lengthFt * widthFt;

  // Base pricing calculation algorithm
  let baseRatePerSqFt = 5.50;
  if (finishTier === 'Signature Rapide') baseRatePerSqFt = 6.80;
  if (finishTier === '3D Metallic') baseRatePerSqFt = 8.50;

  let prepAddon = 0;
  if (concreteCondition === 'Minor Cracks') prepAddon = 0.75;
  if (concreteCondition === 'Heavy Oil/Pitted') prepAddon = 1.50;

  const totalRate = baseRatePerSqFt + prepAddon;
  const estimatedLow = Math.round(calculatedSqFt * totalRate * 0.95);
  const estimatedHigh = Math.round(calculatedSqFt * totalRate * 1.10);

  const recommendedPackage = calculatedSqFt <= 320 ? 'Single' : calculatedSqFt <= 650 ? 'Double' : 'Triple';

  const handleApply = () => {
    onApplyEstimateToQuote(
      `${recommendedPackage} Garage`,
      finishTier === '3D Metallic' ? 'Liquid Brass Metallic' : 'Rapide Olive Signature',
      calculatedSqFt
    );
  };

  return (
    <div className="pt-28 pb-24 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#B39A62] tracking-widest mb-3">
            <span>RAPIDEPOXY.COM</span>
            <span>/</span>
            <span className="text-[#F2F0E8]">GET AN ESTIMATE CALCULATOR</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-[#F2F0E8] leading-tight mb-4">
            GARAGE COATING <br />
            <span className="text-[#3F4A32]">INSTANT ESTIMATE BUILDER</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777A72] font-light leading-relaxed">
            Configure your garage dimensions, select substrate condition, and choose your preferred finish tier to generate an instant estimate range for your floor transformation.
          </p>
        </div>

        {/* Main Calculator Box */}
        <div className="bg-[#20221F] border border-[#30332E] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8 mb-12">
          
          {/* Preset Bays Selection */}
          <div>
            <label className="block text-xs font-mono uppercase text-[#B39A62] tracking-wider mb-3 font-bold">
              1. CHOOSE PRESET GARAGE BAY TYPE
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: '1-CAR (SINGLE BAY)', l: 14, w: 20, desc: '~280 sq ft' },
                { label: '2-CAR (DOUBLE BAY)', l: 22, w: 22, desc: '~484 sq ft' },
                { label: '3-CAR (TRIPLE BAY)', l: 24, w: 32, desc: '~768 sq ft' },
              ].map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setBays(idx + 1);
                    setLengthFt(preset.l);
                    setWidthFt(preset.w);
                  }}
                  className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                    bays === idx + 1
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border-[#B39A62] font-bold shadow-lg'
                      : 'bg-[#0B0C0A] text-[#777A72] border-[#30332E] hover:border-[#777A72] hover:text-[#D8D5C9]'
                  }`}
                >
                  <span className="text-xs font-mono block mb-1 font-bold">{preset.label}</span>
                  <span className="text-[11px] font-mono text-[#D8D5C9] block">{preset.l}ft x {preset.w}ft</span>
                  <span className="text-[10px] font-mono text-[#777A72] block">{preset.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Length & Width Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#0B0C0A] p-6 rounded-xl border border-[#30332E]">
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-[#777A72]">GARAGE LENGTH:</span>
                <span className="text-[#F2F0E8] font-bold text-sm">{lengthFt} FT</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                value={lengthFt}
                onChange={e => setLengthFt(Number(e.target.value))}
                className="w-full accent-[#3F4A32] cursor-pointer h-2 bg-[#20221F] rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-[#777A72]">GARAGE WIDTH:</span>
                <span className="text-[#F2F0E8] font-bold text-sm">{widthFt} FT</span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                value={widthFt}
                onChange={e => setWidthFt(Number(e.target.value))}
                className="w-full accent-[#3F4A32] cursor-pointer h-2 bg-[#20221F] rounded-lg"
              />
            </div>
          </div>

          {/* Concrete Condition */}
          <div>
            <label className="block text-xs font-mono uppercase text-[#B39A62] tracking-wider mb-3 font-bold">
              2. SELECT EXISTING CONCRETE SUBSTRATE CONDITION
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { cond: 'New', label: 'New / Clean Concrete', desc: 'Minimal prep, no deep pits' },
                { cond: 'Minor Cracks', label: 'Minor Cracks & Stains', desc: 'Polyurea filling required' },
                { cond: 'Heavy Oil/Pitted', label: 'Heavy Oil & Deep Pitting', desc: 'Heavy grinding & patch' },
              ].map(({ cond, label, desc }) => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setConcreteCondition(cond as any)}
                  className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                    concreteCondition === cond
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border-[#B39A62] font-bold'
                      : 'bg-[#0B0C0A] text-[#777A72] border-[#30332E]'
                  }`}
                >
                  <span className="text-xs font-mono font-bold block mb-0.5">{label}</span>
                  <span className="text-[10px] font-mono text-[#777A72] block">{desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Finish Tier Selection */}
          <div>
            <label className="block text-xs font-mono uppercase text-[#B39A62] tracking-wider mb-3 font-bold">
              3. SELECT COATING FINISH TIER
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { tier: 'Standard Flake', label: 'Standard Flake', rate: '$5.50 / sq ft' },
                { tier: 'Signature Rapide', label: 'Signature Rapide Olive', rate: '$6.80 / sq ft' },
                { tier: '3D Metallic', label: '3D Liquid Metallic', rate: '$8.50 / sq ft' },
              ].map(({ tier, label, rate }) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setFinishTier(tier as any)}
                  className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                    finishTier === tier
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border-[#B39A62] font-bold'
                      : 'bg-[#0B0C0A] text-[#777A72] border-[#30332E]'
                  }`}
                >
                  <span className="text-xs font-mono font-bold block mb-0.5">{label}</span>
                  <span className="text-[10px] font-mono text-[#B39A62] block">{rate}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Total Price Summary Banner */}
          <div className="p-6 bg-[#0B0C0A] border-2 border-[#3F4A32] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#777A72] tracking-widest block mb-1">
                TOTAL CALCULATED SURFACE AREA
              </span>
              <span className="text-xl font-black font-mono text-[#F2F0E8]">
                {calculatedSqFt} SQ FT ({recommendedPackage.toUpperCase()} GARAGE)
              </span>
            </div>

            <div className="text-right sm:text-right text-center">
              <span className="text-[10px] font-mono uppercase text-[#B39A62] tracking-widest block mb-1">
                ESTIMATED INVESTMENT RANGE
              </span>
              <span className="text-2xl sm:text-3xl font-black font-mono text-[#F2F0E8]">
                ${estimatedLow.toLocaleString()} - ${estimatedHigh.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleApply}
              className="w-full sm:w-auto px-8 py-4 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/50 rounded-lg font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#293021] shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>APPLY THIS ESTIMATE TO QUOTE FORM</span>
              <ChevronRight className="w-4 h-4 text-[#B39A62]" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
