
import React from 'react';
import { Home, Newspaper, PenTool, MessageSquare } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  onNavigate: (view: any) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'news', icon: Newspaper, label: 'Jornal' },
    { id: 'blog', icon: PenTool, label: 'Blog' },
    { id: 'community', icon: MessageSquare, label: 'Chat' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-slate-900 z-[45] lg:hidden pb-safe">
      <div className="flex justify-around items-center h-20 px-2">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
                isActive ? 'text-slate-900 -translate-y-1' : 'text-slate-400'
              }`}
            >
              <div className={`p-2 rounded-xl transition-all ${
                isActive ? 'bg-yellow-400 shadow-[4px_4px_0_0_#000] border-2 border-slate-900' : ''
              }`}>
                <item.icon size={isActive ? 24 : 22} strokeWidth={isActive ? 3 : 2} />
              </div>
              <span className={`text-[8px] font-black uppercase mt-1 tracking-widest ${
                isActive ? 'opacity-100' : 'opacity-60'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
