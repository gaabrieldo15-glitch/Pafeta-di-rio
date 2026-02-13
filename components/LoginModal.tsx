
import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, UserPlus, LogIn, ShieldAlert, UserCircle, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { User as UserType } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserType) => void;
  authorizedStaff: UserType[];
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin, authorizedStaff }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (!isOpen) { setError(''); setIsVerifying(false); }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const lowerEmail = email.toLowerCase().trim();
    setIsVerifying(true);
    await new Promise(r => setTimeout(r, 800));

    if (isRegister) {
      const exists = authorizedStaff.find(u => u.email === lowerEmail);
      if (exists) { setError('E-mail já em uso.'); setIsVerifying(false); return; }
      
      const isRedacao = adminCode.toUpperCase() === 'STUDIOPAFETA' || lowerEmail === 'gabriel@pafeta.edu.br';
      const newUser: UserType = {
        id: Date.now().toString(), name: name || 'Pafeteiro', email: lowerEmail, role: isRedacao ? 'redacao' : 'student',
        points: 0, isBanned: false, followers: 0, following: 0, completedMissions: []
      };
      onLogin(newUser);
    } else {
      const userFound = authorizedStaff.find(u => u.email === lowerEmail);
      if (!userFound) { setError('Conta não encontrada.'); setIsVerifying(false); return; }
      if (userFound.isBanned) { setError('Acesso negado.'); setIsVerifying(false); return; }
      onLogin(userFound);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[3rem] border-8 border-yellow-400 p-12 animate-in zoom-in">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-slate-400 hover:rotate-90 transition-all"><X size={24}/></button>
        <h2 className="text-4xl font-sketch text-slate-900 italic mb-8 text-center uppercase">
           {isRegister ? 'Cadastro' : 'Entrar'}
        </h2>

        {isVerifying ? (
          <div className="py-20 flex flex-col items-center gap-4">
            <Loader2 size={64} className="text-yellow-400 animate-spin" />
            <p className="font-sketch text-xl">Conectando...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <input value={name} onChange={e => setName(e.target.value)} className="w-full p-4 bg-slate-100 rounded-2xl font-bold outline-none" placeholder="Nome" required />
            )}
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-4 bg-slate-100 rounded-2xl font-bold outline-none" placeholder="E-mail" required />
            {isRegister && (
              <input value={adminCode} onChange={e => setAdminCode(e.target.value)} className="w-full p-4 bg-slate-100 rounded-2xl font-bold outline-none" placeholder="Código Admin (Opcional)" />
            )}
            {error && <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl">{error}</div>}
            <button type="submit" className="w-full bg-slate-900 text-yellow-400 font-black py-5 rounded-2xl uppercase tracking-widest text-xs">
              {isRegister ? 'CRIAR CONTA' : 'ACESSAR'}
            </button>
            <button type="button" onClick={() => setIsRegister(!isRegister)} className="w-full text-[10px] font-black text-indigo-600 uppercase mt-4">
              {isRegister ? 'Já tenho conta' : 'Novo por aqui? Criar conta'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
