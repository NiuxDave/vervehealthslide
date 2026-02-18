
import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Activity,
  Instagram,
  Twitter,
  Mail
} from 'lucide-react';
import ProblemSlide from './components/slides/ProblemSlide';
import InsightSlide from './components/slides/InsightSlide';
import SolutionSlide from './components/slides/SolutionSlide';
import ActionSlide from './components/slides/ActionSlide';
import ImpactSlide from './components/slides/ImpactSlide';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 5;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0: return <ProblemSlide isActive={true} />;
      case 1: return <InsightSlide isActive={true} />;
      case 2: return <SolutionSlide isActive={true} />;
      case 3: return <ActionSlide isActive={true} />;
      case 4: return <ImpactSlide isActive={true} />;
      default: return <ProblemSlide isActive={true} />;
    }
  };

  return (
    <div className="relative min-h-screen w-screen bg-offWhite text-deepCharcoal font-sans select-none overflow-x-hidden">
      {/* 
        Print Only Section: 
        This renders all slides vertically so they can be captured by the browser's PDF generator.
      */}
      <div className="print-only">
        <div className="slide-page"><ProblemSlide isActive={true} /></div>
        <div className="slide-page"><InsightSlide isActive={true} /></div>
        <div className="slide-page"><SolutionSlide isActive={true} /></div>
        <div className="slide-page"><ActionSlide isActive={true} /></div>
        <div className="slide-page"><ImpactSlide isActive={true} /></div>
        {/* Contact Info Footer for Print */}
        <div className="p-20 text-center bg-white slide-page">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-display font-black mb-12 uppercase tracking-tighter">Contact V-HAN Team</h2>
            <div className="space-y-8">
               <div className="text-2xl font-bold flex items-center justify-center gap-4"><Instagram className="text-opayGreen" /> @vervehealth.ng</div>
               <div className="text-2xl font-bold flex items-center justify-center gap-4"><Twitter className="text-opayGreen" /> @vervehealth_ng</div>
               <div className="text-2xl font-bold flex items-center justify-center gap-4"><Mail className="text-opayGreen" /> vervehealth.ng@gmail.com</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive App UI (hidden during print) */}
      <div className="no-print">
        {/* Top Navbar */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-opayGreen rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-opayGreen/20">
              <Activity className="text-white w-5 h-5 md:w-6 md:h-6" />
            </div>
            <span className="font-display font-extrabold text-lg md:text-xl tracking-tight text-deepCharcoal text-nowrap">
              V-HAN<span className="text-opayGreen">.</span>
            </span>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
            <div className="flex gap-1">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-6 md:w-8 bg-opayGreen' : 'w-1.5 md:w-2 bg-gray-200'}`}
                />
              ))}
            </div>
          </div>
        </header>

        {/* Slide Container */}
        <main className="pt-20 pb-48 min-h-screen flex flex-col items-center">
          {renderSlide()}
        </main>

        {/* Persistent Footer with Social Handles */}
        <footer className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-2 border-gray-100 px-4 py-6 md:py-8 z-40">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-sm md:text-base font-black text-deepCharcoal uppercase tracking-tighter">
                Verve Health Ecosystem • DTC 2026 v4.5
              </span>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
              <a href="https://instagram.com/vervehealth.ng" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-deepCharcoal hover:text-opayGreen transition-all group scale-100 hover:scale-105">
                <Instagram className="w-5 h-5 text-opayGreen" />
                <span className="text-xs md:text-sm font-black uppercase tracking-tight">vervehealth.ng</span>
              </a>
              <a href="https://x.com/vervehealth_ng" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-deepCharcoal hover:text-opayGreen transition-all group scale-100 hover:scale-105">
                <Twitter className="w-5 h-5 text-opayGreen" />
                <span className="text-xs md:text-sm font-black uppercase tracking-tight">vervehealth_ng</span>
              </a>
              <a href="mailto:vervehealth.ng@gmail.com" className="flex items-center gap-3 text-deepCharcoal hover:text-opayGreen transition-all group scale-100 hover:scale-105">
                <Mail className="w-5 h-5 text-opayGreen" />
                <span className="text-xs md:text-sm font-black uppercase tracking-tight">vervehealth.ng@gmail.com</span>
              </a>
            </div>
          </div>
        </footer>

        {/* Floating Controls */}
        <div className="fixed bottom-32 md:bottom-36 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 md:gap-6 bg-white/90 backdrop-blur-md px-4 py-3 md:px-6 md:py-4 rounded-2xl shadow-2xl border border-gray-100">
          <button 
            onClick={prevSlide}
            className="p-2 md:p-3 hover:bg-gray-100 rounded-full transition-colors text-deepCharcoal disabled:opacity-30"
            disabled={currentSlide === 0}
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          
          <div className="text-xs md:text-sm font-bold text-gray-400 min-w-[40px] md:min-w-[60px] text-center">
            <span className="text-deepCharcoal">{currentSlide + 1}</span> / {totalSlides}
          </div>

          <button 
            onClick={nextSlide}
            className="p-2 md:p-3 bg-opayGreen text-white rounded-full transition-transform hover:scale-110 active:scale-95 shadow-lg shadow-opayGreen/20 disabled:opacity-30"
            disabled={currentSlide === totalSlides - 1}
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
