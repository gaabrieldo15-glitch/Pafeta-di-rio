
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Clock, ChevronRight, ListVideo, Mic2, Tv, ArrowLeft, Share2, Info, Maximize, Volume2, SkipForward, SkipBack, Heart } from 'lucide-react';
import { Article, Episode, Season } from '../types';

interface SeriesViewerProps {
  series: Article;
  onBack: () => void;
}

const SeriesViewer: React.FC<SeriesViewerProps> = ({ series, onBack }) => {
  const [selectedSeason, setSelectedSeason] = useState<Season>(series.seasons?.[0] || { id: '0', number: 1, title: 'Temp 1', description: '', episodes: [] });
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(selectedSeason.episodes[0] || null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const isPodcast = series.type === 'podcast';

  useEffect(() => {
    if (selectedSeason.episodes.length > 0) {
      setCurrentEpisode(selectedSeason.episodes[0]);
      setProgress(0);
      setIsPlaying(false);
    }
  }, [selectedSeason]);

  useEffect(() => {
    const media = isPodcast ? audioRef.current : videoRef.current;
    if (media) {
      media.volume = volume / 100;
    }
  }, [volume, isPodcast, currentEpisode]);

  const handleTimeUpdate = () => {
    const media = isPodcast ? audioRef.current : videoRef.current;
    if (media && isFinite(media.duration) && media.duration > 0) {
      const val = (media.currentTime / media.duration) * 100;
      if (isFinite(val)) {
        setProgress(val);
      }
    }
  };

  const togglePlay = async () => {
    const media = isPodcast ? audioRef.current : videoRef.current;
    if (media) {
      try {
        if (isPlaying) {
          media.pause();
          setIsPlaying(false);
        } else {
          const playPromise = media.play();
          if (playPromise !== undefined) {
            await playPromise;
            setIsPlaying(true);
          }
        }
      } catch (err) {
        console.warn("Reprodução interrompida ou falhou:", err);
        setIsPlaying(false);
      }
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const media = isPodcast ? audioRef.current : videoRef.current;
    if (media) {
      const scrubValue = parseFloat(e.target.value);
      if (isFinite(media.duration) && media.duration > 0 && isFinite(scrubValue)) {
        const newTime = (scrubValue / 100) * media.duration;
        if (isFinite(newTime)) {
          media.currentTime = newTime;
          setProgress(scrubValue);
        }
      }
    }
  };

  if (!series.seasons || series.seasons.length === 0) {
    return (
      <div className="bg-white rounded-[3rem] border-4 border-slate-900 p-20 text-center space-y-6">
        <Tv size={64} className="mx-auto text-slate-200" />
        <h2 className="font-sketch text-4xl italic text-slate-400">Conteúdo Indisponível</h2>
        <button onClick={onBack} className="text-sm font-black uppercase text-yellow-600 underline">Voltar</button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in zoom-in-95 duration-700 max-w-7xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-4 bg-white border-4 border-slate-900 rounded-3xl text-slate-900 hover:bg-yellow-400 transition-all shadow-[6px_6px_0_0_#000]">
            <ArrowLeft size={24} />
          </button>
          <div>
             <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.5em]">{series.title}</span>
             <h2 className="text-4xl font-sketch italic text-slate-900 leading-none">{currentEpisode?.title}</h2>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] hover:bg-black transition-all">
             <Heart size={16} className="fill-red-500 text-red-500" /> Favoritar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <div className="relative aspect-video rounded-[3.5rem] overflow-hidden border-8 border-slate-900 shadow-[25px_25px_0_0_#000] bg-slate-950 group/player">
             {isPodcast ? (
               <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-black flex flex-col items-center justify-center p-12">
                  <div className="w-64 h-64 relative">
                    <img 
                      src={currentEpisode?.thumbnailUrl || series.imageUrl} 
                      className={`w-full h-full object-cover rounded-[3rem] border-4 border-white/20 transition-all duration-[3000ms] ${isPlaying ? 'scale-110 rotate-3 shadow-[0_0_100px_rgba(234,179,8,0.2)]' : 'scale-100'}`} 
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                       {isPlaying && (
                         <div className="flex gap-1.5 items-end h-10">
                           <div className="w-2 bg-yellow-400 animate-[bounce_0.6s_infinite]"></div>
                           <div className="w-2 bg-yellow-400 animate-[bounce_0.6s_infinite_0.1s]"></div>
                           <div className="w-2 bg-yellow-400 animate-[bounce_0.6s_infinite_0.2s]"></div>
                           <div className="w-2 bg-yellow-400 animate-[bounce_0.6s_infinite_0.3s]"></div>
                         </div>
                       )}
                    </div>
                  </div>
                  <audio ref={audioRef} src={currentEpisode?.audioUrl} onTimeUpdate={handleTimeUpdate} onEnded={() => setIsPlaying(false)} />
                  <div className="mt-10 text-center">
                    <h3 className="text-white text-3xl font-black mb-2">{currentEpisode?.title}</h3>
                    <p className="text-indigo-400 font-bold uppercase text-[10px] tracking-[0.4em]">{series.title}</p>
                  </div>
               </div>
             ) : (
               <video 
                 ref={videoRef} 
                 src={currentEpisode?.videoUrl} 
                 poster={currentEpisode?.thumbnailUrl || series.imageUrl}
                 className="w-full h-full object-cover"
                 onTimeUpdate={handleTimeUpdate}
                 onEnded={() => setIsPlaying(false)}
                 onClick={togglePlay}
               />
             )}

             <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/90 to-transparent p-12 opacity-0 group-hover/player:opacity-100 transition-all duration-500 translate-y-6 group-hover/player:translate-y-0">
               <div className="space-y-8">
                 <div className="relative group/bar h-6 flex items-center">
                    <input 
                      type="range" min="0" max="100" value={progress} onChange={handleScrub}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    />
                    <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-yellow-400 shadow-[0_0_25px_rgba(234,179,8,0.8)] transition-all duration-150 relative" 
                        style={{ width: `${progress}%` }}
                      >
                         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-yellow-400 rounded-full shadow-2xl scale-0 group-hover/bar:scale-100 transition-transform"></div>
                      </div>
                    </div>
                 </div>

                 <div className="flex items-center justify-between text-white">
                   <div className="flex items-center gap-12">
                     <div className="flex items-center gap-6">
                        <SkipBack size={32} className="hover:text-yellow-400 cursor-pointer transition-colors" />
                        <button onClick={togglePlay} className="hover:scale-110 transition-transform active:scale-95 bg-white rounded-full p-2">
                          {isPlaying ? <Pause size={48} fill="black" className="text-black" /> : <Play size={48} fill="black" className="text-black ml-1.5" />}
                        </button>
                        <SkipForward size={32} className="hover:text-yellow-400 cursor-pointer transition-colors" />
                     </div>
                     <div className="h-10 w-px bg-white/10"></div>
                     <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase text-yellow-400 tracking-[0.4em] mb-1">Tocando Agora</span>
                        <h4 className="text-2xl font-bold truncate max-w-sm tracking-tight">{currentEpisode?.title}</h4>
                     </div>
                   </div>

                   <div className="flex items-center gap-10">
                      <div className="flex items-center gap-6 group/vol">
                        <Volume2 size={24} className="hover:text-yellow-400 cursor-pointer transition-colors" />
                        <input 
                          type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(parseInt(e.target.value))}
                          className="w-24 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-yellow-400"
                        />
                      </div>
                      <Maximize size={24} className="hover:text-yellow-400 cursor-pointer transition-colors" />
                   </div>
                 </div>
               </div>
             </div>
          </div>

          <div className="bg-white p-12 rounded-[4rem] border-4 border-slate-900 shadow-[15px_15px_0_0_#000] animate-in slide-in-from-bottom-8">
             <div className="flex justify-between items-start mb-8">
                <div>
                   <span className="bg-slate-100 text-slate-500 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest mb-3 inline-block">EPISÓDIO {selectedSeason.episodes.indexOf(currentEpisode!) + 1}</span>
                   <h2 className="text-5xl font-black text-slate-900 leading-tight uppercase tracking-tighter">{currentEpisode?.title}</h2>
                </div>
                <div className="flex gap-4">
                   <button className="p-5 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-3xl transition-all border-4 border-transparent hover:border-slate-900"><Share2 size={28}/></button>
                   <button className="p-5 bg-slate-50 text-slate-400 hover:text-slate-900 rounded-3xl transition-all border-4 border-transparent hover:border-slate-900"><Info size={28}/></button>
                </div>
             </div>
             <p className="text-2xl text-slate-600 font-medium leading-relaxed italic">"{currentEpisode?.description || series.excerpt}"</p>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col">
           <div className="bg-slate-900 border-8 border-slate-900 rounded-[3.5rem] p-8 shadow-[15px_15px_0_0_#eab308] flex flex-col h-[700px] sticky top-32">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-white font-sketch text-3xl italic flex items-center gap-3"><ListVideo className="text-yellow-400" size={32}/> Episódios</h3>
                <select 
                  value={selectedSeason.id}
                  onChange={(e) => setSelectedSeason(series.seasons!.find(s => s.id === e.target.value)!)}
                  className="bg-slate-800 text-white text-[10px] font-black px-4 py-2 rounded-xl outline-none border-2 border-slate-700 focus:border-yellow-400 transition-all cursor-pointer"
                >
                  {series.seasons.map(s => <option key={s.id} value={s.id}>Temporada {s.number}</option>)}
                </select>
              </div>

              <div className="space-y-4 overflow-y-auto pr-3 flex-grow scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-slate-800">
                {selectedSeason.episodes.map((ep, idx) => (
                  <button 
                    key={ep.id}
                    onClick={() => { setCurrentEpisode(ep); setIsPlaying(false); setProgress(0); }}
                    className={`w-full text-left p-5 rounded-[2.5rem] flex items-center gap-5 border-4 transition-all duration-300 group/item ${
                      currentEpisode?.id === ep.id 
                      ? 'bg-yellow-400 border-yellow-400 text-slate-900 shadow-[8px_8px_0_0_#000] -translate-y-1' 
                      : 'bg-slate-800/50 border-transparent text-slate-400 hover:bg-slate-800 hover:text-white hover:-translate-y-1'
                    }`}
                  >
                    <div className="relative w-28 h-20 rounded-2xl overflow-hidden border-2 border-slate-900 shrink-0 shadow-lg">
                      <img src={ep.thumbnailUrl || series.imageUrl} className="w-full h-full object-cover transition-transform group-hover/item:scale-110" />
                      {currentEpisode?.id === ep.id ? (
                        <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                           <Play size={24} className="fill-white text-white" />
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 flex items-center justify-center transition-opacity">
                           <Play size={20} className="fill-white text-white" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[9px] font-black uppercase opacity-60 mb-1">EP {idx + 1}</div>
                      <h4 className="font-black text-sm truncate leading-tight mb-1 uppercase tracking-tight">{ep.title}</h4>
                      <div className="flex items-center gap-1 opacity-60">
                        <Clock size={10} />
                        <span className="text-[8px] font-black uppercase">{ep.duration}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SeriesViewer;
