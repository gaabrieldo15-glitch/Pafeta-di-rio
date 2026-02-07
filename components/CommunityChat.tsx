
import React, { useState, useRef, useEffect } from 'react';
import { Send, Hash, Info, ImageIcon, Video, X, ShieldAlert, MessageCircle, Sparkles, Lightbulb } from 'lucide-react';
import { CommunityMessage } from '../types';

interface CommunityChatProps {
  currentUser: { name: string; isAdmin: boolean; email: string; isBanned?: boolean } | null;
  messages: CommunityMessage[];
  onSendMessage: (msg: CommunityMessage) => void;
  onOpenLogin: () => void;
}

const COLORS = ['text-blue-600', 'text-rose-600', 'text-amber-600', 'text-emerald-600', 'text-slate-900', 'text-orange-600'];
const NOTE_COLORS = ['bg-yellow-200', 'bg-blue-200', 'bg-green-200', 'bg-pink-200', 'bg-purple-200'];

const CommunityChat: React.FC<CommunityChatProps> = ({ currentUser, messages, onSendMessage, onOpenLogin }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'ideas'>('chat');
  const [input, setInput] = useState('');
  const [pendingFile, setPendingFile] = useState<{ type: 'image' | 'video', url: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeTab]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !pendingFile) || !currentUser || currentUser.isBanned) return;

    const newMessage: CommunityMessage = {
      id: Date.now().toString(),
      userName: currentUser.name,
      text: input.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAdmin: currentUser.isAdmin,
      color: activeTab === 'ideas' ? NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)] : COLORS[Math.floor(Math.random() * COLORS.length)],
      attachment: pendingFile || undefined
    };

    onSendMessage(newMessage);
    setInput('');
    setPendingFile(null);
  };

  const simulateUpload = (type: 'image' | 'video') => {
    if (currentUser?.isBanned) return;
    const url = type === 'image' 
      ? `https://picsum.photos/seed/${Math.random()}/600/400`
      : `https://picsum.photos/seed/${Math.random()}/400/225`;
    setPendingFile({ type, url });
  };

  const chatMessages = messages.filter(m => !m.color.startsWith('bg-'));
  const ideasMessages = messages.filter(m => m.color.startsWith('bg-'));

  return (
    <div className="max-w-5xl mx-auto h-[80vh] flex flex-col bg-white rounded-[3.5rem] shadow-2xl border-4 border-slate-900 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-slate-900 p-8 text-yellow-400 border-b-4 border-yellow-400">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-yellow-400 text-slate-900 rounded-[1.5rem] flex items-center justify-center shadow-xl -rotate-3 border-2 border-slate-900">
              {activeTab === 'chat' ? <Hash size={32} /> : <Lightbulb size={32}/>}
            </div>
            <div>
              <h2 className="font-sketch text-4xl font-black italic">{activeTab === 'chat' ? 'Comunidade' : 'Mural de Ideias'}</h2>
              <p className="text-[10px] text-yellow-400/70 font-black tracking-[0.3em] uppercase">Espaço dos alunos do Pafeta</p>
            </div>
          </div>
          <div className="flex bg-white/10 p-1.5 rounded-2xl border border-white/10">
            <button onClick={() => setActiveTab('chat')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 transition-all ${activeTab === 'chat' ? 'bg-yellow-400 text-slate-900 shadow-lg' : 'text-yellow-400/50 hover:text-yellow-400'}`}>
              <MessageCircle size={14}/> Bate-papo
            </button>
            <button onClick={() => setActiveTab('ideas')} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 transition-all ${activeTab === 'ideas' ? 'bg-yellow-400 text-slate-900 shadow-lg' : 'text-yellow-400/50 hover:text-yellow-400'}`}>
              <Sparkles size={14}/> Mural de Ideias
            </button>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className={`flex-grow overflow-y-auto p-10 ${activeTab === 'ideas' ? 'bg-[#f4f1ea] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 content-start' : 'bg-slate-50/50 space-y-8'}`}>
        {activeTab === 'chat' ? (
          <>
            {chatMessages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-slate-300 gap-4 opacity-50">
                <MessageCircle size={64}/>
                <p className="font-sketch text-2xl italic">Silêncio no corredor...</p>
              </div>
            )}
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.userName === currentUser?.name ? 'items-end' : 'items-start'}`}>
                <div className={`flex items-center gap-3 mb-2 px-1 ${msg.userName === currentUser?.name ? 'flex-row-reverse' : ''}`}>
                  <span className={`text-[11px] font-black uppercase tracking-widest ${msg.color}`}>{msg.userName}</span>
                  {msg.isAdmin && <span className="bg-slate-900 text-[9px] text-yellow-400 px-2 py-0.5 rounded-lg font-black uppercase">STAFF</span>}
                </div>
                <div className={`group relative p-5 rounded-[2rem] shadow-sm border-2 max-w-[80%] transition-all ${
                  msg.userName === currentUser?.name ? 'bg-yellow-400 border-yellow-500 text-slate-900 rounded-tr-none' : 'bg-white border-slate-200 text-slate-700 rounded-tl-none'
                }`}>
                  <p className="leading-relaxed font-medium">{msg.text}</p>
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            {ideasMessages.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-300 gap-4 opacity-50">
                <Lightbulb size={64}/>
                <p className="font-sketch text-2xl italic">Nenhuma pauta sugerida ainda.</p>
              </div>
            )}
            {ideasMessages.map((msg) => (
              <div key={msg.id} className={`${msg.color} p-6 rounded-lg shadow-xl border-t-8 border-black/10 transform rotate-[${(Math.random()*4-2).toFixed(1)}deg] hover:scale-105 transition-all animate-in zoom-in duration-300`}>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[9px] font-black uppercase text-black/40 tracking-widest">{msg.userName}</span>
                  <Lightbulb size={16} className="text-black/20" />
                </div>
                <p className="font-sketch text-lg leading-tight text-slate-900">"{msg.text}"</p>
                <div className="mt-4 text-right">
                  <span className="text-[8px] font-bold text-black/30">{msg.timestamp}</span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      <div className="p-8 bg-white border-t-4 border-slate-100">
        {!currentUser ? (
          <div className="text-center py-4"><button onClick={onOpenLogin} className="bg-yellow-400 text-slate-900 px-12 py-4 rounded-[2rem] font-black uppercase text-xs shadow-2xl border-2 border-slate-900">Faça login para postar</button></div>
        ) : (
          <form onSubmit={handleSend} className="flex gap-4">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder={activeTab === 'chat' ? "Fale com a galera..." : "Sugira uma ideia de pauta para o jornal..."} className="flex-grow bg-slate-50 border-4 border-slate-100 rounded-[2rem] px-8 py-5 text-lg font-bold outline-none focus:border-yellow-400 transition-all" />
            <button type="submit" disabled={!input.trim()} className="bg-slate-900 text-yellow-400 px-8 rounded-[2rem] shadow-2xl disabled:opacity-50 hover:bg-black transition-all"><Send size={28} /></button>
          </form>
        )}
      </div>
    </div>
  );
};

export default CommunityChat;
