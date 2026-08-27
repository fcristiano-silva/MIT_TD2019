export interface BeneficioClube {
  id: string;
  nome: string;
  descricao: string;
  valorMensalEstimado: number;
  marcadoPorPadrao: boolean;
}

export const BENEFICIOS_CLUBE: BeneficioClube[] = [
  {
    id: 'cinema',
    nome: 'Cinema',
    descricao: 'Ingressos com meia-entrada em qualquer sessão, todos os dias',
    valorMensalEstimado: 48,
    marcadoPorPadrao: true,
  },
  {
    id: 'destemperados',
    nome: 'Destemperados',
    descricao: 'Descontos em bares e restaurantes parceiros',
    valorMensalEstimado: 65,
    marcadoPorPadrao: true,
  },
  {
    id: 'shows',
    nome: 'Shows e eventos',
    descricao: 'Pré-venda exclusiva e descontos em ingressos',
    valorMensalEstimado: 40,
    marcadoPorPadrao: false,
  },
  {
    id: 'farmacia',
    nome: 'Farmácia',
    descricao: 'Descontos em medicamentos em rede parceira',
    valorMensalEstimado: 30,
    marcadoPorPadrao: true,
  },
  {
    id: 'academia',
    nome: 'Academia parceira',
    descricao: 'Desconto na mensalidade de academias credenciadas',
    valorMensalEstimado: 55,
    marcadoPorPadrao: false,
  },
  {
    id: 'ensino',
    nome: 'Cursos e idiomas',
    descricao: 'Desconto em escolas de idiomas e cursos livres parceiros',
    valorMensalEstimado: 35,
    marcadoPorPadrao: false,
  },
];

export interface CardVip {
  titulo: string;
  descricao: string;
}

export const CARD_VIP: CardVip = {
  titulo: 'Acesso VIP',
  descricao:
    'Assinantes GZH têm fila prioritária e área exclusiva em eventos selecionados do Grupo RBS ao longo do ano, incluindo a Expointer e o Festival de Cinema de Gramado.',
};

export interface PlanoFamilia {
  titulo: string;
  descricao: string;
}

export const PLANO_FAMILIA: PlanoFamilia = {
  titulo: 'Plano família & perfis separados',
  descricao:
    'Sua assinatura pode ser compartilhada com a família em perfis separados — incluindo o GZH Kids, uma experiência própria e segura para as crianças de casa. Use o avatar no topo da Home para alternar entre os perfis da sua conta.',
};
