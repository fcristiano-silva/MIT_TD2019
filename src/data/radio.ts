export interface ProgramaRadio {
  nome: string;
  apresentador: string;
  emissora: string;
  horario: string;
}

export const PROGRAMA_AO_VIVO: ProgramaRadio = {
  nome: 'Gaúcha Atualidade',
  apresentador: 'com Rafael Sóder',
  emissora: 'Rádio Gaúcha',
  horario: '12h às 14h',
};
