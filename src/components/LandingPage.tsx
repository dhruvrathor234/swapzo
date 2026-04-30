import { motion } from 'motion/react';
import { ShoppingBag, CreditCard, RotateCcw, ShieldCheck, Zap, Truck, ArrowRight } from './Icons';

export function LandingPage({ onJoin }: { onJoin: (view: 'brand' | 'customer' | 'rider' | 'store') => void }) {
  return (
    <div className="min-h-screen bg-indigo-50 text-brand-indigo">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-white border-b-4 border-brand-indigo shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center font-black text-white text-2xl italic">S</div>
          <span className="text-2xl font-black tracking-tighter uppercase">Swap<span className="text-brand-orange underline decoration-4 underline-offset-4">zo</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs font-black uppercase tracking-widest text-brand-indigo/60">
          <a href="#" className="hover:text-brand-indigo transition-colors italic">Network</a>
          <a href="#" className="hover:text-brand-indigo transition-colors italic">Brands</a>
          <a href="#" className="hover:text-brand-indigo transition-colors italic">Security</a>
        </div>
        <button 
          onClick={() => onJoin('store')}
          className="px-6 py-2 bg-brand-indigo text-white rounded-xl font-bold text-sm hover:bg-indigo-800 transition-all transform hover:scale-105"
        >
          Shop Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center p-6 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center max-w-4xl"
        >
          <div className="mb-6 flex justify-center">
            <span className="px-4 py-1.5 bg-indigo-100 border-2 border-indigo-200 rounded-full text-[10px] uppercase tracking-widest font-black text-indigo-700">
               <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
               Live across Bengaluru
            </span>
          </div>
          <h1 className="text-6xl md:text-[110px] font-black leading-[0.85] tracking-tighter uppercase mb-8">
            Instant <span className="text-brand-orange italic">Delivery</span> <br />
            Instant <span className="text-brand-indigo font-light lowercase opacity-30">Swap.</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-indigo/60 max-w-2xl mx-auto mb-10 font-bold italic">
            5-minute drop. 5-minute on-spot exchange. 
            The high-speed commerce engine for elite D2C brands.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button 
              onClick={() => onJoin('store')}
              className="neo-button px-10 py-5 text-xl"
            >
              Order Now
            </button>
            <div className="flex gap-4">
              <button 
                onClick={() => onJoin('brand')}
                className="neo-button-secondary px-8 py-4 text-xs italic"
              >
                Merchant
              </button>
              <button 
                onClick={() => onJoin('rider')}
                className="neo-button-secondary px-8 py-4 text-xs italic"
              >
                Join Rider
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="p-12 bg-white/50 border-t-4 border-brand-indigo">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Zap, title: "Quick Pickup", desc: "Our network of micro-hubs ensures someone is at your door within 30-60 minutes." },
            { icon: ShieldCheck, title: "Smarter QC", desc: "Rider-led verification using our proprietary visual check engine keeps fraud at zero." },
            { icon: RotateCcw, title: "Instant Credit", desc: "No more waiting 7 days for bank reversals. Get store credit or vouchers immediately." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="neo-card p-10 group"
            >
              <feature.icon className="w-14 h-14 text-brand-orange mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter italic">{feature.title}</h3>
              <p className="text-brand-indigo/60 font-medium leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
