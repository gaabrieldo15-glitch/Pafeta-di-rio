
import React from 'react';
import { Article, Category } from '../types';
import { ImageIcon } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  const isScandal = article.category === Category.ESCANDALO;

  return (
    <div 
      onClick={() => onClick(article)}
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col h-full border ${isScandal ? 'border-red-200 bg-red-50/10' : 'border-slate-200'} hover:-translate-y-1`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 flex items-center justify-center">
        {article.imageUrl ? (
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800';
            }}
          />
        ) : (
          <ImageIcon className="text-slate-300" size={40} />
        )}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 text-[10px] font-black rounded-lg shadow-lg uppercase tracking-wider ${
            isScandal ? 'bg-red-600 text-white' : 'bg-yellow-400 text-slate-900'
          }`}>
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className={`font-serif text-xl font-black mb-4 leading-tight group-hover:text-yellow-600 transition-colors ${
          isScandal ? 'text-red-900' : 'text-slate-900'
        }`}>
          {article.title}
        </h3>
        <p className="text-slate-500 text-sm line-clamp-3 mb-6 font-medium leading-relaxed">
          {article.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between text-[10px] text-slate-400 font-black uppercase tracking-widest border-t border-slate-100 pt-4">
          <span className={isScandal ? 'text-red-400' : ''}>{article.author}</span>
          <span className="text-slate-300">•</span>
          <span>{article.date}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
