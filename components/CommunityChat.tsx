
import React, { useState, useRef, useEffect } from 'react';
import { Send, X, MessageCircle, Sparkles, Lightbulb, Upload, Loader2, Paperclip, Reply, Zap, UserMinus, Ghost, FileImage, FileVideo, Ban } from 'lucide-react';
import { CommunityMessage } from '../types';
import { PAFETA_STICKERS } from '../constants';

interface CommunityChatProps {
  currentUser: { name: string; isAdmin: boolean; email: string; isBanned?: boolean } | null;
  messages: CommunityMessage[];
  onSendMessage: (msg: CommunityMessage) => void;
  onOpenLogin: () => void;
}

const COLORS = ['text-blue-600', 'text-rose-600', 'text-amber-600', 'text-emerald-600', 'text-slate-900', 'text-orange-600'];

const CommunityChat: React.FC<CommunityChatProps> = ({ currentUser, messages, onSendMessage, onOpenLogin }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'ideas'>('chat');
  const [input, setInput] = useState('');
  const [pendingFile, setPendingFile] = useState<{ type: 'image' | 'video', url: string } | null>(null);
  const [replyTo, setReplyTo] = useState<CommunityMessage | null>(null);
  const [recipient, setRecipient] = useState<string | null>(null);
  const [showStickers, setShowStickers] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeTab]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      const type = file.type.startsWith('image') ? 'image' : 'video';
      setPendingFile({ type: type as any, url: reader.result as string });
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSend = (textInput: string = input, sticker: string | null = null) => {
    if (!currentUser) {
      onOpenLogin();
      return;
    }
    
    if (currentUser.isBanned) {
       alert("Você foi banido e não pode enviar mensagens.");
       return;
    }
    if (!textInput.trim() && !pendingFile && !sticker) return;

    const newMessage: CommunityMessage = {
      id: Date.now().toString(),
      userName: currentUser.name,
      userEmail: currentUser.email,
      text: sticker ? '' : textInput.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAdmin: currentUser.isAdmin,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      replyTo: replyTo ? { id: replyTo.id, userName: replyTo.userName, text: replyTo.text || replyTo.sticker || 'Arquivo' } : undefined,
      recipientName: recipient || undefined,
      sticker: sticker || undefined,
      attachment: pendingFile || undefined
    };

    onSendMessage(newMessage);
    setInput('');
    setPendingFile(null);
    setReplyTo(null);
    setShowStickers(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const chatMessages = messages.filter(m => {
    if (activeTab === 'ideas') return m.isAdmin && m.text.includes('#ideia');
    
    if (m.recipientName) {
      if (!currentUser) return false;
      const isForMe = m.recipientName === currentUser.name;
      const amIAuthor = m.userName === currentUser.name;
      
      if (recipient) {
         return (isForMe && m.userName === recipient) || (amIAuthor && m.recipientName === recipient);
      }
      return isForMe || amIAuthor;
    }

    if (recipient) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto h-[80vh] flex flex-col bg-white rounded-[3rem] shadow-2xl border-4 border-slate-900 overflow-hidden relative">
      <div className="bg-slate-900 p-6 text-yellow-400 border-b-4 border-yellow-400 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-400 text-slate-900 rounded-2xl flex items-center justify-center border-2 border-slate-900 shadow-lg">
            <MessageCircle size={28} />
          </div>
          <div>
            <h2 className="font-sketch text-2xl italic">Comunidade Pafeta</h2>
            {recipient && (
              <span className="text-[8px] bg-red-500 text-white px-2 py-0.5 rounded-full font-black uppercase flex items-center gap-1 mt-1">
                <Ghost size={10}/> PV com {recipient}
              </span>
            )}
          </div>
        </div>
        <div className="flex bg-white/10 p-1 rounded-xl">
          <button onClick={() => { setActiveTab('chat'); setRecipient(null); }} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${activeTab === 'chat' ? 'bg-yellow-400 text-slate-900' : 'text-yellow-400/50'}`}>Chat</button>
          <button onClick={() => setActiveTab('ideas')} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${activeTab === 'ideas' ? 'bg-yellow-400 text-slate-900' : 'text-yellow-400/50'}`}>Ideias</button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto p-8 space-y-6 bg-slate-50 no-scrollbar">
        {chatMessages.length === 0 && (
           <div className="h-full flex flex-col items-center justify-center text-slate-300 opacity-50">
              <Ghost size={64}/>
              <p className="font-sketch mt-4">Ninguém por aqui ainda...</p>
           </div>
        )}
        {chatMessages.map((msg) => (
          <div key={msg.id} className={`flex flex-col group animate-in slide-in-from-bottom-2 ${msg.userEmail === currentUser?.email ? 'items-end' : 'items-start'}`}>
            <div className={`flex items-center gap-2 mb-1 ${msg.userEmail === currentUser?.email ? 'flex-row-reverse' : ''}`}>
              <button 
                onClick={() => msg.userName !== currentUser?.name && setRecipient(msg.userName)}
                className={`text-[9px] font-black uppercase tracking-widest hover:underline ${msg.color}`}
              >
                {msg.userName}
              </button>
              {msg.isAdmin && <span className="bg-slate-900 text-[6px] text-yellow-400 px-1.5 py-0.5 rounded uppercase font-black">Staff</span>}
              {msg.recipientName && <span className="text-[7px] text-red-500 font-black uppercase px-1 border border-red-200 rounded">PV</span>}
            </div>

            {msg.replyTo && (
              <div className="text-[9px] mb-[-4px] p-2 bg-slate-200/40 rounded-t-2xl max-w-[70%] italic border-l-4 border-slate-300 flex items-center gap-2">
                <Reply size={10} className="text-slate-400" />
                <div className="truncate"><strong>{msg.replyTo.userName}:</strong> {msg.replyTo.text}</div>
              </div>
            )}

            <div className="flex items-center gap-3 max-w-[85%]">
              <div className={`p-4 rounded-[2rem] shadow-sm border-4 ${
                msg.userEmail === currentUser?.email 
                  ? 'bg-yellow-400 border-slate-900 text-slate-900 rounded-tr-none' 
                  : 'bg-white border-slate-900 text-slate-700 rounded-tl-none'
              }`}>
                {msg.sticker ? (
                  <span className="text-7xl block transform hover:scale-110 transition-transform cursor-pointer">{msg.sticker}</span>
                ) : (
                  <>
                    {msg.attachment && (
                      <div className="mb-3 rounded-2xl overflow-hidden border-2 border-black/10 bg-black/5">
                        {msg.attachment.type === 'image' ? <img src={msg.attachment.url} className="max-h-64 w-full object-contain" /> : <video src={msg.attachment.url} controls className="max-h-64 w-full" />}
                      </div>
                    )}
                    {msg.text && <p className="text-sm font-bold">{msg.text}</p>}
                  </>
                )}
                <div className="mt-1 text-[7px] font-black uppercase opacity-40 text-right">{msg.timestamp}</div>
              </div>
              
              <button onClick={() => setReplyTo(msg)} className="opacity-0 group-hover:opacity-100 p-2 bg-slate-900 text-white rounded-full transition-all shadow-lg"><Reply size={12}/></button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-white border-t-8 border-slate-900 space-y-4">
        {currentUser?.isBanned ? (
           <div className="bg-red-50 p-4 rounded-2xl border-4 border-red-100 flex items-center gap-4 text-red-600">
              <Ban size={24}/>
              <p className="text-xs font-black uppercase">Você foi banido e não pode participar da comunidade.</p>
           </div>
        ) : (
          <>
            {replyTo && (
              <div className="flex items-center justify-between bg-indigo-50 p-4 rounded-2xl border-4 border-indigo-100 animate-in slide-in-from-bottom-2">
                 <div className="flex items-center gap-3 truncate">
                   <Reply size={14} className="text-indigo-600" />
                   <p className="text-[10px] font-bold text-indigo-900 truncate">Respondendo a <strong>{replyTo.userName}</strong>: {replyTo.text || 'Figurinha'}</p>
                 </div>
                 <button onClick={() => setReplyTo(null)} className="p-2 text-indigo-400 hover:text-indigo-600"><X size={16}/></button>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <button onClick={() => setShowStickers(!showStickers)} className={`w-14 h-14 rounded-2xl border-4 transition-all flex items-center justify-center ${showStickers ? 'bg-indigo-600 border-slate-900 text-white' : 'bg-slate-100 border-slate-100 text-slate-400'}`}><Zap size={24}/></button>
                <button onClick={() => fileInputRef.current?.click()} className="w-14 h-14 rounded-2xl border-4 bg-slate-100 border-slate-100 text-slate-400 hover:border-slate-300 transition-all flex items-center justify-center">
                  {isUploading ? <Loader2 className="animate-spin" size={24}/> : <Paperclip size={24}/>}
                  <input ref={fileInputRef} type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
                </button>
              </div>

              <div className="flex-grow relative">
                <input 
                  type="text" 
                  value={input} 
                  onChange={(e) => setInput(e.target.value)} 
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={recipient ? `Mensagem para ${recipient}...` : "O que manda?"} 
                  className="w-full h-14 bg-slate-100 border-4 border-slate-100 rounded-2xl px-6 text-sm font-bold outline-none focus:border-yellow-400 transition-all shadow-inner" 
                />
                {recipient && (
                  <button onClick={() => setRecipient(null)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-red-500 bg-red-100 rounded-xl hover:bg-red-200 transition-all">
                    <UserMinus size={16}/>
                  </button>
                )}
              </div>

              <button onClick={() => handleSend()} className="w-14 h-14 bg-slate-900 text-yellow-400 rounded-2xl shadow-[5px_5px_0_0_#eab308] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0_0_#eab308] transition-all flex items-center justify-center">
                <Send size={24} className="ml-1"/>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CommunityChat;
