
import React, { useState } from 'react';
import { Trash2, Newspaper, Settings, X, Edit3, Users, Ban, Terminal, ShieldCheck } from 'lucide-react';
import { Article, User } from '../types';

interface AdminPanelProps {
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  messages: any[];
  setMessages: any;
  missions: any[];
  setMissions: any;
  welcomeMessage: string;
  setWelcomeMessage: React.Dispatch<React.SetStateAction<string>>;
  customHtml: string;
  setCustomHtml: React.Dispatch<React.SetStateAction<string>>;
  siteConfig: any;
  setSiteConfig: any;
  userList: User[];
  setUserList: React.Dispatch<React.SetStateAction<User[]>>;
  onDelete: (id: string) => void;
  onEditCanvas: (article: Article) => void;
  onOpenEditor: (type?: Article['type']) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  articles, setArticles, userList, setUserList, welcomeMessage, setWelcomeMessage, onDelete, onEditCanvas, onOpenEditor
}) => {
  const [activeTab, setActiveTab] = useState<'mural' | 'members' | 'config'>('mural');

  const toggleBan = (userId: string) => {
    setUserList(prev => prev.map(u => {
      if (u.id === userId) {
        if (u.email === 'gabriel@pafeta.edu.br') return u;
        return { ...u, isBanned: !u.isBanned };
      }
      return u;
    }));
  };

  const toggleRole = (userId: string) => {
    setUserList(prev => prev.map(u => {
      if (u.id === userId) {
        if (u.email === 'gabriel@pafeta.edu.br') return u;
        return { ...u, role: u.role === 'redacao' ? 'student' : 'redacao' };
      }
      return u;
    }));
  };

  return (
    <div className="space-y-8 pb-20 max-w-7xl mx-auto animate-in fade-in">
      <div className="bg-yellow-400 p-2 rounded-[3.5rem] border-[6px] border-slate-900">
        <div className="bg-white rounded-[3rem] p-8 flex flex-col lg:flex-row items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-slate-900 text-yellow-400 rounded-2xl flex items-center justify-center rotate-3"><Terminal size={32}/></div>
            <h2 className="text-4xl font-sketch italic uppercase">Painel <span className="text-indigo-600">Admin</span></h2>
          </div>
          <div className="flex gap-2">
            {['mural', 'members', 'config'].map(t => (
              <button key={t} onClick={() => setActiveTab(t as any)} className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest ${activeTab === t ? 'bg-slate-900 text-white' : 'text-slate-400'}`}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {activeTab === 'members' && (
        <div className="bg-white p-12 rounded-[4rem] border-8 border-slate-900 space-y-8">
           <h3 className="text-5xl font-sketch italic">Membros</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {userList.map(u => (
                <div key={u.id} className={`flex items-center justify-between p-8 rounded-[3rem] border-4 ${u.isBanned ? 'bg-red-50 border-red-500' : 'bg-slate-50 border-slate-900'}`}>
                   <div>
                      <p className="font-black text-xl uppercase">{u.name}</p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase">{u.email} • {u.role}</p>
                   </div>
                   <div className="flex flex-col gap-2">
                      <button onClick={() => toggleRole(u.id)} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-[8px] font-black uppercase">Role</button>
                      <button onClick={() => toggleBan(u.id)} className="px-4 py-2 bg-red-600 text-white rounded-xl text-[8px] font-black uppercase">{u.isBanned ? 'Desbanir' : 'Banir'}</button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'mural' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map(art => (
            <div key={art.id} className="bg-white border-4 border-slate-900 rounded-[3rem] p-6 shadow-[10px_10px_0_0_#000] space-y-4">
              <h4 className="font-black text-xl uppercase truncate">{art.title}</h4>
              <div className="flex gap-2">
                 <button onClick={() => onEditCanvas(art)} className="flex-grow py-3 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase">Editar</button>
                 <button onClick={() => onDelete(art.id)} className="p-3 bg-red-50 text-red-600 rounded-xl"><Trash2 size={18}/></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'config' && (
        <div className="bg-white p-12 rounded-[4rem] border-8 border-slate-900 space-y-8">
           <textarea value={welcomeMessage} onChange={e => setWelcomeMessage(e.target.value)} className="w-full h-40 p-6 bg-slate-50 border-4 border-slate-100 rounded-3xl font-bold" />
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
