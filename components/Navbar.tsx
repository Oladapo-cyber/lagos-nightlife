import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'bg-tipsy-dark/95 backdrop-blur-xl border-b border-white/5 py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="font-display text-2xl font-bold tracking-tighter text-white cursor-pointer z-50 hover:opacity-80 transition-opacity"
          onClick={() => { onNavigate('landing'); setMobileMenuOpen(false); }}
        >
          LAGOS<span className="text-tipsy-lime neon-text">NIGHTLIFE</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onNavigate('landing')}
            className={`text-sm font-bold uppercase tracking-widest hover:text-tipsy-lime transition-all relative group ${currentView === 'landing' ? 'text-tipsy-lime' : 'text-gray-300'}`}
          >
            Home
            <span className={`absolute -bottom-1 left-0 w-0 h-[2px] bg-tipsy-lime transition-all group-hover:w-full ${currentView === 'landing' ? 'w-full' : ''}`}></span>
          </button>
          <button 
            onClick={() => onNavigate('menu')}
            className={`text-sm font-bold uppercase tracking-widest hover:text-tipsy-lime transition-all relative group ${currentView === 'menu' ? 'text-tipsy-lime' : 'text-gray-300'}`}
          >
            Menu
            <span className={`absolute -bottom-1 left-0 w-0 h-[2px] bg-tipsy-lime transition-all group-hover:w-full ${currentView === 'menu' ? 'w-full' : ''}`}></span>
          </button>
          
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-white hover:text-tipsy-lime transition-colors group"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-accent text-white text-[10px] flex items-center justify-center rounded-full font-bold animate-bounce shadow-[0_0_10px_rgba(123,44,191,0.5)]">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50 hover:text-tipsy-lime transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`fixed inset-0 bg-tipsy-dark/98 backdrop-blur-xl z-40 transition-transform duration-500 ease-in-out flex flex-col items-center justify-center gap-10 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
         <div className="absolute inset-0 tribal-pattern opacity-10 pointer-events-none"></div>
         
         <button onClick={() => { onNavigate('landing'); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-white hover:text-tipsy-lime hover:tracking-widest transition-all">HOME</button>
         <button onClick={() => { onNavigate('menu'); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-white hover:text-tipsy-lime hover:tracking-widest transition-all">MENU</button>
         <button onClick={() => { onOpenCart(); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-white hover:text-tipsy-lime hover:tracking-widest transition-all flex items-center gap-3">
            CART {cartCount > 0 && <span className="bg-violet-accent text-sm px-3 py-1 rounded-full">{cartCount}</span>}
         </button>
      </div>
    </nav>
  );
};