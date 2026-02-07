
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Article } from '../types';

interface CarouselProps {
  articles: Article[];
  onArticleClick: (article: Article) => void;
}

const Carousel: React.FC<CarouselProps> = ({ articles, onArticleClick }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % articles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [articles.length]);

  if (articles.length === 0) return null;

  const next = () => setCurrent((prev) => (prev + 1) % articles.length);
  const prev = () => setCurrent((prev) => (prev - 1 + articles.length) % articles.length);

  const active = articles[current];

  return (
    <div className="relative group h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
      <div className="absolute inset-0 transition-opacity duration-1000">
        <img 
          src={active.imageUrl} 
          alt={active.title}
          className="w-full h-full object-cover animate-in fade-in zoom-in-105 duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col justify-end p-6 lg:p-12">
          <div className="flex gap-4 items-center mb-4">
            <span className="px-4 py-1.5 bg-yellow-400 text-slate-900 text-xs font-black rounded-full uppercase tracking-widest">
              Destaque: {active.category}
            </span>
          </div>
          <h2 className="text-white text-2xl lg:text-5xl font-black mb-4 lg:mb-6 max-w-4xl leading-tight">
            {active.title}
          </h2>
          <button 
            onClick={() => onArticleClick(active)}
            className="flex items-center gap-2 text-yellow-400 font-black group-hover:gap-4 transition-all w-fit"
          >
            LER MATÉRIA COMPLETA <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 right-12 flex gap-2">
        {articles.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all ${i === current ? 'w-8 bg-yellow-400' : 'w-2 bg-white/50'}`}
          />
        ))}
      </div>

      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronLeft size={24} />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default Carousel;
