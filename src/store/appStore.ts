import { create } from 'zustand';

export interface User {
  id: string;
  email: string;
  createdAt: string;
  preferences: Record<string, any>;
  subscriptionStatus: 'free' | 'premium';
  walletAddress?: string;
  locale: string;
}

export interface Routine {
  id: string;
  userId: string;
  name: string;
  timeWindow: string;
  locationContext: string;
  tags: string[];
}

export interface Tip {
  id: string;
  content: string;
  category: string;
  contextTags: string[];
  packId?: string;
  createdAt: string;
}

export interface TipPack {
  id: string;
  title: string;
  price: number;
  currency: string;
  contentSnippets: string[];
  qualityScore: number;
}

interface AppState {
  user: User | null;
  routines: Routine[];
  tips: Tip[];
  tipPacks: TipPack[];
  dailyTip: Tip | null;
  streak: number;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  addRoutine: (routine: Routine) => void;
  updateRoutines: (routines: Routine[]) => void;
  setDailyTip: (tip: Tip) => void;
  incrementStreak: () => void;
  setLoading: (loading: boolean) => void;
  addTipPack: (tipPack: TipPack) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  routines: [],
  tips: [],
  tipPacks: [
    {
      id: '1',
      title: 'Productivity Master',
      price: 2,
      currency: 'USD',
      contentSnippets: ['Time-blocking techniques', 'Focus enhancement tips', 'Energy management'],
      qualityScore: 95
    },
    {
      id: '2',
      title: 'Morning Rituals',
      price: 1.5,
      currency: 'USD',
      contentSnippets: ['Wake-up strategies', 'Mindful mornings', 'Energy boosters'],
      qualityScore: 88
    },
    {
      id: '3',
      title: 'Wellness Expert',
      price: 3,
      currency: 'USD',
      contentSnippets: ['Stress reduction', 'Movement breaks', 'Mental clarity'],
      qualityScore: 92
    }
  ],
  dailyTip: null,
  streak: 0,
  isLoading: false,

  setUser: (user) => set({ user }),
  addRoutine: (routine) => set((state) => ({ routines: [...state.routines, routine] })),
  updateRoutines: (routines) => set({ routines }),
  setDailyTip: (tip) => set({ dailyTip: tip }),
  incrementStreak: () => set((state) => ({ streak: state.streak + 1 })),
  setLoading: (loading) => set({ isLoading: loading }),
  addTipPack: (tipPack) => set((state) => ({ tipPacks: [...state.tipPacks, tipPack] })),
}));