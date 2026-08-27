export interface ClimaAtual {
  cidade: string;
  temperatura: number;
  condicao: string;
  minima: number;
  maxima: number;
  sensacao: number;
}

export const CLIMA_ATUAL: ClimaAtual = {
  cidade: 'Porto Alegre',
  temperatura: 19,
  condicao: 'Parcialmente nublado',
  minima: 14,
  maxima: 23,
  sensacao: 18,
};

export interface CardInformativo {
  id: string;
  titulo: string;
  texto: string;
  icone: string;
}

export const CARDS_CLICTEMPO: CardInformativo[] = [
  {
    id: 'alerta',
    titulo: 'Alertas & Defesa Civil',
    texto: 'Nenhum alerta ativo para a região metropolitana de Porto Alegre. Risco baixo de temporais nas próximas 24h.',
    icone: '⚠️',
  },
  {
    id: 'inteligencia',
    titulo: 'Inteligência do dia',
    texto: 'Manhã fria, tarde amena: vista camadas removíveis e leve um casaco leve para o fim de tarde.',
    icone: '🧥',
  },
  {
    id: 'agro',
    titulo: 'Agro & Turismo',
    texto: 'Condições favoráveis para colheita na metade norte do estado. Serra Gaúcha com boa visibilidade para passeios.',
    icone: '🌾',
  },
];
