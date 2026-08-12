import React, { useState } from 'react';
import { X, Calculator, ChevronRight, Check } from 'lucide-react';

interface EstimateCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyEstimateToQuote: (pkgName: string, finishName: string, sqFt: number) => void;
}

export const EstimateCalculatorModal: React.FC<EstimateCalculatorModalProps> = ({
  isOpen,
  onClose,
  onApplyEstimateToQuote
}) => {
  const [bays, setBays] = useState<number>(2);
  const [lengthFt, setLengthFt] = useState<number>(22);
  const [widthFt, setWidthFt] = useState<number>(22);
  const [concreteCondition, setConcreteCondition] = useState<'New' | 'Minor Cracks' | 'Heavy Oil/Pitted'>('Minor Cracks');
  const [finishTier, setFinishTier] = useState<'Standard Flake' | 'Signature Rapide' | '3D Metallic'>('Signature Rapide');

  if (!isOpen) return null;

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
    onApplyEstimateToQuote(`${recommendedPackage} Garage`, finishTier === '3D Metallic' ? 'Liquid Brass Metallic' : 'Rapide Olive Signature', calculatedSqFt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0C0A]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#20221F] border border-[#30332E] rounded-xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0B0C0A] border border-[#30332E] text-[#D8D5C9] hover:text-[#B39A62] flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded bg-[#0B0C0A] border border-[#3F4A32] flex items-center justify-center text-[#B39A62]">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] font-mono uppercase text-[#B39A62] tracking-widest block font-bold">
              ESTIMATE BUILDER
            </span>
            <h3 className="text-xl font-black text-[#F2F0E8] font-mono uppercase">
              GARAGE SIZE & COATING CALCULATOR
            </h3>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-6">
          
          {/* Preset Bays Selection */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#777A72] mb-2 font-semibold">
              PRESET GARAGE BAY TYPE
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '1-CAR (BAY)', l: 14, w: 20 },
                { label: '2-CAR (DOUBLE)', l: 22, w: 22 },
                { label: '3-CAR (TRIPLE)', l: 24, w: 32 },
              ].map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setBays(idx + 1);
                    setLengthFt(preset.l);
                    setWidthFt(preset.w);
                  }}
                  className={`p-3 rounded border text-center font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    bays === idx + 1
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border-[#B39A62] font-bold'
                      : 'bg-[#0B0C0A] text-[#777A72] border-[#30332E] hover:border-[#777A72]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Length & Width Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#0B0C0A] p-4 rounded border border-[#30332E]">
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-[#777A72]">GARAGE LENGTH:</span>
                <span className="text-[#F2F0E8] font-bold">{lengthFt} FT</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                value={lengthFt}
                onChange={e => setLengthFt(Number(e.target.value))}
                className="w-full accent-[#3F4A32] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-[#777A72]">GARAGE WIDTH:</span>
                <span className="text-[#F2F0E8] font-bold">{widthFt} FT</span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                value={widthFt}
                onChange={e => setWidthFt(Number(e.target.value))}
                className="w-full accent-[#3F4A32] cursor-pointer"
              />
            </div>
          </div>

          {/* Concrete Condition */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#777A72] mb-2 font-semibold">
              EXISTING CONCRETE CONDITION
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['New', 'Minor Cracks', 'Heavy Oil/Pitted'] as const).map(cond => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setConcreteCondition(cond)}
                  className={`p-2.5 rounded border text-[11px] font-mono uppercase transition-all cursor-pointer ${
                    concreteCondition === cond
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border-[#B39A62] font-bold'
                      : 'bg-[#0B0C0A] text-[#777A72] border-[#30332E]'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Finish Tier */}
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#777A72] mb-2 font-semibold">
              FINISH SELECTION TIER
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Standard Flake', 'Signature Rapide', '3D Metallic'] as const).map(tier => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setFinishTier(tier)}
                  className={`p-2.5 rounded border text-[11px] font-mono uppercase transition-all cursor-pointer ${
                    finishTier === tier
                      ? 'bg-[#3F4A32] text-[#F2F0E8] border-[#B39A62] font-bold'
                      : 'bg-[#0B0C0A] text-[#777A72] border-[#30332E]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          {/* Result Output Card */}
          <div className="p-5 bg-[#0B0C0A] border border-[#3F4A32] rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[9px] font-mono uppercase text-[#777A72] block">TOTAL AREA & PACKAGE</span>
              <span className="text-sm font-bold text-[#F2F0E8] font-mono">
                {calculatedSqFt} SQ FT ({recommendedPackage.toUpperCase()} GARAGE)
              </span>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-mono uppercase text-[#B39A62] block">ESTIMATED PRICE RANGE</span>
              <span className="text-lg font-black text-[#F2F0E8] font-mono">
                ${estimatedLow.toLocaleString()} - ${estimatedHigh.toLocaleString()}
              </span>
            </div>
          </div>

        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-[#30332E] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-mono uppercase text-[#777A72] hover:text-[#D8D5C9]"
          >
            CANCEL
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-3 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#293021] flex items-center gap-2 cursor-pointer"
          >
            <span>APPLY ESTIMATE TO QUOTE FORM</span>
            <ChevronRight className="w-4 h-4 text-[#B39A62]" />
          </button>
        </div>

      </div>
    </div>
  );
};
