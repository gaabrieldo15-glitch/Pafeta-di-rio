
import React, { useState } from 'react';
import { X, Lock, User, GraduationCap, Mail, Calendar, UserPlus, LogIn, ShieldAlert } from 'lucide-react';
import { User as UserType } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserType, isNew: boolean) => void;
  authorizedStaff: UserType[];
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin, authorizedStaff }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<'student' | 'teacher' | 'admin'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const lowerEmail = email.toLowerCase().trim();

    if (isRegister) {
      if (name.length < 3) return setError('Nome muito curto.');
      if (!lowerEmail.includes('@')) return setError('E-mail inválido.');
      if (authorizedStaff.find(u => u.email.toLowerCase() === lowerEmail)) {
        return setError('Este e-mail já está em uso.');
      }
      
      onLogin({ name, email: lowerEmail, role: 'student', isBanned: false }, true);
      onClose();
    } else {
      const userFound = authorizedStaff.find(u => u.email.toLowerCase() === lowerEmail);

      if (!userFound) {
        return setError('Este e-mail não está registrado. Use a aba Registro.');
      }

      if (userFound.isBanned) {
        return setError('Esta conta foi suspensa por violar as regras da redação.');
      }

      // Simulação de senha master para admins ou genérica
      if (userFound.role === 'admin' && email === 'gabriel@pafeta.edu.br' && password !== '@Supernigga125674') {
        return setError('Senha de Editor-Chefe incorreta.');
      }

      onLogin(userFound, false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-500 border-8 border-yellow-400">
        <button onClick={onClose} className="absolute top-8 right-8 p-3 text-slate-400 hover:text-slate-900 hover:bg-yellow-400 rounded-2xl transition-all z-10">
          <X size={24} />
        </button>

        <div className="p-10 pt-16">
          <div className="text-center mb-10">
            <h2 className="text-5xl font-sketch text-slate-900 tracking-tight italic -rotate-2">
              {isRegister ? 'Novo Repórter?' : 'Bem Vindo!'}
            </h2>
            <div className="flex bg-slate-100 p-1.5 rounded-2xl mt-8">
              <button onClick={() => setIsRegister(false)} className={`flex-1 flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all ${!isRegister ? 'bg-slate-900 text-yellow-400 shadow-xl' : 'text-slate-400'}`}>
                <LogIn size={14}/> Login
              </button>
              <button onClick={() => setIsRegister(true)} className={`flex-1 flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all ${isRegister ? 'bg-slate-900 text-yellow-400 shadow-xl' : 'text-slate-400'}`}>
                <UserPlus size={14}/> Registro
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <div className="animate-in slide-in-from-top-4 duration-300">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-yellow-400 outline-none font-bold" placeholder="Seu nome..." required />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-yellow-400 outline-none font-bold" placeholder="exemplo@pafeta.edu.br" required />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-yellow-400 outline-none font-bold" placeholder="••••••••" required />
              </div>
            </div>

            {error && (
              <div className="flex gap-3 text-red-500 text-[10px] font-black items-center bg-red-50 p-4 rounded-2xl border-2 border-red-100 animate-in shake duration-300">
                <ShieldAlert size={20} className="shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <button type="submit" className="w-full bg-slate-900 text-yellow-400 font-black py-5 rounded-2xl hover:bg-black transition-all shadow-2xl uppercase tracking-[0.3em] text-xs mt-6 border-b-4 border-yellow-400">
              {isRegister ? 'CRIAR CONTA' : 'ACESSAR REDAÇÃO'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
