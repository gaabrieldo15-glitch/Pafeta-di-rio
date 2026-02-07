
import React, { useState, useEffect } from 'react';
import { Search, Menu, Newspaper, Bell, ExternalLink, ArrowRight, User as UserIcon, LogOut, LayoutDashboard, MessageCircle, PlayCircle, BookOpen, PenTool, Image as ImageIcon, Video, X, CheckCircle, PlusCircle, PenLine, ListChecks, Type, FileText, Music, Hash, Send, Upload, Square, ChevronDown, Star, Sparkles, HelpCircle, Mic, Tv } from 'lucide-react';
import { MOCK_ARTICLES, INITIAL_STAFF } from './constants';
import { Article, Category, User, ContentBlock, Episode, Season, CommunityMessage } from './types';
import ArticleCard from './components/ArticleCard';
import ChatAssistant from './components/ChatAssistant';
import LoginModal from './components/LoginModal';
import AdminPanel from './components/AdminPanel';
import CommunityChat from './components/CommunityChat';
import Carousel from './components/Carousel';

const App: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES);
  const [staffList, setStaffList] = useState<User[]>(() => {
    const saved = localStorage.getItem('pafeta_members');
    return saved ? JSON.parse(saved) : INITIAL_STAFF;
  });
  const [messages, setMessages] = useState<CommunityMessage[]>(() => {
    const saved = localStorage.getItem('pafeta_chat');
    return saved ? JSON.parse(saved) : [];
  });

  const [editionDate, setEditionDate] = useState('FEVEREIRO 2026');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<Season | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'home' | 'admin' | 'community' | 'blog' | 'activities' | 'webseries' | 'opinion' | 'podcast'>('home');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('pafeta_members', JSON.stringify(staffList));
  }, [staffList]);

  useEffect(() => {
    localStorage.setItem('pafeta_chat', JSON.stringify(messages));
  }, [messages]);

  const handleLogin = (u: User, isNewRegistration: boolean) => {
    if (isNewRegistration) {
      const newUser = { ...u, createdAt: Date.now() };
      setStaffList(prev => [...prev, newUser]);
      setUser(newUser);
    } else {
      const existingUser = staffList.find(s => s.email.toLowerCase() === u.email.toLowerCase());
      if (existingUser) {
        setUser(existingUser);
        if (existingUser.role === 'admin' || existingUser.role === 'teacher') setView('admin');
      }
    }
    setShowLoginModal(false);
  };

  const handleSendMessage = (msg: CommunityMessage) => setMessages(prev => [...prev, msg]);

  const navigateTo = (newView: typeof view) => {
    setView(newView);
    setSelectedArticle(null);
    setSelectedEpisode(null);
    setSelectedSeason(null);
    setSubmitted(false);
  };

  const renderBlock = (block: ContentBlock) => {
    switch (block.type) {
      case 'heading':
        return <h2 key={block.id} className="text-4xl sm:text-6xl font-sketch italic text-slate-900 mt-12 mb-6 leading-tight">{block.value}</h2>;
      case 'paragraph':
        return <p key={block.id} className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-serif mb-8">{block.value}</p>;
      case 'question':
        return (
          <div key={block.id} className="bg-yellow-50 p-8 rounded-[2rem] border-l-8 border-yellow-400 my-8 shadow-sm">
            <p className="text-2xl font-black text-slate-900">{block.value}</p>
          </div>
        );
      case 'choices':
        return (
          <div key={block.id} className="space-y-4 my-8 pl-4">
            {block.options?.map((opt, i) => (
              <label key={i} className="flex items-center gap-4 p-5 bg-white border-2 border-slate-100 rounded-2xl cursor-pointer hover:border-yellow-400 hover:bg-yellow-50 transition-all shadow-sm">
                <input type="radio" name={block.id} className="w-6 h-6 accent-yellow-400" />
                <span className="text-xl font-bold text-slate-700">{opt}</span>
              </label>
            ))}
          </div>
        );
      case 'textInput':
        return (
          <div key={block.id} className="my-8">
            <textarea className="w-full p-8 bg-slate-50 border-4 border-dashed border-slate-200 rounded-[2rem] text-xl font-serif outline-none focus:border-yellow-400" rows={4} placeholder="Sua resposta aqui..." />
          </div>
        );
      case 'image':
        return (
          <div key={block.id} className="my-12 rounded-[3rem] border-4 border-slate-900 overflow-hidden shadow-2xl">
            <img src={block.value} className="w-full h-auto" />
          </div>
        );
      case 'audio':
        return (
          <div key={block.id} className="my-10 p-10 bg-slate-900 rounded-[3rem] border-4 border-yellow-400 shadow-2xl flex flex-col items-center gap-6 animate-in zoom-in">
            <div className="w-24 h-24 bg-yellow-400 text-slate-900 rounded-[2rem] flex items-center justify-center shadow-xl -rotate-6">
              <Mic size={48} />
            </div>
            <div className="text-center w-full">
               <h4 className="text-yellow-400 font-sketch text-2xl mb-4 italic">Ouça agora no Pafeta Cast</h4>
               <audio controls className="w-full max-w-xl mx-auto invert hue-rotate-180 brightness-150"><source src={block.value} /></audio>
            </div>
          </div>
        );
      case 'video':
        return (
          <div key={block.id} className="my-12 aspect-video w-full rounded-[3rem] border-4 border-slate-900 overflow-hidden bg-black shadow-2xl">
            <iframe className="w-full h-full" src={block.value} frameBorder="0" allowFullScreen title="Video block"></iframe>
          </div>
        );
      default:
        return null;
    }
  };

  const filteredArticles = articles.filter(art => {
    if (view === 'home') return art.type === 'news';
    return art.type === view;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-4 border-slate-900 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center -rotate-3 border-2 border-slate-900 shadow-md">
              <Newspaper className="text-slate-900" size={20} />
            </div>
            <h1 className="text-2xl font-sketch text-slate-900 pt-1">Pafeta <span className="text-yellow-500">Diário</span></h1>
          </button>
          
          <nav className="hidden xl:flex items-center gap-1">
            {[
              { label: 'Notícias', v: 'home', icon: <Newspaper size={14}/> }, 
              { label: 'Blog', v: 'blog', icon: <PenTool size={14}/> },
              { label: 'Opinião', v: 'opinion', icon: <BookOpen size={14}/> },
              { label: 'Atividades', v: 'activities', icon: <CheckCircle size={14}/> }, 
              { label: 'Web Séries', v: 'webseries', icon: <Tv size={14}/> }, 
              { label: 'Pafeta Cast', v: 'podcast', icon: <Mic size={14}/> }, 
              { label: 'Comunidade', v: 'community', icon: <Hash size={14}/> }
            ].map((item) => (
              <button key={item.v} onClick={() => navigateTo(item.v as any)} className={`px-3 py-2 rounded-xl text-[9px] font-black uppercase flex items-center gap-2 transition-all ${view === item.v ? 'bg-slate-900 text-yellow-400 shadow-lg scale-105' : 'text-slate-500 hover:text-slate-900'}`}>
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
          
          <button onClick={() => setShowLoginModal(true)} className="px-6 py-3 bg-yellow-400 text-slate-900 rounded-2xl font-black text-[10px] border-2 border-slate-900 shadow-[4px_4px_0_0_#000] uppercase hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">Login</button>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 lg:px-8 py-8">
        {view === 'admin' ? (
          <AdminPanel articles={articles} setArticles={setArticles} userList={staffList} setUserList={setStaffList} editionDate={editionDate} setEditionDate={setEditionDate} onToggleFeatured={() => {}} onDelete={(id) => setArticles(prev => prev.filter(a => a.id !== id))} />
        ) : view === 'community' ? (
          <CommunityChat currentUser={user ? { ...user, isAdmin: user.role === 'admin' } : null} messages={messages} onSendMessage={handleSendMessage} onOpenLogin={() => setShowLoginModal(true)} />
        ) : !selectedArticle ? (
          <div className="animate-in fade-in duration-700">
            <h2 className="text-5xl sm:text-7xl font-sketch text-slate-900 italic uppercase my-12 tracking-tighter">
              {view === 'activities' ? 'Atividades' : view === 'podcast' ? 'Pafeta Cast' : view === 'webseries' ? 'Web Séries' : 'Últimas da Escola'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {filteredArticles.length === 0 ? (
                <div className="col-span-full py-24 text-center border-4 border-dashed border-slate-200 rounded-[4rem] bg-slate-50/50">
                   <p className="text-slate-300 font-sketch text-4xl italic">Ops! Ainda estamos produzindo esta edição...</p>
                </div>
              ) : (
                filteredArticles.map(art => <ArticleCard key={art.id} article={art} onClick={(a) => setSelectedArticle(a)} />)
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <button onClick={() => navigateTo(view)} className="mb-12 flex items-center gap-3 font-black uppercase text-xs bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-xl hover:-translate-y-1 transition-all">
              <ArrowRight className="rotate-180" size={18}/> VOLTAR PARA {view.toUpperCase()}
            </button>
            <div className={`bg-white rounded-[4rem] border-8 border-slate-900 p-10 sm:p-20 shadow-2xl overflow-hidden relative ${selectedArticle.type === 'opinion' ? 'font-serif' : ''}`}>
              <span className="bg-yellow-400 text-slate-900 px-6 py-2 rounded-full font-black text-[10px] uppercase mb-8 inline-block shadow-lg border-2 border-slate-900">{selectedArticle.category}</span>
              <h1 className="text-5xl sm:text-8xl font-sketch text-slate-900 mb-10 italic leading-tight">{selectedArticle.title}</h1>
              <div className="flex items-center gap-4 mb-16 border-b-4 border-slate-100 pb-10">
                 <div className="w-16 h-16 bg-slate-900 text-yellow-400 rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">{selectedArticle.author[0]}</div>
                 <div>
                    <p className="text-sm font-black uppercase text-slate-900">Por {selectedArticle.author}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">{selectedArticle.date}</p>
                 </div>
              </div>
              <div className="space-y-10">
                {selectedArticle.contentBlocks?.map(renderBlock)}
                {!selectedArticle.contentBlocks && <p className="text-2xl text-slate-700 leading-relaxed font-serif">{selectedArticle.content}</p>}
              </div>
            </div>
          </div>
        )}
      </main>
      <ChatAssistant />
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={handleLogin} authorizedStaff={staffList} />
    </div>
  );
};

export default App;
