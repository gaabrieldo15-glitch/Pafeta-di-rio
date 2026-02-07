
import React, { useState } from 'react';
import { 
  Trash2, Users, FileText, PlusCircle, X, AlignLeft, 
  Image as ImageIcon, Video, Mic, Tv, HelpCircle, 
  ListChecks, Type, CheckCircle, Plus, Play, UserPlus, 
  Search, Ban, UserMinus, ShieldCheck, ChevronRight, Layers, Film, ArrowLeft,
  PenTool
} from 'lucide-react';
import { Article, User, Category, ContentBlock, Season, Episode } from '../types';

interface AdminPanelProps {
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  userList: User[];
  setUserList: React.Dispatch<React.SetStateAction<User[]>>;
  editionDate: string;
  setEditionDate: (date: string) => void;
  onToggleFeatured: (id: string) => void;
  onDelete: (id: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  articles, setArticles, userList, setUserList, 
  onDelete 
}) => {
  type AdminTab = 'mural' | 'webseries' | 'podcast' | 'activities' | 'members';
  const [activeTab, setActiveTab] = useState<AdminTab>('mural');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Drill-down de Web Séries
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  const [selectedSeasonId, setSelectedSeasonId] = useState<string | null>(null);

  // States para novos membros
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<'student' | 'teacher' | 'admin'>('student');

  // States para novo conteúdo
  const [newTitle, setNewTitle] = useState('');
  const [postType, setPostType] = useState<Article['type']>('news');
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([]);

  // Lógica de Membros
  const toggleBan = (email: string) => {
    setUserList(prev => prev.map(u => u.email === email ? { ...u, isBanned: !u.isBanned } : u));
  };

  const removeUser = (email: string) => {
    if (confirm(`Remover ${email} permanentemente?`)) {
      setUserList(prev => prev.filter(u => u.email !== email));
    }
  };

  const handleAddMember = () => {
    if (!newMemberName || !newMemberEmail) return;
    const newUser: User = {
      name: newMemberName,
      email: newMemberEmail,
      role: newMemberRole,
      isBanned: false,
      createdAt: Date.now()
    };
    setUserList(prev => [...prev, newUser]);
    setNewMemberName('');
    setNewMemberEmail('');
    setShowMemberModal(false);
  };

  // Lógica de Conteúdo
  const addBlock = (type: ContentBlock['type']) => {
    const newBlock: ContentBlock = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      value: '',
      options: type === 'choices' ? ['Opção A', 'Opção B'] : undefined
    };
    setContentBlocks([...contentBlocks, newBlock]);
  };

  const removeBlock = (id: string) => setContentBlocks(contentBlocks.filter(b => b.id !== id));

  const updateBlock = (id: string, value: string, options?: string[]) => {
    setContentBlocks(contentBlocks.map(b => b.id === id ? { ...b, value, options } : b));
  };

  const handleSaveContent = () => {
    const categoryMap: Record<Article['type'], Category> = {
      news: Category.ESCOLAR,
      blog: Category.BLOG,
      opinion: Category.OPINIAO,
      activity: Category.ATIVIDADES,
      webseries: Category.WEBSERIE,
      podcast: Category.PODCAST
    };

    const newArt: Article = {
      id: Date.now().toString(),
      title: newTitle || "Sem título",
      excerpt: contentBlocks.find(b => b.type === 'paragraph')?.value.substring(0, 80) + '...' || "Clique para ver mais.",
      content: "",
      author: "Redação Pafeta",
      date: new Date().toLocaleDateString('pt-BR'),
      category: categoryMap[postType],
      imageUrl: contentBlocks.find(b => b.type === 'image')?.value || "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800",
      type: postType,
      contentBlocks,
      seasons: postType === 'webseries' ? [] : undefined
    };
    setArticles([newArt, ...articles]);
    setShowAddModal(false);
    resetForm();
  };

  const resetForm = () => {
    setContentBlocks([]);
    setNewTitle('');
  };

  // Lógica de Web Séries (Temporadas e Episódios)
  const currentSeries = articles.find(a => a.id === selectedSeriesId);
  const currentSeason = currentSeries?.seasons?.find(s => s.id === selectedSeasonId);

  const addSeason = (seriesId: string) => {
    setArticles(prev => prev.map(art => {
      if (art.id === seriesId) {
        const seasons = art.seasons || [];
        const nextNum = seasons.length + 1;
        return { 
          ...art, 
          seasons: [...seasons, { id: `s-${Date.now()}`, number: nextNum, title: `Temporada ${nextNum}`, description: '', episodes: [] }] 
        };
      }
      return art;
    }));
  };

  const addEpisode = (seriesId: string, seasonId: string) => {
    setArticles(prev => prev.map(art => {
      if (art.id === seriesId) {
        const seasons = art.seasons?.map(s => {
          if (s.id === seasonId) {
            return { 
              ...s, 
              episodes: [...s.episodes, { id: `e-${Date.now()}`, title: `Novo Episódio ${s.episodes.length + 1}`, duration: '0:00', description: '', thumbnailUrl: '' }] 
            };
          }
          return s;
        });
        return { ...art, seasons };
      }
      return art;
    }));
  };

  return (
    <div className="space-y-12 pb-24 animate-in fade-in duration-500">
      {/* SELETOR DE ABAS */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-6xl sm:text-8xl font-sketch italic text-slate-900 leading-none">Redação Admin</h2>
          <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest mt-4">Gestão Total de Conteúdo e Membros</p>
        </div>
        
        <div className="bg-slate-900 p-2 rounded-full border-4 border-slate-900 shadow-[8px_8px_0_0_#eab308] flex flex-wrap lg:flex-nowrap items-center justify-center gap-1">
           {[
             { id: 'mural', label: 'Mural', icon: <FileText size={16}/> },
             { id: 'webseries', label: 'Web Série', icon: <Tv size={16}/> },
             { id: 'podcast', label: 'Pafeta Cast', icon: <Mic size={16}/> },
             { id: 'activities', label: 'Atividades', icon: <CheckCircle size={16}/> },
             { id: 'members', label: 'Equipe', icon: <Users size={16}/> }
           ].map((tab) => (
             <button 
               key={tab.id}
               onClick={() => { setActiveTab(tab.id as AdminTab); setSelectedSeriesId(null); setSelectedSeasonId(null); }} 
               className={`px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-2 ${
                 activeTab === tab.id 
                 ? 'bg-yellow-400 text-slate-900 shadow-xl scale-105' 
                 : 'text-white/40 hover:text-white'
               }`}
             >
               {tab.icon} {tab.label}
             </button>
           ))}
        </div>
      </div>

      {/* ABA: EQUIPE */}
      {activeTab === 'members' && (
        <div className="space-y-10 animate-in slide-in-from-bottom-4">
          <div className="flex flex-col md:flex-row gap-6">
            <button onClick={() => setShowMemberModal(true)} className="flex-1 py-10 bg-slate-900 text-yellow-400 rounded-[3rem] font-black uppercase text-xl border-b-8 border-yellow-600 flex items-center justify-center gap-4 shadow-2xl hover:-translate-y-1 transition-all">
              <UserPlus size={32} /> ADICIONAR INTEGRANTE
            </button>
            <div className="flex-1 relative">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400" size={28} />
              <input 
                type="text" 
                placeholder="PROCURAR POR NOME OU E-MAIL..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-full p-10 pl-20 bg-white border-4 border-slate-900 rounded-[3rem] font-black text-xl outline-none focus:shadow-[10px_10px_0_0_#eab308] transition-all"
              />
            </div>
          </div>

          <div className="bg-white rounded-[4rem] border-4 border-slate-900 overflow-hidden shadow-2xl">
            <div className="bg-slate-900 p-8 flex justify-between items-center border-b-4 border-yellow-400">
              <h3 className="text-3xl font-sketch italic text-yellow-400">Membros do Sistema</h3>
              <span className="bg-white/10 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase">{userList.length} usuários registrados</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-10">
              {userList.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase())).map((m, i) => (
                <div key={i} className={`p-8 rounded-[3rem] border-4 transition-all flex flex-col items-center text-center shadow-lg relative ${
                  m.isBanned ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-100 hover:border-yellow-400'
                }`}>
                  {m.isBanned && (
                    <div className="absolute top-6 left-6 bg-red-600 text-white px-3 py-1 rounded-full text-[8px] font-black uppercase animate-pulse">BANIDO</div>
                  )}
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center font-black text-3xl mb-6 shadow-xl ${m.isBanned ? 'bg-red-200 text-red-700' : 'bg-slate-900 text-yellow-400'}`}>
                    {m.name[0]}
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-1">{m.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">{m.email}</p>
                  
                  <div className="w-full grid grid-cols-2 gap-3 pt-6 border-t-2 border-slate-100 mt-auto">
                    <button onClick={() => toggleBan(m.email)} className={`p-4 rounded-2xl font-black text-[9px] uppercase transition-all ${m.isBanned ? 'bg-emerald-500 text-white' : 'bg-red-100 text-red-600 hover:bg-red-600 hover:text-white'}`}>
                      {m.isBanned ? 'ATIVAR' : 'BANIR IP'}
                    </button>
                    <button onClick={() => removeUser(m.email)} className="p-4 bg-slate-100 text-slate-400 rounded-2xl font-black text-[9px] uppercase hover:bg-red-500 hover:text-white transition-all">
                      REMOVER
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ABA: WEB SÉRIES */}
      {activeTab === 'webseries' && (
        <div className="space-y-10 animate-in slide-in-from-bottom-4">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-4 bg-slate-900 p-8 rounded-[3rem] border-4 border-slate-900 shadow-[8px_8px_0_0_#eab308]">
             <button onClick={() => { setSelectedSeriesId(null); setSelectedSeasonId(null); }} className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest ${!selectedSeriesId ? 'text-yellow-400' : 'text-white/40 hover:text-white'}`}>
               <Film size={20}/> Todas as Séries
             </button>
             {selectedSeriesId && (
               <>
                 <ChevronRight size={16} className="text-white/20" />
                 <button onClick={() => setSelectedSeasonId(null)} className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest ${!selectedSeasonId ? 'text-yellow-400' : 'text-white/40 hover:text-white'}`}>
                   <Layers size={20}/> {currentSeries?.title}
                 </button>
               </>
             )}
             {selectedSeasonId && (
               <>
                 <ChevronRight size={16} className="text-white/20" />
                 <span className="text-yellow-400 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                   <Play size={20}/> {currentSeason?.title}
                 </span>
               </>
             )}
          </div>

          {!selectedSeriesId ? (
            <div className="space-y-8">
              <button 
                onClick={() => { setPostType('webseries'); setShowAddModal(true); }} 
                className="w-full py-12 bg-slate-900 text-yellow-400 rounded-[3.5rem] font-black uppercase text-2xl border-b-8 border-yellow-600 flex items-center justify-center gap-6 shadow-2xl hover:-translate-y-2 transition-all"
              >
                <PlusCircle size={40} /> CRIAR NOVA SÉRIE COMPLETA
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {articles.filter(a => a.type === 'webseries').map(series => (
                  <div key={series.id} className="bg-white rounded-[4rem] border-4 border-slate-900 overflow-hidden shadow-2xl">
                    <div className="aspect-video bg-indigo-100 flex items-center justify-center relative">
                       <img src={series.imageUrl} className="w-full h-full object-cover opacity-80" />
                       <Tv size={64} className="absolute text-white drop-shadow-lg" />
                    </div>
                    <div className="p-10">
                      <h4 className="font-black text-4xl text-slate-900 mb-2 leading-tight">{series.title}</h4>
                      <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest mb-8">{series.seasons?.length || 0} Temporadas</p>
                      <button onClick={() => setSelectedSeriesId(series.id)} className="w-full py-6 bg-slate-900 text-yellow-400 rounded-3xl font-black text-xs uppercase shadow-xl hover:bg-black transition-all">EDITAR TEMPORADAS</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : !selectedSeasonId ? (
            <div className="bg-white rounded-[4rem] border-4 border-slate-900 p-12 shadow-2xl">
               <div className="flex justify-between items-center mb-10 border-b-4 border-slate-50 pb-8">
                 <h3 className="text-4xl font-sketch italic text-indigo-900">Gerenciar Temporadas</h3>
                 <button onClick={() => addSeason(selectedSeriesId!)} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase flex items-center gap-2 shadow-xl hover:-translate-y-1 transition-all">
                   <Plus size={20}/> ADICIONAR TEMPORADA
                 </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {currentSeries?.seasons?.map(season => (
                  <button key={season.id} onClick={() => setSelectedSeasonId(season.id)} className="p-10 bg-indigo-50 border-4 border-indigo-200 rounded-[3rem] text-left hover:bg-indigo-600 hover:text-white transition-all shadow-lg group relative">
                    <Layers size={32} className="mb-4 text-indigo-600 group-hover:text-white" />
                    <h5 className="text-3xl font-black mb-2">{season.title}</h5>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{season.episodes.length} Episódios Publicados</p>
                    <ChevronRight size={32} className="absolute right-10 top-1/2 -translate-y-1/2 opacity-20" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[4rem] border-4 border-slate-900 p-12 shadow-2xl">
              <div className="flex justify-between items-center mb-10 border-b-4 border-slate-50 pb-8">
                 <h3 className="text-4xl font-sketch italic text-indigo-900">Episódios de "{currentSeason?.title}"</h3>
                 <button onClick={() => addEpisode(selectedSeriesId!, selectedSeasonId!)} className="bg-slate-900 text-yellow-400 px-8 py-4 rounded-2xl font-black text-[10px] uppercase flex items-center gap-2 shadow-xl hover:-translate-y-1 transition-all">
                   <Plus size={20}/> NOVO EPISÓDIO
                 </button>
              </div>
              <div className="space-y-4">
                {currentSeason?.episodes.map(ep => (
                  <div key={ep.id} className="p-8 bg-slate-50 border-2 border-slate-200 rounded-[2.5rem] flex items-center justify-between group hover:bg-white hover:border-yellow-400 transition-all">
                    <div className="flex items-center gap-6">
                       <Play size={24} className="text-slate-400 group-hover:text-yellow-400" />
                       <p className="font-black text-2xl text-slate-900">{ep.title}</p>
                    </div>
                    <div className="flex gap-2">
                       <button className="p-4 bg-white text-slate-400 hover:text-red-500 rounded-2xl shadow-sm border border-slate-100 transition-all"><Trash2 size={20}/></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ABAS PADRÃO */}
      {(['mural', 'podcast', 'activities'] as const).includes(activeTab as any) && (
        <div className="space-y-10 animate-in slide-in-from-bottom-4">
          <button 
            onClick={() => {
              if (activeTab === 'podcast') setPostType('podcast');
              if (activeTab === 'activities') setPostType('activity');
              if (activeTab === 'mural') setPostType('news');
              setShowAddModal(true);
            }} 
            className="w-full py-12 bg-slate-900 text-yellow-400 rounded-[3.5rem] font-black uppercase text-2xl border-b-8 border-yellow-600 flex items-center justify-center gap-6 shadow-2xl hover:-translate-y-1 transition-all"
          >
            <PlusCircle size={40} /> PUBLICAR NOVO EM {activeTab.toUpperCase()}
          </button>
          
          <div className="bg-white rounded-[4rem] border-4 border-slate-900 overflow-hidden shadow-2xl">
            <div className="bg-slate-900 p-8 flex justify-between items-center border-b-4 border-yellow-400">
               <span className="text-[14px] font-black text-yellow-400 uppercase tracking-widest ml-4">GERENCIANDO: {activeTab}</span>
               <span className="text-[14px] font-black text-white/50 uppercase">{articles.filter(a => activeTab === 'mural' ? ['news', 'blog', 'opinion'].includes(a.type) : a.type === activeTab).length} PUBLICADOS</span>
            </div>
            {articles.filter(a => activeTab === 'mural' ? ['news', 'blog', 'opinion'].includes(a.type) : a.type === activeTab).map(art => (
              <div key={art.id} className="p-10 flex items-center justify-between border-b-4 border-slate-50 hover:bg-slate-50/50 transition-all group">
                <div className="flex items-center gap-8">
                  <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-2xl border-4 border-slate-900 bg-yellow-400`}>
                    <FileText size={32}/>
                  </div>
                  <div>
                    <h4 className="font-black text-3xl text-slate-900 mb-2">{art.title}</h4>
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{art.category} • {art.date}</span>
                  </div>
                </div>
                <button onClick={() => onDelete(art.id)} className="p-6 text-red-500 hover:bg-red-500 hover:text-white rounded-3xl transition-all shadow-xl"><Trash2 size={24}/></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL NOVO MEMBRO */}
      {showMemberModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-lg animate-in fade-in duration-300">
           <div className="bg-white w-full max-w-xl rounded-[4rem] border-8 border-yellow-400 p-16 relative shadow-2xl">
              <button onClick={() => setShowMemberModal(false)} className="absolute top-10 right-10 p-4 text-slate-400 hover:text-slate-900"><X size={40}/></button>
              <h3 className="text-6xl font-sketch italic text-center mb-12 uppercase">Novo Membro</h3>
              <div className="space-y-8">
                 <input value={newMemberName} onChange={e => setNewMemberName(e.target.value)} placeholder="NOME COMPLETO" className="w-full p-8 bg-slate-50 border-4 border-slate-100 rounded-[2.5rem] font-black text-xl outline-none focus:border-yellow-400" />
                 <input value={newMemberEmail} onChange={e => setNewMemberEmail(e.target.value)} placeholder="EMAIL@PAFETA.EDU.BR" className="w-full p-8 bg-slate-50 border-4 border-slate-100 rounded-[2.5rem] font-black text-xl outline-none focus:border-yellow-400" />
                 <select value={newMemberRole} onChange={e => setNewMemberRole(e.target.value as any)} className="w-full p-8 bg-slate-50 border-4 border-slate-100 rounded-[2.5rem] font-black text-xl outline-none focus:border-yellow-400">
                    <option value="student">Estudante</option>
                    <option value="teacher">Professor</option>
                    <option value="admin">Editor-Chefe</option>
                 </select>
                 <button onClick={handleAddMember} className="w-full py-10 bg-slate-900 text-yellow-400 font-black rounded-[2.5rem] uppercase text-xl shadow-2xl mt-6 border-b-8 border-yellow-600">CADASTRAR MEMBRO</button>
              </div>
           </div>
        </div>
      )}

      {/* MODAL EDITOR DE CONTEÚDO */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-lg animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-6xl rounded-[5rem] border-8 border-yellow-400 p-16 max-h-[95vh] overflow-y-auto relative shadow-2xl">
            <button onClick={() => setShowAddModal(false)} className="absolute top-12 right-12 p-5 bg-slate-50 rounded-3xl text-slate-400 hover:text-slate-900 hover:bg-yellow-400 transition-all z-10"><X size={40}/></button>
            <h3 className="text-7xl font-sketch italic text-center mb-16 pt-6 uppercase tracking-tighter">Criar Novo Conteúdo</h3>
            
            <div className="space-y-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-sm font-black uppercase text-slate-400 ml-8 tracking-[0.3em]">Título Chamativo</label>
                  <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Escreva o título..." className="w-full p-10 bg-slate-50 border-4 border-slate-100 rounded-[3rem] font-black text-3xl outline-none focus:border-yellow-400 transition-all shadow-inner" />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-black uppercase text-slate-400 ml-8 tracking-[0.3em]">Tipo de Publicação</label>
                  <div className="grid grid-cols-3 gap-3 bg-slate-100 p-3 rounded-[3rem] border-4 border-slate-200 shadow-inner">
                    {(['news', 'blog', 'opinion', 'activity', 'webseries', 'podcast'] as const).map(t => (
                      <button key={t} onClick={() => setPostType(t)} className={`py-4 rounded-2xl text-[10px] font-black uppercase transition-all ${postType === t ? 'bg-slate-900 text-yellow-400 shadow-xl scale-105' : 'text-slate-400 hover:text-slate-600'}`}>
                        {t === 'webseries' ? 'Série' : t === 'podcast' ? 'Cast' : t === 'activity' ? 'Ação' : t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-5 p-10 bg-slate-900 rounded-[4rem] shadow-2xl items-center justify-center relative overflow-hidden">
                <button type="button" onClick={() => addBlock('heading')} className="p-8 bg-white/10 text-white rounded-[2rem] hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-xl hover:-translate-y-2"><Type size={32}/></button>
                <button type="button" onClick={() => addBlock('paragraph')} className="p-8 bg-white/10 text-white rounded-[2rem] hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-xl hover:-translate-y-2"><AlignLeft size={32}/></button>
                <button type="button" onClick={() => addBlock('image')} className="p-8 bg-white/10 text-white rounded-[2rem] hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-xl hover:-translate-y-2"><ImageIcon size={32}/></button>
                <button type="button" onClick={() => addBlock('audio')} className="p-8 bg-white/10 text-white rounded-[2rem] hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-xl hover:-translate-y-2"><Mic size={32}/></button>
                <button type="button" onClick={() => addBlock('video')} className="p-8 bg-white/10 text-white rounded-[2rem] hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-xl hover:-translate-y-2"><Video size={32}/></button>
                <div className="w-[3px] h-16 bg-white/10 mx-4" />
                <button type="button" onClick={() => addBlock('choices')} className="p-8 bg-white/10 text-white rounded-[2rem] hover:bg-blue-400 hover:text-slate-900 transition-all shadow-xl hover:-translate-y-2"><ListChecks size={32}/></button>
              </div>

              <div className="space-y-10 min-h-[500px] border-8 border-dashed border-slate-50 rounded-[5rem] p-16 bg-slate-50/20">
                {contentBlocks.length === 0 && (
                  <div className="text-center py-32 flex flex-col items-center opacity-20">
                    <PenTool size={100} className="mb-8" />
                    <p className="font-sketch text-5xl italic">Solte a criatividade aqui...</p>
                  </div>
                )}
                {contentBlocks.map((block) => (
                  <div key={block.id} className="p-16 bg-white rounded-[4rem] border-4 border-slate-900 relative group animate-in slide-in-from-left-12 shadow-2xl">
                    <button onClick={() => removeBlock(block.id)} className="absolute -top-10 -right-10 bg-red-500 text-white p-6 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all"><X size={32}/></button>
                    <span className="text-[14px] font-black uppercase text-yellow-600 bg-yellow-50 px-8 py-3 rounded-full border-2 border-yellow-100 mb-10 inline-block tracking-[0.4em] shadow-sm">{block.type}</span>
                    
                    {['heading', 'paragraph', 'image', 'video', 'audio'].includes(block.type) && (
                      <textarea className={`w-full bg-transparent outline-none font-black text-4xl leading-tight ${block.type === 'heading' ? 'font-sketch italic' : 'font-serif'}`} value={block.value} onChange={e => updateBlock(block.id, e.target.value)} placeholder={`Escreva aqui ou cole o link...`} rows={block.type === 'paragraph' ? 8 : 1} />
                    )}

                    {block.type === 'choices' && (
                      <div className="mt-12 space-y-6">
                        {block.options?.map((opt, i) => (
                          <div key={i} className="flex gap-8 items-center">
                             <div className="w-16 h-16 rounded-[1.5rem] bg-slate-900 text-yellow-400 flex items-center justify-center font-black text-2xl shadow-lg">{i + 1}</div>
                             <input className="flex-grow p-8 rounded-[2rem] border-4 border-slate-50 font-black outline-none focus:border-yellow-400 text-2xl shadow-inner bg-slate-50/50" value={opt} onChange={e => {
                               const newOpts = [...(block.options || [])];
                               newOpts[i] = e.target.value;
                               updateBlock(block.id, block.value, newOpts);
                             }} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button onClick={handleSaveContent} className="w-full py-16 bg-slate-900 text-yellow-400 font-black rounded-[4rem] uppercase text-4xl shadow-2xl border-b-8 border-yellow-600 active:translate-y-2 hover:bg-black transition-all">CONCLUIR E PUBLICAR</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
