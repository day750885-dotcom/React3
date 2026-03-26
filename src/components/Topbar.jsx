import React from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';

const Topbar = ({ toggleSidebar }) => {
  return (
    <header className="h-20 glass-card border-t-0 border-x-0 flex items-center justify-between px-8 z-40">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 hover:bg-white/10 rounded-lg"
        >
          <Menu size={20} />
        </button>
        <div className="relative max-w-md w-full hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
          <input 
            type="text" 
            placeholder="Search posts, analytics..." 
            className="input-field w-full pl-10"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full relative text-text-muted hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-bg-dark"></span>
        </button>
        
        <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
        
        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold group-hover:text-primary transition-colors">Ibrahim Issa</p>
            <p className="text-xs text-text-muted">Pro Plan</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-accent/30 flex items-center justify-center border border-white/10 overflow-hidden group-hover:border-primary/50 transition-all">
            <User size={24} className="text-text-muted" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
