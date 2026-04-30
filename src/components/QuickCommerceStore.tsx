import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { 
  Search, 
  MapPin, 
  User, 
  ShoppingBag, 
  Zap, 
  ChevronRight, 
  Plus, 
  Minus, 
  X,
  Clock,
  RotateCcw
} from './Icons';
import { PRODUCTS } from '../constants';
import { Category, CartItem, Product } from '../types';
import { cn } from '../lib/utils';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const center = {
  lat: 28.5355,
  lng: 77.3910 // Noida Coordinates
};

const libraries: any[] = ["places"];

export function QuickCommerceStore() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [markerPosition, setMarkerPosition] = useState(center);
  const [address, setAddress] = useState('Indiranagar, BLR');

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: (import.meta as any).env.VITE_GOOGLE_MAPS_API_KEY || "",
    libraries
  });

  const onMapClick = useCallback((e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      setMarkerPosition({
        lat: e.latLng.lat(),
        lng: e.latLng.lng()
      });
      // In a real app, we would reverse geocode here
      setAddress(`Lat: ${e.latLng.lat().toFixed(4)}, Lng: ${e.latLng.lng().toFixed(4)}`);
    }
  }, []);

  const categories: Category[] = ['All', 'Cafe', 'Home', 'Toys', 'Fresh', 'Electronics', 'Mobiles', 'Beauty', 'Fashion'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing?.quantity === 1) {
        return prev.filter(item => item.id !== id);
      }
      return prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item);
    });
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-brand-indigo font-sans pb-20">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white border-b-4 border-brand-indigo px-4 py-3 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setShowLocationModal(true)}>
               <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center text-white italic font-black shadow-[3px_3px_0px_0px_#312E81]">S</div>
               <div className="hidden sm:block">
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-orange leading-none">Deliver to</p>
                  <p className="text-sm font-black flex items-center gap-1 max-w-[150px] truncate">{address} <ChevronRight size={12} /></p>
               </div>
            </div>
          </div>

          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-300 pointer-events-none" size={18} />
            <input 
              type="text" 
              placeholder="Search for 'Avocado', 'Espresso', 'iPhone'..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-indigo-50 border-2 border-brand-indigo rounded-2xl py-3 pl-12 pr-4 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-brand-orange/20 transition-all placeholder:text-indigo-200"
            />
          </div>

          <div className="flex items-center gap-3">
             <button 
              onClick={() => setShowAuthModal(true)}
              className="p-3 hover:bg-indigo-50 rounded-xl transition-colors"
             >
                <User size={24} />
             </button>
             <button 
              onClick={() => setIsCartOpen(true)}
              className="neo-button flex items-center gap-3 px-5 py-3 rounded-xl"
             >
                <ShoppingBag size={20} />
                <span className="font-black text-sm hidden sm:inline">{cartCount > 0 ? `₹${cartTotal}` : 'My Cart'}</span>
                {cartCount > 0 && <span className="bg-white text-brand-orange px-2 py-0.5 rounded-md text-[10px] font-black">{cartCount}</span>}
             </button>
          </div>
        </div>
      </header>

      {/* Categories Bar */}
      <div className="bg-white border-b-2 border-indigo-50 sticky top-[72px] z-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center gap-2 overflow-x-auto no-scrollbar py-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border-2",
                selectedCategory === cat 
                  ? "bg-brand-indigo text-white border-brand-indigo shadow-[3px_3px_0px_0px_#F97316]" 
                  : "bg-white text-indigo-400 border-indigo-100 hover:border-brand-indigo"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
         <div className="bg-brand-indigo rounded-[2.5rem] p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between border-4 border-brand-indigo shadow-[10px_10px_0px_0px_#F97316]">
            <div className="relative z-10 text-white space-y-4 text-center md:text-left">
               <span className="bg-brand-orange px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest italic">5 Min Guarantee</span>
               <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic leading-tight">
                  Delivery so fast <br /> 
                  <span className="text-brand-orange">Swap before you hop.</span>
               </h2>
               <p className="text-white/60 font-bold max-w-md">5-minute delivery and 5-minute instant exchange for everything. Orders above ₹99 get free shipping.</p>
            </div>
            <div className="relative mt-8 md:mt-0">
               <Zap className="w-32 h-32 md:w-48 md:h-48 text-brand-orange fill-brand-orange animate-pulse" />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-orange/20 blur-[80px] rounded-full" />
            </div>
            {/* Visual Noise Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')]" />
         </div>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pb-24">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-2xl font-black uppercase tracking-tighter italic">
              Trending in <span className="text-brand-orange underline decoration-4 underline-offset-4">{selectedCategory}</span>
           </h3>
           <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-400">
              <Clock size={14} /> 5 MIN DELIVERY ACTIVE
           </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <motion.div 
              layout
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border-2 border-indigo-100 hover:border-brand-indigo transition-all group overflow-hidden flex flex-col"
            >
              <div className="aspect-square relative overflow-hidden p-2">
                 <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                 />
                 <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md border border-brand-indigo/10 px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                    <Zap size={10} className="text-brand-orange fill-brand-orange" /> {product.deliveryTime}
                 </div>
              </div>
              <div className="p-4 space-y-2 flex-1 flex flex-col">
                 <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-indigo-300">{product.brand}</p>
                    <h4 className="font-black text-sm line-clamp-1">{product.name}</h4>
                 </div>
                 <div className="flex items-center gap-2 mt-auto">
                    <span className="text-lg font-black italic">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-indigo-300 line-through">₹{product.originalPrice}</span>
                    )}
                 </div>
                 <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-indigo-50 border-2 border-brand-indigo rounded-xl py-2 text-[10px] font-black uppercase tracking-widest hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all flex items-center justify-center gap-2 mt-2"
                 >
                    <Plus size={14} /> Add to Cart
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-brand-indigo/80 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl border-l-4 border-brand-indigo flex flex-col"
            >
              <div className="p-6 border-b-2 border-indigo-50 flex items-center justify-between">
                <div>
                   <h2 className="text-2xl font-black uppercase tracking-tighter italic">My <span className="text-brand-orange">Swapkit</span></h2>
                   <p className="text-[10px] font-bold text-indigo-400 mt-1 uppercase">Items will reach you in 5 mins.</p>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 bg-indigo-50 rounded-full text-brand-indigo transition-colors">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                     <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center">
                        <ShoppingBag className="text-indigo-200" size={40} />
                     </div>
                     <p className="font-black uppercase tracking-widest text-indigo-300">Your kit is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 border-2 border-indigo-50 rounded-2xl">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl border border-indigo-100" referrerPolicy="no-referrer" />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-black text-sm line-clamp-1">{item.name}</h4>
                        <p className="text-xs font-black italic">₹{item.price}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 rounded-lg p-1">
                            <button onClick={() => removeFromCart(item.id)} className="p-1 hover:bg-white rounded-md transition-colors"><Minus size={14}/></button>
                            <span className="font-black text-xs">{item.quantity}</span>
                            <button onClick={() => addToCart(item)} className="p-1 hover:bg-white rounded-md transition-colors"><Plus size={14}/></button>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                         <p className="text-xs font-black">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t-4 border-brand-indigo bg-indigo-50 space-y-4">
                   <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-black uppercase text-indigo-400">
                        <span>Items Total</span>
                        <span>₹{cartTotal}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-black uppercase text-green-600">
                        <span>Delivery (5-Min Tracked)</span>
                        <span>FREE</span>
                      </div>
                      <div className="flex justify-between text-xl font-black uppercase tracking-tighter italic border-t-2 border-indigo-100 pt-2 mt-2">
                        <span>Grand Total</span>
                        <span className="text-brand-orange">₹{cartTotal}</span>
                      </div>
                   </div>
                   <button className="neo-button w-full py-5 text-lg flex items-center justify-center gap-3">
                      Initialize Drop <ChevronRight />
                   </button>
                   <p className="text-[8px] font-black text-center text-indigo-300 uppercase tracking-widest">
                      5-Min Exchange Protection Active
                   </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowAuthModal(false)}
               className="absolute inset-0 bg-brand-indigo/90 backdrop-blur-md"
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="relative bg-white w-full max-w-md p-8 md:p-12 rounded-[2.5rem] border-4 border-brand-indigo shadow-[10px_10px_0px_0px_#F97316]"
             >
                <button onClick={() => setShowAuthModal(false)} className="absolute top-6 right-6 p-2 bg-indigo-50 rounded-full text-brand-indigo transition-colors">
                  <X size={20} />
                </button>
                <div className="text-center space-y-4 mb-8">
                   <div className="w-16 h-16 bg-brand-orange rounded-2xl flex items-center justify-center mx-auto shadow-[4px_4px_0px_0px_#312E81]">
                      <User className="text-white" size={32} />
                   </div>
                   <h2 className="text-4xl font-black tracking-tighter uppercase italic">Join <span className="text-brand-orange">Swapzo</span></h2>
                   <p className="text-indigo-400 font-bold">Secure your 5-min delivery and instant returns.</p>
                </div>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-indigo-300 block ml-2">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="user@swapzo.network"
                        className="w-full bg-indigo-50 border-2 border-brand-indigo rounded-2xl p-4 font-bold text-sm focus:outline-none focus:ring-4 focus:ring-brand-orange/20 transition-all"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-indigo-300 block ml-2">Password</label>
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        className="w-full bg-indigo-50 border-2 border-brand-indigo rounded-2xl p-4 font-bold text-sm focus:outline-none focus:ring-4 focus:ring-brand-orange/20 transition-all"
                      />
                   </div>
                   <button className="neo-button w-full py-4 text-sm">
                      Login to Network
                   </button>
                   <div className="text-center py-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300">Or use biometric sync</p>
                   </div>
                   <button className="neo-button-secondary w-full py-4 text-sm rounded-2xl">
                      Create Account
                   </button>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Location Modal */}
      <AnimatePresence>
        {showLocationModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowLocationModal(false)}
               className="absolute inset-0 bg-brand-indigo/90 backdrop-blur-md"
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="relative bg-white w-full max-w-2xl overflow-hidden rounded-[2.5rem] border-4 border-brand-indigo shadow-[10px_10px_0px_0px_#F97316] flex flex-col md:flex-row h-[600px]"
             >
                <div className="flex-1 p-8 md:p-12 space-y-8 flex flex-col">
                   <button onClick={() => setShowLocationModal(false)} className="md:hidden absolute top-6 right-6 p-2 bg-indigo-50 rounded-full text-brand-indigo transition-colors">
                    <X size={20} />
                   </button>
                   <div className="space-y-3">
                      <div className="flex items-center gap-2 text-brand-orange">
                         <MapPin size={24} />
                         <span className="text-[10px] font-black uppercase tracking-widest italic">Precision Drop zone</span>
                      </div>
                      <h2 className="text-4xl font-black tracking-tighter uppercase italic leading-none">Select <br /> Location.</h2>
                   </div>

                   <div className="space-y-4">
                      <div className="relative">
                         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-300" size={18} />
                         <input 
                            type="text" 
                            placeholder="Search house, locality or landmark"
                            className="w-full bg-indigo-50 border-2 border-brand-indigo rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none"
                         />
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 ml-2">Recent drops</p>
                        <div className="p-4 bg-indigo-50/50 border-2 border-indigo-100 rounded-2xl hover:border-brand-indigo transition-all cursor-pointer">
                           <p className="text-sm font-black italic">Indiranagar Double Road</p>
                           <p className="text-xs font-bold text-indigo-300">B-402, Lotus Greens, Sector 150...</p>
                        </div>
                        <div className="p-4 bg-indigo-50/50 border-2 border-indigo-100 rounded-2xl hover:border-brand-indigo transition-all cursor-pointer">
                           <p className="text-sm font-black italic">HSR Layout Sector 2</p>
                           <p className="text-xs font-bold text-indigo-300">Work - WeWork Galaxy, MG Road</p>
                        </div>
                      </div>
                   </div>
                   
                   <button className="neo-button w-full py-5 text-sm mt-auto" onClick={() => setShowLocationModal(false)}>
                      Confirm Position
                   </button>
                </div>
                <div className="w-full md:w-1/2 bg-indigo-100 relative overflow-hidden">
                   {isLoaded ? (
                     <GoogleMap
                       mapContainerStyle={containerStyle}
                       center={markerPosition}
                       zoom={15}
                       onClick={onMapClick}
                       options={{
                         disableDefaultUI: true,
                         zoomControl: true,
                         styles: [
                           {
                             "featureType": "all",
                             "elementType": "labels.text.fill",
                             "stylers": [{"color": "#312E81"}]
                           },
                           {
                             "featureType": "water",
                             "elementType": "geometry",
                             "stylers": [{"color": "#e9e9e9"}]
                           }
                         ]
                       }}
                     >
                       <Marker position={markerPosition} />
                     </GoogleMap>
                   ) : (
                     <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-indigo-50">
                        <MapPin className="text-brand-orange mb-4 animate-bounce" size={48} />
                        <p className="text-xs font-black uppercase tracking-widest text-brand-indigo/40 italic">
                          {(import.meta as any).env.VITE_GOOGLE_MAPS_API_KEY 
                            ? 'Syncing Satellite Mesh (Check if Maps JS API is enabled)...' 
                            : 'Configure VITE_GOOGLE_MAPS_API_KEY'}
                        </p>
                        <div className="absolute inset-0 opacity-10 flex flex-wrap pointer-events-none">
                           {Array.from({ length: 40 }).map((_, i) => (
                             <div key={i} className="w-20 h-20 border border-brand-indigo/10" />
                           ))}
                        </div>
                     </div>
                   )}
                   <button onClick={() => setShowLocationModal(false)} className="hidden md:block absolute top-6 right-6 p-2 bg-white rounded-full text-brand-indigo shadow-lg hover:bg-indigo-50 transition-colors z-10 border-2 border-brand-indigo">
                     <X size={20} />
                   </button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
