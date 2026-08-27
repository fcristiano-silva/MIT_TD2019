import { getPlaceholderImage } from '../utils/placeholder';

export interface DiaStreak {
  label: string;
  jogado: boolean;
}

export const STREAK_INICIAL: DiaStreak[] = [
  { label: 'S', jogado: true },
  { label: 'T', jogado: true },
  { label: 'Q', jogado: true },
  { label: 'Q', jogado: false },
  { label: 'S', jogado: false },
  { label: 'S', jogado: false },
  { label: 'D', jogado: false },
];

export interface JogoDoDia {
  id: string;
  nome: string;
  descricao: string;
  imagemSeed: string;
}

export const JOGOS_DO_DIA: JogoDoDia[] = [
  {
    id: 'cruzada-gaucha',
    nome: 'Cruzada Gaúcha',
    descricao: 'As palavras cruzadas diárias com pistas sobre cultura e história do Rio Grande do Sul.',
    imagemSeed: 'game-cruzada',
  },
  {
    id: 'trivia-grenal',
    nome: 'Trivia Gre-Nal',
    descricao: 'Teste seus conhecimentos sobre a maior rivalidade do futebol gaúcho em 5 perguntas diárias.',
    imagemSeed: 'game-trivia',
  },
];

export function jogoImage(jogo: JogoDoDia): string {
  return getPlaceholderImage(jogo.imagemSeed, 320, 200);
}
