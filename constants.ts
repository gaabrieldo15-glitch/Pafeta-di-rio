
import { Article, Category, User } from './types';

export const INITIAL_STAFF: User[] = [
  { id: 'admin-1', name: 'Gabriel (Admin)', email: 'gabriel@pafeta.edu.br', role: 'redacao', points: 100, isBanned: false, bio: "O chefão da redação pafeteira.", photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400", followers: 450, following: 120 },
  { id: 'teacher-1', name: 'Prof. Ricardo', email: 'ricardo@teacher.com', role: 'teacher', points: 50, isBanned: false, bio: "Orientador do jornal.", photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400", followers: 80, following: 30 },
  { id: 'student-1', name: 'Ana Silva', email: 'ana@pafeta.edu.br', role: 'student', points: 25, isBanned: false, bio: "Estudante do 2º ano.", photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400", followers: 15, following: 40 }
];

export const PAFETA_STICKERS = [
  { id: 'fire', emoji: '🔥', label: 'Furo!' },
  { id: 'scoop', emoji: '📢', label: 'Extra!' },
  { id: 'milk', emoji: '🧃', label: 'Achocolatado' },
  { id: 'bell', emoji: '🔔', label: 'Bateu o Sinal' },
  { id: 'scandal', emoji: '🕵️', label: 'Investigando' },
  { id: 'pafeteiro', emoji: '🗞️', label: 'Pafeteiro' },
  { id: 'omg', emoji: '😱', label: 'Babado!' },
  { id: 'school', emoji: '🏫', label: 'Pafeta' }
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'scandal-1',
    title: 'Flagra: Merenda sumindo do depósito? Investigamos o caso!',
    excerpt: 'Fontes anônimas indicam que caixas de achocolatado sumiram misteriosamente na calada da noite.',
    content: 'O mistério dos achocolatados tomou conta dos corredores do Pafeta.',
    author: 'Gabriel (Admin)',
    authorEmail: 'gabriel@pafeta.edu.br',
    date: 'Hoje',
    category: Category.ESCANDALO,
    imageUrl: 'https://images.unsplash.com/photo-1578352637740-41315518b535?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    type: 'news'
  }
];
