import React from 'react';
import { ArrowRight, QrCode } from 'lucide-react';

interface HeroProps {
  onEnterMenu: (tableNum?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onEnterMenu }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-dark-900 flex flex-col items-center justify-center text-center px-4">
      {/* Background Texture/Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-dark-800 via-dark-900 to-black opacity-80 z-0"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-20 z-0 mix-blend-overlay"></div>

      <div className="relative z-10 max-w-2xl animate-fade-in-up">
        <h2 className="text-gold-400 tracking-[0.2em] text-sm uppercase mb-4 font-sans">Welcome to</h2>
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
          Lagos <span className="text-gold-500 italic">NightLife</span>
        </h1>
        <p className="text-gray-400 mb-12 font-light text-lg max-w-md mx-auto">
          Where ambiance meets elegance. Experience our curated selection of spirits and culinary delights.
        </p>
        
        <div className="flex flex-col gap-4 sm:flex-row justify-center items-center">
          <button 
            onClick={() => onEnterMenu()}
            className="group relative px-8 py-3 bg-transparent border border-gold-500 text-gold-400 font-sans tracking-widest hover:bg-gold-500 hover:text-black transition-all duration-300 ease-out"
          >
            <span className="flex items-center gap-2">
              VIEW MENU <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 w-full max-w-xs mx-auto">
          <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest">Demo Mode</p>
          <button 
            onClick={() => onEnterMenu('12')}
            className="text-xs text-gray-400 hover:text-white flex items-center justify-center gap-2 mx-auto transition-colors"
          >
            <QrCode className="w-4 h-4" /> Simulate "Scan QR - Table 12"
          </button>
        </div>
      </div>
    </div>
  );
};