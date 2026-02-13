
import React, { useState, useRef, useEffect } from 'react';
import { 
  Type, Image as ImageIcon, Video, Mic, Move, Pencil,
  Trash2, Bold, Italic, Save, X, Upload, Highlighter, 
  Type as TypeIcon, LetterText, ArrowLeft, Edit3, Eraser,
  CheckCircle2, AlertCircle, AlignLeft, AlignCenter, AlignRight,
  Type as FontIcon, Camera
} from 'lucide-react';
import { MovableBlock, Article, Category } from '../types';

interface ContentEditorProps {
  onSave: (article: Partial<Article>) => void;
  onCancel: () => void;
  existingArticle?: Partial<Article>;
  forceType?: Article['type']; // Permite travar como 'blog' ou 'news'
}

const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 1400;
const SNAP_THRESHOLD = 12;

const SketchCanvas: React.FC<{ 
  block: MovableBlock; 
  onSave: (data: string) => void;
  isSelected: boolean;
}> = ({ block, onSave, isSelected }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = block.styles?.strokeColor || '#ef4444';
    ctx.lineWidth = block.styles?.strokeWidth || 5;
    ctxRef.current = ctx;

    if (block.content) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = block.content;
    }
  }, [block.styles?.strokeColor, block.styles?.strokeWidth]);

  const startDrawing = (e: React.PointerEvent) => {
    if (!isSelected) return;
    setIsDrawing(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctxRef.current?.beginPath();
    ctxRef.current?.moveTo(x, y);
  };

  const draw = (e: React.PointerEvent) => {
    if (!isDrawing || !isSelected) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctxRef.current?.lineTo(x, y);
    ctxRef.current?.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    ctxRef.current?.closePath();
    onSave(canvasRef.current?.toDataURL() || '');
  };

  return (
    <canvas
      ref={canvasRef}
      width={block.width}
      height={block.height}
      className={`bg-transparent cursor-crosshair touch-none ${isSelected ? 'pointer-events-auto' : 'pointer-events-none'}`}
      onPointerDown={startDrawing}
      onPointerMove={draw}
      onPointerUp={stopDrawing}
      onPointerLeave={stopDrawing}
    />
  );
};

const ContentEditor: React.FC<ContentEditorProps> = ({ onSave, onCancel, existingArticle, forceType }) => {
  const [blocks, setBlocks] = useState<MovableBlock[]>(existingArticle?.canvasBlocks || []);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [title, setTitle] = useState(existingArticle?.title || '');
  const [type, setType] = useState<Article['type']>(forceType || existingArticle?.type || 'canvas');
  const [coverUrl, setCoverUrl] = useState(existingArticle?.imageUrl || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200');
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [guides, setGuides] = useState<{ x?: number[]; y?: number[] }>({});
  const [alignedBlockIds, setAlignedBlockIds] = useState<Set<string>>(new Set());

  const addBlock = (type: MovableBlock['type']) => {
    const newBlock: MovableBlock = {
      id: Date.now().toString(),
      type,
      content: type === 'text' ? 'Novo parágrafo...' : '',
      x: 300,
      y: 400,
      width: type === 'text' ? 400 : 400,
      height: type === 'text' ? 100 : 400,
      styles: { 
        align: 'left', 
        fontFamily: 'serif',
        fontSize: 'md',
        strokeColor: '#ef4444',
        strokeWidth: 5,
        highlight: false
      }
    };
    setBlocks([...blocks, newBlock]);
    setSelectedBlockId(newBlock.id);
  };

  const handlePointerDown = (e: React.PointerEvent, blockId: string) => {
    if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement || (e.target as HTMLElement).closest('.editor-controls')) return;
    const block = blocks.find(b => b.id === blockId);
    if (!block) return;
    
    setSelectedBlockId(blockId);
    
    const isDragTrigger = block.type !== 'sketch' || (e.target as HTMLElement).closest('.drag-handle');
    if (isDragTrigger) {
      setIsDragging(true);
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      e.stopPropagation();
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !selectedBlockId || !canvasRef.current) return;
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const currentBlock = blocks.find(b => b.id === selectedBlockId);
    if (!currentBlock) return;

    let targetX = e.clientX - canvasRect.left - dragOffset.x;
    let targetY = e.clientY - canvasRect.top - dragOffset.y;

    const newXGuides: number[] = [];
    const newYGuides: number[] = [];
    const currentAlignedIds = new Set<string>();

    if (Math.abs(targetX + currentBlock.width / 2 - CANVAS_WIDTH / 2) < SNAP_THRESHOLD) {
      targetX = CANVAS_WIDTH / 2 - currentBlock.width / 2;
      newXGuides.push(CANVAS_WIDTH / 2);
    }

    blocks.forEach(other => {
      if (other.id === selectedBlockId) return;
      const otherPointsX = [other.x, other.x + other.width / 2, other.x + other.width];
      const myPointsX = [targetX, targetX + currentBlock.width / 2, targetX + currentBlock.width];
      
      let aligned = false;
      myPointsX.forEach((mp, mi) => {
        otherPointsX.forEach(op => {
          if (Math.abs(mp - op) < SNAP_THRESHOLD) {
            if (mi === 0) targetX = op;
            if (mi === 1) targetX = op - currentBlock.width / 2;
            if (mi === 2) targetX = op - currentBlock.width;
            newXGuides.push(op);
            aligned = true;
          }
        });
      });

      const otherPointsY = [other.y, other.y + other.height / 2, other.y + other.height];
      const myPointsY = [targetY, targetY + currentBlock.height / 2, targetY + currentBlock.height];
      myPointsY.forEach((mp, mi) => {
        otherPointsY.forEach(op => {
          if (Math.abs(mp - op) < SNAP_THRESHOLD) {
            if (mi === 0) targetY = op;
            if (mi === 1) targetY = op - currentBlock.height / 2;
            if (mi === 2) targetY = op - currentBlock.height;
            newYGuides.push(op);
            aligned = true;
          }
        });
      });

      if (aligned) currentAlignedIds.add(other.id);
    });

    setGuides({ x: newXGuides.length > 0 ? newXGuides : undefined, y: newYGuides.length > 0 ? newYGuides : undefined });
    setAlignedBlockIds(currentAlignedIds);
    setBlocks(prev => prev.map(b => b.id === selectedBlockId ? { ...b, x: targetX, y: targetY } : b));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    setGuides({});
    setAlignedBlockIds(new Set());
    if (e.target instanceof HTMLElement) e.target.releasePointerCapture(e.pointerId);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, blockId?: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const data = reader.result as string;
      if (blockId) {
        setBlocks(prev => prev.map(b => b.id === blockId ? { ...b, content: data } : b));
      } else {
        setCoverUrl(data);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!title.trim()) {
      alert("Ei, pafeteiro! Falta o título da sua matéria!");
      return;
    }

    const finalArticle: Article = {
      id: existingArticle?.id || Date.now().toString(),
      title: title.trim(),
      imageUrl: coverUrl,
      canvasBlocks: blocks,
      type: forceType || type,
      category: (forceType || type) === 'blog' ? Category.BLOG : Category.ESCOLAR,
      excerpt: blocks.find(b => b.type === 'text')?.content?.substring(0, 100) || "Conteúdo criado no Studio Pafeta.",
      content: "Matéria composta via Editor Visual",
      author: existingArticle?.author || "Redação Pafeta",
      likes: existingArticle?.likes || 0,
      comments: existingArticle?.comments || [],
      date: existingArticle?.date || new Date().toLocaleDateString('pt-BR')
    };
    
    onSave(finalArticle);
  };

  const currentBlock = blocks.find(b => b.id === selectedBlockId);

  return (
    <div className={`fixed inset-0 z-[150] bg-slate-100 flex flex-col animate-in fade-in duration-500 overflow-hidden ${isDragging ? 'select-none touch-none' : ''}`}>
      <header className="bg-slate-900 p-4 text-white flex items-center justify-between border-b-[10px] border-yellow-400 z-[160] shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 text-slate-900 rounded-xl flex items-center justify-center shadow-lg rotate-3">
               <Edit3 size={20} />
            </div>
            <div className="hidden sm:block">
              <h2 className="font-sketch text-xl italic leading-none">Studio <span className="text-yellow-400">Editor</span></h2>
            </div>
          </div>
          
          <div className="flex bg-white/10 p-1 rounded-2xl border border-white/5 gap-1">
            <button onClick={() => addBlock('text')} className="p-3 hover:bg-yellow-400 hover:text-slate-900 rounded-xl transition-all" title="Texto"><TypeIcon size={18}/></button>
            <button onClick={() => addBlock('sketch')} className="p-3 hover:bg-yellow-400 hover:text-slate-900 rounded-xl transition-all" title="Pincel"><Pencil size={18}/></button>
            <button onClick={() => addBlock('image')} className="p-3 hover:bg-yellow-400 hover:text-slate-900 rounded-xl transition-all" title="Imagem"><ImageIcon size={18}/></button>
            <button onClick={() => addBlock('video')} className="p-3 hover:bg-yellow-400 hover:text-slate-900 rounded-xl transition-all" title="Vídeo"><Video size={18}/></button>
            <button onClick={() => addBlock('audio')} className="p-3 hover:bg-yellow-400 hover:text-slate-900 rounded-xl transition-all" title="Áudio"><Mic size={18}/></button>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <button onClick={onCancel} className="text-[9px] font-black uppercase text-slate-400 hover:text-white transition-colors">Sair</button>
          <button 
            onClick={handleSave}
            className="bg-yellow-400 text-slate-900 px-8 py-4 rounded-2xl font-black uppercase text-[11px] shadow-xl active:scale-95 transition-all border-2 border-slate-900 flex items-center gap-2 animate-pulse hover:animate-none"
          >
            <CheckCircle2 size={16}/> Publicar Agora
          </button>
        </div>
      </header>

      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        <div className="w-full lg:w-80 bg-white border-b-4 lg:border-b-0 lg:border-r-4 border-slate-200 p-6 overflow-y-auto space-y-8 z-[155] no-scrollbar">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Informações Gerais</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-4 bg-slate-50 border-2 rounded-xl text-xs font-bold outline-none focus:border-yellow-400 transition-all" placeholder="Título da publicação..." />
            
            {!forceType && (
              <div className="space-y-2">
                <label className="text-[8px] font-black uppercase text-slate-300">Destino da Publicação</label>
                <div className="flex gap-2">
                   <button onClick={() => setType('blog')} className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase border-2 transition-all ${type === 'blog' ? 'bg-indigo-600 border-indigo-700 text-white' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>Blog da Galera</button>
                   <button onClick={() => setType('canvas')} className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase border-2 transition-all ${type === 'canvas' ? 'bg-slate-900 border-slate-950 text-yellow-400' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>Jornal Oficial</button>
                </div>
              </div>
            )}

            <div className="space-y-2">
               <label className="text-[8px] font-black uppercase text-slate-300">Upload da Capa</label>
               <label className="flex items-center gap-3 p-4 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-all overflow-hidden">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border shadow-sm shrink-0">
                    {coverUrl ? <img src={coverUrl} className="w-full h-full object-cover" /> : <Camera className="text-slate-300" />}
                  </div>
                  <span className="text-[9px] font-black uppercase text-slate-400 truncate">{coverUrl ? 'Alterar Capa' : 'Fazer Upload'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
               </label>
            </div>
          </div>

          {currentBlock ? (
            <div className="space-y-6 pt-6 border-t-2 border-slate-100 animate-in slide-in-from-left-4">
               <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black uppercase text-indigo-600">Bloco de {currentBlock.type}</h4>
                  <button onClick={() => setBlocks(blocks.filter(b => b.id !== selectedBlockId))} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all"><Trash2 size={16}/></button>
               </div>

               {currentBlock.type === 'text' && (
                 <div className="space-y-4 editor-controls">
                   <div className="flex flex-wrap gap-1">
                      <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, bold: !b.styles?.bold}} : b))} className={`p-2 rounded-lg border-2 ${currentBlock.styles?.bold ? 'bg-slate-900 text-white' : 'bg-white'}`} title="Negrito"><Bold size={14}/></button>
                      <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, highlight: !b.styles?.highlight}} : b))} className={`p-2 rounded-lg border-2 ${currentBlock.styles?.highlight ? 'bg-yellow-300 border-yellow-400' : 'bg-white'}`} title="Marca-texto"><Highlighter size={14}/></button>
                      <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, fontFamily: b.styles?.fontFamily === 'sketch' ? 'serif' : 'sketch'}} : b))} className={`p-2 rounded-lg border-2 ${currentBlock.styles?.fontFamily === 'sketch' ? 'bg-indigo-600 text-white' : 'bg-white'}`} title="Fonte"><LetterText size={14}/></button>
                      <div className="w-px h-6 bg-slate-200 mx-1"></div>
                      <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, align: 'left'}} : b))} className={`p-2 rounded-lg ${currentBlock.styles?.align === 'left' ? 'bg-slate-100' : ''}`}><AlignLeft size={14}/></button>
                      <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, align: 'center'}} : b))} className={`p-2 rounded-lg ${currentBlock.styles?.align === 'center' ? 'bg-slate-100' : ''}`}><AlignCenter size={14}/></button>
                      <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, align: 'right'}} : b))} className={`p-2 rounded-lg ${currentBlock.styles?.align === 'right' ? 'bg-slate-100' : ''}`}><AlignRight size={14}/></button>
                   </div>
                   
                   <div className="flex gap-2">
                     <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, fontSize: 'sm'}} : b))} className={`flex-1 py-1 rounded text-[8px] font-black border ${currentBlock.styles?.fontSize === 'sm' ? 'bg-slate-900 text-white' : 'bg-white'}`}>PEQUENO</button>
                     <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, fontSize: 'md'}} : b))} className={`flex-1 py-1 rounded text-[8px] font-black border ${currentBlock.styles?.fontSize === 'md' ? 'bg-slate-900 text-white' : 'bg-white'}`}>MÉDIO</button>
                     <button onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, fontSize: 'lg'}} : b))} className={`flex-1 py-1 rounded text-[8px] font-black border ${currentBlock.styles?.fontSize === 'lg' ? 'bg-slate-900 text-white' : 'bg-white'}`}>GRANDE</button>
                   </div>

                   <textarea 
                    value={currentBlock.content} 
                    onChange={(e) => setBlocks(blocks.map(b => b.id === currentBlock.id ? { ...b, content: e.target.value } : b))}
                    className="w-full h-32 p-4 bg-slate-50 border-2 rounded-xl text-xs font-bold outline-none focus:border-yellow-400"
                   />
                 </div>
               )}

               {(currentBlock.type === 'image' || currentBlock.type === 'video' || currentBlock.type === 'audio') && (
                 <div className="space-y-4">
                    <label className="w-full flex flex-col items-center justify-center p-8 border-4 border-dashed border-slate-100 rounded-3xl cursor-pointer hover:bg-slate-50 transition-all gap-2">
                       <Upload className="text-slate-300" />
                       <span className="text-[10px] font-black uppercase text-slate-400">Upload de Arquivo</span>
                       <input 
                        type="file" 
                        className="hidden" 
                        accept={currentBlock.type === 'video' ? 'video/*' : currentBlock.type === 'audio' ? 'audio/*' : 'image/*'} 
                        onChange={(e) => handleFileUpload(e, currentBlock.id)} 
                       />
                    </label>
                 </div>
               )}

               {currentBlock.type === 'sketch' && (
                 <div className="space-y-4">
                    <div className="flex gap-2 justify-center">
                      {['#ef4444', '#3b82f6', '#10b981', '#000000'].map(c => (
                        <button key={c} onClick={() => setBlocks(blocks.map(b => b.id === selectedBlockId ? {...b, styles: {...b.styles, strokeColor: c}} : b))} className={`w-8 h-8 rounded-full border-2 ${currentBlock.styles?.strokeColor === c ? 'border-slate-900 scale-110' : 'border-transparent'}`} style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <button onClick={() => setBlocks(blocks.map(b => b.id === currentBlock.id ? { ...b, content: '' } : b))} className="w-full py-2 bg-red-50 text-red-600 rounded-xl font-black uppercase text-[10px] border-2 border-red-100 flex items-center justify-center gap-2"><Eraser size={14}/> Limpar Tudo</button>
                 </div>
               )}
               
               <div className="grid grid-cols-2 gap-2">
                 <input type="number" value={currentBlock.width} onChange={e => setBlocks(blocks.map(b => b.id === currentBlock.id ? {...b, width: parseInt(e.target.value)} : b))} className="w-full p-2 bg-slate-50 border-2 rounded-lg text-xs font-bold" title="Largura" />
                 <input type="number" value={currentBlock.height} onChange={e => setBlocks(blocks.map(b => b.id === currentBlock.id ? {...b, height: parseInt(e.target.value)} : b))} className="w-full p-2 bg-slate-50 border-2 rounded-lg text-xs font-bold" title="Altura" />
               </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-30">
               <ArrowLeft size={32} className="mb-4" />
               <p className="font-sketch text-lg">Clique em algo no canvas para editar as propriedades!</p>
            </div>
          )}
        </div>

        <div 
          ref={canvasRef}
          className="flex-grow relative bg-slate-200 overflow-auto p-4 lg:p-12 no-scrollbar"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <div 
            style={{ width: CANVAS_WIDTH, minHeight: CANVAS_HEIGHT }}
            className={`relative mx-auto bg-white shadow-2xl border-4 lg:border-8 border-slate-900 rounded-[2rem] lg:rounded-[4rem] overflow-hidden p-16 transition-all ${isDragging ? 'shadow-none' : ''}`}
          >
            {isDragging && (
              <>
                {guides.x?.map((gx, idx) => <div key={`gx-${idx}`} className="absolute top-0 bottom-0 w-[2px] bg-indigo-500/50 z-[100] border-l border-dashed border-indigo-400" style={{ left: gx }} />)}
                {guides.y?.map((gy, idx) => <div key={`gy-${idx}`} className="absolute left-0 right-0 h-[2px] bg-indigo-500/50 z-[100] border-t border-dashed border-indigo-400" style={{ top: gy }} />)}
              </>
            )}

            <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(#000_1px,transparent_1px)] [background-size:100%_40px]"></div>
            
            <div className="relative z-10 mb-20 border-l-[12px] border-yellow-400 pl-8 py-2">
              <h1 className="text-4xl lg:text-6xl font-sketch italic text-slate-900 uppercase tracking-tighter leading-none">
                {title || 'Nova Matéria...'}
              </h1>
            </div>

            {blocks.map((block) => {
              const isSelected = selectedBlockId === block.id;
              const isAligned = alignedBlockIds.has(block.id);
              return (
                <div
                  key={block.id}
                  style={{
                    position: 'absolute',
                    left: block.x,
                    top: block.y,
                    width: block.width,
                    height: block.height,
                    zIndex: isSelected ? 50 : 10,
                    touchAction: 'none'
                  }}
                  className={`group transition-all duration-75 ${isSelected ? 'ring-4 ring-indigo-500 shadow-2xl' : 'hover:ring-2 hover:ring-slate-200'} ${isAligned ? 'ring-4 ring-emerald-400' : ''}`}
                  onPointerDown={(e) => handlePointerDown(e, block.id)}
                >
                  {isSelected && (
                    <div className="absolute -top-12 left-0 flex gap-2 z-50 drag-handle cursor-move bg-slate-900 text-white px-4 py-2 rounded-full shadow-lg items-center">
                       <Move size={12}/> <span className="text-[9px] font-black uppercase">Mover</span>
                    </div>
                  )}
                  
                  <div className={`w-full h-full overflow-hidden ${isSelected && isDragging ? 'opacity-70' : ''}`}>
                    {block.type === 'sketch' ? (
                       <SketchCanvas 
                        block={block} 
                        isSelected={isSelected && !isDragging}
                        onSave={(data) => setBlocks(prev => prev.map(b => b.id === block.id ? { ...b, content: data } : b))}
                       />
                    ) : block.type === 'text' ? (
                      <div className={`w-full h-full whitespace-pre-wrap leading-relaxed text-slate-900 pointer-events-none select-none 
                        ${block.styles?.bold ? 'font-black' : 'font-bold'} 
                        ${block.styles?.fontFamily === 'sketch' ? 'font-sketch' : 'font-serif'} 
                        ${block.styles?.fontSize === 'sm' ? 'text-sm' : block.styles?.fontSize === 'lg' ? 'text-2xl' : 'text-lg'}
                        ${block.styles?.highlight ? 'bg-yellow-300' : ''} px-2 py-1 rounded-lg`} 
                        style={{ textAlign: block.styles?.align }}>
                        {block.content}
                      </div>
                    ) : block.type === 'image' ? (
                      <div className="w-full h-full bg-slate-50 border-2 border-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
                        {block.content ? <img src={block.content} className="w-full h-full object-cover" draggable={false} /> : <ImageIcon size={48} className="text-slate-100" />}
                      </div>
                    ) : block.type === 'video' ? (
                      <div className="w-full h-full bg-slate-950 rounded-xl overflow-hidden border-2 border-slate-900 flex items-center justify-center">
                        {block.content ? <video src={block.content} className="w-full h-full object-cover" /> : <Video className="text-white/10" size={48}/>}
                      </div>
                    ) : (
                      <div className="w-full h-full bg-indigo-50 border-4 border-slate-900 rounded-[2.5rem] flex items-center p-8 gap-4 shadow-inner">
                        <Mic className="text-yellow-400" size={32}/>
                        {block.content && <audio src={block.content} className="hidden" />}
                        <div className="flex-grow h-2 bg-slate-200 rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentEditor;
