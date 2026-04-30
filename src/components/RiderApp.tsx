import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Package, 
  ShieldCheck, 
  Camera, 
  QrCode, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  MapPin,
  ArrowRight,
  Truck
} from './Icons';

export function RiderApp() {
  const [activePickup, setActivePickup] = useState(false);
  const [qcStatus, setQcStatus] = useState<'idle' | 'checking' | 'completed'>('idle');

  return (
    <div className="min-h-screen bg-indigo-900 text-white font-sans max-w-md mx-auto relative overflow-hidden border-x-4 border-brand-indigo">
      {/* Header */}
      <header className="p-6 bg-brand-indigo border-b-4 border-white/10 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-brand-orange rounded flex items-center justify-center font-black text-white italic text-xs">S</div>
          <span className="text-lg font-black tracking-tight uppercase">Swap<span className="text-brand-orange">zo</span> Rider</span>
        </div>
        <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full border border-green-500/30">
           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
           <span className="text-[10px] font-black text-green-400 tracking-widest uppercase">Signal_Active</span>
        </div>
      </header>

      <main className="p-6 space-y-6 pb-32">
        {!activePickup ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4 py-8">
               <div className="w-20 h-20 bg-brand-orange rounded-3xl border-4 border-brand-indigo flex items-center justify-center mx-auto mb-6 shadow-[6px_6px_0px_0px_white]">
                 <Truck className="w-10 h-10 text-brand-indigo" />
               </div>
               <h2 className="text-3xl font-black tracking-tighter uppercase italic underline decoration-4 decoration-brand-orange underline-offset-4">Sector Duty</h2>
               <p className="text-white/40 font-bold">Zone: <span className="text-white uppercase">Noida_S150</span>. 8 pickups verified.</p>
            </div>

            <div className="bg-white p-6 rounded-[2.5rem] border-4 border-brand-indigo shadow-[8px_8px_0px_0px_#F97316] space-y-6 text-brand-indigo">
               <div className="flex justify-between items-center bg-indigo-50 px-4 py-2 rounded-xl">
                  <div className="flex items-center gap-2 text-brand-orange">
                    <Clock size={16} className="stroke-[3]" />
                    <span className="text-xs font-black uppercase tracking-widest">SLA: 42m Left</span>
                  </div>
                  <span className="text-sm font-black italic">₹45.00</span>
               </div>
               <div className="space-y-5 px-2">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-indigo-50 rounded-lg border border-indigo-100">
                      <MapPin className="w-5 h-5 text-brand-indigo" />
                    </div>
                    <div>
                      <p className="font-black text-lg">Aman Sharma</p>
                      <p className="text-xs font-bold text-indigo-400">B-402, Lotus Greens, Sector 150</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-orange-50 rounded-lg border border-orange-100">
                      <Package className="w-5 h-5 text-brand-orange" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-brand-orange">Verification Queue</p>
                      <p className="text-sm font-black underline decoration-2 decoration-brand-indigo/20 underline-offset-2">1x Nike Air Max 270</p>
                    </div>
                  </div>
               </div>
               <button 
                onClick={() => setActivePickup(true)}
                className="neo-button w-full py-5 text-lg"
               >
                 Accept Ticket
               </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between mb-4 bg-indigo-800/50 p-4 rounded-3xl border border-white/5">
               <button onClick={() => setActivePickup(false)} className="text-white/40 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">← ABORT</button>
               <h2 className="text-xl font-black uppercase tracking-tighter italic">Live_QC Control</h2>
               <div className="p-2 bg-brand-orange rounded-full text-white"><ShieldCheck size={16} /></div>
            </div>

            <div className="space-y-4">
               <div className="relative aspect-video bg-black rounded-3xl border-4 border-dashed border-white/20 flex flex-col items-center justify-center group overflow-hidden shadow-inner">
                  <Camera className="w-12 h-12 text-white/20 group-hover:text-brand-orange transition-colors" />
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/20 mt-4">Visual_Verification_Feed</p>
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-brand-orange to-transparent opacity-50"></div>
               </div>

               <div className="grid grid-cols-1 gap-3">
                 {[
                   "Brand Labels Verified?",
                   "Surface Stain Scrub?",
                   "Structural Integrity Check?",
                   "Batch Serial Sync?"
                 ].map((check, i) => (
                   <div key={i} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border-2 border-white/10 hover:border-brand-orange/50 transition-colors">
                     <span className="text-sm font-black uppercase tracking-tight">{check}</span>
                     <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-xl border-2 border-white/10 flex items-center justify-center hover:bg-red-500 hover:border-red-600 transition-all">✕</button>
                        <button className="w-10 h-10 rounded-xl border-2 border-white/10 flex items-center justify-center bg-green-500 text-white border-green-600 shadow-[2px_2px_0px_0px_#14532d]">✓</button>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="pt-8">
               <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => setQcStatus('completed')}
                className="neo-button w-full py-5 text-lg"
               >
                 Authorize Credit
               </motion.button>
            </div>

            {qcStatus === 'completed' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-indigo-900/95 z-50 flex items-center justify-center p-8 text-center backdrop-blur-md"
              >
                 <div className="space-y-8 max-w-xs">
                    <div className="w-24 h-24 bg-brand-orange rounded-[2rem] border-4 border-indigo-900 flex items-center justify-center mx-auto shadow-[8px_8px_0px_0px_white] animate-bounce">
                      <Zap className="w-12 h-12 text-white fill-white" />
                    </div>
                    <div>
                      <h3 className="text-5xl font-black tracking-tighter uppercase italic">SUCCESS!</h3>
                      <p className="text-white/60 font-bold mt-4 uppercase text-xs tracking-widest leading-relaxed">Verification audit locked. <b>₹1,499</b> credit authorized for payout. Zone cleared.</p>
                    </div>
                    <button 
                      onClick={() => { setActivePickup(false); setQcStatus('idle'); }}
                      className="neo-button px-10 py-4 w-full"
                    >
                      Acknowledge
                    </button>
                 </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </main>

      {/* Floating Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 p-6 bg-gradient-to-t from-indigo-900 via-indigo-900 to-transparent z-10 max-w-md mx-auto">
         <div className="bg-brand-indigo rounded-[2rem] p-2 border-4 border-white/10 flex justify-between gap-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <button className="flex-1 py-4 bg-brand-orange text-white rounded-[1.5rem] text-xs font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_#312E81]">Duty_Set</button>
            <button className="flex-1 py-4 hover:bg-white/5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest text-white/40">Payday</button>
            <button className="flex-1 py-4 hover:bg-white/5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest text-white/40">Profile</button>
         </div>
      </nav>
    </div>
  );
}
