import React from 'react';
import { View } from '../types';
import { 
  LayoutDashboard, 
  BarChart3, 
  Search, 
  FileText, 
  Handshake, 
  Settings, 
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'product-analysis', label: 'Product Analysis', icon: BarChart3 },
    { id: 'match-reports', label: 'Influencer Marketplace', icon: FileText },
    { id: 'campaigns', label: 'Campaigns', icon: Handshake },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-50 border-r border-slate-200 flex flex-col py-6 px-4 z-50">
      <div className="mb-10 px-4 flex items-center gap-3">
        <div className="w-8 h-8 primary-gradient rounded-lg flex items-center justify-center">
          <Sparkles className="text-white w-4 h-4" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 font-headline">MatchAI</h1>
          <p className="text-[10px] uppercase tracking-wider font-medium text-slate-500 mt-1">Precision Intelligence</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                isActive 
                  ? 'text-blue-700 font-bold border-r-2 border-blue-700 bg-blue-50/50' 
                  : 'text-slate-500 hover:bg-slate-200/50'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-700' : 'text-slate-500'}`} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-slate-200/60 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200 text-slate-500 hover:bg-slate-200/50 text-left">
          <Settings className="w-5 h-5" />
          <span className="font-medium text-sm">Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200 text-slate-500 hover:bg-slate-200/50 text-left">
          <HelpCircle className="w-5 h-5" />
          <span className="font-medium text-sm">Support</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
