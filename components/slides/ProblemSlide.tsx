
import React, { useState } from 'react';
import { Building2, MapPin, AlertTriangle, X, Download, Loader2 } from 'lucide-react';
import { SlideProps } from '../../types';

const ProblemSlide: React.FC<SlideProps> = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulating a delay for UX
    setTimeout(() => {
      window.print();
      setIsDownloading(false);
    }, 1000);
  };

  return (
    <div className="min-h-full w-full bg-offWhite flex flex-col items-center justify-center px-6 md:px-12 py-10 md:pt-20">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-deepCharcoal font-display font-extrabold text-3xl md:text-4xl mb-4 uppercase tracking-tighter">
              Healthcare Access in Rural Nigeria is a <span className="text-opayGreen">System Failure</span>
            </h2>
            <div className="h-2 w-24 bg-opayGreen rounded-full"></div>
          </div>
          
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="no-print flex items-center justify-center gap-2 px-6 py-4 bg-opayGreen text-white font-display font-extrabold rounded-2xl shadow-xl shadow-opayGreen/20 hover:scale-105 active:scale-95 transition-all group w-full md:w-auto"
          >
            {isDownloading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            )}
            <span>DOWNLOAD DECK (PDF)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left Side: The Stats */}
          <div className="space-y-6 md:space-y-8">
            <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-sm flex items-start gap-4 md:gap-6 group hover:border-opayGreen/30 transition-all hover:shadow-md">
              <div className="bg-red-50 p-3 md:p-4 rounded-xl md:rounded-2xl">
                <Building2 className="w-8 h-8 md:w-10 md:h-10 text-red-500" />
              </div>
              <div>
                <h3 className="text-deepCharcoal text-4xl md:text-5xl font-extrabold mb-2">60%+</h3>
                <p className="text-gray-500 text-base md:text-lg leading-relaxed font-medium">People lack access to reliable clinics nearby.</p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-sm flex items-start gap-4 md:gap-6 group hover:border-opayGreen/30 transition-all hover:shadow-md">
              <div className="bg-opayGreen/10 p-3 md:p-4 rounded-xl md:rounded-2xl">
                <MapPin className="w-8 h-8 md:w-10 md:h-10 text-opayGreen" />
              </div>
              <div>
                <h3 className="text-deepCharcoal text-4xl md:text-5xl font-extrabold mb-2 text-opayGreen">Provider Desert</h3>
                <p className="text-gray-500 text-base md:text-lg leading-relaxed font-medium">Deep rural zones operate with zero resident doctors.</p>
              </div>
            </div>
          </div>

          {/* Right Side: The Crisis Visual */}
          <div className="relative">
            <div className="relative z-10 bg-white p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-gray-100 shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-opayGreen/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
              
              <div className="flex items-center justify-between mb-10 md:mb-12 relative">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 border-2 border-gray-200">
                    <PatientIcon className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Patient</span>
                </div>

                <div className="flex-1 px-2 md:px-4 relative">
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-red-500"></div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-1.5 md:p-2 border border-red-500 rounded-lg shadow-sm">
                    <X className="w-3 h-3 md:w-4 md:h-4 text-red-500" />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-red-500 text-[10px] md:text-sm font-black uppercase tracking-tight">The Broken Bridge</span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-opayGreen/10 flex items-center justify-center text-opayGreen border-2 border-opayGreen/20">
                    <ActivityIcon className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Care</span>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4">
                {['Weak Infrastructure', 'Fake Drugs', 'Exclusion of the Elderly'].map((item) => (
                  <div key={item} className="flex items-center gap-3 md:gap-4 text-gray-600 bg-gray-50 px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl border border-gray-100 font-bold transition-transform hover:translate-x-2">
                    <AlertTriangle className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
                    <span className="text-sm md:text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-20 border-t border-gray-200 pt-10 flex justify-center">
          <p className="text-gray-400 text-lg md:text-2xl font-display uppercase tracking-widest font-extrabold text-center max-w-2xl">
            It’s not just expensive; <span className="text-deepCharcoal underline decoration-opayGreen decoration-4 underline-offset-8">it’s unreachable.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const ActivityIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const PatientIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default ProblemSlide;