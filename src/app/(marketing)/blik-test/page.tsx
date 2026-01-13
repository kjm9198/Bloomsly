"use client";

import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BlikTestingPage() {
  const [step, setStep] = useState(1); // 1: Info, 2: BLIK Code, 3: Processing, 4: Success, 5: Error
  const [blikCode, setBlikCode] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Test product data
  const testProduct = {
    name: "Kurs Python: Junior → Senior",
    amount: 29900, // 299 PLN in grosze
    displayPrice: "299,00 PLN"
  };

  const handleSimulatePayment = async () => {
    if (blikCode.length !== 6) return;
    
    setStep(3); // Processing

    try {
      // In test mode, we simulate the payment intent creation
      // In production, this would call /api/payments/create-intent
      
      // Simulate API delay (bank verification)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate mock transaction ID
      const mockTxId = `BLIK-${Date.now().toString(36).toUpperCase()}-TEST`;
      setTransactionId(mockTxId);

      // In test mode, fetch transaction summary to verify API works
      // This simulates what the webhook would do in production
      await fetch('/api/admin/transactions?format=json');
      
      // Move to success
      setStep(4);
    } catch {
      setErrorMessage("Symulacja płatności nie powiodła się. Spróbuj ponownie.");
      setStep(5);
    }
  };

  const resetFlow = () => {
    setStep(1);
    setBlikCode("");
    setTransactionId("");
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen w-full p-6 md:p-10 flex items-center justify-center bg-[#020205]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-white/5 border border-white/10 rounded-3xl backdrop-blur-2xl p-8 md:p-12 relative overflow-hidden"
      >
        
        {/* Background Glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-48 h-48 bg-cyan-600/10 blur-[80px] rounded-full pointer-events-none" />

        {/* Test Mode Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full">
          <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider">
            Test Mode
          </span>
        </div>

        {/* Header */}
        <div className="flex flex-col items-center mb-10 relative z-10">
          <div className="p-3 bg-purple-600/20 rounded-2xl mb-4 border border-purple-500/30">
            <ShieldCheck className="text-purple-400" size={32} />
          </div>
          <h2 className="text-2xl md:text-3xl font-black italic text-white uppercase tracking-tighter text-center">
            Terminal <span className="text-purple-500">Płatności</span>
          </h2>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em] mt-2">
            Secure_Link: BLIK_v2 // Test_Mode
          </p>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Order Summary */}
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 relative z-10"
            >
              <div className="p-6 bg-white/5 border border-white/5 rounded-2xl space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase italic">Produkt:</span>
                  <span className="text-sm font-black text-white italic text-right">{testProduct.name}</span>
                </div>
                <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase italic">Kwota:</span>
                  <span className="text-2xl font-black text-purple-400 italic font-data">{testProduct.displayPrice}</span>
                </div>
              </div>

              {/* BLIK Logo/Trust Badge */}
              <div className="flex items-center justify-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                <div className="w-16 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-xs font-black text-black tracking-tight">BLIK</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">
                  Bezpieczna płatność przez Przelewy24
                </span>
              </div>
              
              <button 
                onClick={() => setStep(2)}
                className="w-full py-5 bg-white text-black font-black uppercase italic tracking-widest rounded-2xl flex items-center justify-center gap-3 hover:bg-purple-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
              >
                Płacę z BLIK <ArrowRight size={18} />
              </button>

              <p className="text-center text-[10px] text-slate-600 font-mono">
                Działalność nierejestrowana // Ewidencja 2026
              </p>
            </motion.div>
          )}

          {/* Step 2: BLIK Code Input */}
          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 relative z-10"
            >
              <div className="text-center space-y-2">
                <p className="text-sm font-bold text-white uppercase italic">Wprowadź 6-cyfrowy kod BLIK</p>
                <p className="text-[10px] font-mono text-slate-500">
                  Otwórz aplikację bankową i wygeneruj kod
                </p>
              </div>

              <div className="flex justify-center">
                <input 
                  type="text" 
                  maxLength={6}
                  value={blikCode}
                  onChange={(e) => setBlikCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="• • • • • •"
                  autoFocus
                  className="w-full bg-white/5 border-2 border-purple-500/30 rounded-2xl p-6 text-4xl font-black tracking-[0.5em] text-center text-white outline-none focus:border-purple-500 transition-all font-data placeholder:text-slate-700"
                />
              </div>

              <div className="flex items-center justify-center gap-2 text-slate-500">
                <div className={`w-2 h-2 rounded-full transition-colors ${blikCode.length >= 1 ? 'bg-purple-500' : 'bg-white/10'}`} />
                <div className={`w-2 h-2 rounded-full transition-colors ${blikCode.length >= 2 ? 'bg-purple-500' : 'bg-white/10'}`} />
                <div className={`w-2 h-2 rounded-full transition-colors ${blikCode.length >= 3 ? 'bg-purple-500' : 'bg-white/10'}`} />
                <div className={`w-2 h-2 rounded-full transition-colors ${blikCode.length >= 4 ? 'bg-purple-500' : 'bg-white/10'}`} />
                <div className={`w-2 h-2 rounded-full transition-colors ${blikCode.length >= 5 ? 'bg-purple-500' : 'bg-white/10'}`} />
                <div className={`w-2 h-2 rounded-full transition-colors ${blikCode.length >= 6 ? 'bg-purple-500' : 'bg-white/10'}`} />
              </div>

              <button 
                disabled={blikCode.length !== 6}
                onClick={handleSimulatePayment}
                className="w-full py-5 bg-purple-600 disabled:opacity-30 disabled:cursor-not-allowed text-white font-black uppercase italic tracking-widest rounded-2xl shadow-lg shadow-purple-500/25 hover:bg-purple-500 transition-all duration-300"
              >
                Potwierdzam płatność
              </button>

              <button 
                onClick={() => { setStep(1); setBlikCode(""); }}
                className="w-full py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
              >
                ← Wróć
              </button>
            </motion.div>
          )}

          {/* Step 3: Processing */}
          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-16 space-y-6 relative z-10"
            >
              <div className="flex justify-center">
                <div className="p-6 bg-purple-500/20 rounded-full border border-purple-500/30">
                  <Loader2 className="text-purple-400 animate-spin" size={48} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-black text-white uppercase italic">Przetwarzanie...</h3>
                <p className="text-xs text-slate-500 mt-2 font-mono">
                  Weryfikacja kodu BLIK w systemie bankowym
                </p>
              </div>
              <div className="flex justify-center gap-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}

          {/* Step 4: Success Screen */}
          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-10 space-y-6 relative z-10"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="flex justify-center"
              >
                <div className="p-6 bg-green-500/20 rounded-full border border-green-500/50">
                  <CheckCircle2 className="text-green-400" size={60} />
                </div>
              </motion.div>
              <div>
                <h3 className="text-2xl font-black text-white uppercase italic">Sukces!</h3>
                <p className="text-sm text-green-400 mt-1 font-bold italic">Płatność zakończona pomyślnie</p>
                <p className="text-xs text-slate-500 mt-4 font-mono">
                  ID TRANSAKCJI: <span className="text-white">{transactionId}</span>
                </p>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-left space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Produkt:</span>
                  <span className="text-white font-bold">{testProduct.name}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Kwota:</span>
                  <span className="text-green-400 font-bold font-data">{testProduct.displayPrice}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Metoda:</span>
                  <span className="text-purple-400 font-bold">BLIK</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Status:</span>
                  <span className="text-green-400 font-bold">ZAKSIĘGOWANO</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4">
                <button 
                  onClick={() => window.location.href = '/dashboard'}
                  className="w-full py-4 bg-white text-black font-black uppercase italic tracking-widest rounded-xl hover:bg-purple-500 hover:text-white transition-all"
                >
                  Przejdź do kursu
                </button>
                <button 
                  onClick={resetFlow}
                  className="px-10 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
                >
                  Testuj ponownie
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 5: Error Screen */}
          {step === 5 && (
            <motion.div 
              key="step5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-10 space-y-6 relative z-10"
            >
              <div className="flex justify-center">
                <div className="p-6 bg-red-500/20 rounded-full border border-red-500/50">
                  <AlertTriangle className="text-red-400" size={60} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white uppercase italic">Błąd</h3>
                <p className="text-sm text-red-400 mt-2">{errorMessage}</p>
              </div>
              <button 
                onClick={resetFlow}
                className="px-10 py-4 bg-white/10 text-white font-black uppercase italic tracking-widest rounded-xl hover:bg-white/20 transition-all"
              >
                Spróbuj ponownie
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
