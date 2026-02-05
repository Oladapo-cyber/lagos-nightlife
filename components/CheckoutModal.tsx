import React, { useState } from 'react';
import { X, CreditCard, Banknote, CheckCircle, Loader2, ArrowRight, Plus, Minus } from 'lucide-react';
import { CartItem, MenuItem } from '../types';
import { BANK_DETAILS } from '../constants';

interface CheckoutModalProps {
  items: CartItem[];
  total: number;
  tableNumber: string;
  onClose: () => void;
  onClearCart: () => void;
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  onDeleteFromCart: (item: MenuItem) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ 
  items, 
  total, 
  tableNumber: initialTableNumber, 
  onClose, 
  onClearCart,
  onAddToCart,
  onRemoveFromCart,
  onDeleteFromCart
}) => {
  const [step, setStep] = useState<'review' | 'success'>('review');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'transfer'>('cash');
  const [name, setName] = useState('');
  const [manualTableNumber, setManualTableNumber] = useState(initialTableNumber);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If initialTableNumber is empty, we need the user to input it.
  const requiresTableInput = !initialTableNumber;

  // Handle auto-close if cart becomes empty while modal is open
  if (items.length === 0 && step === 'review') {
    onClose();
    return null;
  }

  const handleSubmit = async () => {
    if (!name) return;
    if (requiresTableInput && !manualTableNumber) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setStep('success');
  };

  const serviceCharge = total * 0.1;
  const finalTotal = total + serviceCharge;

  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => {onClearCart(); onClose();}}></div>
        <div className="relative glass-panel w-full max-w-md rounded-2xl p-10 text-center shadow-2xl animate-fade-in-up border border-tipsy-lime/20 bg-tipsy-card max-h-[90vh] overflow-y-auto">
          <div className="w-24 h-24 bg-tipsy-lime/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-tipsy-lime/20 shadow-[0_0_30px_rgba(204,255,0,0.2)]">
            <CheckCircle className="w-12 h-12 text-tipsy-lime" />
          </div>
          <h2 className="text-3xl font-display font-bold text-white mb-2">Order Confirmed</h2>
          <div className="h-1 w-20 bg-tipsy-lime mx-auto mb-6 rounded-full box-shadow-glow"></div>
          <p className="text-gray-400 mb-8 leading-relaxed">Thank you, <span className="text-white font-bold">{name}</span>. Your order has been dispatched to the bar. Relax, your drinks are on the way to <span className="text-tipsy-lime font-bold">Table {manualTableNumber}</span>.</p>
          
          {paymentMethod === 'transfer' && (
             <div className="bg-tipsy-dim/80 p-6 rounded-xl mb-8 border border-white/5 text-left relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-20 h-20 bg-tipsy-lime/10 rounded-full blur-2xl"></div>
               <p className="text-[10px] text-tipsy-lime uppercase tracking-[0.2em] font-bold mb-4">Transfer Details</p>
               <div className="space-y-1">
                   <p className="text-white font-mono text-lg">{BANK_DETAILS.bankName}</p>
                   <p className="text-gray-400 font-mono text-sm">{BANK_DETAILS.accountName}</p>
                   <p className="text-tipsy-lime font-mono text-xl tracking-wider select-all cursor-pointer hover:text-white transition-colors" title="Click to copy">{BANK_DETAILS.accountNumber}</p>
               </div>
               <p className="text-[10px] text-gray-500 mt-4 italic">Please show the transfer receipt to your server.</p>
             </div>
          )}

          <button 
            onClick={() => {onClearCart(); onClose();}}
            className="w-full py-4 bg-tipsy-lime hover:bg-white text-black font-bold uppercase tracking-widest rounded-lg transition-all shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            Return to Party
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4">
      <div className="absolute inset-0 bg-tipsy-dark/95 backdrop-blur-md" onClick={onClose}></div>
      
      {/* 
        Changes:
        - h-[95vh] -> h-[90vh] sm:max-h-[85vh] to prevent off-screen content
      */}
      <div className="relative w-full max-w-lg bg-tipsy-card sm:rounded-2xl shadow-2xl h-[90vh] sm:h-auto sm:max-h-[85vh] overflow-hidden flex flex-col animate-slide-up sm:animate-fade-in-up border border-white/10">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-tipsy-dark/50 shrink-0">
          <div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">Checkout</h2>
              <p className="text-tipsy-lime text-xs uppercase tracking-widest font-bold">
                 {requiresTableInput && !manualTableNumber ? 'Enter Table Info' : `Table ${manualTableNumber}`}
              </p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-red-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
          
          {/* Order Summary */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-4 font-bold flex items-center gap-2">
                <span className="w-1 h-1 bg-tipsy-lime rounded-full"></span> Your Selection
            </h3>
            <div className="bg-white/5 rounded-xl p-5 border border-white/5 space-y-3">
              {items.map(item => (
                <div key={item.id} className="flex items-center justify-between text-sm group py-2 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-4 flex-1">
                     {/* Remove Button */}
                     <button 
                       onClick={() => onDeleteFromCart(item)}
                       className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-gray-500 hover:bg-red-500/20 hover:text-red-500 transition-colors"
                       title="Remove item"
                     >
                       <X className="w-3 h-3" />
                     </button>

                     {/* Quantity Controls */}
                     <div className="flex items-center bg-tipsy-dark border border-white/10 rounded-lg overflow-hidden shrink-0">
                        <button 
                            onClick={() => onRemoveFromCart(item)}
                            className="p-2 hover:bg-white/10 hover:text-red-400 transition-colors"
                        >
                            <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-tipsy-lime font-mono text-xs font-bold">{item.quantity}</span>
                        <button 
                            onClick={() => onAddToCart(item)}
                            className="p-2 hover:bg-white/10 hover:text-tipsy-lime transition-colors"
                        >
                            <Plus className="w-3 h-3" />
                        </button>
                     </div>
                     <span className="text-gray-300 font-medium line-clamp-1">{item.name}</span>
                  </div>
                  <span className="text-white font-medium shrink-0 ml-2">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              
              <div className="pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>₦{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-400">
                    <span>Service Charge (10%)</span>
                    <span>₦{serviceCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xl font-display font-bold text-white pt-4 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-tipsy-lime neon-text">₦{finalTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-4 font-bold flex items-center gap-2">
                <span className="w-1 h-1 bg-tipsy-lime rounded-full"></span> Guest Info
            </h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Your Name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-tipsy-dim border border-white/10 rounded-xl p-4 text-white focus:border-tipsy-lime/50 focus:outline-none transition-colors placeholder-gray-700"
              />
              {requiresTableInput && (
                <input 
                  type="text" 
                  placeholder="Table Number (Found on stand)"
                  value={manualTableNumber}
                  onChange={e => setManualTableNumber(e.target.value)}
                  className="w-full bg-tipsy-dim border border-white/10 rounded-xl p-4 text-white focus:border-tipsy-lime/50 focus:outline-none transition-colors placeholder-gray-700 font-bold"
                />
              )}
              <textarea 
                placeholder="Special Instructions (e.g. less ice, extra lime)"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={2}
                className="w-full bg-tipsy-dim border border-white/10 rounded-xl p-4 text-white focus:border-tipsy-lime/50 focus:outline-none transition-colors resize-none placeholder-gray-700"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-4 font-bold flex items-center gap-2">
                <span className="w-1 h-1 bg-tipsy-lime rounded-full"></span> Payment Type
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setPaymentMethod('cash')}
                className={`p-5 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden ${
                  paymentMethod === 'cash' 
                  ? 'bg-tipsy-lime/10 border-tipsy-lime text-tipsy-lime shadow-[0_0_15px_rgba(204,255,0,0.1)]' 
                  : 'bg-tipsy-dim border-white/5 text-gray-600 hover:border-white/20 hover:text-gray-400'
                }`}
              >
                <Banknote className="w-6 h-6" />
                <span className="text-xs font-bold uppercase tracking-wider">Cash</span>
              </button>
              <button 
                onClick={() => setPaymentMethod('transfer')}
                className={`p-5 rounded-xl border flex flex-col items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden ${
                  paymentMethod === 'transfer' 
                  ? 'bg-violet-accent/10 border-violet-accent text-violet-accent shadow-[0_0_15px_rgba(123,44,191,0.1)]' 
                  : 'bg-tipsy-dim border-white/5 text-gray-600 hover:border-white/20 hover:text-gray-400'
                }`}
              >
                <CreditCard className="w-6 h-6" />
                <span className="text-xs font-bold uppercase tracking-wider">Transfer</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/5 bg-tipsy-dark/50 backdrop-blur-sm shrink-0">
          <button 
            onClick={handleSubmit}
            disabled={!name || isSubmitting || (requiresTableInput && !manualTableNumber)}
            className="w-full py-4 bg-tipsy-lime hover:bg-white disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed text-black font-bold uppercase tracking-[0.2em] rounded-lg transition-all flex items-center justify-center gap-3 group neon-button hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <>
                    Place Order <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};