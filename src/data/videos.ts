import { getPlaceholderImage } from '../utils/placeholder';

export interface VideoItem {
  id: string;
  titulo: string;
  descricao: string;
  imagemSeed: string;
  curtidasIniciais: number;
  origem: string;
  isCorteRadioTv?: boolean;
}

export const VIDEOS: VideoItem[] = [
  {
    id: 'video-1',
    titulo: 'Como funciona o novo corredor de ônibus da Protásio Alves',
    descricao: 'Em 45 segundos, entenda as mudanças que entram em vigor na próxima semana.',
    imagemSeed: 'gzh-video-corredor',
    curtidasIniciais: 842,
    origem: 'GZH Shorts',
  },
  {
    id: 'video-2',
    titulo: 'Melhores momentos do programa da manhã',
    descricao: 'Os melhores flashes da Rádio Gaúcha desta segunda-feira, direto do estúdio.',
    imagemSeed: 'gzh-video-radio',
    curtidasIniciais: 1204,
    origem: 'Rádio Gaúcha',
    isCorteRadioTv: true,
  },
  {
    id: 'video-3',
    titulo: 'Receita rápida: risoto de erva-mate',
    descricao: 'O chef Marcos Villela ensina uma releitura gaúcha do risoto clássico.',
    imagemSeed: 'gzh-video-receita',
    curtidasIniciais: 651,
    origem: 'GZH Shorts',
  },
  {
    id: 'video-4',
    titulo: 'Bastidores do treino aberto do clássico Gre-Nal',
    descricao: 'Câmeras acompanharam o aquecimento antes do fechamento dos portões.',
    imagemSeed: 'gzh-video-treino',
    curtidasIniciais: 2310,
    origem: 'RBS TV',
    isCorteRadioTv: true,
  },
  {
    id: 'video-5',
    titulo: '3 trilhas para conhecer a Serra Gaúcha no fim de semana',
    descricao: 'Roteiro rápido para quem tem só dois dias livres na região.',
    imagemSeed: 'gzh-video-trilha',
    curtidasIniciais: 493,
    origem: 'GZH Shorts',
  },
];

export function videoImage(video: VideoItem): string {
  return getPlaceholderImage(video.imagemSeed, 540, 960);
}
