import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { BrandDashboard } from './components/BrandDashboard';
import { CustomerPortal } from './components/CustomerPortal';
import { RiderApp } from './components/RiderApp';
import { QuickCommerceStore } from './components/QuickCommerceStore';
import { X } from './components/Icons';

type View = 'landing' | 'brand' | 'customer' | 'rider' | 'store';

export default function App() {
  const [view, setView] = useState<View>('landing');

  const renderView = () => {
    switch (view) {
      case 'brand':
        return <BrandDashboard />;
      case 'customer':
        return <CustomerPortal />;
      case 'rider':
        return <RiderApp />;
      case 'store':
        return <QuickCommerceStore />;
      default:
        return <LandingPage onJoin={setView} />;
    }
  };

  return (
    <div className="relative">
      {view !== 'landing' && (
        <button 
          onClick={() => setView('landing')}
          className="fixed top-6 right-6 z-[100] p-3 bg-brand-orange text-white rounded-2xl border-4 border-brand-indigo shadow-[4px_4px_0px_0px_rgba(49,46,129,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          title="Back to Home"
        >
          <X className="w-5 h-5 stroke-[4]" />
        </button>
      )}
      {renderView()}
    </div>
  );
}

