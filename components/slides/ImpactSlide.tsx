
import React from 'react';
import { Shield, ShoppingBag, Globe, Rocket } from 'lucide-react';
import { SlideProps } from '../../types';

const ImpactSlide: React.FC<SlideProps> = () => {
  return (
    <div className="h-full w-full bg-offWhite flex flex-col items-center justify-center px-12 pt-20">
      <div className="max-w-6xl w-full">
        <div className="mb-12 text-center">
          <h2 className="text-deepCharcoal font-display font-extrabold text-5xl mb-4 tracking-tight">
            Redesigning Healthcare Access for Africa
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-1.5 w-12 bg-opayGreen rounded-full"></div>
            <p className="text-opayGreen font-bold uppercase tracking-widest text-sm">Financial Inclusion = Health Inclusion</p>
            <div className="h-1.5 w-12 bg-opayGreen rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Transformation Card */}
          <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100">
            <h3 className="text-deepCharcoal font-extrabold text-2xl mb-8 border-b border-gray-50 pb-4">The Transformation</h3>
            <div className="space-y-10">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-400">01</div>
                <div>
                  <div className="text-gray-400 font-bold uppercase text-xs mb-1">Before V-HAN</div>
                  <p className="text-deepCharcoal font-bold text-lg">Isolation, fake drugs, and bankrupting medical costs.</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-opayGreen flex items-center justify-center font-bold text-white shadow-lg shadow-opayGreen/20">02</div>
                <div>
                  <div className="text-opayGreen font-bold uppercase text-xs mb-1">With V-HAN</div>
                  <p className="text-deepCharcoal font-bold text-lg">Verified providers, insurance coverage, and local support.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <MetricCard 
              icon={<Shield className="w-8 h-8" />} 
              label="Every cardholder is covered" 
              value="100%" 
              unit="Protection"
            />
            <MetricCard 
              icon={<ShoppingBag className="w-8 h-8" />} 
              iconColor="text-blue-500"
              label="Agent Health Gateways" 
              value="500k+" 
              unit="Nodes"
            />
            <MetricCard 
              icon={<Globe className="w-8 h-8" />} 
              iconColor="text-purple-500"
              label="Geographic Reach" 
              value="36" 
              unit="States"
            />
            <MetricCard 
              icon={<Rocket className="w-8 h-8" />} 
              iconColor="text-orange-500"
              label="Response Time" 
              value="< 5min" 
              unit="Alerts"
            />
          </div>
        </div>

        <div className="mt-16 bg-deepCharcoal p-12 rounded-[3rem] relative overflow-hidden group">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-opayGreen/10 blur-[100px] rounded-full group-hover:bg-opayGreen/20 transition-all"></div>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <p className="text-white text-3xl font-display font-black leading-tight italic mb-10">
              "We aren't building an app. We are building the infrastructure layer for African health."
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="px-10 py-5 bg-opayGreen text-white font-display font-extrabold rounded-2xl shadow-xl shadow-opayGreen/30 hover:scale-105 active:scale-95 transition-all text-xl uppercase tracking-tighter">
                Pilot Now
              </button>
              <button className="px-10 py-5 bg-white text-deepCharcoal font-display font-extrabold rounded-2xl hover:bg-gray-100 transition-all text-xl uppercase tracking-tighter">
                Scale Together
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ icon, label, value, unit, iconColor = "text-opayGreen" }: { icon: React.ReactNode, label: string, value: string, unit: string, iconColor?: string }) => (
  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md hover:shadow-lg transition-shadow">
    <div className={`${iconColor} mb-6`}>{icon}</div>
    <div className="flex items-baseline gap-2 mb-2">
      <h4 className="text-4xl font-display font-black text-deepCharcoal">{value}</h4>
      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{unit}</span>
    </div>
    <p className="text-gray-500 font-bold text-sm leading-tight">{label}</p>
  </div>
);

export default ImpactSlide;
