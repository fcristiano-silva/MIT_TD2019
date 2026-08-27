import { getPlaceholderImage } from '../utils/placeholder';

export type Editoria = 'politica' | 'esportes' | 'economia' | 'variedades' | 'cultura';

export const EDITORIAS: { id: Editoria; label: string }[] = [
  { id: 'politica', label: 'Política' },
  { id: 'esportes', label: 'Esportes' },
  { id: 'economia', label: 'Economia' },
  { id: 'variedades', label: 'Variedades' },
  { id: 'cultura', label: 'Cultura' },
];

export interface LiveblogUpdate {
  id: string;
  horario: string;
  texto: string;
}

export const LIVEBLOG_TITULO = 'Câmara de Vereadores vota pacote de mobilidade urbana';

export const LIVEBLOG_UPDATES: LiveblogUpdate[] = [
  { id: 'live-3', horario: '11h42', texto: 'Líder do governo confirma quórum para votação ainda nesta tarde.' },
  { id: 'live-2', horario: '11h05', texto: 'Bancada de oposição pede vista de dois artigos do projeto.' },
  { id: 'live-1', horario: '10h30', texto: 'Sessão é aberta com pauta única: o pacote de mobilidade urbana.' },
];

export interface Headline {
  id: string;
  editoria: Editoria;
  titulo: string;
  lide: string;
  fonte: 'Zero Hora' | 'GZH' | 'Gaúcha';
  minutosAtras: number;
  time?: 'gremio' | 'inter' | 'neutro';
}

export const HEADLINES: Headline[] = [
  {
    id: 'economia-1',
    editoria: 'economia',
    titulo: 'Indústria calçadista do Vale do Sinos projeta safra de exportações mais forte em 2027',
    lide: 'Associação setorial aponta recuperação da demanda europeia e crescimento no mercado interno como principais motores da retomada, com expectativa de geração de novos postos de trabalho na região ainda neste semestre.',
    fonte: 'Zero Hora',
    minutosAtras: 22,
  },
  {
    id: 'economia-2',
    editoria: 'economia',
    titulo: 'Preço do arroz recua pela terceira semana seguida nos supermercados gaúchos',
    lide: 'Levantamento com redes de varejo da capital mostra queda média de 4% no valor do quilo, puxada pela entrada da nova safra e pela normalização dos estoques após as cheias do ano passado.',
    fonte: 'GZH',
    minutosAtras: 55,
  },
  {
    id: 'economia-3',
    editoria: 'economia',
    titulo: 'Startups de Porto Alegre captam R$ 40 milhões em rodada conjunta de investimento',
    lide: 'Três empresas do polo tecnológico da Cidade Baixa lideraram a rodada, voltada à expansão de soluções de logística e agtech para outros estados.',
    fonte: 'Gaúcha',
    minutosAtras: 90,
  },
  {
    id: 'variedades-1',
    editoria: 'variedades',
    titulo: 'Previsão do tempo favorece movimento recorde nos parques da Capital no fim de semana',
    lide: 'Parques Marinha do Brasil e Moinhos de Vento devem concentrar atividades gratuitas de lazer com o retorno do sol após a semana chuvosa.',
    fonte: 'GZH',
    minutosAtras: 18,
  },
  {
    id: 'variedades-2',
    editoria: 'variedades',
    titulo: 'Aplicativo gaúcho de caronas solidárias passa de 50 mil usuários cadastrados',
    lide: 'Plataforma criada por estudantes da Ufrgs conecta moradores de bairros com pouca oferta de transporte público a caronas voluntárias.',
    fonte: 'Zero Hora',
    minutosAtras: 63,
  },
  {
    id: 'variedades-3',
    editoria: 'variedades',
    titulo: 'Feira gastronômica reúne 40 food trucks no Cais Mauá neste fim de semana',
    lide: 'Evento gratuito tem entrada franca e programação musical a partir das 18h nos dois dias, com foco em produtores da região metropolitana.',
    fonte: 'Gaúcha',
    minutosAtras: 110,
  },
  {
    id: 'cultura-1',
    editoria: 'cultura',
    titulo: 'Feira do Livro de Porto Alegre confirma mais de 200 lançamentos nesta edição',
    lide: 'Autores gaúchos ocupam quase um terço da programação, que também recebe nomes da literatura nacional em bate-papos abertos ao público.',
    fonte: 'GZH',
    minutosAtras: 30,
  },
  {
    id: 'cultura-2',
    editoria: 'cultura',
    titulo: 'Museu de Arte do RS reabre ala renovada com acervo de artistas gaúchos',
    lide: 'Reforma durou oito meses e ampliou o espaço expositivo dedicado a obras produzidas no estado entre os séculos 19 e 20.',
    fonte: 'Zero Hora',
    minutosAtras: 75,
  },
  {
    id: 'cultura-3',
    editoria: 'cultura',
    titulo: 'Teatro São Pedro anuncia temporada de ópera com ingressos populares',
    lide: 'Programação de seis meses inclui sessões com meia-entrada facilitada para estudantes da rede pública.',
    fonte: 'Gaúcha',
    minutosAtras: 140,
  },
  {
    id: 'esportes-1',
    editoria: 'esportes',
    titulo: 'Grêmio confirma retorno de titular após departamento médico para o clássico',
    lide: 'Zagueiro treinou sem restrições durante a semana e deve reforçar a defesa tricolor no confronto de fim de semana.',
    fonte: 'Gaúcha',
    minutosAtras: 15,
    time: 'gremio',
  },
  {
    id: 'esportes-2',
    editoria: 'esportes',
    titulo: 'Inter negocia renovação de contrato com artilheiro do time principal',
    lide: 'Diretoria colorada busca estender o vínculo até 2029 e evitar especulações de clubes europeus na próxima janela.',
    fonte: 'Zero Hora',
    minutosAtras: 40,
    time: 'inter',
  },
  {
    id: 'esportes-3',
    editoria: 'esportes',
    titulo: 'Seleção gaúcha de vôlei feminino se prepara para etapa nacional em Caxias do Sul',
    lide: 'Equipe reúne atletas de sete cidades do estado e estreia na competição na próxima quinta-feira.',
    fonte: 'GZH',
    minutosAtras: 65,
    time: 'neutro',
  },
  {
    id: 'esportes-4',
    editoria: 'esportes',
    titulo: 'Base do Inter é destaque em torneio sub-17 disputado na Grande Porto Alegre',
    lide: 'Categoria de base colorada venceu os três primeiros jogos e lidera o grupo com aproveitamento de 100%.',
    fonte: 'Gaúcha',
    minutosAtras: 95,
    time: 'inter',
  },
  {
    id: 'esportes-5',
    editoria: 'esportes',
    titulo: 'Grêmio anuncia parceria para reforma do centro de treinamento',
    lide: 'Investimento deve modernizar estrutura usada pelas categorias de base e pelo elenco profissional a partir do próximo ano.',
    fonte: 'GZH',
    minutosAtras: 120,
    time: 'gremio',
  },
  {
    id: 'politica-headline-1',
    editoria: 'politica',
    titulo: 'Assembleia Legislativa retoma debate sobre financiamento de saneamento no interior',
    lide: 'Projeto prevê repasse extra a municípios com menos de 20 mil habitantes para obras de esgotamento sanitário.',
    fonte: 'Zero Hora',
    minutosAtras: 45,
  },
];

export interface OpiniaoConfrontada {
  lado: 'A' | 'B';
  autor: string;
  linha: string;
  texto: string;
}

export const VISOES_CONFRONTADAS: OpiniaoConfrontada[] = [
  {
    lado: 'A',
    autor: 'Coluna independente',
    linha: 'A favor: pacote reduz tempo médio de deslocamento na região central',
    texto: 'Defensores do projeto argumentam que as novas faixas exclusivas e a sincronização semafórica podem reduzir em até 15% o tempo de deslocamento na região central, beneficiando principalmente quem depende do transporte coletivo.',
  },
  {
    lado: 'B',
    autor: 'Coluna independente',
    linha: 'Contra: comerciantes temem impacto no acesso a lojas do centro',
    texto: 'Entidades de comerciantes locais alertam que a restrição de acesso de veículos particulares pode afastar clientes do comércio de rua, defendendo um período de transição mais longo antes da aplicação das novas regras.',
  },
];

export interface ProgramaFavorito {
  nome: string;
  horario: string;
}

export const PROGRAMA_FAVORITO: ProgramaFavorito = {
  nome: 'Gaúcha Atualidade',
  horario: 'de segunda a sexta, 12h às 14h',
};

export function headlineImage(headline: Headline): string {
  return getPlaceholderImage(`noticia-${headline.id}`, 320, 200);
}
