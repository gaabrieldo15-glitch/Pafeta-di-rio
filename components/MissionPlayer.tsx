
import React, { useState, useEffect } from 'react';
import { 
  X, Check, AlertCircle, ChevronRight, Trophy, 
  Target, Rocket, Sparkles, Volume2, Gamepad2
} from 'lucide-react';
import { Mission, Exercise } from '../types';

interface MissionPlayerProps {
  mission: Mission;
  onComplete: (points: number) => void;
  onClose: () => void;
}

const MissionPlayer: React.FC<MissionPlayerProps> = ({ mission, onComplete, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentExercise = mission.exercises[currentStep];

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleVerify = () => {
    if (selectedOption === null) return;

    const correct = selectedOption === currentExercise.correctIndex;
    setIsAnswered(true);
    setFeedback(correct ? 'correct' : 'wrong');
    
    if (correct) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentStep < mission.exercises.length - 1) {
        setCurrentStep(s => s + 1);
        setSelectedOption(null);
        setIsAnswered(false);
        setFeedback(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const progress = ((currentStep) / mission.exercises.length) * 100;

  if (showResult) {
    const finalPoints = Math.floor((score / mission.exercises.length) * mission.points);
    return (
      <div className="fixed inset-0 z-[200] bg-indigo-600 flex items-center justify-center p-6 animate-in zoom-in duration-500">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,#ffffff_1px,transparent_1px)] [background-size:32px_32px]"></div>
        <div className="bg-white max-w-lg w-full rounded-[4rem] border-8 border-slate-900 p-12 text-center space-y-8 shadow-[30px_30px_0_0_#000] relative">
           <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-yellow-400 rounded-[2rem] border-4 border-slate-900 flex items-center justify-center shadow-xl rotate-12">
              <Trophy size={48} className="text-slate-900" />
           </div>
           
           <div className="pt-8">
             <h2 className="text-5xl font-sketch italic text-slate-900 mb-2">Missão Concluída!</h2>
             <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Você é um verdadeiro Pafeteiro</p>
           </div>

           <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-3xl border-4 border-slate-100">
                 <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Acertos</p>
                 <h4 className="text-4xl font-black text-emerald-500">{score} / {mission.exercises.length}</h4>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl border-4 border-slate-100">
                 <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Recompensa</p>
                 <h4 className="text-4xl font-black text-indigo-600">+{finalPoints} PTS</h4>
              </div>
           </div>

           <button 
             onClick={() => onComplete(finalPoints)}
             className="w-full py-6 bg-slate-900 text-yellow-400 rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-xl active:translate-y-2 transition-all border-b-8 border-yellow-600"
           >
             Coletar Prêmios
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] bg-indigo-500 flex flex-col animate-in fade-in duration-300">
      {/* HUD Header */}
      <header className="p-6 flex items-center justify-between text-white">
        <button onClick={onClose} className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><X size={24}/></button>
        <div className="flex flex-col items-center">
           <div className="flex items-center gap-2 mb-2">
             <Target className="text-yellow-400" size={16}/>
             <span className="text-[10px] font-black uppercase tracking-widest">{mission.title}</span>
           </div>
           <div className="w-64 h-4 bg-white/20 rounded-full overflow-hidden border-2 border-white/10">
              <div className="h-full bg-yellow-400 shadow-[0_0_15px_#eab308] transition-all duration-500" style={{ width: `${progress}%` }} />
           </div>
        </div>
        <div className="bg-white/10 px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-4">
           <div className="text-right">
              <p className="text-[8px] font-black uppercase opacity-60">Fase</p>
              <p className="text-xs font-black">{currentStep + 1} de {mission.exercises.length}</p>
           </div>
           <Gamepad2 size={24} className="text-indigo-200" />
        </div>
      </header>

      {/* Main Play Area */}
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="bg-white max-w-4xl w-full rounded-[4rem] border-8 border-slate-900 p-12 lg:p-20 shadow-[20px_20px_0_0_#000] relative overflow-hidden flex flex-col md:flex-row gap-12">
           {/* Visual Decoration */}
           <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none rotate-45"><Rocket size={200}/></div>
           
           {/* Media Side */}
           <div className="w-full md:w-1/2 space-y-8 relative z-10">
              <div className="aspect-video rounded-[3rem] bg-slate-100 border-4 border-slate-900 overflow-hidden shadow-inner flex items-center justify-center group">
                 {currentExercise.mediaUrl ? (
                   <img src={currentExercise.mediaUrl} className="w-full h-full object-cover" />
                 ) : (
                   <div className="text-center p-8 space-y-4">
                      <Sparkles size={64} className="text-yellow-400 mx-auto animate-pulse" />
                      <p className="text-xs font-black uppercase text-slate-300">Observe a questão ao lado</p>
                   </div>
                 )}
              </div>
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border-4 border-slate-100">
                 <h3 className="text-2xl font-black text-slate-900 leading-tight">{currentExercise.question}</h3>
              </div>
           </div>

           {/* Quiz Side */}
           <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6 relative z-10">
              <div className="space-y-4">
                 {currentExercise.options.map((option, idx) => (
                   <button 
                     key={idx}
                     onClick={() => handleOptionClick(idx)}
                     className={`w-full text-left p-6 rounded-[2.5rem] border-4 font-bold text-sm transition-all flex items-center justify-between group ${
                       selectedOption === idx 
                         ? 'bg-indigo-600 border-slate-900 text-white shadow-[8px_8px_0_0_#000] -translate-y-1' 
                         : 'bg-white border-slate-100 text-slate-600 hover:border-slate-900'
                     }`}
                   >
                     <span>{option}</span>
                     <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${selectedOption === idx ? 'bg-white border-white text-indigo-600' : 'border-slate-100 text-transparent'}`}>
                        <Check size={16} />
                     </div>
                   </button>
                 ))}
              </div>

              <button 
                onClick={handleVerify}
                disabled={selectedOption === null || isAnswered}
                className={`w-full py-6 rounded-[2.5rem] font-black uppercase text-xs shadow-xl transition-all flex items-center justify-center gap-4 ${
                  selectedOption === null 
                    ? 'bg-slate-100 text-slate-300' 
                    : 'bg-slate-900 text-yellow-400 hover:scale-105 active:scale-95'
                }`}
              >
                {isAnswered ? 'Validando...' : 'Confirmar Resposta'} <ChevronRight size={18}/>
              </button>
           </div>

           {/* Feedback Overlay */}
           {feedback && (
             <div className={`absolute inset-0 z-20 flex items-center justify-center p-10 animate-in fade-in duration-300 ${feedback === 'correct' ? 'bg-emerald-500/90' : 'bg-rose-500/90'}`}>
                <div className="bg-white p-12 rounded-[4rem] border-8 border-slate-900 text-center space-y-6 shadow-2xl animate-in zoom-in duration-300">
                   <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto border-8 border-slate-900 ${feedback === 'correct' ? 'bg-emerald-100 text-emerald-500' : 'bg-rose-100 text-rose-500'}`}>
                      {feedback === 'correct' ? <Check size={48} /> : <X size={48} />}
                   </div>
                   <h4 className="text-4xl font-sketch italic">{feedback === 'correct' ? 'Incrível!' : 'Quase lá...'}</h4>
                   <p className="text-xs font-black uppercase text-slate-400 tracking-widest">
                      {feedback === 'correct' ? 'Você acertou em cheio!' : 'A resposta correta era outra.'}
                   </p>
                </div>
             </div>
           )}
        </div>
      </main>
    </div>
  );
};

export default MissionPlayer;
