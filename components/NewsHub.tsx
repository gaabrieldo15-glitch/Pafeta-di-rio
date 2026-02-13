
import React, { useState } from 'react';
import { Article, Comment } from '../types';
import { Heart, MessageCircle, Share2, Newspaper, Send, Megaphone, Bookmark, Clock, User, ImageIcon } from 'lucide-react';

interface NewsHubProps {
  articles: Article[];
  onArticleClick: (article: Article) => void;
  onLike: (articleId: string) => void;
  onAddComment: (articleId: string, comment: string) => void;
  currentUser: { name: string } | null;
}

const NewsHub: React.FC<NewsHubProps> = ({ articles, onArticleClick, onLike, onAddComment, currentUser }) => {
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const handleCommentSubmit = (e: React.FormEvent, articleId: string) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(articleId, commentText);
    setCommentText('');
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Cabeçalho da Seção - Corrigido para evitar blocos pretos */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b-8 border-slate-900 pb-10">
        <div className="flex items-center gap-6">
          <div className="bg-slate-900 text-yellow-400 p-5 rounded-[2rem] border-4 border-slate-900 shrink-0">
            <Newspaper size={40} />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-5xl lg:text-7xl font-sketch italic text-slate-900 tracking-tighter leading-none">PÁGINA <span className="text-indigo-600">UM</span></h2>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.5em] mt-2">Notícias e Furos de Reportagem</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full border-4 border-slate-900 shadow-[6px_6px_0_0_#000]">
          <Megaphone size={18} className="text-indigo-600" />
          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Atualizado Agora</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
        {articles.length === 0 ? (
          <div className="col-span-full py-40 text-center border-8 border-dashed border-slate-200 rounded-[4rem]">
            <p className="font-sketch text-4xl text-slate-300 italic">As rotativas estão paradas...</p>
          </div>
        ) : (
          articles.map((art, idx) => {
            const isScandal = art.category === 'Escândalo';
            
            return (
              <div 
                key={art.id}
                className="group relative flex flex-col bg-white border-4 border-slate-900 shadow-[15px_15px_0_0_#000] transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[20px_20px_0_0_#eab308]"
              >
                {/* Efeito de Fita Adesiva */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-slate-100/80 backdrop-blur-sm -rotate-2 z-20 border-x-2 border-slate-200 shadow-sm pointer-events-none"></div>

                {/* Área da Imagem - Refatorada para ser à prova de falhas */}
                <div 
                  className="relative aspect-[4/3] overflow-hidden border-b-4 border-slate-900 cursor-pointer bg-slate-100 flex items-center justify-center"
                  onClick={() => onArticleClick(art)}
                >
                  {art.imageUrl ? (
                    <img 
                      src={art.imageUrl} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      alt={art.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800';
                      }}
                    />
                  ) : (
                    <ImageIcon className="text-slate-300" size={48} />
                  )}
                  
                  <div className="absolute top-6 left-6 z-10">
                    <span className={`px-4 py-2 text-[10px] font-black uppercase rounded-lg shadow-xl tracking-tighter ${
                      isScandal ? 'bg-red-600 text-white animate-pulse' : 'bg-yellow-400 text-slate-900'
                    }`}>
                      {art.category}
                    </span>
                  </div>
                </div>

                <div className="p-8 space-y-6 bg-[#fffdfa] flex-grow flex flex-col">
                  <div className="flex items-center justify-between text-[8px] font-black uppercase text-slate-400 tracking-[0.2em]">
                    <div className="flex items-center gap-2">
                      <User size={12} className="text-indigo-600" />
                      <span>{art.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={12} />
                      <span>{art.date}</span>
                    </div>
                  </div>

                  <h3 
                    onClick={() => onArticleClick(art)}
                    className="text-2xl font-black leading-tight text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors uppercase tracking-tighter"
                  >
                    {art.title}
                  </h3>

                  <p className="text-sm font-medium text-slate-500 leading-relaxed italic line-clamp-3">
                    "{art.excerpt}"
                  </p>

                  <div className="mt-auto pt-6 border-t-2 border-dashed border-slate-200 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <button 
                          onClick={() => onLike(art.id)}
                          className="flex items-center gap-3 group/like"
                        >
                          <Heart size={22} className={`transition-all duration-300 ${art.likes && art.likes > 0 ? 'fill-red-500 text-red-500' : 'text-slate-300 group-hover/like:text-red-500'}`} />
                          <span className="text-sm font-black text-slate-900">{art.likes || 0}</span>
                        </button>
                        <button 
                          onClick={() => setActiveCommentId(activeCommentId === art.id ? null : art.id)}
                          className="flex items-center gap-3 group/comm"
                        >
                          <MessageCircle size={22} className={`transition-all ${activeCommentId === art.id ? 'text-indigo-600' : 'text-slate-300 group-hover/comm:text-indigo-600'}`} />
                          <span className="text-sm font-black text-slate-900">{art.comments?.length || 0}</span>
                        </button>
                      </div>
                      <button className="text-slate-300 hover:text-slate-900 p-2">
                        <Share2 size={18} />
                      </button>
                    </div>

                    {activeCommentId === art.id && (
                      <div className="space-y-4 animate-in slide-in-from-top-2">
                        <div className="max-h-48 overflow-y-auto space-y-3 pr-2 no-scrollbar">
                          {art.comments && art.comments.length > 0 ? (
                            art.comments.map(c => (
                              <div key={c.id} className="bg-white p-4 rounded-2xl border-2 border-slate-100">
                                <p className="text-[9px] font-black uppercase text-indigo-600 mb-1">{c.userName}</p>
                                <p className="text-[11px] text-slate-600 font-bold">{c.text}</p>
                              </div>
                            ))
                          ) : (
                            <p className="text-center py-2 text-[9px] text-slate-300 font-black uppercase">Nenhum comentário...</p>
                          )}
                        </div>

                        {currentUser ? (
                          <form onSubmit={(e) => handleCommentSubmit(e, art.id)} className="flex gap-2">
                            <input 
                              value={commentText}
                              onChange={(e) => setCommentText(e.target.value)}
                              placeholder="Diga algo..."
                              className="flex-grow bg-slate-100 border-2 border-transparent rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-slate-900"
                            />
                            <button type="submit" className="bg-slate-900 text-yellow-400 p-2 rounded-xl">
                              <Send size={16} />
                            </button>
                          </form>
                        ) : (
                          <p className="text-[8px] text-slate-400 font-black text-center uppercase">Entre para comentar</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NewsHub;
