
import React from 'react';
import { Article, Category } from '../types';
import { Tv, Mic, Play, ChevronRight, Clock, Star, PlayCircle, Film, Headphones, Sparkles, Plus } from 'lucide-react';

interface WebSeriesHubProps {
  articles: Article[];
  type: 'webseries' | 'podcast';
  onArticleClick: (article: Article) => void;
}

const WebSeriesHub: React.FC<WebSeriesHubProps> = ({ articles, type, onArticleClick }) => {
  const isPodcast = type === 'podcast';
  const featuredShow = articles[0];

  if (articles.length === 0) {
    return (
      <div className="py-32 text-center space-y-8 animate-in fade-in zoom-in duration-700">
        <div className="w-48 h-48 bg-slate-100 rounded-[4rem] border-8 border-slate-50 flex items-center justify-center mx-auto text-slate-300">
           {isPodcast ? <Mic size={80}/> : <Tv size={80}/>}
        </div>
        <h2 className="text-5xl font-sketch italic text-slate-400">Silêncio no Estúdio...</h2>
        <p className="text-slate-400 font-bold uppercase tracking-widest">Nenhum programa foi ar ainda.</p>
      </div>
    );
  }

  return (
    <div className="space-y-16 animate-in fade-in duration-700 pb-20">
      {/* Hero Spotlight - Netflix Style */}
      {featuredShow && (
        <div 
          onClick={() => onArticleClick(featuredShow)}
          className="relative h-[60vh] lg:h-[75vh] w-full rounded-[3.5rem] overflow-hidden group cursor-pointer border-8 border-slate-900 shadow-2xl"
        >
          <img 
            src={featuredShow.imageUrl} 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms]"
            alt={featuredShow.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-10 lg:p-20">
            <div className="flex items-center gap-4 mb-6 animate-in slide-in-from-left-8 duration-500">
              <span className="bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg flex items-center gap-2">
                <Sparkles size={14} /> Destaque da Semana
              </span>
              <span className="bg-white/10 backdrop-blur-md text-white px-4 py-1.5 rounded-xl font-black text-[9px] uppercase tracking-widest border border-white/20">
                {featuredShow.seasons?.length || 0} Temporadas
              </span>
            </div>
            
            <h2 className="text-6xl lg:text-9xl font-sketch text-white italic mb-6 leading-none animate-in slide-in-from-bottom-8 duration-700">
              {featuredShow.title}
            </h2>
            
            <p className="text-slate-300 text-lg lg:text-xl font-medium max-w-2xl mb-10 line-clamp-3 opacity-90 animate-in slide-in-from-bottom-4 duration-700 delay-100">
              {featuredShow.excerpt}
            </p>

            <div className="flex flex-wrap gap-4 animate-in fade-in duration-1000 delay-300">
              <button className="flex items-center gap-4 bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-black uppercase text-xs shadow-2xl hover:bg-yellow-400 transition-all group/btn">
                <Play size={20} className="fill-slate-900" /> Assistir Agora
              </button>
              <button className="flex items-center gap-4 bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-[2rem] font-black uppercase text-xs shadow-2xl border border-white/20 hover:bg-white/20 transition-all">
                <Plus size={20} /> Minha Lista
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid de Canais - Estilo Mural / Notícias */}
      <div className="space-y-10">
        <div className="flex items-center gap-6 border-b-4 border-slate-900 pb-6">
          <div className={`p-4 rounded-2xl ${isPodcast ? 'bg-indigo-600' : 'bg-red-600'} text-white shadow-lg`}>
            {isPodcast ? <Mic size={32}/> : <Tv size={32}/>}
          </div>
          <h3 className="text-5xl font-sketch italic text-slate-900 uppercase">
            {isPodcast ? 'Sessão Podcast' : 'Programação TV'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {articles.map((art, idx) => (
            <div 
              key={art.id}
              onClick={() => onArticleClick(art)}
              className="group relative bg-[#fffdf0] border-4 border-slate-900 shadow-[12px_12px_0_0_#000] rounded-[2.5rem] overflow-hidden transition-all hover:-translate-y-4 hover:shadow-[18px_18px_0_0_#eab308] cursor-pointer"
              style={{ transform: `rotate(${idx % 2 === 0 ? '0.5deg' : '-0.5deg'})` }}
            >
              <div className="relative aspect-video overflow-hidden border-b-4 border-slate-900">
                <img 
                  src={art.imageUrl} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl border-4 border-slate-900 group-hover:scale-110 transition-transform">
                      <Play size={24} className="fill-slate-900 ml-1" />
                   </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-[8px] font-black px-3 py-1 rounded-lg uppercase border border-white/10">
                  {art.seasons?.reduce((acc, s) => acc + s.episodes.length, 0) || 0} EPs
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">{art.category}</span>
                  <div className="flex gap-1">
                     {[1,2,3,4,5].map(i => <Star key={i} size={8} className="fill-yellow-400 text-yellow-400" />)}
                  </div>
                </div>
                <h4 className="text-3xl font-sketch italic text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
                  {art.title}
                </h4>
                <p className="text-sm font-medium text-slate-500 line-clamp-2 italic">
                  "{art.excerpt}"
                </p>
                <div className="pt-6 mt-6 border-t-2 border-dashed border-slate-100 flex items-center justify-between text-slate-400">
                   <div className="flex items-center gap-2">
                      <Clock size={14} />
                      <span className="text-[9px] font-black uppercase">Atualizado Recentemente</span>
                   </div>
                   <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform text-slate-900" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WebSeriesHub;
