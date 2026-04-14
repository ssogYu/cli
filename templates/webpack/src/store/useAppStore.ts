import { create } from 'zustand';
import type { AppPage, ThemeMode } from '@/types/app';

interface AppState {
  themeMode: ThemeMode;
  activePage: AppPage;
  toggleTheme: () => void;
  setActivePage: (activePage: AppPage) => void;
}

export const useAppStore = create<AppState>((set) => ({
  themeMode: 'night',
  activePage: 'dashboard',
  toggleTheme: () =>
    set((state) => ({
      themeMode: state.themeMode === 'night' ? 'day' : 'night',
    })),
  setActivePage: (activePage) => set({ activePage }),
}));
