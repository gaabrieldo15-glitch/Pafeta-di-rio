
export interface Comment {
  id: string;
  userName: string;
  text: string;
  date: string;
}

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

export interface MovableBlock {
  id: string;
  type: 'text' | 'image' | 'video' | 'audio' | 'sketch';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  styles?: {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strike?: boolean;
    highlight?: boolean;
    fontFamily?: 'serif' | 'sketch' | 'sans';
    fontSize?: 'sm' | 'md' | 'lg' | 'xl';
    align?: 'left' | 'center' | 'right';
    strokeColor?: string;
    strokeWidth?: number;
  };
}

export interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'audio';
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  exercises: Exercise[];
  imageUrl?: string;
  isCompleted?: boolean;
}

export interface FooterBlock {
  id: string;
  type: 'text' | 'image' | 'link';
  content: string;
  title?: string;
  width: '1/4' | '1/2' | 'full';
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorEmail?: string;
  date: string;
  category: Category;
  imageUrl: string;
  featured?: boolean;
  type: 'news' | 'blog' | 'activity' | 'opinion' | 'webseries' | 'podcast' | 'canvas';
  canvasBlocks?: MovableBlock[];
  seasons?: Season[];
  likes?: number;
  comments?: Comment[];
}

export enum Category {
  ESCOLAR = 'Vida Escolar',
  ESPORTES = 'Esportes',
  CULTURA = 'Cultura',
  CIENCIA = 'Ciência & Tecnologia',
  OPINIAO = 'Opinião',
  WEBSERIE = 'Web Série',
  BLOG = 'Blog da Comunidade',
  ATIVIDADES = 'Atividades Extras',
  ESCANDALO = 'Escândalo',
  PODCAST = 'Pafeta Cast',
  FUTURO = 'Sala do Futuro'
}

export type UserRole = 'student' | 'teacher' | 'redacao';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  points: number;
  photoUrl?: string;
  bio?: string;
  followers?: number;
  following?: number;
  isBanned?: boolean;
  completedMissions?: string[];
}

export interface CommunityMessage {
  id: string;
  userName: string;
  userEmail: string;
  text: string;
  timestamp: string;
  isAdmin?: boolean;
  color: string;
  replyTo?: {
    id: string;
    userName: string;
    text: string;
  };
  recipientName?: string;
  sticker?: string;
  attachment?: {
    type: 'image' | 'video';
    url: string;
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FooterConfig {
  aboutText: string;
  schoolName: string;
  boardInfo: string;
  sedLink: string;
  contactEmail: string;
  supportTitle: string;
  supportText: string;
  footerCredit: string;
}

export interface SiteConfig {
  primaryColor: string;
  siteName: string;
  heroFont: string;
  footer: FooterConfig;
}
