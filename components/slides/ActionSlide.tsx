
import React from 'react';
import { Phone, CheckCircle, Heart, ArrowRight } from 'lucide-react';
import { SlideProps } from '../../types';

const ActionSlide: React.FC<SlideProps> = () => {
  return (
    <div className="h-full w-full bg-offWhite flex flex-col items-center justify-center px-12 pt-20">
      <div className="max-w-6xl w-full">
        <div className="mb-20">
          <h2 className="text-deepCharcoal font-display font-extrabold text-5xl mb-4 tracking-tight">
            How It Works: <span className="text-opayGreen">Simple. Local. Reliable.</span>
          </h2>
          <div className="h-2 w-32 bg-opayGreen rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
          <Step 
            number="01"
            title="Enrollment"
            desc="User dials *347# on a feature phone or visits any OPay POS agent for bio-data capture."
            icon={<Phone className="w-8 h-8" />}
          />
          <div className="hidden lg:block">
            <ArrowRight className="text-opayGreen w-10 h-10" />
          </div>
          <Step 
            number="02"
            title="Verification"
            desc="The Agent taps the Verve Card on a POS terminal. Instantly verified offline."
            icon={<CheckCircle className="w-8 h-8" />}
          />
          <div className="hidden lg:block">
            <ArrowRight className="text-opayGreen w-10 h-10" />
          </div>
          <Step 
            number="03"
            title="Access"
            desc="Health insurance, verified doctors, and emergency reporting unlocked immediately."
            icon={<Heart className="w-8 h-8" />}
          />
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-deepCharcoal p-10 rounded-[3rem] text-center col-span-1 md:col-span-3 shadow-2xl shadow-opayGreen/10 border-b-8 border-opayGreen">
            <h3 className="text-white font-display font-extrabold text-4xl mb-2">"One Card. One Identity. One Access Point."</h3>
            <p className="text-opayGreen font-bold uppercase tracking-widest opacity-80">Scaling Health Inclusion for 200M+ Nigerians</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Step = ({ number, title, desc, icon }: { number: string, title: string, desc: string, icon: React.ReactNode }) => (
  <div className="bg-white border border-gray-100 p-10 rounded-[3rem] shadow-xl flex-1 w-full hover:border-opayGreen transition-all group relative overflow-hidden">
    <div className="absolute top-0 right-0 bg-gray-50 px-6 py-4 rounded-bl-3xl font-display font-black text-3xl text-gray-100 group-hover:text-opayGreen/10 transition-colors">
      {number}
    </div>
    <div className="w-16 h-16 bg-opayGreen text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-opayGreen/20">
      {icon}
    </div>
    <h4 className="text-2xl font-extrabold text-deepCharcoal mb-4 uppercase tracking-tighter">{title}</h4>
    <p className="text-gray-500 font-medium leading-relaxed text-lg">{desc}</p>
  </div>
);

export default ActionSlide;
