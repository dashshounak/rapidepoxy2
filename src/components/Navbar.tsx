import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Calculator, MessageSquare, Shield, Layers, Wrench, User, Palette, PackageCheck, Home, ChevronDown } from 'lucide-react';

export type PageType = 
  | 'home'
  | 'products'
  | 'types-of-epoxy'
  | 'colour-palette'
  | 'popular-packages'
  | 'estimate-calculator'
  | 'services'
  | 'about-owner'
  | 'contact-whatsapp';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  onOpenQuote: (selectedPackage?: string) => void;
  onOpenCalculator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenQuote,
  onOpenCalculator,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuExpanded, setMenuExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePageClick = (pageId: PageType | 'quote') => {
    if (pageId === 'quote') {
      onOpenQuote();
    } else if (pageId === 'estimate-calculator') {
      onOpenCalculator();
    } else {
      onNavigate(pageId);
    }
    setMenuExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappNumber = '15557274337';
  const handleOpenWhatsapp = () => {
    const text = "Hello Rapidepoxy! I would like to make an inquiry regarding garage epoxy coating pricing and availability.";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const navItems: {
    id: PageType | 'quote';
    label: string;
    description: string;
    icon: React.ReactNode;
    badge?: string;
    isQuote?: boolean;
  }[] = [
    { id: 'home', label: 'Home', description: 'Main Landing & Overview', icon: <Home className="w-4 h-4 text-[#B39A62]" /> },
    { id: 'products', label: 'Products', description: 'Coating Materials Overview', icon: <Layers className="w-4 h-4 text-[#B39A62]" /> },
    { id: 'types-of-epoxy', label: 'Types of Epoxy', description: 'Solids, Polyaspartic & Flake', icon: <Shield className="w-4 h-4 text-[#B39A62]" /> },
    { id: 'colour-palette', label: 'Colour Palette', description: 'Flake Swatches & Metallic Designs', icon: <Palette className="w-4 h-4 text-[#B39A62]" /> },
    { id: 'popular-packages', label: 'Popular Packages', description: 'Single, Double & Triple Garages', icon: <PackageCheck className="w-4 h-4 text-[#B39A62]" /> },
    { id: 'estimate-calculator', label: 'Get an Estimate', description: 'Sq Ft Price Estimator', icon: <Calculator className="w-4 h-4 text-[#B39A62]" />, badge: 'Calculator' },
    { id: 'services', label: 'Services', description: 'Preparation, Grinding & Repair', icon: <Wrench className="w-4 h-4 text-[#B39A62]" /> },
    { id: 'about-owner', label: 'About Owner', description: 'Craftsmanship & Guarantee', icon: <User className="w-4 h-4 text-[#B39A62]" /> },
    { id: 'contact-whatsapp', label: 'Contact & WhatsApp', description: 'Direct Messaging & Quote Form', icon: <MessageSquare className="w-4 h-4 text-[#25D366]" />, badge: 'Direct' },
    { id: 'quote', label: 'Get Quote', description: 'Custom Instant Quotation', icon: <ChevronRight className="w-4 h-4 text-[#B39A62]" />, isQuote: true },
  ];

  const currentPageLabel = navItems.find((item) => item.id === currentPage)?.label || 'Menu';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0C0A]/98 backdrop-blur-md border-b border-[#30332E] py-2.5 shadow-2xl'
          : 'bg-gradient-to-b from-[#0B0C0A]/98 via-[#0B0C0A]/90 to-transparent py-3 border-b border-[#30332E]/40'
      }`}
    >
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-3 md:gap-6 w-full">
          
          {/* Brand Name Text - Pushed to Far Left without the 'R' Icon Box */}
          <button
            onClick={() => handlePageClick('home')}
            className="flex flex-col justify-center text-left shrink-0 cursor-pointer py-1 group focus:outline-none pr-4 md:pr-8"
          >
            <span className="text-lg sm:text-2xl md:text-3xl font-black tracking-[0.18em] text-[#F2F0E8] font-mono leading-none transition-colors group-hover:text-[#F2F0E8]">
              RAPID<span className="text-[#3F4A32] group-hover:text-[#B39A62] transition-colors">EPOXY</span>
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-[#B39A62] font-mono font-bold mt-1">
              RAPIDEPOXY.COM
            </span>
          </button>

          {/* Desktop & Tablet Actionable Nav Bar Items directly in the Header */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-[#20221F]/80 border border-[#30332E] p-1.5 rounded-xl shadow-inner">
            {navItems
              .filter(item => !item.isQuote && item.id !== 'contact-whatsapp' && item.id !== 'services' && item.id !== 'about-owner')
              .map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handlePageClick(item.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/60 shadow-sm'
                        : 'text-[#D8D5C9] hover:text-[#F2F0E8] hover:bg-[#30332E]/60'
                    }`}
                    title={item.description}
                  >
                    <div className="shrink-0">{item.icon}</div>
                    <span>{item.label}</span>
                  </button>
                );
              })}
          </nav>

          {/* Action Header Controls (Right side - Spacious & Medium) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Dedicated WhatsApp Button */}
            <button
              onClick={handleOpenWhatsapp}
              className="px-2.5 sm:px-3 py-1.5 bg-[#25D366] hover:bg-[#1ebf59] text-[#0B0C0A] font-mono font-bold text-xs uppercase tracking-wider rounded-lg border border-[#25D366] shadow-md transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
              title="Launch WhatsApp Direct Chat"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-[#0B0C0A]" />
              <span className="hidden sm:inline">WHATSAPP</span>
            </button>

            {/* Get Quote Button */}
            <button
              onClick={() => handlePageClick('quote')}
              className="px-3 sm:px-3.5 py-1.5 bg-[#3F4A32] hover:bg-[#293021] text-[#F2F0E8] border border-[#B39A62] font-mono font-bold text-xs uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer shrink-0 shadow-md"
            >
              <span>GET QUOTE</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#B39A62]" />
            </button>

            {/* All Pages Drawer Trigger Button */}
            <button
              onClick={() => setMenuExpanded(!menuExpanded)}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
                menuExpanded
                  ? 'bg-[#3F4A32] text-[#F2F0E8] border-[#B39A62]'
                  : 'bg-[#20221F] text-[#D8D5C9] border-[#30332E] hover:border-[#3F4A32] hover:text-[#F2F0E8]'
              }`}
              aria-expanded={menuExpanded}
              aria-label="Toggle Navigation Menu"
            >
              {menuExpanded ? (
                <X className="w-4 h-4 text-[#F2F0E8]" />
              ) : (
                <Menu className="w-4 h-4 text-[#B39A62]" />
              )}
              <span className="hidden xl:inline text-[11px] text-[#B39A62] uppercase">
                {menuExpanded ? 'CLOSE' : 'MORE'}
              </span>
            </button>

          </div>

        </div>
      </div>

      {/* Expanded Navigation Drawer / Overlay - Scrollable */}
      {menuExpanded && (
        <div className="bg-[#0B0C0A]/98 border-t border-b border-[#30332E] shadow-2xl mt-2 py-6 px-4 sm:px-6 lg:px-8 transition-all animate-fadeIn max-h-[calc(100vh-80px)] overflow-y-auto overscroll-contain">
          <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#30332E]">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#B39A62] tracking-[0.2em] font-bold block">
                  RAPIDEPOXY.COM NAVIGATION SYSTEM
                </span>
                <h3 className="text-base sm:text-lg font-mono font-black text-[#F2F0E8] uppercase">
                  SELECT A STANDALONE PAGE
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleOpenWhatsapp}
                  className="px-3 py-1.5 bg-[#25D366]/20 border border-[#25D366] text-[#25D366] text-[10px] font-mono font-bold uppercase rounded flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WHATSAPP</span>
                </button>
              </div>
            </div>

            {/* Grid of All Navigation Pages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              {navItems.map((item) => {
                const isActive = item.id !== 'quote' && currentPage === item.id;
                
                if (item.isQuote) {
                  return (
                    <button
                      key={item.id}
                      onClick={() => handlePageClick('quote')}
                      className="p-3.5 bg-[#3F4A32] hover:bg-[#293021] border border-[#B39A62] rounded-xl text-left transition-all group flex flex-col justify-between h-24 cursor-pointer shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono uppercase text-[#B39A62] font-bold">ESTIMATE FORM</span>
                        <ChevronRight className="w-4 h-4 text-[#F2F0E8]" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold font-mono text-[#F2F0E8] uppercase">
                          {item.label}
                        </h4>
                        <span className="text-[10px] text-[#D8D5C9] font-mono block mt-0.5">
                          {item.description}
                        </span>
                      </div>
                    </button>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handlePageClick(item.id)}
                    className={`p-3.5 border rounded-xl text-left transition-all group flex flex-col justify-between h-24 cursor-pointer ${
                      isActive
                        ? 'bg-[#3F4A32]/60 border-[#B39A62] text-[#F2F0E8] shadow-md'
                        : 'bg-[#20221F] border-[#30332E] hover:border-[#3F4A32] text-[#D8D5C9]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-6 h-6 rounded bg-[#0B0C0A] border border-[#30332E] flex items-center justify-center">
                        {item.icon}
                      </div>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 bg-[#25D366]/20 border border-[#25D366]/60 text-[#25D366] text-[8px] font-mono font-bold rounded uppercase">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div>
                      <h4 className={`text-xs font-bold font-mono uppercase ${isActive ? 'text-[#F2F0E8]' : 'text-[#F2F0E8] group-hover:text-[#B39A62]'}`}>
                        {item.label}
                      </h4>
                      <span className="text-[10px] text-[#777A72] font-mono block mt-0.5 truncate">
                        {item.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      )}
    </header>
  );
};

