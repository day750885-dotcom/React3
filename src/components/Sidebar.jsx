import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusSquare, 
  Users, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';
import { cn } from '../utils/cn';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: PlusSquare, label: 'Create Post', path: '/create' },
    { icon: Users, label: 'Accounts', path: '/accounts' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside 
      className={cn(
        "glass-card h-full transition-all duration-300 flex flex-col z-50",
        isOpen ? "w-64" : "w-20"
      )}
    >
      <div className="p-6 flex items-center justify-between">
        <div className={cn("flex items-center gap-3 overflow-hidden", !isOpen && "justify-center")}>
          <div className="bg-primary p-2 rounded-lg flex-shrink-0">
            <Zap size={20} className="text-white fill-white" />
          </div>
          {isOpen && <span className="font-bold text-xl tracking-tight">ZynkPost</span>}
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex p-1 hover:bg-white/10 rounded-md transition-colors"
        >
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group",
              isActive 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "text-text-muted hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={20} className={cn("flex-shrink-0", !isOpen && "mx-auto")} />
            {isOpen && <span className="font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button className={cn(
          "flex items-center gap-4 px-4 py-3 w-full rounded-xl text-text-muted hover:bg-red-500/10 hover:text-red-500 transition-all duration-200",
          !isOpen && "justify-center"
        )}>
          <LogOut size={20} />
          {isOpen && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
