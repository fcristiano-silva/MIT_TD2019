import { getPlaceholderImage } from '../utils/placeholder';

export interface KidsHomeCard {
  id: string;
  tipo: 'explicador' | 'historia';
  titulo: string;
  descricao: string;
  imagemSeed: string;
}

export const KIDS_HOME_CARDS: KidsHomeCard[] = [
  {
    id: 'kids-clima',
    tipo: 'explicador',
    titulo: 'Por que hoje está tão frio?',
    descricao: 'Um explicador bem simples sobre as massas de ar frio que chegam do Rio Grande do Sul.',
    imagemSeed: 'kids-clima',
  },
  {
    id: 'kids-historia',
    tipo: 'historia',
    titulo: 'A lenda do Negrinho do Pastoreio',
    descricao: 'Ouça essa historinha gaúcha contada em áudio, com direito a efeitos sonoros.',
    imagemSeed: 'kids-historia',
  },
  {
    id: 'kids-animais',
    tipo: 'explicador',
    titulo: 'Quem vive no Pampa?',
    descricao: 'Conheça os bichos que moram nos campos do Rio Grande do Sul.',
    imagemSeed: 'kids-animais',
  },
];

export interface Selo {
  id: string;
  nome: string;
  emoji: string;
  conquistado: boolean;
}

export const SELOS_KIDS: Selo[] = [
  { id: 'selo-1', nome: 'Curioso do Tempo', emoji: '🌦️', conquistado: true },
  { id: 'selo-2', nome: 'Contador de Histórias', emoji: '📖', conquistado: true },
  { id: 'selo-3', nome: 'Mestre dos Jogos', emoji: '🎮', conquistado: false },
  { id: 'selo-4', nome: 'Amigo do Pampa', emoji: '🐎', conquistado: false },
];

export interface KidsJogo {
  id: string;
  nome: string;
  descricao: string;
  faixaEtaria: string;
  imagemSeed: string;
}

export const KIDS_JOGOS: KidsJogo[] = [
  {
    id: 'kids-jogo-1',
    nome: 'Caça-Palavras do Pampa',
    descricao: 'Encontre os nomes de animais e plantas típicos do Rio Grande do Sul escondidos no tabuleiro.',
    faixaEtaria: '6+ anos',
    imagemSeed: 'kids-jogo-cacapalavras',
  },
  {
    id: 'kids-jogo-2',
    nome: 'Quebra-Cabeça da Serra',
    descricao: 'Monte paisagens da Serra Gaúcha em três níveis de dificuldade.',
    faixaEtaria: '4+ anos',
    imagemSeed: 'kids-jogo-quebracabeca',
  },
  {
    id: 'kids-jogo-3',
    nome: 'Corrida do Chimarrão',
    descricao: 'Um joguinho de reflexo para ajudar a Prenda a servir chimarrão sem derramar.',
    faixaEtaria: '8+ anos',
    imagemSeed: 'kids-jogo-corrida',
  },
  {
    id: 'kids-jogo-4',
    nome: 'Memória dos Bichos',
    descricao: 'Jogo da memória com os animais do Pampa gaúcho.',
    faixaEtaria: '4+ anos',
    imagemSeed: 'kids-jogo-memoria',
  },
];

export interface EventoAgendaKids {
  id: string;
  titulo: string;
  data: string;
  local: string;
}

export const AGENDA_KIDS: EventoAgendaKids[] = [
  { id: 'evt-1', titulo: 'Contação de histórias no Parque da Redenção', data: 'Sáb, 10h', local: 'Porto Alegre' },
  { id: 'evt-2', titulo: 'Oficina de brinquedos recicláveis', data: 'Sáb, 14h', local: 'Shopping Total' },
  { id: 'evt-3', titulo: 'Sessão infantil no Cine Bancários', data: 'Dom, 11h', local: 'Porto Alegre' },
];

export const TEMPO_TELA_OPCOES = [30, 60, 90] as const;

export function kidsImage(seed: string, w = 320, h = 200): string {
  return getPlaceholderImage(seed, w, h);
}
