import create from 'zustand';

export type ColorOption = {
  name: string;
  hex: string;
  label: string;
};

export const COLOR_OPTIONS: ColorOption[] = [
  { name: 'Magma', hex: '#FF4500', label: 'Heat' },
  { name: 'Forest', hex: '#1B4332', label: 'Nature' },
  { name: 'Royal', hex: '#5A189A', label: 'Power' },
  { name: 'Stealth', hex: '#0F0F0F', label: 'Shadow' },
];

interface SneakerState {
  color: string;
  selectedColorName: string;
  setColor: (hex: string, name: string) => void;
  resetColor: () => void;
}

export const useSneakerStore = create<SneakerState>((set, get) => ({
  color: COLOR_OPTIONS[0].hex,
  selectedColorName: COLOR_OPTIONS[0].name,
  
  // Transient update - no re-render triggered for 3D components
  setColor: (hex: string, name: string) => {
    set({ color: hex, selectedColorName: name });
  },
  
  resetColor: () => {
    set({ color: COLOR_OPTIONS[0].hex, selectedColorName: COLOR_OPTIONS[0].name });
  },
}));
