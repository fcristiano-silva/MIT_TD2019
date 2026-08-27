import { create } from 'zustand';
import { PROGRAMA_AO_VIVO, type ProgramaRadio } from '../data/radio';

interface RadioState {
  isPlaying: boolean;
  programa: ProgramaRadio;
  toggle: () => void;
}

export const useRadioStore = create<RadioState>((set) => ({
  isPlaying: false,
  programa: PROGRAMA_AO_VIVO,
  toggle: () => set((state) => ({ isPlaying: !state.isPlaying })),
}));
