import React, { useEffect, useState } from 'react';
import { ArrowRight, QrCode, MapPin, Instagram, Phone, Wine, Music, Star, Clock, Disc, Sparkles, Shirt } from 'lucide-react';
import djSpinall from "../assets/DJ spinall.jpg";
import djCuppy from '../assets/DJ Cuppy.jpg';
import folaPhoto from '../assets/Fola photo.webp';

interface LandingPageProps {
  onEnterMenu: (tableNum?: string) => void;
  onOpenQR?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterMenu, onOpenQR }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="bg-tipsy-dark min-h-screen text-white overflow-x-hidden selection:bg-tipsy-lime selection:text-black">
      
      {/* Pattern Watermark Overlay (Tribal/Geometric) */}
      <div className="fixed inset-0 tribal-pattern opacity-[0.05] pointer-events-none z-0"></div>

      {/* Cursor Glow Effect */}
      <div 
        className="fixed w-[400px] h-[400px] bg-tipsy-lime/5 rounded-full blur-[100px] pointer-events-none z-0 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out hidden md:block"
        style={{ left: mousePos.x, top: mousePos.y }}
      ></div>

      {/* Hero Section */}
      <div className="relative h-screen w-full flex items-center justify-center text-center px-4 overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#1A241F_0%,_#050A07_100%)] z-0"></div>
        {/* Dark overlay image */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1578736641330-3155e606cd40?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center mix-blend-luminosity"></div>
        
        {/* Violet Accent Glows */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-violet-deep/40 to-transparent mix-blend-overlay"></div>

        <div className="relative z-10 max-w-5xl animate-fade-in-up pt-20">
          <div className="flex items-center justify-center gap-3 mb-6">
             <div className="h-[2px] w-12 bg-tipsy-lime box-shadow-glow"></div>
             <h2 className="text-mint-100 tracking-[0.5em] text-xs md:text-sm uppercase font-display font-bold">Afro-Luxury Nightlife</h2>
             <div className="h-[2px] w-12 bg-tipsy-lime box-shadow-glow"></div>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-display font-black text-white mb-8 leading-[0.9] tracking-tighter drop-shadow-2xl">
            THE <span className="text-tipsy-lime neon-text">NIGHT</span><br/>
            IS <span className="italic font-serif font-light text-violet-accent">YOURS</span>
          </h1>
          
          <p className="text-mint-50 mb-12 font-light text-lg max-w-xl mx-auto leading-relaxed border-l-2 border-tipsy-lime pl-6 text-left">
            Experience the pulse of Lagos. High-energy beats, curated spirits, and an exclusive atmosphere defined by our signature neon glow.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              onClick={() => onEnterMenu()}
              className="group relative px-10 py-4 bg-tipsy-lime text-black font-display font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 neon-button"
            >
              <span className="relative z-10 group-hover:tracking-[0.2em] transition-all">Order Now</span>
            </button>
            <button 
              onClick={() => document.getElementById('vibe')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 bg-transparent border border-white/20 text-white font-display font-bold uppercase tracking-widest hover:border-tipsy-lime hover:text-tipsy-lime hover:shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all duration-300"
            >
              The Vibe
            </button>
          </div>

          <div className="mt-20 flex justify-center animate-bounce">
             <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
                <div className="w-1 h-2 bg-tipsy-lime rounded-full animate-slide-up shadow-[0_0_10px_#CCFF00]"></div>
             </div>
          </div>
        </div>
      </div>

      {/* Tonight's Vibe Section */}
      <section id="vibe" className="py-24 bg-tipsy-dark relative overflow-hidden">
        {/* Green/Violet ambient mix */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-deep/40 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-tipsy-lime/5 rounded-full blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <h3 className="text-tipsy-lime font-display font-bold tracking-widest text-sm uppercase mb-2 flex items-center gap-2">
                        <Disc className="w-4 h-4 animate-spin-slow" /> Tonight's Lineup
                    </h3>
                    <h2 className="text-5xl md:text-6xl font-serif text-white">The Sound of <span className="italic text-tipsy-lime">Lagos</span></h2>
                </div>
                <div className="flex gap-2 items-center bg-tipsy-dim px-4 py-2 rounded-full border border-tipsy-lime/20">
                    <span className="w-2 h-2 bg-tipsy-lime rounded-full animate-neon-pulse"></span>
                    <span className="text-sm font-mono text-mint-100">LIVE NOW</span>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { name: 'DJ Spinall', genre: 'Afrobeats / Amapiano', time: '10 PM - 1 AM', img: djSpinall },
                    { name: 'DJ Cuppy', genre: 'House / Top 40', time: '1 AM - 3 AM', img: djCuppy },
                    { name: 'Guest Appearance', genre: 'Special Set', time: '3 AM - Close', img: folaPhoto }
                ].map((dj, i) => (
                    <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-sm border border-white/5 bg-tipsy-card">
                        <img src={dj.img} alt={dj.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-tipsy-dark via-transparent to-transparent opacity-90"></div>
                        <div className="absolute bottom-0 left-0 p-8 w-full border-t border-tipsy-lime/0 group-hover:border-tipsy-lime/50 transition-all duration-500">
                            <p className="text-tipsy-lime text-xs font-bold uppercase tracking-wider mb-1">{dj.time}</p>
                            <h3 className="text-2xl font-display font-bold text-white mb-1 group-hover:text-tipsy-lime transition-colors">{dj.name}</h3>
                            <p className="text-gray-400 text-sm font-serif italic">{dj.genre}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Info Grid */}
      <section className="py-24 bg-tipsy-dim/50 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20">
            {/* Location */}
            <div className="glass-panel p-10 rounded-2xl relative group hover:border-tipsy-lime/30 transition-colors">
                <div className="absolute top-4 right-4 text-white/10 group-hover:text-tipsy-lime/50 transition-colors">
                    <MapPin className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-6">Location</h3>
                <p className="text-gray-300 mb-6 text-lg">101, Adetokunbo Ademola,<br/>Victoria Island, Lagos, Nigeria</p>
                <div className="w-full h-48 bg-tipsy-card rounded-lg overflow-hidden relative border border-white/10 transition-all">
                    {/* Mock Map */}
                    <img src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover opacity-75" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-tipsy-lime text-black p-2 rounded-full animate-bounce shadow-[0_0_15px_rgba(204,255,0,0.8)]">
                            <MapPin className="w-6 h-6 fill-current" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Dress Code & Info */}
            <div className="space-y-8">
                <div className="glass-panel p-8 rounded-2xl flex items-start gap-6 hover:border-tipsy-lime/30 transition-colors group">
                    <div className="bg-tipsy-dim p-4 rounded-full border border-white/10 text-tipsy-lime group-hover:shadow-[0_0_15px_rgba(204,255,0,0.2)] transition-all">
                        <Shirt className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-display font-bold text-white mb-2">Dress Code</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            <strong className="text-white">Smart Chic & Elegant.</strong><br/>
                            No athletic wear, shorts, or flip-flops. We reserve the right to deny entry based on appearance. Dress to impress.
                        </p>
                    </div>
                </div>

                <div className="glass-panel p-8 rounded-2xl flex items-start gap-6 hover:border-violet-accent/50 transition-colors group">
                    <div className="bg-tipsy-dim p-4 rounded-full border border-white/10 text-violet-accent group-hover:shadow-[0_0_15px_rgba(123,44,191,0.3)] transition-all">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-display font-bold text-white mb-2">Opening Hours</h3>
                        <ul className="text-gray-400 text-sm space-y-1">
                            <li className="flex justify-between w-48"><span>Mon - Sun</span> <span className="text-white">10 PM - 4 AM</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-20 border-t border-white/10 relative overflow-hidden">
        {/* Decorative Text Background */}
        <div className="absolute -bottom-10 left-0 w-full text-[15vw] font-black text-white/5 leading-none select-none pointer-events-none text-center">
            LAGOS NIGHTLIFE
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-center md:text-left">
              <div className="font-display text-3xl font-black tracking-tighter text-white mb-4">
                LAGOS<span className="text-tipsy-lime neon-text">NIGHTLIFE</span>
              </div>
              <div className="flex gap-4 justify-center md:justify-start">
                  <a href="#" className="w-10 h-10 rounded-full bg-tipsy-dim border border-white/5 flex items-center justify-center text-white hover:bg-tipsy-lime hover:text-black transition-all hover:shadow-[0_0_10px_#CCFF00]"><Instagram className="w-5 h-5"/></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-tipsy-dim border border-white/5 flex items-center justify-center text-white hover:bg-tipsy-lime hover:text-black transition-all hover:shadow-[0_0_10px_#CCFF00]"><Phone className="w-5 h-5"/></a>
                  {onOpenQR && (
                     <button onClick={onOpenQR} className="w-10 h-10 rounded-full bg-tipsy-dim border border-white/5 flex items-center justify-center text-white hover:bg-tipsy-lime hover:text-black transition-all hover:shadow-[0_0_10px_#CCFF00]" title="Staff: Generate QR"><QrCode className="w-5 h-5"/></button>
                  )}
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center text-[10px] text-gray-600 font-mono uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Lagos NightLife. Experience the difference.
          </div>
        </div>
      </footer>
    </div>
  );
};