import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { ArrowLeft, Printer, Share2, Copy } from 'lucide-react';

interface QRGeneratorProps {
  onBack: () => void;
}

export const QRGenerator: React.FC<QRGeneratorProps> = ({ onBack }) => {
  const [copied, setCopied] = useState(false);
  
  // Construct the URL. Use ?view=menu to direct straight to menu.
  const baseUrl = window.location.origin + window.location.pathname;
  const qrValue = `${baseUrl}?view=menu`;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(qrValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-tipsy-dark flex flex-col items-center pt-32 pb-10 px-4 relative overflow-hidden text-white font-sans">
        
        {/* Ambient Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-tipsy-lime/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 w-full max-w-lg animate-fade-in-up">
            
            <div className="flex items-center gap-4 mb-8">
                <button 
                    onClick={onBack}
                    className="p-3 bg-white/5 rounded-full hover:bg-tipsy-lime hover:text-black transition-all"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-3xl font-display font-bold text-white">Menu <span className="text-tipsy-lime neon-text">QR Code</span></h1>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-white/10 bg-tipsy-card/50">
                <div className="mb-6 text-center">
                    <p className="text-gray-400 text-sm">
                        This code opens the digital menu.
                    </p>
                </div>

                <div className="bg-white p-8 rounded-xl mx-auto mb-8 w-fit shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    <QRCode 
                        value={qrValue} 
                        size={200}
                        level="M"
                        viewBox={`0 0 256 256`}
                        className="w-full h-auto"
                        bgColor="#FFFFFF"
                        fgColor="#000000"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button 
                        onClick={handleCopyLink}
                        className="flex items-center justify-center gap-2 py-3 bg-tipsy-dim border border-white/10 rounded-lg hover:border-tipsy-lime/50 transition-all text-sm font-bold uppercase tracking-wide group"
                    >
                        {copied ? <span className="text-tipsy-lime">Copied!</span> : (
                            <>
                                <Copy className="w-4 h-4 text-gray-400 group-hover:text-white" /> Copy Link
                            </>
                        )}
                    </button>
                    <button 
                        onClick={handlePrint}
                        className="flex items-center justify-center gap-2 py-3 bg-tipsy-lime text-black rounded-lg hover:bg-white transition-all text-sm font-bold uppercase tracking-wide shadow-[0_0_15px_rgba(204,255,0,0.3)]"
                    >
                        <Printer className="w-4 h-4" /> Print Card
                    </button>
                </div>
            </div>

            {/* Print Only Section */}
            <div className="hidden print:flex flex-col items-center justify-center fixed inset-0 bg-white z-[100] text-black p-0">
                <div className="border-4 border-black p-12 text-center max-w-[400px]">
                    <h1 className="font-display font-black text-4xl mb-2 tracking-tighter">LAGOS<span className="text-tipsy-lime-print">NIGHTLIFE</span></h1>
                    <p className="font-serif italic text-lg mb-8">Scan for Menu</p>
                    
                    <QRCode 
                        value={qrValue} 
                        size={250}
                        level="M"
                        className="mb-8"
                    />
                    
                    <div className="border-t-2 border-black pt-4">
                        <p className="font-bold text-xl uppercase">Digital Menu</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};