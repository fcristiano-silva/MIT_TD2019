export interface CuradoriaBullet {
  id: string;
  texto: string;
}

export const RESUMO_EXECUTIVO: CuradoriaBullet[] = [
  {
    id: 'bullet-1',
    texto: 'Câmara de Vereadores de Porto Alegre vota hoje o pacote de mobilidade urbana — impacto direto no trânsito da região central.',
  },
  {
    id: 'bullet-2',
    texto: 'Dólar em leve alta pressiona custo de insumos agrícolas às vésperas da colheita da soja no RS.',
  },
  {
    id: 'bullet-3',
    texto: 'Grêmio e Inter confirmam escalações para o clássico — departamento médico monitora dois desfalques.',
  },
];

export interface PorQueImporta {
  titulo: string;
  explicacao: string;
}

export const POR_QUE_IMPORTA: PorQueImporta = {
  titulo: 'Por que isso importa pra você',
  explicacao:
    'Você mora ou circula pela região central de Porto Alegre e costuma ler sobre mobilidade e economia regional — por isso priorizamos esses três temas hoje. A curadoria combina o que mais repercutiu nas últimas horas com os assuntos que você mais acompanha no app.',
};
