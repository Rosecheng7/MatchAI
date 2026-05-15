import React from 'react';
import { Search, Bell, MessageSquare, User } from 'lucide-react';

const TopBar: React.FC = () => {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 bg-white/80 backdrop-blur-xl z-40 px-8 flex justify-between items-center shadow-sm">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            className="w-full pl-12 pr-4 py-2 bg-slate-100 rounded-full border-none focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 text-sm transition-all" 
            placeholder="Search influencers, niches, or keywords..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="hover:bg-slate-100 rounded-full p-2 transition-all duration-300 relative">
          <Bell className="text-slate-500 w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
        </button>
        <button className="hover:bg-slate-100 rounded-full p-2 transition-all duration-300">
          <MessageSquare className="text-slate-500 w-5 h-5" />
        </button>
        <div className="h-8 w-px bg-slate-200 mx-2"></div>
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold font-headline leading-tight">Alex Rivera</p>
            <p className="text-[10px] text-slate-500 font-label">Brand Manager</p>
          </div>
          <div className="w-8 h-8 rounded-full border border-slate-200 overflow-hidden bg-slate-100 flex items-center justify-center shadow-sm">
            <img 
              src="https://api.dicebear.com/7.x/lorelei/svg?seed=Alex&backgroundColor=f2d3b1" 
              alt="Alex Rivera" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
