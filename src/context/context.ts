import { createContext } from 'react';
import type { Language, Theme } from '@/types';

export interface AppContextType {
  language: Language;
  theme: Theme;
  isRtl: boolean;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  t: (en: string, ar: string) => string;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
