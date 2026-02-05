import React, { useState, useEffect } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem, CartItem } from '../types';
import { Plus, Minus, Search, Flame } from 'lucide-react';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  cart: CartItem[];
  onOpenCart: () => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Collection' },
  { id: 'cocktails', label: 'Signatures' },
  { id: 'spirits', label: 'Bottle Service' },
  { id: 'wine', label: 'Wine & Champ' },
  { id: 'food', label: 'Gourmet' },
  { id: 'hookah', label: 'Shisha Lounge' },
];

export const Menu: React.FC<MenuProps> = ({ onAddToCart, onRemoveFromCart, cart, onOpenCart }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Featured items (Popular items)
  const featuredItems = MENU_ITEMS.filter(item => item.popular);

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getQuantity = (itemId: string) => {
    return cart.find(i => i.id === itemId)?.quantity || 0;
  };

  return (
    <div className="min-h-screen bg-tipsy-dark pb-24 pt-24 text-white font-sans selection:bg-tipsy-lime selection:text-black">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-deep/30 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-tipsy-lime/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Categories Scroller - Sticky */}
      <div className="sticky top-[80px] z-30 bg-tipsy-dark/95 backdrop-blur-xl border-b border-white/5 py-4 mb-8 shadow-lg">
        <div className="overflow-x-auto px-4 scrollbar-hide max-w-7xl mx-auto">
          <div className="flex gap-4 min-w-max px-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all rounded-full border ${
                  activeCategory === cat.id 
                  ? 'bg-tipsy-lime text-black border-tipsy-lime shadow-[0_0_15px_rgba(204,255,0,0.4)]' 
                  : 'bg-transparent text-gray-400 border-white/10 hover:border-tipsy-lime/50 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Featured Carousel (Only show on 'all' tab) */}
        {activeCategory === 'all' && !searchQuery && (
            <div className="mb-12">
                <div className="flex items-center gap-2 mb-6">
                    <Flame className="w-5 h-5 text-tipsy-lime fill-current" />
                    <h2 className="text-xl font-display font-bold uppercase tracking-widest text-white">Trending Tonight</h2>
                </div>
                <div className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x snap-mandatory">
                    {featuredItems.map(item => (
                        <div key={item.id} className="snap-center min-w-[280px] w-[280px] h-[400px] relative rounded-2xl overflow-hidden group cursor-pointer border border-white/10 hover:border-tipsy-lime/50 transition-all duration-500 bg-tipsy-card">
                             <img src={item.image} alt={item.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>
                             
                             <div className="absolute top-4 left-4 bg-tipsy-lime text-black text-[10px] font-black uppercase px-3 py-1 rounded-sm shadow-[0_0_10px_rgba(204,255,0,0.5)]">
                                 Bestseller
                             </div>

                             <div className="absolute bottom-0 left-0 w-full p-6">
                                 <h3 className="text-2xl font-serif text-white mb-2 leading-tight">{item.name}</h3>
                                 <p className="text-tipsy-lime font-bold mb-4 text-lg neon-text">₦{item.price.toLocaleString()}</p>
                                 
                                 {getQuantity(item.id) > 0 ? (
                                     <div className="flex items-center justify-between w-full py-2 bg-tipsy-dark/90 backdrop-blur-md border border-tipsy-lime rounded-lg px-2">
                                         <button 
                                             onClick={(e) => { e.stopPropagation(); onRemoveFromCart(item); }}
                                             className="p-2 text-white hover:text-red-500 transition-colors"
                                         >
                                             <Minus className="w-4 h-4" />
                                         </button>
                                         <span className="font-bold text-tipsy-lime font-mono text-lg">{getQuantity(item.id)}</span>
                                         <button 
                                             onClick={(e) => { e.stopPropagation(); onAddToCart(item); }}
                                             className="p-2 text-white hover:text-tipsy-lime transition-colors"
                                         >
                                             <Plus className="w-4 h-4" />
                                         </button>
                                     </div>
                                 ) : (
                                     <button 
                                        onClick={(e) => { e.stopPropagation(); onAddToCart(item); }}
                                        className="w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-tipsy-lime hover:text-black hover:border-tipsy-lime text-white font-bold uppercase text-xs tracking-widest transition-all rounded-lg"
                                     >
                                         Add to Order
                                     </button>
                                 )}
                             </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* Search */}
        <div className="relative mb-10 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-tipsy-lime transition-colors" />
          <input 
            type="text" 
            placeholder="Search cocktails, spirits, food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-tipsy-card/50 backdrop-blur-md border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-tipsy-lime/50 focus:bg-tipsy-card transition-all placeholder-gray-600 font-sans"
          />
        </div>

        {/* Magazine Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {filteredItems.map(item => (
            <div key={item.id} className="group flex flex-col h-full bg-tipsy-card/30 p-4 rounded-2xl border border-white/5 hover:border-tipsy-lime/30 transition-all hover:bg-tipsy-card/50">
               {/* Card Image Area */}
               <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 border border-white/5 transition-all shadow-lg group-hover:shadow-tipsy-lime/10">
                   <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-tipsy-dark/80 to-transparent opacity-60"></div>
                   
                   {/* Floating Price Tag */}
                   <div className="absolute bottom-3 right-3 bg-tipsy-dark/90 backdrop-blur-md border border-tipsy-lime/30 px-3 py-1 rounded-lg">
                       <span className="text-tipsy-lime font-bold font-serif text-lg">₦{item.price.toLocaleString()}</span>
                   </div>

                   {/* Add Button Overlay */}
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                       {getQuantity(item.id) === 0 && (
                           <button 
                             onClick={() => onAddToCart(item)}
                             className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 bg-tipsy-lime text-black w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.6)] hover:scale-110"
                           >
                               <Plus className="w-6 h-6" />
                           </button>
                       )}
                   </div>
               </div>

               {/* Content */}
               <div className="flex-1 flex flex-col">
                   <div className="flex justify-between items-start mb-2">
                       <h3 className="text-xl font-serif text-white group-hover:text-tipsy-lime transition-colors">{item.name}</h3>
                   </div>
                   <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4 flex-1 font-light">{item.description}</p>
                   
                   {/* Controls */}
                   {getQuantity(item.id) > 0 ? (
                       <div className="flex items-center justify-between bg-tipsy-dim rounded-lg p-1 border border-white/10">
                           <button onClick={() => onRemoveFromCart(item)} className="p-2 hover:text-red-400 transition-colors"><Minus className="w-4 h-4" /></button>
                           <span className="font-bold text-white font-mono">{getQuantity(item.id)}</span>
                           <button onClick={() => onAddToCart(item)} className="p-2 hover:text-tipsy-lime transition-colors"><Plus className="w-4 h-4" /></button>
                       </div>
                   ) : (
                       <button 
                         onClick={() => onAddToCart(item)}
                         className="w-full py-2 bg-white/5 hover:bg-tipsy-lime hover:text-black border border-white/10 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                       >
                         Add to Order
                       </button>
                   )}
               </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-gray-500">
             <div className="w-16 h-16 rounded-full bg-tipsy-dim flex items-center justify-center mb-4">
                 <Search className="w-6 h-6 text-gray-400" />
             </div>
             <p className="font-display uppercase tracking-widest text-sm">No items found</p>
          </div>
        )}
      </div>
    </div>
  );
};