
import React from 'react';
import { Newspaper, Mail, GraduationCap, Heart, ExternalLink, ShieldCheck, Info, Sparkles, PenTool, Bookmark } from 'lucide-react';
import { FooterConfig } from '../types';

interface FooterProps {
  config: FooterConfig;
}

const Footer: React.FC<FooterProps> = ({ config }) => {
  // Fallback para evitar crash se config for undefined
  if (!config) return null;

  return (
    <footer className="mt-10 lg:mt-20 relative w-full bg-white border-t-[12px] border-slate-900 overflow-hidden">
      {/* --- FUNDO DE FOLHA DE CADERNO HORIZONTAL --- */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] z-0">
        <div className="w-full h-full bg-[linear-gradient(transparent_31px,#000_32px)] bg-[size:100%_32px]"></div>
      </div>

      {/* --- PREENCHIMENTO DA LATERAL ESQUERDA (O "ESPAÇO FALTANDO") --- */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-slate-50 border-r-4 border-slate-200 z-10 hidden lg:flex flex-col items-center justify-around py-12">
        {/* Furos do Espiral */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-slate-300 shadow-inner"></div>
        ))}
      </div>
      
      {/* Linha de Margem Vermelha Vertical */}
      <div className="absolute left-32 top-0 bottom-0 w-[2px] bg-red-200 z-10 hidden lg:block"></div>

      {/* --- CONTEÚDO PRINCIPAL --- */}
      <div className="max-w-[1400px] mx-auto px-6 lg:pl-48 lg:pr-20 pt-12 pb-24 lg:pt-24 lg:pb-40 relative z-20">
        
        {/* Cabeçalho do Rodapé com Estilo Jornalístico */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 lg:mb-20 gap-8 border-b-4 border-slate-100 pb-8 lg:pb-12 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 lg:gap-6">
            <div className="w-12 h-12 lg:w-16 lg:h-16 bg-yellow-400 rounded-2xl border-4 border-slate-900 flex items-center justify-center shadow-[4px_4px_0_0_#000] rotate-[-2deg]">
              <Newspaper size={24} className="lg:hidden" />
              <Newspaper size={32} className="hidden lg:block" />
            </div>
            <div>
              <h2 className="font-sketch text-3xl lg:text-5xl italic text-slate-900 leading-none">Pafeta Diário</h2>
              <p className="text-[8px] lg:text-[10px] font-black uppercase text-indigo-600 mt-1 lg:mt-2 tracking-[0.3em]">A voz oficial dos estudantes</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2">Contato Oficial</p>
            <a 
              href={`mailto:${config.contactEmail || 'contato@pafeta.edu.br'}`} 
              className="group flex items-center gap-3 lg:gap-4 bg-slate-900 text-yellow-400 px-5 lg:px-6 py-3 lg:py-4 rounded-2xl hover:scale-105 transition-all border-2 border-slate-900 shadow-[4px_4px_0_0_#eab308]"
            >
              <Mail size={18} className="group-hover:rotate-12 transition-transform" />
              <span className="font-black text-[10px] lg:text-xs lowercase">{config.contactEmail || 'pafetadiario@outlook.com'}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          
          {/* Coluna Sobre */}
          <div className="space-y-4 lg:space-y-6">
            <h4 className="text-[10px] lg:text-[11px] font-black uppercase text-slate-400 tracking-[0.4em] flex items-center gap-2">
              <Info size={14} className="text-indigo-600" /> Sobre Nós
            </h4>
            <p className="text-xs lg:text-sm font-medium text-slate-500 leading-relaxed italic bg-slate-50 p-5 lg:p-6 rounded-[2rem] border-2 border-slate-100 relative">
              <Bookmark className="absolute -top-3 -right-3 text-yellow-400" size={20} />
              "{config.aboutText || 'Informação horizontal e democrática feita por alunos.'}"
            </p>
          </div>

          {/* Coluna Navegação */}
          <div className="space-y-4 lg:space-y-6">
            <h4 className="text-[10px] lg:text-[11px] font-black uppercase text-slate-400 tracking-[0.4em] flex items-center gap-2">
              <PenTool size={14} className="text-indigo-600" /> Mapa do Site
            </h4>
            <ul className="space-y-3 lg:space-y-4 font-black uppercase text-[9px] lg:text-[10px] tracking-widest text-slate-900">
              {['Notícias', 'Blog da Galera', 'Sala do Futuro', 'Pafeta TV'].map(item => (
                <li key={item} className="hover:text-indigo-600 cursor-pointer flex items-center gap-3 group transition-all">
                  <div className="w-2 h-2 rounded-full bg-yellow-400 group-hover:scale-150 transition-all"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna Escola */}
          <div className="space-y-4 lg:space-y-6">
            <h4 className="text-[10px] lg:text-[11px] font-black uppercase text-slate-400 tracking-[0.4em] flex items-center gap-2">
              <GraduationCap size={14} className="text-indigo-600" /> Institucional
            </h4>
            <div className="bg-slate-900 p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] text-white shadow-xl group border-2 border-slate-800">
              <p className="text-[10px] lg:text-xs font-black uppercase mb-1">{config.schoolName || 'E.E. Rogerio Levorin'}</p>
              <p className="text-[8px] lg:text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-loose">{config.boardInfo || 'Diretoria de Ensino'}</p>
              <div className="mt-4 lg:mt-6 pt-3 lg:pt-4 border-t border-white/10">
                <a href={config.sedLink || '#'} target="_blank" rel="noopener noreferrer" className="text-[9px] lg:text-[10px] font-black text-yellow-400 flex items-center gap-2 hover:underline transition-all">
                  Secretaria Digital <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Coluna Apoio */}
          <div className="flex flex-col justify-center">
            <div className="p-6 lg:p-8 bg-indigo-600 rounded-[2.5rem] lg:rounded-[3rem] border-4 border-slate-900 shadow-none rotate-1 hover:rotate-0 transition-all duration-500 relative group">
              <div className="absolute -top-4 -right-4 lg:-top-6 lg:-right-6 w-12 h-12 lg:w-16 lg:h-16 bg-yellow-400 rounded-full border-4 border-slate-900 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <Sparkles size={20} className="text-slate-900" />
              </div>
              <h4 className="text-white font-sketch text-2xl lg:text-3xl mb-2 italic">{config.supportTitle || 'Apoie a Voz'}</h4>
              <p className="text-indigo-100 text-[9px] lg:text-[10px] font-black uppercase mb-4 lg:mb-6 leading-relaxed">{config.supportText || 'Sua participação faz o jornal crescer!'}</p>
              <button className="w-full bg-white text-slate-900 py-3 lg:py-4 rounded-xl font-black uppercase text-[9px] lg:text-[10px] border-2 border-slate-900 hover:bg-yellow-400 transition-colors">
                FALAR COM A REDAÇÃO
              </button>
            </div>
          </div>
        </div>

        {/* Rodapé Inferior */}
        <div className="mt-16 lg:mt-24 pt-8 lg:pt-10 border-t-4 border-dashed border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-10">
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <p className="text-[8px] lg:text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] flex items-center gap-2">
              © {new Date().getFullYear()} PAFETA DIÁRIO <span className="text-slate-200 hidden sm:inline">|</span> FEITO COM <Heart size={10} className="text-red-500 fill-red-500" /> PELA GALERA
            </p>
            <span className="text-[7px] lg:text-[8px] font-bold text-slate-300 uppercase tracking-[0.4em]">{config.footerCredit || 'Projeto Escolar Independente'}</span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
            <div className="hidden sm:flex items-center gap-3 lg:gap-4 text-[8px] lg:text-[9px] font-black uppercase text-slate-300">
              <span>Termos</span>
              <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
              <span>Privacidade</span>
              <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
              <span className="flex items-center gap-2"><ShieldCheck size={12}/> Moderado</span>
            </div>
            <div className="px-4 lg:px-6 py-2 bg-slate-900 text-yellow-400 text-[8px] lg:text-[9px] font-black rounded-full uppercase tracking-[0.3em] border-2 border-slate-800">
              V 2.5 STABLE
            </div>
          </div>
        </div>
      </div>

      {/* --- BARRA FINAL SÓLIDA --- */}
      <div className="w-full h-8 lg:h-12 bg-slate-900 relative z-50"></div>
    </footer>
  );
};

export default Footer;
