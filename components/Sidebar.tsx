
import React, { useState } from 'react';
import { 
  Home, Newspaper, PenTool, Tv, Mic, Rocket, 
  MessageSquare, LayoutDashboard, PlusCircle, Search, 
  X, ChevronLeft, ChevronRight, GraduationCap,
  Trophy, User as UserIcon, LogIn, LogOut
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  currentView: string;
  onNavigate: (view: any) => void;
  onOpenLogin: () => void;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, onClose, user, currentView, onNavigate, onOpenLogin, onLogout, searchQuery, onSearchChange 
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'news', icon: Newspaper, label: 'Notícias' },
    { id: 'blog', icon: PenTool, label: 'Blog' },
    { id: 'webseries', icon: Tv, label: 'Pafeta TV' },
    { id: 'podcast', icon: Mic, label: 'Pafeta Cast' },
    { id: 'future', icon: Rocket, label: 'Sala do Futuro' },
    { id: 'community', icon: MessageSquare, label: 'Chat da Galera' },
  ];

  const sidebarWidth = isCollapsed ? 'w-[100px]' : 'w-[300px]';

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] lg:hidden animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      <aside 
        className={`fixed top-0 left-0 h-full ${sidebarWidth} bg-white border-r-8 border-slate-900 z-[101] transition-all duration-500 ease-in-out transform 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:sticky lg:top-0`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} border-b-2 border-slate-100 mb-6`}>
            {!isCollapsed && (
              <div className="flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                <div className="w-10 h-10 bg-yellow-400 rounded-xl border-4 border-slate-900 flex items-center justify-center shadow-[3px_3px_0_0_#000]">
                  <Newspaper size={20} />
                </div>
                <h2 className="font-sketch text-xl italic tracking-tighter">Pafeta</h2>
              </div>
            )}
            
            <button 
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
                else setIsCollapsed(!isCollapsed);
              }}
              className="p-3 bg-slate-900 text-yellow-400 rounded-2xl hover:scale-110 transition-all shadow-md"
            >
              {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          </div>

          <div className="flex-grow flex flex-col px-4 space-y-6 overflow-y-auto no-scrollbar">
            {!isCollapsed ? (
              <div className="relative group animate-in slide-in-from-left-4">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-yellow-500 transition-colors">
                  <Search size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder="Buscar..." 
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-100 border-4 border-transparent focus:border-yellow-400 rounded-2xl text-xs font-bold outline-none transition-all shadow-inner"
                />
              </div>
            ) : (
              <button onClick={() => setIsCollapsed(false)} className="flex justify-center p-4 bg-slate-100 rounded-2xl text-slate-400 hover:text-yellow-500 transition-all">
                <Search size={24} />
              </button>
            )}

            <div className={`p-2 bg-white border-4 border-slate-900 rounded-[3rem] shadow-[6px_6px_0_0_#000] hover:-translate-y-1 transition-all flex flex-col gap-2 ${isCollapsed ? 'items-center' : 'mx-2'}`}>
              {user ? (
                <>
                  <button 
                    onClick={() => onNavigate('profile')}
                    className={`flex items-center gap-4 p-2 w-full text-left ${isCollapsed ? 'justify-center' : ''}`}
                  >
                    <div className="w-14 h-14 bg-indigo-600 rounded-full border-4 border-white flex items-center justify-center text-white font-black shrink-0 overflow-hidden shadow-sm">
                      {user.photoUrl ? (
                        <img src={user.photoUrl} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl uppercase">{user.name.charAt(0)}</span>
                      )}
                    </div>
                    {!isCollapsed && (
                      <div className="overflow-hidden animate-in fade-in">
                        <p className="font-black text-[11px] uppercase truncate text-slate-900 leading-tight">
                          {user.name} {user.role === 'redacao' ? '(ADMIN)' : ''}
                        </p>
                        <div className="flex items-center gap-1.5 text-yellow-600 mt-1">
                          <Trophy size={14} className="shrink-0" />
                          <span className="text-[10px] font-black">{user.points ?? 0} pts</span>
                        </div>
                      </div>
                    )}
                  </button>
                  
                  {/* Botão de Sair em Destaque */}
                  {!isCollapsed && (
                    <button 
                      onClick={onLogout}
                      className="mx-2 mb-2 py-2 bg-red-50 text-red-600 rounded-2xl font-black uppercase text-[8px] flex items-center justify-center gap-2 border-2 border-red-100 hover:bg-red-600 hover:text-white transition-all shadow-sm"
                    >
                      <LogOut size={12} /> Sair da Conta
                    </button>
                  )}
                </>
              ) : (
                <button 
                  onClick={onOpenLogin}
                  className="flex items-center justify-center gap-3 p-4 w-full"
                >
                  <LogIn size={20} className="text-slate-400" />
                  {!isCollapsed && <span className="text-[10px] font-black uppercase text-slate-900">Entrar</span>}
                </button>
              )}
            </div>

            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-4 px-4'} py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all group 
                  ${currentView === item.id ? 'bg-slate-900 text-yellow-400 shadow-[4px_4px_0_0_#eab308]' : 'text-slate-500 hover:bg-slate-100'}`}
                  title={isCollapsed ? item.label : ''}
                >
                  <item.icon size={22} className={currentView === item.id ? 'text-yellow-400' : 'text-slate-400 group-hover:text-slate-900'} />
                  {!isCollapsed && <span className="animate-in slide-in-from-left-2">{item.label}</span>}
                </button>
              ))}

              {user?.role === 'redacao' && (
                <div className={`pt-6 mt-6 border-t-4 border-dashed border-slate-100 space-y-2`}>
                  {!isCollapsed && <p className="px-4 text-[8px] font-black uppercase text-slate-300 tracking-[0.4em] mb-4">Redação</p>}
                  <button
                    onClick={() => onNavigate('admin')}
                    className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-4 px-4'} py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${currentView === 'admin' ? 'bg-red-600 text-white shadow-[4px_4px_0_0_#000]' : 'text-red-500 hover:bg-red-50'}`}
                    title={isCollapsed ? 'Painel Admin' : ''}
                  >
                    <LayoutDashboard size={22} />
                    {!isCollapsed && <span>Painel Admin</span>}
                  </button>
                </div>
              )}
            </nav>
          </div>

          <div className={`p-6 border-t-2 border-slate-100 flex ${isCollapsed ? 'justify-center' : 'items-center gap-2'} text-[8px] font-black uppercase text-slate-300`}>
            <GraduationCap size={isCollapsed ? 24 : 14} />
            {!isCollapsed && <span>Escola Oficial</span>}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
