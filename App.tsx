
import React, { useState, useEffect, useMemo } from 'react';
import { Newspaper, Menu as MenuIcon, Send, Radio, Tv, PenTool, Rocket, User as UserIcon, LogOut, Camera, Edit2, Trophy, LogIn } from 'lucide-react';
import { MOCK_ARTICLES, INITIAL_STAFF } from './constants';
import { Article, User, CommunityMessage, Mission, SiteConfig } from './types';
import ChatAssistant from './components/ChatAssistant';
import LoginModal from './components/LoginModal';
import AdminPanel from './components/AdminPanel';
import CommunityChat from './components/CommunityChat';
import Sidebar from './components/Sidebar';
import ContentEditor from './components/ContentEditor';
import NewsHub from './components/NewsHub';
import BlogHub from './components/BlogHub';
import Carousel from './components/Carousel';
import WebSeriesHub from './components/WebSeriesHub';
import FutureRoom from './components/FutureRoom';
import SeriesViewer from './components/SeriesViewer';
import MissionPlayer from './components/MissionPlayer';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem('pafeta_articles');
      return saved ? JSON.parse(saved) : MOCK_ARTICLES;
    } catch (e) { return MOCK_ARTICLES; }
  });
  
  const [staffList, setStaffList] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('pafeta_members');
      return saved ? JSON.parse(saved) : INITIAL_STAFF;
    } catch (e) { return INITIAL_STAFF; }
  });

  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('pafeta_session');
      return saved ? JSON.parse(saved) : null;
    } catch (e) { return null; }
  });

  const [welcomeMessage, setWelcomeMessage] = useState(() => 
    localStorage.getItem('pafeta_welcome') || "Bem-vindo ao portal oficial do Pafeta Diário!"
  );

  const [customHtml, setCustomHtml] = useState(() => 
    localStorage.getItem('pafeta_custom_html') || ""
  );

  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    const defaultConfig: SiteConfig = {
      primaryColor: '#6366f1',
      siteName: 'Pafeta Diário',
      heroFont: 'Permanent Marker',
      footer: {
        aboutText: "Informação horizontal e democrática feita por alunos para alunos nos corredores do Pafeta.",
        schoolName: "E.E. Rogerio Levorin",
        boardInfo: "Diretoria de Ensino Caieiras",
        sedLink: "https://sed.educacao.sp.gov.br/",
        contactEmail: "pafetadiario@outlook.com",
        supportTitle: "Apoie a Voz",
        supportText: "Sua participação faz o nosso jornal crescer!",
        footerCredit: "Projeto Escolar Independente • E.E. Rogerio Levorin"
      }
    };
    try {
      const saved = localStorage.getItem('pafeta_config');
      return saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
    } catch (e) { return defaultConfig; }
  });

  const [messages, setMessages] = useState<CommunityMessage[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [articleToEdit, setArticleToEdit] = useState<Article | null>(null);
  const [editorForceType, setEditorForceType] = useState<Article['type'] | null>(null);
  const [activeMission, setActiveMission] = useState<Mission | null>(null);
  const [view, setView] = useState<'home' | 'news' | 'admin' | 'community' | 'blog' | 'webseries' | 'podcast' | 'future' | 'editor' | 'profile'>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('pafeta_articles', JSON.stringify(articles));
    localStorage.setItem('pafeta_members', JSON.stringify(staffList));
    localStorage.setItem('pafeta_welcome', welcomeMessage);
    localStorage.setItem('pafeta_config', JSON.stringify(siteConfig));
    if (user) {
      localStorage.setItem('pafeta_session', JSON.stringify(user));
    } else {
      localStorage.removeItem('pafeta_session');
    }
  }, [articles, staffList, welcomeMessage, siteConfig, user]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('pafeta_session');
    setView('home');
  };

  const handleLogin = (u: User) => {
    setUser(u);
    setShowLoginModal(false);
  };

  const navigateTo = (newView: any) => {
    setView(newView);
    setSelectedArticle(null);
    setArticleToEdit(null);
    if (window.innerWidth < 1024) setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredArticles = useMemo(() => {
    if (!searchQuery) return articles;
    return articles.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [articles, searchQuery]);

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans overflow-x-hidden flex-col">
      <style>{`
        :root { --p-color: ${siteConfig.primaryColor}; }
        .text-primary { color: var(--p-color); }
        .bg-primary { background-color: var(--p-color); }
        .border-primary { border-color: var(--p-color); }
        .font-hero { font-family: '${siteConfig.heroFont}', cursive; }
      `}</style>
      
      {customHtml && <div dangerouslySetInnerHTML={{ __html: customHtml }} />}
      
      <div className="flex flex-grow mb-20 lg:mb-0">
        <Sidebar 
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          user={user}
          currentView={view}
          onNavigate={navigateTo}
          onOpenLogin={() => setShowLoginModal(true)}
          onLogout={handleLogout}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="flex-grow flex flex-col min-w-0 min-h-screen relative">
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b-4 border-slate-900 lg:hidden px-4 py-3 flex items-center justify-between">
            <button onClick={() => setSidebarOpen(true)} className="p-2 bg-yellow-400 border-2 border-slate-900 rounded-lg">
              <MenuIcon size={20} />
            </button>
            <h1 className="font-sketch text-base italic">{siteConfig.siteName}</h1>
            <button onClick={user ? () => navigateTo('profile') : () => setShowLoginModal(true)} className="p-2 bg-slate-900 text-yellow-400 rounded-lg">
              {user ? <UserIcon size={20} /> : <LogIn size={20} />}
            </button>
          </header>

          <main className="flex-grow flex flex-col px-4 lg:px-12 py-6 lg:py-10">
            {view === 'admin' && user?.role === 'redacao' ? (
              <AdminPanel 
                articles={articles} setArticles={setArticles} 
                messages={messages} setMessages={setMessages}
                missions={missions} setMissions={setMissions}
                welcomeMessage={welcomeMessage} setWelcomeMessage={setWelcomeMessage} 
                customHtml={customHtml} setCustomHtml={setCustomHtml}
                siteConfig={siteConfig} setSiteConfig={setSiteConfig}
                userList={staffList} setUserList={setStaffList}
                onDelete={(id) => setArticles(prev => prev.filter(a => a.id !== id))}
                onEditCanvas={(art) => { setArticleToEdit(art); setView('editor'); }}
                onOpenEditor={(t) => { setEditorForceType(t || null); setView('editor'); }}
              />
            ) : view === 'home' && !selectedArticle ? (
               <div className="space-y-12 lg:space-y-20 animate-in fade-in duration-700 max-w-[1400px] mx-auto">
                  <div className="bg-white border-[10px] border-slate-900 rounded-[3.5rem] p-12 lg:p-24 shadow-[20px_20px_0_0_#000]">
                    <h2 className="text-4xl lg:text-8xl font-hero italic leading-[0.9] mb-8">
                       Fala,<br/><span className="text-primary underline decoration-yellow-400 decoration-8 underline-offset-8">Pafeteiro!</span>
                    </h2>
                    <p className="text-lg lg:text-3xl font-medium text-slate-600 italic border-l-8 border-yellow-400 pl-8 mb-12">"{welcomeMessage}"</p>
                    <div className="flex gap-6">
                       <button onClick={() => navigateTo('news')} className="bg-slate-900 text-yellow-400 px-12 py-6 rounded-[2.5rem] font-black uppercase text-xs shadow-[10px_10px_0_0_#eab308] hover:scale-105 transition-all">LER JORNAL</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      { id: 'webseries', label: 'Pafeta TV', icon: Tv, color: 'bg-red-500' },
                      { id: 'podcast', label: 'Pafeta Cast', icon: Radio, color: 'bg-indigo-600' },
                      { id: 'blog', label: 'Blog da Galera', icon: PenTool, color: 'bg-emerald-500' },
                      { id: 'future', label: 'Sala do Futuro', icon: Rocket, color: 'bg-amber-500' }
                    ].map(item => (
                      <button key={item.id} onClick={() => navigateTo(item.id as any)} className={`p-8 rounded-[2.5rem] border-4 border-slate-900 shadow-[8px_8px_0_0_#000] transition-all hover:-translate-y-2 text-left group flex flex-col justify-between h-48 ${item.color}`}>
                         <item.icon size={28} className="text-white group-hover:scale-125 transition-transform" />
                         <span className="text-white font-sketch text-2xl italic">{item.label}</span>
                      </button>
                    ))}
                  </div>
                  <Carousel articles={articles.filter(a => a.featured)} onArticleClick={(a) => setSelectedArticle(a)} />
               </div>
            ) : selectedArticle ? (
              <div className="max-w-5xl mx-auto pb-20">
                <button onClick={() => setSelectedArticle(null)} className="mb-10 px-6 py-3 bg-white border-4 border-slate-900 rounded-2xl font-black uppercase text-xs">← Voltar</button>
                <div className="bg-white rounded-[3rem] border-8 border-slate-900 p-20 shadow-2xl">
                  <h1 className="text-6xl font-sketch text-slate-900 mb-12 italic leading-none">{selectedArticle.title}</h1>
                  {selectedArticle.imageUrl && <img src={selectedArticle.imageUrl} className="w-full aspect-video object-cover rounded-[3rem] border-8 border-slate-900 mb-16 shadow-2xl" />}
                  <p className="text-2xl text-slate-700 leading-relaxed font-medium italic whitespace-pre-wrap">{selectedArticle.content}</p>
                </div>
              </div>
            ) : (
              <>
                {view === 'news' && <NewsHub articles={filteredArticles.filter(a => a.type !== 'blog')} onArticleClick={(a) => setSelectedArticle(a)} onLike={() => {}} onAddComment={() => {}} currentUser={user} />}
                {view === 'blog' && <BlogHub articles={articles.filter(a => a.type === 'blog')} onArticleClick={(a) => setSelectedArticle(a)} onLike={() => {}} onAddComment={() => {}} currentUser={user} onWriteClick={() => { setEditorForceType('blog'); setView('editor'); }} />}
                {view === 'community' && <CommunityChat currentUser={user ? { ...user, isAdmin: user.role === 'redacao' } : null} messages={messages} onSendMessage={(msg) => setMessages(prev => [...prev, msg])} onOpenLogin={() => setShowLoginModal(true)} />}
                {view === 'future' && <FutureRoom user={user} missions={missions} onStartMission={(m) => setActiveMission(m)} />}
              </>
            )}
          </main>
          <Footer config={siteConfig.footer} />
        </div>
      </div>
      <BottomNav currentView={view} onNavigate={navigateTo} />
      <ChatAssistant />
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
        onLogin={handleLogin} 
        authorizedStaff={staffList} 
      />
    </div>
  );
};

export default App;
