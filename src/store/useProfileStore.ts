import { create } from 'zustand';

export type Profile = 'principal' | 'kids';

interface ProfileState {
  profile: Profile;
  isSelectorOpen: boolean;
  setProfile: (profile: Profile) => void;
  openSelector: () => void;
  closeSelector: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: 'principal',
  isSelectorOpen: false,
  setProfile: (profile) => set({ profile }),
  openSelector: () => set({ isSelectorOpen: true }),
  closeSelector: () => set({ isSelectorOpen: false }),
}));
