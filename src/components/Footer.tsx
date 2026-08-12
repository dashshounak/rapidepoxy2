import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin, ChevronRight, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0C0A] border-t border-[#20221F] text-[#777A72] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#20221F]">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#3F4A32] border border-[#B39A62]/40 flex items-center justify-center font-bold text-base text-[#F2F0E8] font-mono">
                R
              </div>
              <span className="text-xl font-black tracking-[0.2em] text-[#F2F0E8] font-mono">
                RAPID<span className="text-[#3F4A32]">EPOXY</span>
              </span>
            </a>

            <p className="text-xs text-[#D8D5C9] font-light leading-relaxed max-w-sm">
              «Your space deserves a floor that is built to perform and engineered to impress.» <br />
              High-performance industrial epoxy & polyaspartic flooring systems engineered for homes, basements, patios, commercial spaces, and garages.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#20221F] border border-[#30332E] rounded text-[10px] font-mono text-[#D8D5C9]">
              <Award className="w-3.5 h-3.5 text-[#B39A62]" />
              <span>RAPIDEPOXY COATING TECHNOLOGIES</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase tracking-widest mb-4">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li><a href="#home" className="hover:text-[#B39A62] transition-colors">HOME</a></li>
              <li><a href="#why-us" className="hover:text-[#B39A62] transition-colors">WHY RAPIDEPOXY</a></li>
              <li><a href="#packages" className="hover:text-[#B39A62] transition-colors">GARAGE PACKAGES</a></li>
              <li><a href="#finishes" className="hover:text-[#B39A62] transition-colors">FINISHES CATALOG</a></li>
              <li><a href="#gallery" className="hover:text-[#B39A62] transition-colors">PROJECT GALLERY</a></li>
              <li><a href="#process" className="hover:text-[#B39A62] transition-colors">OUR PROCESS</a></li>
              <li><a href="#faq" className="hover:text-[#B39A62] transition-colors">FAQS</a></li>
            </ul>
          </div>

          {/* Packages Links */}
          <div>
            <h4 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase tracking-widest mb-4">
              PACKAGES
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li><a href="#packages" className="hover:text-[#B39A62] transition-colors">SINGLE GARAGE (1-CAR)</a></li>
              <li><a href="#packages" className="hover:text-[#B39A62] transition-colors">DOUBLE GARAGE (2-CAR)</a></li>
              <li><a href="#packages" className="hover:text-[#B39A62] transition-colors">TRIPLE GARAGE (3-CAR)</a></li>
              <li><a href="#packages" className="hover:text-[#B39A62] transition-colors">CUSTOM METALLIC BAYS</a></li>
              <li><a href="#quote-form" className="hover:text-[#B39A62] transition-colors">GET CUSTOM ESTIMATE</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase tracking-widest mb-4">
              CONTACT & HOURS
            </h4>
            <ul className="space-y-3 text-xs font-mono text-[#D8D5C9]">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B39A62]" />
                <span>quotes@rapidepoxy.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B39A62]" />
                <span>(800) 555-EPOXY</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B39A62]" />
                <span>Service Nationwide</span>
              </li>
              <li className="text-[10px] text-[#777A72] pt-2">
                Mon - Sat: 7:00 AM - 7:00 PM
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-[#777A72] gap-4">
          <div>
            © {new Date().getFullYear()} RAPIDEPOXY (rapidepoxy.com). All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>TERMS OF SERVICE</span>
            <span>PRIVACY POLICY</span>
            <span>WARRANTY TERMS</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
