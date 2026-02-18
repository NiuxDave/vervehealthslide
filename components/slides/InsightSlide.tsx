
import React from 'react';
import { Smartphone, Zap, BookOpen, Users, ArrowRightLeft, WifiOff, XCircle, HelpCircle } from 'lucide-react';
import { SlideProps } from '../../types';

const InsightSlide: React.FC<SlideProps> = () => {
  return (
    <div className="h-full w-full bg-offWhite flex flex-col items-center justify-center">
      <div className="max-w-7xl w-full px-12 pt-16">
        <div className="mb-12 text-center">
          <h2 className="text-deepCharcoal font-display font-extrabold text-5xl mb-4 tracking-tighter leading-none">
            The Big Insight: <span className="text-opayGreen">The Tech Gap</span>
          </h2>
          <p className="text-gray-500 text-xl font-medium">We can't solve rural problems with <span className="text-deepCharcoal font-bold underline decoration-opayGreen/30">city solutions.</span></p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100 relative">
          {/* Left Side: What we think works */}
          <div className="bg-deepCharcoal p-12 lg:p-20 relative overflow-hidden border-r border-white/5">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/10 to-transparent"></div>
            <div className="relative z-10">
              <span className="inline-block px-4 py-1 bg-white/10 text-white/50 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">What Cities Use</span>
              <h3 className="text-white font-display font-extrabold text-4xl mb-8 leading-tight">Fancy Apps</h3>
              <ul className="space-y-6">
                <SimpleTechItem icon={<Smartphone className="w-5 h-5" />} label="Smartphone Apps" />
                <SimpleTechItem icon={<HelpCircle className="w-5 h-5" />} label="Needs Fast Internet" />
                <SimpleTechItem icon={<HelpCircle className="w-5 h-5" />} label="Requires New Phones" />
              </ul>
            </div>
          </div>

          {/* Right Side: What's actually happening */}
          <div className="bg-white p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-opayGreen/5 to-transparent"></div>
            <div className="relative z-10">
              <span className="inline-block px-4 py-1 bg-opayGreen/10 text-opayGreen rounded-full text-[10px] font-black uppercase tracking-widest mb-6">Real Life</span>
              <h3 className="text-deepCharcoal font-display font-extrabold text-4xl mb-8 leading-tight">Simple Reality</h3>
              <ul className="space-y-6">
                <SimpleTechItem icon={<Smartphone className="w-5 h-5" />} label="One Phone for the Family" dark />
                <SimpleTechItem icon={<WifiOff className="w-5 h-5" />} label="No Internet Connection" dark />
                <SimpleTechItem icon={<BookOpen className="w-5 h-5" />} label="Too Hard to Use" dark />
              </ul>
            </div>
          </div>

          {/* The Point of Failure */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
            <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center shadow-2xl shadow-red-500/50 border-4 border-white animate-pulse">
              <XCircle className="text-white w-10 h-10" />
            </div>
            <div className="mt-4 bg-red-500 text-white px-6 py-2 rounded-xl font-display font-black text-sm uppercase tracking-tighter whitespace-nowrap shadow-xl">
              It Breaks Here
            </div>
          </div>
        </div>

        {/* The 4 Real Barriers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <SimpleBarrierCard 
            icon={<Smartphone className="w-6 h-6" />} 
            label="The Phone" 
            sub="Shared, small phones with buttons." 
          />
          <SimpleBarrierCard 
            icon={<Zap className="w-6 h-6" />} 
            label="The Power" 
            sub="No steady light to charge phones." 
          />
          <SimpleBarrierCard 
            icon={<HelpCircle className="w-6 h-6" />} 
            label="The Easy Way" 
            sub="Codes (*347#) are better than apps." 
          />
          <SimpleBarrierCard 
            icon={<Users className="w-6 h-6" />} 
            label="The Hero" 
            sub="Trusting the local shop owner." 
            highlight 
          />
        </div>
      </div>
    </div>
  );
};

const SimpleTechItem = ({ icon, label, dark = false }: { icon: React.ReactNode, label: string, dark?: boolean }) => (
  <div className="flex items-center gap-4 group">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${dark ? 'bg-gray-100 text-gray-500' : 'bg-white/10 text-white/40'}`}>
      {icon}
    </div>
    <span className={`font-bold text-lg ${dark ? 'text-gray-600' : 'text-white/70'}`}>{label}</span>
  </div>
);

const SimpleBarrierCard = ({ icon, label, sub, highlight = false }: { icon: React.ReactNode, label: string, sub: string, highlight?: boolean }) => (
  <div className={`p-6 rounded-[2rem] border transition-all duration-300 ${highlight ? 'bg-opayGreen border-opayGreen shadow-xl shadow-opayGreen/30 scale-105' : 'bg-white border-gray-100 hover:shadow-lg hover:-translate-y-1'}`}>
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${highlight ? 'bg-white text-opayGreen' : 'bg-gray-50 text-gray-400'}`}>
      {icon}
    </div>
    <h4 className={`font-black text-sm uppercase tracking-tighter mb-1 ${highlight ? 'text-white' : 'text-deepCharcoal'}`}>{label}</h4>
    <p className={`text-xs font-bold leading-tight ${highlight ? 'text-white/80' : 'text-gray-400'}`}>{sub}</p>
    {highlight && (
      <div className="mt-3 inline-flex items-center gap-1 text-[9px] font-black uppercase text-white bg-black/20 px-2 py-1 rounded-md">
        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
        The Big Solution
      </div>
    )}
  </div>
);

export default InsightSlide;
