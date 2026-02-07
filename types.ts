
export interface Episode {
  id: string;
  title: string;
  duration: string;
  description: string;
  videoUrl?: string;
  audioUrl?: string;
  thumbnailUrl: string;
}

export interface Season {
  id: string;
  number: number;
  title: string;
  description: string;
  episodes: Episode[];
}

export interface ContentBlock {
  id: string;
  type: 'heading' | 'subheading' | 'paragraph' | 'image' | 'video' | 'audio' | 'question' | 'choices' | 'textInput';
  value: string; // Para question/paragraph/etc
  caption?: string; // Para imagens
  options?: string[]; // Para múltipla escolha (choices)
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: Category;
  imageUrl: string;
  featured?: boolean;
  type: 'news' | 'blog' | 'activity' | 'opinion' | 'webseries' | 'podcast';
  contentBlocks?: ContentBlock[];
  seriesSummary?: string;
  seasons?: Season[];
}

export enum Category {
  ESCOLAR = 'Vida Escolar',
  ESPORTES = 'Esportes',
  CULTURA = 'Cultura',
  CIENCIA = 'Ciência & Tecnologia',
  OPINIAO = 'Opinião',
  WEBSERIE = 'Web Série',
  BLOG = 'Blog dos Alunos',
  ATIVIDADES = 'Atividades Extras',
  ESCANDALO = 'Escândalo',
  PODCAST = 'Pafeta Cast'
}

export interface User {
  name: string;
  email: string;
  birthDate?: string;
  age?: number;
  role: 'student' | 'teacher' | 'admin';
  isBanned?: boolean; 
  createdAt?: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface CommunityMessage {
  id: string;
  userName: string;
  text: string;
  timestamp: string;
  isAdmin?: boolean;
  color: string;
  attachment?: {
    type: 'image' | 'video';
    url: string;
  };
}
