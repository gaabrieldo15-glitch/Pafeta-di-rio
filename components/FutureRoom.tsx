
import React, { useState } from 'react';
import { 
  Rocket, ExternalLink, Target, Trophy, ChevronRight, 
  Sparkles, GraduationCap, PlayCircle, BookOpen, 
  Zap, BrainCircuit, Star
} from 'lucide-react';
import { Mission, User } from '../types';

interface FutureRoomProps {
  user: User | null;
  missions: Mission[];
  onStartMission: (mission: Mission) => void;
}

const FutureRoom: React.FC<FutureRoomProps> = ({ user, missions, onStartMission }) => {
  return (
    <div className="space-y-16 animate-in fade-in duration-700 pb-20">
      {/* Hero Banner */}
      <section className="relative h-[400px] bg-slate-900 rounded-[4rem] border-8 border-slate-900 overflow-hidden shadow-[20px_20px_0_0_#4f46e5] flex flex-col justify-center px-12 lg:px-20">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#4f46e5_1px,transparent_1px)] [background-size:24px_24px] animate-[pulse_8s_infinite]"></div>
        <div className="absolute top-10 right-10 flex gap-4">
           <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 animate-bounce"><Zap className="text-yellow-400" /></div>
           <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 animate-[bounce_1s_infinite_0.2s]"><BrainCircuit className="text-indigo-400" /></div>
        </div>
        
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="flex items-center gap-3">
             <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.3em]">Ambiente Digital</span>
             <Sparkles className="text-yellow-400" size={16}/>
          </div>
          <h2 className="text-6xl lg:text-7xl font-sketch italic text-white leading-none">Sala do <span className="text-indigo-400 underline decoration-wavy decoration-yellow-400">Futuro</span></h2>
          <p className="text-indigo-200 text-lg font-medium leading-relaxed">Conecte-se com a educação do amanhã. Acesse o portal oficial e complete missões para ganhar pontos e medalhas no Pafeta!</p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="https://saladofuturo.educacao.sp.gov.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-black uppercase text-[10px] shadow-2xl flex items-center gap-4 hover:bg-yellow-400 transition-all group"
            >
              <ExternalLink size={20} /> Acessar Portal Oficial
            </a>
          </div>
        </div>
      </section>

      {/* User Dashboard */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[3rem] border-4 border-slate-900 shadow-[10px_10px_0_0_#000] flex items-center gap-6">
          <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center border-4 border-slate-900 shadow-md">
            <Trophy className="text-slate-900" size={32} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Seu Ranking</p>
            <h4 className="text-3xl font-sketch italic">#{user ? Math.floor(Math.random()*100)+1 : '--'} Lugar</h4>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[3rem] border-4 border-slate-900 shadow-[10px_10px_0_0_#000] flex items-center gap-6">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center border-4 border-slate-900 shadow-md">
            <Zap className="text-white" size={32} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Pontos Totais</p>
            <h4 className="text-3xl font-sketch italic">{user?.points || 0} PTS</h4>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[3rem] border-4 border-slate-900 shadow-[10px_10px_0_0_#000] flex items-center gap-6">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center border-4 border-slate-900 shadow-md">
            <Star className="text-white" size={32} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Missões Concluídas</p>
            <h4 className="text-3xl font-sketch italic">{user?.completedMissions?.length || 0} / {missions.length}</h4>
          </div>
        </div>
      </section>

      {/* Mission Grid */}
      <section className="space-y-10">
        <div className="flex items-center gap-4 border-b-4 border-slate-900 pb-4">
           <Target className="text-slate-900" size={32} />
           <h3 className="text-4xl font-sketch italic uppercase">Missões de Jornalista</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
           {missions.map((mission) => {
             const isCompleted = user?.completedMissions?.includes(mission.id);
             return (
               <div 
                 key={mission.id}
                 className={`group relative bg-white border-4 border-slate-900 rounded-[3rem] overflow-hidden transition-all hover:-translate-y-2 ${isCompleted ? 'opacity-75 grayscale' : 'shadow-[12px_12px_0_0_#eab308]'}`}
               >
                 <div className="aspect-video relative overflow-hidden bg-slate-100 border-b-4 border-slate-900">
                    <img src={mission.imageUrl} className="w-full h-full object-cover" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black uppercase border-2 border-slate-900 flex items-center gap-2">
                       <Zap size={14} className="text-yellow-500" /> +{mission.points}
                    </div>
                    {isCompleted && (
                      <div className="absolute inset-0 bg-emerald-500/40 flex items-center justify-center">
                         <div className="bg-white px-6 py-2 rounded-full font-black text-[10px] uppercase border-2 border-slate-900 shadow-lg">Completada!</div>
                      </div>
                    )}
                 </div>
                 <div className="p-8 space-y-4">
                    <h4 className="text-2xl font-black uppercase tracking-tighter">{mission.title}</h4>
                    <p className="text-sm font-medium text-slate-500 line-clamp-2">{mission.description}</p>
                    <button 
                      onClick={() => !isCompleted && onStartMission(mission)}
                      disabled={isCompleted}
                      className={`w-full py-4 rounded-2xl font-black uppercase text-[10px] flex items-center justify-center gap-4 transition-all ${isCompleted ? 'bg-slate-100 text-slate-300' : 'bg-slate-900 text-yellow-400 hover:bg-black'}`}
                    >
                      {isCompleted ? 'Finalizada' : 'Iniciar Missão'} <ChevronRight size={16}/>
                    </button>
                 </div>
               </div>
             );
           })}
        </div>
      </section>
    </div>
  );
};

export default FutureRoom;
