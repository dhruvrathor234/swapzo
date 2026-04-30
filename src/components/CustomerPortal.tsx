import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  RotateCcw, 
  ArrowRight, 
  CheckCircle2, 
  Camera, 
  Clock, 
  Zap,
  ShoppingBag,
  CreditCard,
  MapPin
} from './Icons';

export function CustomerPortal() {
  const [step, setStep] = useState(1);
  const [orderId, setOrderId] = useState('');

  const nextStep = () => setStep(s => s + 1);

  return (
    <div className="min-h-screen bg-indigo-50 text-brand-indigo font-sans">
      <nav className="p-6 bg-white border-b-4 border-brand-indigo flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center font-black text-white italic">S</div>
          <span className="text-xl font-black tracking-tighter uppercase underline decoration-2 underline-offset-4">Swap<span className="text-brand-orange">zo</span></span>
        </div>
        <button className="text-[10px] font-black uppercase tracking-widest text-brand-orange bg-orange-50 px-3 py-1 rounded-full border border-orange-100">Live Support</button>
      </nav>

      <div className="max-w-xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="neo-card p-10 space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-4xl font-black tracking-tighter italic uppercase underline decoration-4 decoration-brand-orange underline-offset-8">Track Return.</h1>
                <p className="text-indigo-400 font-bold italic">India's fastest reverse logistics network. 60-min pickup enabled.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-indigo-300 block mb-3 pl-1">Order_ID / Mobile_No</label>
                  <input 
                    type="text" 
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="SWAP-8824-XXX" 
                    className="w-full p-4 bg-indigo-50/50 border-4 border-brand-indigo rounded-2xl text-xl font-mono font-bold tracking-wider focus:outline-none focus:ring-4 focus:ring-brand-orange/20"
                  />
                </div>
                <button 
                  onClick={nextStep}
                  disabled={!orderId}
                  className="neo-button w-full py-5 text-lg flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  Locate Ticket <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="pt-8 border-t-2 border-indigo-50 grid grid-cols-2 gap-4">
                <div className="p-4 bg-orange-50 rounded-2xl flex flex-col items-center text-center border border-orange-100">
                  <Zap className="w-8 h-8 text-brand-orange mb-2" />
                  <p className="text-[10px] font-black uppercase tracking-widest">60M Pickup</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-2xl flex flex-col items-center text-center border border-indigo-100">
                  <CreditCard className="w-8 h-8 text-brand-indigo mb-2" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Instant Credit</p>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="neo-card p-10 space-y-8"
            >
              <div className="space-y-2">
                <h2 className="text-4xl font-black tracking-tighter italic uppercase">Select Items</h2>
                <p className="text-indigo-400 font-bold">Pick the units for reverse verification.</p>
              </div>

              <div className="space-y-4">
                {[
                  { id: 1, name: 'The Bear House Shirt', size: 'XL', price: '₹1,499', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=200' },
                  { id: 2, name: 'Linen Casual Trouser', size: '34', price: '₹2,295', img: 'https://images.unsplash.com/photo-1624371414361-e6e8ea402470?auto=format&fit=crop&q=80&w=200' }
                ].map((item) => (
                  <div key={item.id} className="p-4 border-2 border-brand-indigo rounded-2xl flex gap-4 hover:bg-indigo-50 transition-colors cursor-pointer group relative overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded-xl border border-brand-indigo/10" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <p className="font-black italic uppercase text-xs text-brand-orange mb-1">Item #{item.id}</p>
                      <p className="font-black text-lg leading-tight">{item.name}</p>
                      <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Size: {item.size} • {item.price}</p>
                    </div>
                    <div className="flex items-center px-2">
                       <input type="checkbox" className="w-6 h-6 accent-brand-orange border-2 border-brand-indigo" />
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={nextStep}
                className="neo-button w-full py-5 text-lg flex items-center justify-center gap-3"
              >
                Confirm Pickup <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="neo-card p-10 text-center space-y-8 border-brand-orange"
            >
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center border-4 border-green-500 shadow-[4px_4px_0px_0px_#22c55e]">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tighter uppercase italic">Rider Deployed!</h2>
                <p className="text-indigo-400 font-bold max-w-sm mx-auto">
                  Verification pilot <span className="text-brand-indigo font-black uppercase">Sumit</span> arriving in <span className="text-brand-orange font-black underline decoration-2">24 mins</span>. 
                </p>
              </div>

              <div className="p-6 bg-indigo-50 rounded-3xl border-2 border-brand-indigo text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 bg-brand-indigo text-white text-[10px] font-black uppercase tracking-widest rounded-bl-xl">Live Sync</div>
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-4 italic pl-1">Pickup Point Configuration</p>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-xl border border-brand-indigo/10 shadow-sm">
                    <MapPin className="w-6 h-6 text-brand-indigo" />
                  </div>
                  <div>
                    <p className="font-black uppercase text-sm tracking-tight">Main Residency (Default)</p>
                    <p className="text-xs font-bold text-indigo-400">B-402, Lotus Greens, Sector 150, Noida, UP</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-orange animate-pulse">Stay alert for OTP verification</p>
                <button 
                  onClick={() => setStep(1)}
                  className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-indigo-300 border-2 border-indigo-100 rounded-2xl hover:bg-white hover:text-red-500 hover:border-red-500 transition-all font-sans italic"
                >
                  Terminate Request
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
