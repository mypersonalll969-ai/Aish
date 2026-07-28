import React from 'react';
import { 
  LayoutDashboard, 
  Store, 
  Package, 
  Calendar, 
  CreditCard, 
  Megaphone, 
  BarChart3, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';

export type NavTab = 
  | 'dashboard' 
  | 'storefront' 
  | 'products' 
  | 'services' 
  | 'payments' 
  | 'marketing' 
  | 'analytics' 
  | 'ai-studio' 
  | 'admin';

interface NavigationTabsProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'storefront' as NavTab, label: 'Bio Store', icon: Store, badge: 'Live' },
    { id: 'products' as NavTab, label: 'Products', icon: Package },
    { id: 'services' as NavTab, label: '1:1 Calls', icon: Calendar },
    { id: 'payments' as NavTab, label: 'UPI & GST', icon: CreditCard },
    { id: 'marketing' as NavTab, label: 'Marketing', icon: Megaphone },
    { id: 'analytics' as NavTab, label: 'Analytics', icon: BarChart3 },
    { id: 'ai-studio' as NavTab, label: 'AI Studio', icon: Sparkles, highlight: true },
    { id: 'admin' as NavTab, label: 'Admin', icon: ShieldCheck },
  ];

  return (
    <nav className="w-full bg-slate-900/90 border-b border-slate-800 px-4 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto flex items-center gap-1 min-w-max py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 relative ${
                isActive
                  ? 'bg-purple-600/90 text-white shadow-lg shadow-purple-600/20'
                  : tab.highlight
                  ? 'bg-purple-950/40 text-purple-300 hover:bg-purple-900/50 border border-purple-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : tab.highlight ? 'text-purple-400' : ''}`} />
              <span>{tab.label}</span>

              {tab.badge && (
                <span className="ml-1 text-[9px] px-1.5 py-0.2 rounded-full font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {tab.badge}
                </span>
              )}

              {tab.highlight && !isActive && (
                <span className="ml-1 text-[9px] px-1.5 py-0.2 rounded-full font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white animate-pulse">
                  AI
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
