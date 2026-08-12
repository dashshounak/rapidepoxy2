import React, { useState } from 'react';
import { Navbar, PageType } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { ProductsPage } from './components/ProductsPage';
import { TypesOfEpoxyPage } from './components/TypesOfEpoxyPage';
import { ColourPalettePage } from './components/ColourPalettePage';
import { PackagesPage } from './components/PackagesPage';
import { EstimatePage } from './components/EstimatePage';
import { ServicesPage } from './components/ServicesPage';
import { AboutOwnerPage } from './components/AboutOwnerPage';
import { ContactWhatsappPage } from './components/ContactWhatsappPage';
import { Footer } from './components/Footer';
import { EstimateCalculatorModal } from './components/EstimateCalculatorModal';
import { ChevronRight, Calculator, MessageSquare } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedPackageForQuote, setSelectedPackageForQuote] = useState<string>('Double Garage');
  const [selectedFinishForQuote, setSelectedFinishForQuote] = useState<string>('Rapide Olive Signature');
  const [isCalculatorModalOpen, setIsCalculatorModalOpen] = useState<boolean>(false);

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteForm = (pkgName?: string) => {
    if (pkgName) {
      setSelectedPackageForQuote(pkgName);
    }
    handleNavigate('contact-whatsapp');
  };

  const handleSelectFinishForQuote = (finishName: string) => {
    setSelectedFinishForQuote(finishName);
    handleOpenQuoteForm();
  };

  const handleApplyEstimateToQuote = (pkgName: string, finishName: string, sqFt: number) => {
    setSelectedPackageForQuote(pkgName);
    setSelectedFinishForQuote(finishName);
    handleOpenQuoteForm(pkgName);
  };

  return (
    <div className="min-h-screen bg-[#0B0C0A] text-[#F2F0E8] font-sans selection:bg-[#3F4A32] selection:text-[#F2F0E8]">
      
      {/* Navigation Header Bar with Dedicated Page for Every Item */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuoteForm}
        onOpenCalculator={() => setIsCalculatorModalOpen(true)}
      />

      {/* Main Container - Renders Standalone Page Components */}
      <main className="min-h-[75vh]">
        
        {/* 1. Home Page */}
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectPackageForQuote={(pkg) => {
              setSelectedPackageForQuote(pkg);
              handleOpenQuoteForm(pkg);
            }}
            onSelectFinishForQuote={handleSelectFinishForQuote}
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
            onOpenQuote={handleOpenQuoteForm}
            preselectedPackage={selectedPackageForQuote}
            preselectedFinish={selectedFinishForQuote}
          />
        )}

        {/* 2. Products Page */}
        {currentPage === 'products' && (
          <ProductsPage
            onSelectFinishForQuote={handleSelectFinishForQuote}
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
            onOpenQuote={handleOpenQuoteForm}
          />
        )}

        {/* 3. Types of Epoxy Page */}
        {currentPage === 'types-of-epoxy' && (
          <TypesOfEpoxyPage
            onOpenQuote={handleOpenQuoteForm}
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
          />
        )}

        {/* 4. Colour Palette & Designs Page */}
        {currentPage === 'colour-palette' && (
          <ColourPalettePage
            onSelectFinishForQuote={handleSelectFinishForQuote}
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
          />
        )}

        {/* 5. Popular Packages Page */}
        {currentPage === 'popular-packages' && (
          <PackagesPage
            onSelectPackageForQuote={(pkg) => {
              setSelectedPackageForQuote(pkg);
              handleOpenQuoteForm(pkg);
            }}
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
          />
        )}

        {/* 6. Get an Estimate Calculator Page */}
        {currentPage === 'estimate-calculator' && (
          <EstimatePage
            onApplyEstimateToQuote={handleApplyEstimateToQuote}
          />
        )}

        {/* 7. Services Page */}
        {currentPage === 'services' && (
          <ServicesPage
            onOpenQuote={handleOpenQuoteForm}
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
          />
        )}

        {/* 8. About the Owner Page */}
        {currentPage === 'about-owner' && (
          <AboutOwnerPage
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
            onOpenContactWhatsapp={() => handleNavigate('contact-whatsapp')}
          />
        )}

        {/* 9. Contact Us & WhatsApp Page */}
        {currentPage === 'contact-whatsapp' && (
          <ContactWhatsappPage
            preselectedPackage={selectedPackageForQuote}
            preselectedFinish={selectedFinishForQuote}
            onOpenCalculator={() => handleNavigate('estimate-calculator')}
          />
        )}

      </main>

      {/* Persistent Footer */}
      <Footer />

      {/* Estimate Calculator Quick Modal */}
      <EstimateCalculatorModal
        isOpen={isCalculatorModalOpen}
        onClose={() => setIsCalculatorModalOpen(false)}
        onApplyEstimateToQuote={handleApplyEstimateToQuote}
      />

      {/* Mobile Floating Sticky CTA Bar */}
      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-40 bg-[#0B0C0A]/95 border border-[#3F4A32] p-2.5 rounded-lg shadow-2xl backdrop-blur-md flex items-center justify-between gap-2">
        <button
          onClick={() => handleNavigate('estimate-calculator')}
          className="p-2.5 bg-[#20221F] border border-[#30332E] text-[#D8D5C9] rounded text-xs font-mono"
          aria-label="Open Calculator"
        >
          <Calculator className="w-4 h-4 text-[#B39A62]" />
        </button>

        <button
          onClick={() => handleNavigate('contact-whatsapp')}
          className="p-2.5 bg-[#25D366]/20 border border-[#25D366]/60 text-[#25D366] rounded text-xs font-mono"
          aria-label="WhatsApp Chat"
        >
          <MessageSquare className="w-4 h-4" />
        </button>

        <button
          onClick={() => handleOpenQuoteForm()}
          className="flex-1 py-2.5 bg-[#3F4A32] text-[#F2F0E8] border border-[#B39A62]/40 rounded font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-lg"
        >
          <span>GET GARAGE QUOTE</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#B39A62]" />
        </button>
      </div>

    </div>
  );
}
