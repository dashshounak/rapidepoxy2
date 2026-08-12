import React, { useState } from 'react';
import { MessageSquare, Phone, Mail, MapPin, Send, CheckCircle, Calculator, ChevronRight } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

interface ContactWhatsappPageProps {
  preselectedPackage?: string;
  preselectedFinish?: string;
  onOpenCalculator: () => void;
}

export const ContactWhatsappPage: React.FC<ContactWhatsappPageProps> = ({
  preselectedPackage = 'Double',
  preselectedFinish = 'Rapide Olive Signature',
  onOpenCalculator,
}) => {
  const [whatsappSubject, setWhatsappSubject] = useState<string>('Single Garage Package Inquiry');

  const whatsappNumber = '15557274337'; // Demo phone number

  const getWhatsappUrl = () => {
    const text = `Hello Rapidepoxy! I would like to inquire about: ${whatsappSubject}. Please provide details on pricing and availability.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="pt-28 pb-24 bg-[#0B0C0A] text-[#F2F0E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#B39A62] tracking-widest mb-3">
            <span>RAPIDEPOXY.COM</span>
            <span>/</span>
            <span className="text-[#F2F0E8]">CONTACT US & WHATSAPP INQUIRY</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-mono uppercase tracking-tight text-[#F2F0E8] leading-tight mb-4">
            INQUIRY REDIRECT TO <br />
            <span className="text-[#25D366]">WHATSAPP & DIRECT QUOTE</span>
          </h1>
          <p className="text-sm sm:text-base text-[#777A72] max-w-3xl font-light leading-relaxed">
            Need an instant answer or prefer texting? Launch a pre-formatted WhatsApp chat directly with Marcus Vance or submit our detailed project quote form below.
          </p>
        </div>

        {/* WhatsApp Card & Contact Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          
          {/* WhatsApp Direct Messaging Box */}
          <div className="lg:col-span-6 bg-[#20221F] border-2 border-[#25D366]/60 p-8 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/20 border border-[#25D366] flex items-center justify-center text-[#25D366]">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#25D366] tracking-widest block font-bold">
                    INSTANT MESSAGING
                  </span>
                  <h2 className="text-2xl font-black font-mono uppercase text-[#F2F0E8]">
                    WHATSAPP DIRECT CHAT
                  </h2>
                </div>
              </div>

              <p className="text-xs text-[#D8D5C9] font-light leading-relaxed mb-6">
                Skip long email wait times! Chat directly with our application lead via WhatsApp to send garage floor photos, receive instant rough estimates, or check schedule availability.
              </p>

              {/* Inquiry Topic Template Picker */}
              <div className="space-y-3 mb-8">
                <label className="block text-[10px] font-mono uppercase text-[#777A72] tracking-wider font-semibold">
                  SELECT YOUR WHATSAPP INQUIRY TOPIC:
                </label>
                {[
                  'Single Garage Package Quote',
                  'Double Garage Package Quote',
                  'Triple Garage Package Quote',
                  'Schedule On-Site Diamond Prep Inspection',
                  'Commercial Automotive / Workshop Coating',
                  'Custom Metallic Finish Design Request',
                ].map((topic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setWhatsappSubject(topic)}
                    className={`w-full p-3 rounded text-left font-mono text-xs transition-all flex items-center justify-between cursor-pointer ${
                      whatsappSubject === topic
                        ? 'bg-[#25D366]/20 text-[#F2F0E8] border border-[#25D366] font-bold'
                        : 'bg-[#0B0C0A] text-[#777A72] border border-[#30332E] hover:border-[#25D366]/50'
                    }`}
                  >
                    <span>{topic}</span>
                    {whatsappSubject === topic && <CheckCircle className="w-4 h-4 text-[#25D366]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Launch WhatsApp CTA */}
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] text-[#0B0C0A] font-mono font-black text-xs uppercase tracking-[0.2em] rounded-lg hover:bg-[#1ebf59] shadow-xl transition-all flex items-center justify-center gap-2 text-center"
            >
              <MessageSquare className="w-4 h-4 fill-[#0B0C0A]" />
              <span>LAUNCH WHATSAPP CHAT NOW</span>
            </a>
          </div>

          {/* Business Info & Direct Contacts */}
          <div className="lg:col-span-6 bg-[#20221F] border border-[#30332E] p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-black font-mono uppercase text-[#F2F0E8] mb-6">
                RAPIDEPOXY HEADQUARTERS
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#0B0C0A] border border-[#3F4A32] flex items-center justify-center text-[#B39A62] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#777A72] uppercase block">DIRECT PHONE</span>
                    <a href="tel:15557274337" className="text-base font-mono font-bold text-[#F2F0E8] hover:text-[#B39A62]">
                      +1 (555) RAPID-EP
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#0B0C0A] border border-[#3F4A32] flex items-center justify-center text-[#B39A62] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#777A72] uppercase block">EMAIL ESTIMATES</span>
                    <a href="mailto:quotes@rapidepoxy.com" className="text-base font-mono font-bold text-[#F2F0E8] hover:text-[#B39A62]">
                      quotes@rapidepoxy.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#0B0C0A] border border-[#3F4A32] flex items-center justify-center text-[#B39A62] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#777A72] uppercase block">SERVICE TERRITORY</span>
                    <span className="text-sm font-mono text-[#F2F0E8] font-bold">
                      Greater Metro Area (Within 75 mile radius)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Estimate Button */}
            <div className="p-4 bg-[#0B0C0A] border border-[#30332E] rounded-lg flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#777A72] uppercase block">PREFER ONLINE ESTIMATOR?</span>
                <span className="text-xs font-mono font-bold text-[#F2F0E8]">Calculate garage area dimensions</span>
              </div>
              <button
                onClick={onOpenCalculator}
                className="px-4 py-2 bg-[#3F4A32] text-[#F2F0E8] text-xs font-mono font-bold rounded uppercase tracking-wider"
              >
                CALCULATOR
              </button>
            </div>

          </div>

        </div>

        {/* Detailed Quote Form Component */}
        <div id="quote-form">
          <QuoteForm
            preselectedPackage={preselectedPackage}
            preselectedFinish={preselectedFinish}
          />
        </div>

      </div>
    </div>
  );
};
