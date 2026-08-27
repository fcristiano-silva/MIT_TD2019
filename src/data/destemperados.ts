import { getPlaceholderImage } from '../utils/placeholder';

export type DestemperadosFiltro = 'dois' | 'negocios' | 'serra';

export const DESTEMPERADOS_FILTROS: { id: DestemperadosFiltro; label: string }[] = [
  { id: 'dois', label: 'Para ir a dois' },
  { id: 'negocios', label: 'Almoço de negócios' },
  { id: 'serra', label: 'Bares na Serra' },
];

export interface DestemperadosItem {
  id: string;
  filtro: DestemperadosFiltro;
  imagemSeed: string;
  tag: string;
  titulo: string;
  descricao: string;
  rodape: string;
  detalhe: {
    endereco: string;
    faixaPreco: string;
    descontoClube: string;
  };
}

export const DESTEMPERADOS_ITEMS: DestemperadosItem[] = [
  {
    id: 'dest-1',
    filtro: 'dois',
    imagemSeed: 'destemperados-vinicola',
    tag: 'Romântico',
    titulo: 'Vinícola Vista do Vale',
    descricao: 'Jantar harmonizado com vista para os parreirais, ideal para um fim de tarde a dois.',
    rodape: 'Bento Gonçalves · Italiana contemporânea',
    detalhe: {
      endereco: 'Estrada do Vinho, km 4 — Bento Gonçalves',
      faixaPreco: 'R$ 180 – R$ 260 por casal',
      descontoClube: '15% de desconto para assinantes GZH',
    },
  },
  {
    id: 'dest-2',
    filtro: 'dois',
    imagemSeed: 'destemperados-terraço',
    tag: 'Vista panorâmica',
    titulo: 'Terraço Moinhos',
    descricao: 'Coquetelaria autoral e pôr do sol no rooftop mais comentado dos Moinhos de Vento.',
    rodape: 'Porto Alegre · Bar & coquetéis',
    detalhe: {
      endereco: 'Rua Fernandes Vieira, 620 — Porto Alegre',
      faixaPreco: 'R$ 90 – R$ 140 por casal',
      descontoClube: '1 drink cortesia para assinantes GZH',
    },
  },
  {
    id: 'dest-3',
    filtro: 'negocios',
    imagemSeed: 'destemperados-brasa',
    tag: 'Executivo',
    titulo: 'Braseiro do Centro',
    descricao: 'Almoço executivo rápido com salas reservadas, a três quadras do Centro Financeiro.',
    rodape: 'Porto Alegre · Churrasco contemporâneo',
    detalhe: {
      endereco: 'Av. Borges de Medeiros, 1180 — Porto Alegre',
      faixaPreco: 'R$ 65 – R$ 95 por pessoa',
      descontoClube: '10% de desconto no almoço executivo',
    },
  },
  {
    id: 'dest-4',
    filtro: 'negocios',
    imagemSeed: 'destemperados-bistro',
    tag: 'Salas privativas',
    titulo: 'Bistrô Cais',
    descricao: 'Ambiente discreto com wi-fi rápido, ótimo para reuniões durante o almoço.',
    rodape: 'Porto Alegre · Cozinha contemporânea',
    detalhe: {
      endereco: 'Av. Mauá, 1050 — Porto Alegre',
      faixaPreco: 'R$ 70 – R$ 110 por pessoa',
      descontoClube: 'Sobremesa cortesia para assinantes GZH',
    },
  },
  {
    id: 'dest-5',
    filtro: 'serra',
    imagemSeed: 'destemperados-fondue',
    tag: 'Clássico da Serra',
    titulo: 'Chalé do Fondue',
    descricao: 'Lareira, fondue de queijo e vinhos da região em ambiente aconchegante.',
    rodape: 'Gramado · Fondue & vinhos',
    detalhe: {
      endereco: 'Av. das Hortênsias, 2200 — Gramado',
      faixaPreco: 'R$ 120 – R$ 180 por pessoa',
      descontoClube: '20% de desconto às terças e quartas',
    },
  },
  {
    id: 'dest-6',
    filtro: 'serra',
    imagemSeed: 'destemperados-cervejaria',
    tag: 'Cervejaria artesanal',
    titulo: 'Cervejaria Vale Nevado',
    descricao: 'Chopes artesanais produzidos na casa, com tábuas para compartilhar.',
    rodape: 'Canela · Cervejaria & petiscos',
    detalhe: {
      endereco: 'RS-235, km 27 — Canela',
      faixaPreco: 'R$ 60 – R$ 100 por pessoa',
      descontoClube: 'Tábua de petiscos com 10% de desconto',
    },
  },
];

export function destemperadosImage(item: DestemperadosItem): string {
  return getPlaceholderImage(item.imagemSeed, 480, 320);
}
