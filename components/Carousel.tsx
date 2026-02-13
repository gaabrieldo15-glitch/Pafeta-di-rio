
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Tv, Mic, Newspaper, PenTool, Flame } from 'lucide-react';
import { Article, Category } from '../types';

interface CarouselProps {
  articles: Article[];
  onArticleClick: (article: Article) => void;
}

const Carousel: React.FC<CarouselProps> = ({ articles, onArticleClick }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (articles.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % articles.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [articles.length]);

  if (articles.length === 0) return null;

  const next = () => setCurrent((prev) => (prev + 1) % articles.length);
  const prev = () => setCurrent((prev) => (prev - 1 + articles.length) % articles.length);

  const active = articles[current];

  const getIcon = (type: string, category: string) => {
    if (category === Category.ESCANDALO) return <Flame size={20} />;
    switch (type) {
      case 'webseries': return <Tv size={20} />;
      case 'podcast': return <Mic size={20} />;
      case 'blog': return <PenTool size={20} />;
      default: return <Newspaper size={20} />;
    }
  };

  const getLabel = (type: string) => {
    switch (type) {
      case 'webseries': return 'ASSISTIR AGORA';
      case 'podcast': return 'OUVIR PODCAST';
      default: return 'LER MATÉRIA COMPLETA';
    }
  };

  return (
    <div className="relative h-[450px] lg:h-[600px] w-full bg-slate-900 rounded-[4rem] border-8 border-slate-900 overflow-hidden shadow-[20px_20px_0_0_#eab308] group transition-all duration-500 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[24px_24px_0_0_#eab308]">
      <div className="absolute inset-0 transition-opacity duration-1000">
        <img 
          src={active.imageUrl} 
          alt={active.title}
          className="w-full h-full object-cover opacity-60 scale-105 group-hover:scale-110 transition-transform duration-[2000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent flex flex-col justify-end p-8 lg:p-16">
          <div className="flex gap-4 items-center mb-6 animate-in slide-in-from-left-8 duration-500">
            <span className={`px-5 py-2 ${active.category === Category.ESCANDALO ? 'bg-red-600' : 'bg-yellow-400'} text-slate-900 text-[10px] font-black rounded-xl uppercase tracking-[0.2em] flex items-center gap-2 shadow-xl`}>
              {getIcon(active.type, active.category)}
              {active.category}
            </span>
          </div>
          
          <h2 className="text-white text-4xl lg:text-7xl font-sketch italic mb-6 max-w-5xl leading-[1.1] animate-in slide-in-from-bottom-8 duration-700">
            {active.title}
          </h2>
          
          <p className="text-slate-300 text-lg lg:text-xl font-medium max-w-2xl mb-10 line-clamp-2 opacity-80 animate-in slide-in-from-bottom-4 duration-700 delay-100">
            {active.excerpt}
          </p>

          <button 
            onClick={() => onArticleClick(active)}
            className="flex items-center gap-4 bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-black uppercase text-xs shadow-2xl hover:bg-yellow-400 transition-all w-fit animate-in fade-in duration-1000 delay-300 group/btn"
          >
            {getLabel(active.type)} 
            <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 right-12 flex gap-3">
        {articles.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-500 ${i === current ? 'w-12 bg-yellow-400' : 'w-2 bg-white/30 hover:bg-white/50'}`}
          />
        ))}
      </div>

      {articles.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-8 top-1/2 -translate-y-1/2 p-4 bg-white/10 backdrop-blur-md hover:bg-white/30 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
            <ChevronLeft size={32} />
          </button>
          <button onClick={next} className="absolute right-8 top-1/2 -translate-y-1/2 p-4 bg-white/10 backdrop-blur-md hover:bg-white/30 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0">
            <ChevronRight size={32} />
          </button>
        </>
      )}
    </div>
  );
};

export default Carousel;
