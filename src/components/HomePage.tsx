import React from 'react';
import { Hero } from './Hero';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { Process } from './Process';
import { Gallery } from './Gallery';
import { Testimonials } from './Testimonials';
import { FAQSection } from './FAQSection';
import { Layers, Wrench, User, Calculator, ChevronRight, Sparkles, MessageSquare, ArrowUpRight, Palette, PackageCheck, Shield } from 'lucide-react';
import { FINISHES } from '../data/finishes';
import { PageType } from './Navbar';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  onSelectPackageForQuote: (pkgName: string) => void;
  onSelectFinishForQuote: (finishName: string) => void;
  onOpenCalculator: () => void;
  onOpenQuote: () => void;
  preselectedPackage: string;
  preselectedFinish: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectPackageForQuote,
  onSelectFinishForQuote,
  onOpenCalculator,
  onOpenQuote,
  preselectedPackage,
  preselectedFinish,
}) => {
  // Select 3 featured colors for "Few Colours & Designs"
  const featuredFinishes = FINISHES.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero
        onOpenQuote={onOpenQuote}
        onExploreFinishes={() => onNavigate('colour-palette')}
      />

      {/* SITEMAP DIRECT PAGE ACCESSIBILITY HUB */}
      <section className="bg-[#20221F] border-y border-[#30332E] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] font-mono text-[#B39A62] uppercase tracking-[0.25em] block font-bold mb-1">
                RAPIDEPOXY.COM NAVIGATION DIRECTORY
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-mono text-[#F2F0E8] uppercase">
                ACCESSIBILITY TO ALL <span className="text-[#3F4A32]">STANDALONE PAGES</span>
              </h2>
            </div>
            <p className="text-xs text-[#777A72] font-mono">
              Click any feature below to navigate directly to its dedicated, standalone page.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            
            {/* Page 1: Products */}
            <button
              onClick={() => onNavigate('products')}
              className="p-4 bg-[#0B0C0A] border border-[#30332E] hover:border-[#3F4A32] rounded-xl text-left transition-all group flex flex-col justify-between h-36 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded bg-[#30332E] flex items-center justify-center text-[#B39A62]">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777A72] group-hover:text-[#B39A62] transition-transform" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-[#777A72] block">PAGE 2</span>
                <h3 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase group-hover:text-[#B39A62]">
                  Products
                </h3>
                <span className="text-[10px] text-[#777A72] font-mono block mt-0.5">
                  Coating Overview
                </span>
              </div>
            </button>

            {/* Page 2: Types of Epoxy */}
            <button
              onClick={() => onNavigate('types-of-epoxy')}
              className="p-4 bg-[#0B0C0A] border border-[#30332E] hover:border-[#3F4A32] rounded-xl text-left transition-all group flex flex-col justify-between h-36 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded bg-[#30332E] flex items-center justify-center text-[#B39A62]">
                  <Shield className="w-3.5 h-3.5" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777A72] group-hover:text-[#B39A62] transition-transform" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-[#777A72] block">PAGE 3</span>
                <h3 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase group-hover:text-[#B39A62]">
                  Types of Epoxy
                </h3>
                <span className="text-[10px] text-[#777A72] font-mono block mt-0.5">
                  Solids & Polyaspartic
                </span>
              </div>
            </button>

            {/* Page 3: Colour Palette */}
            <button
              onClick={() => onNavigate('colour-palette')}
              className="p-4 bg-[#0B0C0A] border border-[#30332E] hover:border-[#3F4A32] rounded-xl text-left transition-all group flex flex-col justify-between h-36 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded bg-[#30332E] flex items-center justify-center text-[#B39A62]">
                  <Palette className="w-3.5 h-3.5" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777A72] group-hover:text-[#B39A62] transition-transform" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-[#777A72] block">PAGE 4</span>
                <h3 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase group-hover:text-[#B39A62]">
                  Colour Palette
                </h3>
                <span className="text-[10px] text-[#777A72] font-mono block mt-0.5">
                  Swatches & Designs
                </span>
              </div>
            </button>

            {/* Page 4: Popular Packages */}
            <button
              onClick={() => onNavigate('popular-packages')}
              className="p-4 bg-[#0B0C0A] border border-[#30332E] hover:border-[#3F4A32] rounded-xl text-left transition-all group flex flex-col justify-between h-36 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded bg-[#30332E] flex items-center justify-center text-[#B39A62]">
                  <PackageCheck className="w-3.5 h-3.5" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777A72] group-hover:text-[#B39A62] transition-transform" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-[#777A72] block">PAGE 5</span>
                <h3 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase group-hover:text-[#B39A62]">
                  Popular Packages
                </h3>
                <span className="text-[10px] text-[#777A72] font-mono block mt-0.5">
                  Single/Double/Triple
                </span>
              </div>
            </button>

            {/* Page 5: Get an Estimate */}
            <button
              onClick={() => onNavigate('estimate-calculator')}
              className="p-4 bg-[#0B0C0A] border border-[#30332E] hover:border-[#B39A62]/50 rounded-xl text-left transition-all group flex flex-col justify-between h-36 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded bg-[#30332E] flex items-center justify-center text-[#B39A62]">
                  <Calculator className="w-3.5 h-3.5" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777A72] group-hover:text-[#B39A62] transition-transform" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-[#B39A62] block">TOOL PAGE</span>
                <h3 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase group-hover:text-[#B39A62]">
                  Get an Estimate
                </h3>
                <span className="text-[10px] text-[#777A72] font-mono block mt-0.5">
                  Sq Ft Calculator
                </span>
              </div>
            </button>

            {/* Page 6: Contact & WhatsApp */}
            <button
              onClick={() => onNavigate('contact-whatsapp')}
              className="p-4 bg-[#0B0C0A] border border-[#30332E] hover:border-[#25D366]/50 rounded-xl text-left transition-all group flex flex-col justify-between h-36 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 rounded bg-[#30332E] flex items-center justify-center text-[#25D366]">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777A72] group-hover:text-[#25D366] transition-transform" />
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-[#25D366] block">PAGE 7</span>
                <h3 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase group-hover:text-[#25D366]">
                  Contact & WhatsApp
                </h3>
                <span className="text-[10px] text-[#777A72] font-mono block mt-0.5">
                  Direct Messaging
                </span>
              </div>
            </button>

          </div>
        </div>
      </section>

      {/* 2. Before / After Interactive Slider */}
      <BeforeAfterSlider />

      {/* FEW COLOURS & DESIGNS HIGHLIGHT SECTION */}
      <section className="py-16 bg-[#0B0C0A] border-t border-[#30332E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#B39A62] uppercase tracking-widest mb-2 font-semibold">
                <Palette className="w-3.5 h-3.5" />
                <span>FEW COLOURS & DESIGNS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black font-mono text-[#F2F0E8] uppercase">
                FEATURED <span className="text-[#3F4A32]">SIGNATURE FINISHES</span>
              </h2>
            </div>

            <button
              onClick={() => onNavigate('colour-palette')}
              className="px-5 py-2.5 bg-[#20221F] border border-[#30332E] hover:border-[#3F4A32] text-[#D8D5C9] rounded text-xs font-mono uppercase tracking-widest flex items-center gap-2 w-fit cursor-pointer"
            >
              <span>Explore All Colours Page</span>
              <ChevronRight className="w-4 h-4 text-[#B39A62]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredFinishes.map((finish) => (
              <div
                key={finish.id}
                className="bg-[#20221F] border border-[#30332E] rounded-xl overflow-hidden hover:border-[#3F4A32] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 relative bg-[#0B0C0A] overflow-hidden">
                    <img
                      src={finish.imageUrl}
                      alt={finish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#0B0C0A]/90 px-2.5 py-1 rounded text-[10px] font-mono text-[#B39A62] uppercase tracking-wider">
                      {finish.category}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="text-base font-bold font-mono text-[#F2F0E8] uppercase">
                      {finish.name}
                    </h3>
                    <p className="text-xs text-[#777A72] font-light line-clamp-2">
                      {finish.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => {
                      onSelectFinishForQuote(finish.name);
                      onNavigate('contact-whatsapp');
                    }}
                    className="w-full py-2 bg-[#3F4A32] hover:bg-[#293021] text-[#F2F0E8] text-xs font-mono font-bold uppercase tracking-wider rounded border border-[#B39A62]/40 transition-colors cursor-pointer"
                  >
                    Select Finish for Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process (01 to 05 Step-by-Step) */}
      <Process />

      {/* 5. Project Gallery */}
      <Gallery />

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 8. FAQ Section */}
      <FAQSection />

    </div>
  );
};
