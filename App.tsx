import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Menu } from './components/Menu';
import { Navbar } from './components/Navbar';
import { QRGenerator } from './components/QRGenerator';
import { CartItem, MenuItem, ViewState } from './types';
import { CheckoutModal } from './components/CheckoutModal';
import { ShoppingBag } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [tableNumber, setTableNumber] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Check URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get('table');
    const viewParam = params.get('view');

    if (tableParam) {
      setTableNumber(tableParam);
      setView('menu');
    } else if (viewParam === 'menu') {
      setView('menu');
    }
  }, []);

  const handleEnterMenu = (tableNum: string = '') => {
    setTableNumber(tableNum);
    setView('menu');
  };

  const handleNavigate = (newView: ViewState) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== item.id);
    });
  };

  const deleteFromCart = (item: MenuItem) => {
    setCart(prev => prev.filter(i => i.id !== item.id));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-tipsy-dark min-h-screen text-gray-100 font-sans selection:bg-tipsy-lime selection:text-black overflow-x-hidden tribal-pattern">
      
      {view !== 'qr-generator' && (
        <Navbar 
          currentView={view} 
          onNavigate={handleNavigate} 
          cartCount={totalItems} 
          onOpenCart={() => cart.length > 0 && setIsCheckoutOpen(true)}
        />
      )}

      {view === 'landing' && (
        <LandingPage 
          onEnterMenu={() => handleEnterMenu()} 
          onOpenQR={() => handleNavigate('qr-generator')}
        />
      )}

      {view === 'qr-generator' && (
        <QRGenerator onBack={() => handleNavigate('landing')} />
      )}
      
      {view === 'menu' && (
        <div className="animate-fade-in-up">
          <Menu 
            onAddToCart={addToCart} 
            onRemoveFromCart={removeFromCart}
            cart={cart}
            onOpenCart={() => cart.length > 0 && setIsCheckoutOpen(true)}
          />

          {/* Floating Cart Button (Visible if items in cart and checkout closed) */}
          {cart.length > 0 && !isCheckoutOpen && (
             <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 animate-slide-up w-full max-w-sm px-4">
               <button 
                 onClick={() => setIsCheckoutOpen(true)}
                 className="w-full bg-tipsy-card/90 backdrop-blur-xl text-white border border-tipsy-lime/30 p-4 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-between hover:border-tipsy-lime transition-all group"
               >
                 <div className="flex items-center gap-4">
                    <div className="relative">
                        <ShoppingBag className="w-6 h-6 text-tipsy-lime group-hover:text-white transition-colors" />
                        <span className="absolute -top-2 -right-2 bg-violet-accent text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                        {totalItems}
                        </span>
                    </div>
                    <div className="flex flex-col items-start">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Total</span>
                    <span className="text-lg font-display font-bold text-white">₦{cartTotal.toLocaleString()}</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-tipsy-lime group-hover:text-white transition-colors">
                    Checkout <span className="bg-white/10 p-1 rounded-full"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span>
                 </div>
               </button>
             </div>
          )}

          {isCheckoutOpen && (
            <CheckoutModal 
              items={cart} 
              total={cartTotal} 
              tableNumber={tableNumber} 
              onClose={() => setIsCheckoutOpen(false)}
              onClearCart={clearCart}
              onAddToCart={addToCart}
              onRemoveFromCart={removeFromCart}
              onDeleteFromCart={deleteFromCart}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default App;