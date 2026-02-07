
import { Article, Category, User } from './types';

export const INITIAL_STAFF: User[] = [
  { name: 'Gabriel (Admin)', email: 'gabriel@pafeta.edu.br', role: 'admin', isBanned: false },
  { name: 'Prof. Ricardo', email: 'ricardo@teacher.com', role: 'teacher', isBanned: false },
  { name: 'Ana Silva', email: 'ana@pafeta.edu.br', role: 'student', isBanned: false },
  { name: 'Carlos Lima', email: 'carlos@pafeta.edu.br', role: 'student', isBanned: true }
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'scandal-1',
    title: 'Flagra: Merenda sumindo do depósito? Investigamos o caso!',
    excerpt: 'Fontes anônimas indicam que caixas de achocolatado sumiram misteriosamente na calada da noite.',
    content: 'O mistério dos achocolatados tomou conta dos corredores do Bloco B.',
    author: 'Repórter Secreto',
    date: 'Hoje',
    category: Category.ESCANDALO,
    imageUrl: 'https://images.unsplash.com/photo-1578352637740-41315518b535?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    type: 'news'
  },
  {
    id: 'series-1',
    title: 'Os Mistérios do Bloco C',
    excerpt: 'Uma web série documental sobre os barulhos estranhos que acontecem após as 18h.',
    content: '',
    author: 'Redação Pafeta',
    date: '10/02/2026',
    category: Category.WEBSERIE,
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
    type: 'webseries',
    seasons: [
      {
        id: 's1',
        number: 1,
        title: 'Temporada 1: O Início',
        description: 'A primeira investigação.',
        episodes: [
          { id: 'e1', title: 'O Portão Trancado', duration: '12:00', description: '', thumbnailUrl: '' },
          { id: 'e2', title: 'Sombra no Corredor', duration: '15:30', description: '', thumbnailUrl: '' }
        ]
      }
    ]
  },
  {
    id: 'blog-1',
    title: 'Minha primeira semana no Pafeta: Expectativa vs Realidade',
    excerpt: 'Cheguei achando que seria como High School Musical, mas a escada do Bloco C me provou o contrário.',
    content: 'A vida de calouro não é fácil...',
    author: 'Leo do 1º Ano',
    date: 'Ontem',
    category: Category.BLOG,
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
    type: 'blog'
  }
];
