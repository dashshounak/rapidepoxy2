import React, { useState, useEffect } from 'react';
import { Send, Upload, CheckCircle2, ShieldCheck, FileText, Image as ImageIcon, X } from 'lucide-react';
import { FINISHES } from '../data/finishes';

interface QuoteFormProps {
  preselectedPackage?: string;
  preselectedFinish?: string;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ preselectedPackage, preselectedFinish }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    garageType: preselectedPackage || 'Double',
    approxSizeSqFt: 500,
    preferredFinish: preselectedFinish || 'Rapide Olive Signature',
    message: '',
  });

  const [uploadedPhotos, setUploadedPhotos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData(prev => ({ ...prev, garageType: preselectedPackage }));
    }
  }, [preselectedPackage]);

  useEffect(() => {
    if (preselectedFinish) {
      setFormData(prev => ({ ...prev, preferredFinish: preselectedFinish }));
    }
  }, [preselectedFinish]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setUploadedPhotos(prev => [...prev, ...filesArray]);
    }
  };

  const removePhoto = (index: number) => {
    setUploadedPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="quote-form" className="py-24 bg-[#0B0C0A] relative border-t border-[#20221F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B39A62] block mb-2 font-semibold">
            FAST CUSTOM ESTIMATE
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F2F0E8] uppercase font-mono leading-tight mb-4">
            READY TO UPGRADE YOUR GARAGE?
          </h2>
          <p className="text-sm sm:text-base text-[#777A72] font-light leading-relaxed">
            Fill out the form below. Upload photo(s) of your current concrete slab for a fast, accurate quote delivered within 24 hours.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-[#20221F] border border-[#30332E] rounded-xl p-8 sm:p-12 shadow-2xl relative">
          
          {isSubmitted ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#3F4A32] border-2 border-[#B39A62] text-[#F2F0E8] flex items-center justify-center mx-auto shadow-2xl">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>
              <h3 className="text-2xl font-black text-[#F2F0E8] font-mono uppercase">
                QUOTE REQUEST RECEIVED
              </h3>
              <p className="text-sm text-[#D8D5C9] font-light max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#F2F0E8]">{formData.name}</strong>. Our Rapidepoxy floor specialist is reviewing your garage details ({formData.garageType} Garage, {formData.approxSizeSqFt} sq ft, {formData.preferredFinish}) and will contact you shortly via phone/email.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 bg-[#0B0C0A] text-[#D8D5C9] border border-[#30332E] hover:border-[#3F4A32] rounded font-mono text-xs uppercase tracking-widest"
                >
                  SUBMIT ANOTHER REQUEST
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name, Phone, Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold">
                    NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0C0A] border border-[#30332E] rounded text-sm text-[#F2F0E8] focus:border-[#3F4A32] focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold">
                    PHONE NUMBER *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0C0A] border border-[#30332E] rounded text-sm text-[#F2F0E8] focus:border-[#3F4A32] focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0C0A] border border-[#30332E] rounded text-sm text-[#F2F0E8] focus:border-[#3F4A32] focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Garage Type & Size Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold">
                    GARAGE TYPE
                  </label>
                  <select
                    value={formData.garageType}
                    onChange={e => setFormData({ ...formData, garageType: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0C0A] border border-[#30332E] rounded text-sm text-[#F2F0E8] focus:border-[#3F4A32] focus:outline-none font-mono"
                  >
                    <option value="Single">SINGLE GARAGE (1-Car)</option>
                    <option value="Double">DOUBLE GARAGE (2-Car)</option>
                    <option value="Triple">TRIPLE GARAGE (3-Car)</option>
                    <option value="Custom">CUSTOM / COMMERCIAL BAY</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold flex items-center justify-between">
                    <span>APPROXIMATE GARAGE SIZE</span>
                    <span className="text-[#B39A62] font-bold">{formData.approxSizeSqFt} SQ FT</span>
                  </label>
                  <input
                    type="range"
                    min="150"
                    max="1500"
                    step="25"
                    value={formData.approxSizeSqFt}
                    onChange={e => setFormData({ ...formData, approxSizeSqFt: Number(e.target.value) })}
                    className="w-full accent-[#3F4A32] cursor-pointer mt-3"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-[#777A72] mt-1">
                    <span>150 SQ FT</span>
                    <span>500 SQ FT</span>
                    <span>1,500+ SQ FT</span>
                  </div>
                </div>
              </div>

              {/* Preferred Finish Dropdown */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold">
                  PREFERRED FINISH / SPECIFICATION
                </label>
                <select
                  value={formData.preferredFinish}
                  onChange={e => setFormData({ ...formData, preferredFinish: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0B0C0A] border border-[#30332E] rounded text-sm text-[#F2F0E8] focus:border-[#3F4A32] focus:outline-none font-mono"
                >
                  {FINISHES.map(f => (
                    <option key={f.id} value={f.name}>
                      {f.name} ({f.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* File Upload Dropzone */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold">
                  UPLOAD GARAGE PHOTOS (OPTIONAL FOR FAST QUOTE)
                </label>
                
                <div className="border-2 border-dashed border-[#30332E] hover:border-[#3F4A32] rounded-lg p-6 bg-[#0B0C0A] text-center transition-colors relative cursor-pointer group">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <Upload className="w-8 h-8 text-[#B39A62] mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-mono font-bold text-[#F2F0E8] block mb-1">
                    DRAG & DROP GARAGE PHOTOS HERE
                  </span>
                  <span className="text-[10px] font-mono text-[#777A72]">
                    PNG, JPG, HEIC up to 10MB each
                  </span>
                </div>

                {/* Uploaded File Previews */}
                {uploadedPhotos.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {uploadedPhotos.map((file, idx) => (
                      <div key={idx} className="px-3 py-1.5 bg-[#0B0C0A] border border-[#3F4A32] rounded text-xs font-mono text-[#D8D5C9] flex items-center gap-2">
                        <ImageIcon className="w-3.5 h-3.5 text-[#B39A62]" />
                        <span className="truncate max-w-[150px]">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removePhoto(idx)}
                          className="text-[#777A72] hover:text-red-400"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Message */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-[#777A72] mb-2 font-semibold">
                  ADDITIONAL MESSAGE / NOTES
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about existing concrete conditions, timeline, or special requirements..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-[#0B0C0A] border border-[#30332E] rounded text-sm text-[#F2F0E8] focus:border-[#3F4A32] focus:outline-none font-mono"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded font-mono font-bold text-sm uppercase tracking-[0.25em] hover:bg-[#293021] hover:border-[#B39A62] transition-all shadow-xl shadow-[#3F4A32]/40 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>PROCESSING ESTIMATE...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#B39A62]" />
                    <span>GET MY GARAGE QUOTE</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-[#777A72] pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3F4A32]" />
                <span>NO SPAM GUARANTEE. YOUR DATA IS SAFE WITH RAPIDEPOXY.</span>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
