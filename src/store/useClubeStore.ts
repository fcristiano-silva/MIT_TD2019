import { create } from 'zustand';
import { BENEFICIOS_CLUBE } from '../data/clube';

interface ClubeState {
  selecionados: Record<string, boolean>;
  toggleBeneficio: (id: string) => void;
  economiaEstimada: () => number;
}

const estadoInicial: Record<string, boolean> = Object.fromEntries(
  BENEFICIOS_CLUBE.map((beneficio) => [beneficio.id, beneficio.marcadoPorPadrao]),
);

export const useClubeStore = create<ClubeState>((set, get) => ({
  selecionados: estadoInicial,
  toggleBeneficio: (id) =>
    set((state) => ({ selecionados: { ...state.selecionados, [id]: !state.selecionados[id] } })),
  economiaEstimada: () =>
    BENEFICIOS_CLUBE.reduce(
      (total, beneficio) => (get().selecionados[beneficio.id] ? total + beneficio.valorMensalEstimado : total),
      0,
    ),
}));
