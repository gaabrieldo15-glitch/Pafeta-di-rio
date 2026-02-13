
import React, { useState } from 'react';
import { Article, Comment } from '../types';
import { Sparkles, Coffee, PenTool, Edit3, Heart, MessageCircle, Send } from 'lucide-react';

interface BlogHubProps {
  articles: Article[];
  onArticleClick: (article: Article) => void;
  onLike: (articleId: string) => void;
  onAddComment: (articleId: string, comment: string) => void;
  currentUser: { name: string } | null;
  onWriteClick: () => void;
}

const TAPE_COLORS = ['bg-blue-400/60', 'bg-yellow-400/60', 'bg-pink-400/60', 'bg-emerald-400/60'];

const BlogHub: React.FC<BlogHubProps> = ({ articles, onArticleClick, onLike, onAddComment, currentUser, onWriteClick }) => {
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const handleCommentSubmit = (e: React.FormEvent, articleId: string) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(articleId, commentText);
    setCommentText('');
  };

  return (
    <div className="space-y-16 animate-in fade-in duration-700 pb-20">
      <div className="relative py-10 text-center">
        <h2 className="text-6xl lg:text-7xl font-sketch italic text-slate-900 leading-none">
          Blog da <span className="text-indigo-600 underline decoration-yellow-400 decoration-4 underline-offset-8">Galera</span>
        </h2>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        <button 
          onClick={onWriteClick}
          className="w-full bg-yellow-400 border-4 border-slate-900 p-2 rounded-[2.5rem] shadow-[8px_8px_0_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group flex items-center"
        >
          <div className="bg-slate-900 text-yellow-400 p-6 rounded-[2rem] flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
            <Edit3 size={32} />
          </div>
          <div className="flex-grow bg-white m-2 py-6 px-8 rounded-[1.8rem] text-left border-2 border-slate-900/10">
            <h3 className="text-xl font-sketch italic text-slate-900">Escreva aqui o que você está pensando...</h3>
            <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mt-1">Sua voz, sua crônica, seu pafeta.</p>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-4">
        {articles.length === 0 ? (
          <div className="col-span-full py-32 text-center border-4 border-dashed border-slate-200 rounded-[3rem]">
            <Coffee size={48} className="mx-auto text-slate-200 mb-4" />
            <p className="font-sketch text-2xl text-slate-300">Nenhum post ainda. Seja o primeiro!</p>
          </div>
        ) : (
          articles.map((art, idx) => (
            <div key={art.id} className="group relative bg-white border-2 border-slate-900 flex flex-col transition-all hover:-translate-y-2 rotate-1 odd:-rotate-1 shadow-lg">
              <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 ${TAPE_COLORS[idx % TAPE_COLORS.length]} backdrop-blur-sm -rotate-2 z-10`}></div>
              
              <div onClick={() => onArticleClick(art)} className="cursor-pointer">
                {art.imageUrl && <img src={art.imageUrl} className="w-full aspect-square object-cover border-b-2 border-slate-900" />}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles size={12} className="text-yellow-500" />
                    <span className="text-[8px] font-black uppercase text-indigo-500">{art.category}</span>
                  </div>
                  <h3 className="text-2xl font-sketch leading-tight text-slate-900 group-hover:text-indigo-600 transition-colors">{art.title}</h3>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed line-clamp-3 italic">"{art.excerpt}"</p>
                </div>
              </div>

              <div className="p-6 pt-0 mt-auto border-t border-dashed border-slate-100 space-y-4">
                <div className="flex items-center justify-between text-[8px] font-black uppercase text-slate-400 mb-4">
                   <span className="truncate max-w-[100px]">{art.author}</span>
                   <span>{art.date}</span>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                  <div className="flex items-center gap-6">
                    <button onClick={() => onLike(art.id)} className="flex items-center gap-2 group/like">
                      <Heart size={20} className="text-slate-300 group-hover/like:text-red-500 transition-all" />
                      <span className="text-xs font-black">{art.likes || 0}</span>
                    </button>
                    <button onClick={() => setActiveCommentId(activeCommentId === art.id ? null : art.id)} className="flex items-center gap-2 group/comm">
                      <MessageCircle size={20} className="text-slate-300 group-hover/comm:text-indigo-600 transition-all" />
                      <span className="text-xs font-black">{art.comments?.length || 0}</span>
                    </button>
                  </div>
                </div>

                {activeCommentId === art.id && (
                  <div className="pt-4 animate-in slide-in-from-top-2 duration-300">
                    <div className="max-h-32 overflow-y-auto space-y-2 mb-4 pr-2 no-scrollbar">
                      {art.comments?.map(c => (
                        <div key={c.id} className="text-[10px] bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <p className="font-black text-indigo-600 mb-1">{c.userName}</p>
                          <p className="text-slate-600">{c.text}</p>
                        </div>
                      ))}
                    </div>
                    {currentUser ? (
                      <form onSubmit={(e) => handleCommentSubmit(e, art.id)} className="flex gap-2">
                        <input 
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          placeholder="Diga algo..."
                          className="flex-grow bg-slate-100 border-none rounded-xl px-3 py-2 text-[10px] font-bold outline-none"
                        />
                        <button type="submit" className="bg-slate-900 text-yellow-400 p-2 rounded-xl">
                          <Send size={14} />
                        </button>
                      </form>
                    ) : (
                      <p className="text-[8px] text-slate-400 font-black uppercase text-center">Acesse para comentar</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BlogHub;
