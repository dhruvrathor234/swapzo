import { motion } from 'motion/react';
import { 
  BarChart3, 
  RotateCcw, 
  ShieldCheck, 
  Zap, 
  Package, 
  Clock, 
  AlertCircle,
  TrendingDown,
  TrendingUp,
  Search
} from './Icons';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', returns: 40 },
  { name: 'Tue', returns: 35 },
  { name: 'Wed', returns: 60 },
  { name: 'Thu', returns: 45 },
  { name: 'Fri', returns: 70 },
  { name: 'Sat', returns: 90 },
  { name: 'Sun', returns: 85 },
];

export function BrandDashboard() {
  return (
    <div className="min-h-screen bg-indigo-50 flex text-brand-indigo">
      {/* Sidebar */}
      <aside className="w-64 border-r-4 border-brand-indigo bg-white p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center font-black text-white italic">S</div>
          <span className="text-xl font-black tracking-tighter uppercase underline decoration-2 underline-offset-4">Swap<span className="text-brand-orange">zo</span></span>
        </div>
        
        <nav className="space-y-2 flex-1">
          {[
            { icon: BarChart3, label: "Network Pulse", active: true },
            { icon: RotateCcw, label: "Live Returns", active: false },
            { icon: ShieldCheck, label: "Fraud Engine", active: false },
            { icon: Package, label: "Micro-Hubs", active: false },
          ].map((item, i) => (
            <a 
              key={i} 
              href="#" 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-black uppercase tracking-wider transition-all ${item.active ? 'bg-brand-indigo text-white italic translate-x-1' : 'text-indigo-400 hover:bg-indigo-50'}`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t-2 border-indigo-50">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-xl border-2 border-brand-indigo bg-orange-100 flex items-center justify-center font-black text-brand-orange">NB</div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest leading-none">Nike Bharat</p>
              <p className="text-[10px] text-indigo-400 font-bold italic">Stable API</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-end mb-10 pb-4 border-b-2 border-indigo-100">
          <div>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic text-brand-indigo">Operations <span className="text-brand-orange">Overview</span></h1>
            <p className="text-indigo-400 font-bold text-sm">Real-time reverse logistics network status.</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-300" />
              <input 
                type="text" 
                placeholder="RIDER_ID / PINC_CODE" 
                className="pl-10 pr-4 py-3 bg-white border-2 border-brand-indigo rounded-xl text-xs font-black uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-brand-orange/20"
              />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Active Returns', value: '85', growth: '+12%', sub: 'LIVE IN NETWORK', icon: Clock, accent: 'bg-indigo-900 text-white' },
            { label: 'Avg Pickup TAT', value: '32m', growth: '-15%', sub: 'TARGET: 45m', icon: Zap, accent: 'bg-orange-500 text-white' },
            { label: 'Fraud Shielded', value: '₹1.2L', growth: '+5%', sub: '18 BLOCKED TODAY', icon: ShieldCheck, accent: 'bg-green-500 text-white' },
            { label: 'Credit CR', value: '64%', growth: '+8%', sub: 'REFUND TO CREDIT', icon: RotateCcw, accent: 'bg-indigo-100 text-brand-indigo' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 border-4 border-brand-indigo shadow-[4px_4px_0px_0px_rgba(49,46,129,1)] rounded-3xl hover:translate-y-[-2px] transition-transform">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl border-2 border-brand-indigo ${stat.accent}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black px-2 py-1 rounded-full bg-brand-indigo text-white uppercase italic">
                  {stat.growth}
                </span>
              </div>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black mt-1 tracking-tighter italic">{stat.value}</h3>
              <p className="text-[10px] text-indigo-300 font-bold mt-2 uppercase">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Chart & Live Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 border-4 border-brand-indigo shadow-[8px_8px_0px_0px_rgba(49,46,129,1)] rounded-[2.5rem]">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-black uppercase tracking-tighter italic"><span className="underline decoration-4 decoration-brand-orange underline-offset-4">Volume</span> Monitoring</h2>
              <select className="text-[10px] bg-indigo-50 border-2 border-brand-indigo outline-none font-black uppercase tracking-widest px-3 py-1.5 rounded-lg">
                <option>LAST_7_DAYS</option>
                <option>MONTH_TO_DATE</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorReturns" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F97316" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#312E81', fontWeight: 900}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#312E81', fontWeight: 900}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '4px solid #312E81', boxShadow: '8px 8px 0px 0px rgba(49,46,129,1)', fontWeight: 900 }}
                  />
                  <Area type="step" dataKey="returns" stroke="#F97316" strokeWidth={4} fillOpacity={1} fill="url(#colorReturns)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-brand-indigo p-8 border-4 border-brand-indigo shadow-[8px_8px_0px_0px_rgba(249,115,22,1)] rounded-[2.5rem] text-white">
            <h2 className="text-xl font-black uppercase tracking-tighter italic mb-6 text-brand-orange">Active <span className="text-white">Tickets</span></h2>
            <div className="space-y-6">
              {[
                { label: 'TICKET #8842', status: 'QC_PASS', time: '2m', color: 'text-green-400' },
                { label: 'TICKET #8841', status: 'RIDER_ARRIVED', time: '5m', color: 'text-orange-400' },
                { label: 'TICKET #8840', status: 'PICKUP_READY', time: '12m', color: 'text-white/60' },
                { label: 'TICKET #8839', status: 'SEC_FLAG_RED', time: '20m', color: 'text-red-400' },
                { label: 'TICKET #8838', status: 'CREDIT_SENT', time: '45m', color: 'text-green-400' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="flex-1">
                    <p className="text-xs font-black tracking-widest">{item.label}</p>
                    <p className={`text-[10px] font-black uppercase tracking-wider italic ${item.color}`}>{item.status}</p>
                  </div>
                  <span className="text-[10px] text-white/40 font-black">{item.time}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 text-[10px] font-black text-brand-orange border-2 border-brand-orange rounded-xl hover:bg-brand-orange hover:text-white transition-all uppercase tracking-widest">
              Live Audit Log
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
