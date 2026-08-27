import { getPlaceholderImage } from '../utils/placeholder';

export type Periodo = 'manha' | 'tarde' | 'noite';

export interface PeriodoConfig {
  id: Periodo;
  label: string;
  saudacao: string;
}

export const PERIODOS: PeriodoConfig[] = [
  { id: 'manha', label: 'Manhã', saudacao: 'Bom dia. Aqui está o que preparamos pra começar o seu dia.' },
  { id: 'tarde', label: 'Tarde', saudacao: 'Boa tarde. As atualizações mais relevantes até agora.' },
  { id: 'noite', label: 'Noite', saudacao: 'Boa noite. O resumo do dia e o que esperar de amanhã.' },
];

export interface HomeFeedCard {
  id: string;
  periodo: Periodo;
  tag: string;
  titulo: string;
  descricao: string;
  fonte: string;
  tempo: string;
  imagemSeed: string;
}

export const HOME_FEED_CARDS: HomeFeedCard[] = [
  {
    id: 'manha-1',
    periodo: 'manha',
    tag: 'Trânsito',
    titulo: 'Terceira Perimetral tem lentidão no sentido bairro nesta manhã',
    descricao: 'Retenção entre a Av. Assis Brasil e a Sertório após pane semafórica corrigida às 7h20.',
    fonte: 'ClicTempo',
    tempo: 'há 12 min',
    imagemSeed: 'gzh-manha-transito',
  },
  {
    id: 'manha-2',
    periodo: 'manha',
    tag: 'Economia',
    titulo: 'Dólar abre em leve alta com mercado à espera de dados dos EUA',
    descricao: 'Analistas locais veem impacto moderado sobre exportadores gaúchos no curto prazo.',
    fonte: 'Zero Hora',
    tempo: 'há 34 min',
    imagemSeed: 'gzh-manha-dolar',
  },
  {
    id: 'manha-3',
    periodo: 'manha',
    tag: 'Clima',
    titulo: 'Manhã de sol e frio na Serra, com mínima de 6°C em Gramado',
    descricao: 'Defesa Civil não emite alertas para a região metropolitana até o fim do dia.',
    fonte: 'ClicTempo',
    tempo: 'há 1 h',
    imagemSeed: 'gzh-manha-clima',
  },
  {
    id: 'tarde-1',
    periodo: 'tarde',
    tag: 'Última hora',
    titulo: 'Prefeitura de Porto Alegre anuncia mutirão de vacinação para o fim de semana',
    descricao: 'Postos estendem horário de atendimento em oito bairros da capital.',
    fonte: 'GZH',
    tempo: 'há 8 min',
    imagemSeed: 'gzh-tarde-saude',
  },
  {
    id: 'tarde-2',
    periodo: 'tarde',
    tag: 'Esportes',
    titulo: 'Grêmio e Inter divulgam escalações para o clássico do fim de semana',
    descricao: 'Departamentos médicos dos dois clubes monitoram desfalques de última hora.',
    fonte: 'Gaúcha',
    tempo: 'há 25 min',
    imagemSeed: 'gzh-tarde-futebol',
  },
  {
    id: 'tarde-3',
    periodo: 'tarde',
    tag: 'Cultura',
    titulo: 'Feira do livro de rua reúne sebos e lançamentos no Centro Histórico',
    descricao: 'Programação segue até domingo com bate-papos com autores locais.',
    fonte: 'GZH',
    tempo: 'há 40 min',
    imagemSeed: 'gzh-tarde-cultura',
  },
  {
    id: 'noite-1',
    periodo: 'noite',
    tag: 'Resumo do dia',
    titulo: 'O que você precisa saber antes de dormir: os 5 fatos do dia',
    descricao: 'Um giro rápido pelas notícias que mais repercutiram nas últimas 12 horas.',
    fonte: 'GZH',
    tempo: 'há 15 min',
    imagemSeed: 'gzh-noite-resumo',
  },
  {
    id: 'noite-2',
    periodo: 'noite',
    tag: 'Variedades',
    titulo: 'Estreia de série gravada em Porto Alegre repercute nas redes',
    descricao: 'Produção nacional usou seis locações na região metropolitana.',
    fonte: 'Zero Hora',
    tempo: 'há 50 min',
    imagemSeed: 'gzh-noite-serie',
  },
  {
    id: 'noite-3',
    periodo: 'noite',
    tag: 'Amanhã',
    titulo: 'Previsão indica virada do tempo com chuva a partir da madrugada',
    descricao: 'Confira o que preparar antes de sair de casa amanhã de manhã.',
    fonte: 'ClicTempo',
    tempo: 'há 1 h',
    imagemSeed: 'gzh-noite-previsao',
  },
];

export interface Story {
  id: string;
  label: string;
  imagemSeed: string;
  destino: string;
}

export const STORIES: Story[] = [
  { id: 'story-clictempo', label: 'ClicTempo', imagemSeed: 'story-clictempo', destino: '/clictempo' },
  { id: 'story-ia', label: 'O que importa', imagemSeed: 'story-ia', destino: '/ia' },
  { id: 'story-games', label: 'Games', imagemSeed: 'story-games', destino: '/games' },
  { id: 'story-destemperados', label: 'Destemperados', imagemSeed: 'story-destemperados', destino: '/destemperados' },
  { id: 'story-clube', label: 'Clube', imagemSeed: 'story-clube', destino: '/clube' },
  { id: 'story-videos', label: 'Vídeos', imagemSeed: 'story-videos', destino: '/videos' },
];

export function storyImage(story: Story): string {
  return getPlaceholderImage(story.imagemSeed, 96, 96);
}

export function homeCardImage(card: HomeFeedCard): string {
  return getPlaceholderImage(card.imagemSeed, 400, 240);
}
