
import React from 'react';
import { Smartphone, Store, CloudOff, CreditCard, Activity } from 'lucide-react';
import { SlideProps } from '../../types';

const SolutionSlide: React.FC<SlideProps> = () => {
  return (
    <div className="h-full w-full bg-offWhite flex flex-col items-center justify-center px-12 pt-20">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-opayGreen/20 blur-[100px] rounded-full -z-10"></div>
          <h2 className="text-deepCharcoal font-display font-extrabold text-5xl mb-4 tracking-tight">
            V-HAN: <span className="text-opayGreen">Verve Health Access Network</span>
          </h2>
          <p className="text-gray-500 font-bold text-xl uppercase tracking-widest">Technology adapted to reality, not the other way around.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Main Logo Graphic */}
          <div className="bg-deepCharcoal rounded-[3rem] p-12 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-opayGreen/10 to-transparent"></div>
            
            <div className="relative z-10 text-center">
              <div className="w-32 h-32 bg-opayGreen rounded-[2rem] flex items-center justify-center mb-8 mx-auto shadow-2xl shadow-opayGreen/40 rotate-12 transition-transform group-hover:rotate-0">
                <Activity className="text-white w-20 h-20" />
              </div>
              <h3 className="text-white font-display font-extrabold text-3xl">THE ECOSYSTEM</h3>
              <p className="text-opayGreen font-bold mt-2 uppercase tracking-tighter">Powered by OPay Infrastructure</p>
            </div>
          </div>

          {/* Core Four Grid */}
          <div className="grid grid-cols-2 gap-6">
            <FeatureCard 
              icon={<Smartphone className="w-8 h-8" />} 
              title="USSD Enrollment" 
              desc="Works on any signal (*347#)" 
            />
            <FeatureCard 
              icon={<Store className="w-8 h-8" />} 
              title="Agent + POS" 
              desc="Trusted local registration" 
            />
            <FeatureCard 
              icon={<CloudOff className="w-8 h-8" />} 
              title="Offline First" 
              desc="Zero-data dependency" 
            />
            <FeatureCard 
              icon={<CreditCard className="w-8 h-8" />} 
              title="The Verve Card" 
              desc="Identity + Access point" 
            />
          </div>
        </div>

        {/* The Card Promo */}
        <div className="mt-16 bg-white border border-gray-100 rounded-[2rem] p-8 flex flex-col md:flex-row items-center gap-12 shadow-lg">
          <div className="relative w-64 h-40 bg-gradient-to-br from-deepCharcoal to-black rounded-2xl shadow-2xl p-6 overflow-hidden border border-gray-800 flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-opayGreen/20 blur-3xl -mr-16 -mt-16"></div>
            <div className="flex justify-between items-start">
              <div className="w-10 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-md"></div>
              <Activity className="text-opayGreen w-8 h-8" />
            </div>
            <div>
              <div className="text-white font-mono text-sm tracking-widest mb-1">4000 1234 5678 9010</div>
              <div className="flex justify-between items-end">
                <span className="text-[10px] text-gray-500 uppercase font-bold">Health Access ID</span>
                <span className="text-white text-xs font-bold font-display">V-HAN ACCESS</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-2xl font-extrabold text-deepCharcoal mb-2">The Verve Health ID</h4>
            <p className="text-gray-500 text-lg">A sleek physical card that stores health history, insurance status, and identification—accessible anywhere, even without a phone.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-white border border-gray-100 p-8 rounded-3xl hover:border-opayGreen transition-colors group">
    <div className="w-14 h-14 bg-opayGreen/10 text-opayGreen rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="text-deepCharcoal font-extrabold text-lg mb-2">{title}</h4>
    <p className="text-gray-400 text-sm font-medium leading-snug">{desc}</p>
  </div>
);

export default SolutionSlide;
