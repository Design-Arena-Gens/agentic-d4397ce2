import { create } from 'zustand';

export interface Token {
  symbol: 'XFI' | 'REAL' | 'TIME' | 'SOUL';
  balance: number;
  staked: number;
  rewards: number;
}

export interface Avatar {
  id: string;
  name: string;
  level: number;
  consciousness: number;
  dimension: number;
  experience: number;
  tokens: Token[];
}

export interface Dimension {
  id: number;
  name: string;
  type: 'base' | 'superior' | 'metacosmic' | 'primordial';
  description: string;
  unlocked: boolean;
  requiredConsciousness: number;
}

export interface World {
  id: string;
  name: string;
  type: string;
  description: string;
  dimensions: number[];
  population: number;
}

interface XFIStore {
  avatar: Avatar | null;
  dimensions: Dimension[];
  worlds: World[];
  selectedDimension: number;
  selectedWorld: string | null;

  setAvatar: (avatar: Avatar) => void;
  updateTokenBalance: (symbol: string, amount: number) => void;
  stakeTokens: (symbol: string, amount: number) => void;
  claimRewards: (symbol: string) => void;
  selectDimension: (id: number) => void;
  selectWorld: (id: string) => void;
  unlockDimension: (id: number) => void;
  increaseConsciousness: (amount: number) => void;
}

export const useXFIStore = create<XFIStore>((set) => ({
  avatar: {
    id: '1',
    name: 'Viajero Cósmico',
    level: 1,
    consciousness: 10,
    dimension: 1,
    experience: 0,
    tokens: [
      { symbol: 'XFI', balance: 1000, staked: 0, rewards: 0 },
      { symbol: 'REAL', balance: 500, staked: 0, rewards: 0 },
      { symbol: 'TIME', balance: 100, staked: 0, rewards: 0 },
      { symbol: 'SOUL', balance: 50, staked: 0, rewards: 0 },
    ],
  },

  dimensions: [
    { id: 1, name: 'Dimensión Física', type: 'base', description: 'Realidad base estándar', unlocked: true, requiredConsciousness: 0 },
    { id: 5, name: 'Dimensión Etérica', type: 'base', description: 'Plano energético intermedio', unlocked: true, requiredConsciousness: 25 },
    { id: 12, name: 'Dimensión Astral', type: 'base', description: 'Límite de la física conocida', unlocked: false, requiredConsciousness: 50 },
    { id: 13, name: 'Plano Consciente', type: 'superior', description: 'Inicio de conciencia expandida', unlocked: false, requiredConsciousness: 100 },
    { id: 17, name: 'Matriz Mental', type: 'superior', description: 'Realidad moldeable por pensamiento', unlocked: false, requiredConsciousness: 200 },
    { id: 20, name: 'Umbral Cósmico', type: 'superior', description: 'Frontera de la individualidad', unlocked: false, requiredConsciousness: 500 },
    { id: 21, name: 'Existencia Pura', type: 'metacosmic', description: 'Más allá del ser y no-ser', unlocked: false, requiredConsciousness: 1000 },
    { id: 25, name: 'Vacío Creativo', type: 'metacosmic', description: 'Potencial infinito', unlocked: false, requiredConsciousness: 2500 },
    { id: 30, name: 'Unidad Total', type: 'metacosmic', description: 'Disolución completa', unlocked: false, requiredConsciousness: 5000 },
    { id: 33, name: 'Fuente Primordial', type: 'primordial', description: 'Origen pre-cósmico', unlocked: false, requiredConsciousness: 10000 },
  ],

  worlds: [
    {
      id: 'aethelgard',
      name: 'Aethelgard',
      type: 'RPG Evolutivo',
      description: 'Reino de progresión infinita donde cada acción reescribe las leyes de la realidad',
      dimensions: [1, 5, 12, 13],
      population: 47823,
    },
    {
      id: 'veridia',
      name: 'Veridia Prime',
      type: 'Ecosistema Simbiótico',
      description: 'Biosfera consciente que evoluciona con sus habitantes',
      dimensions: [1, 5, 12, 17],
      population: 35192,
    },
    {
      id: 'kiber',
      name: 'Kiber Nexus',
      type: 'Realidad Hackeable',
      description: 'Matriz digital donde el código es lenguaje de creación',
      dimensions: [5, 12, 13, 17, 20],
      population: 52341,
    },
  ],

  selectedDimension: 1,
  selectedWorld: null,

  setAvatar: (avatar) => set({ avatar }),

  updateTokenBalance: (symbol, amount) =>
    set((state) => ({
      avatar: state.avatar
        ? {
            ...state.avatar,
            tokens: state.avatar.tokens.map((token) =>
              token.symbol === symbol
                ? { ...token, balance: Math.max(0, token.balance + amount) }
                : token
            ),
          }
        : null,
    })),

  stakeTokens: (symbol, amount) =>
    set((state) => ({
      avatar: state.avatar
        ? {
            ...state.avatar,
            tokens: state.avatar.tokens.map((token) =>
              token.symbol === symbol && token.balance >= amount
                ? {
                    ...token,
                    balance: token.balance - amount,
                    staked: token.staked + amount,
                  }
                : token
            ),
          }
        : null,
    })),

  claimRewards: (symbol) =>
    set((state) => ({
      avatar: state.avatar
        ? {
            ...state.avatar,
            tokens: state.avatar.tokens.map((token) =>
              token.symbol === symbol
                ? {
                    ...token,
                    balance: token.balance + token.rewards,
                    rewards: 0,
                  }
                : token
            ),
          }
        : null,
    })),

  selectDimension: (id) => set({ selectedDimension: id }),

  selectWorld: (id) => set({ selectedWorld: id }),

  unlockDimension: (id) =>
    set((state) => ({
      dimensions: state.dimensions.map((dim) =>
        dim.id === id ? { ...dim, unlocked: true } : dim
      ),
    })),

  increaseConsciousness: (amount) =>
    set((state) => {
      if (!state.avatar) return {};

      const newConsciousness = state.avatar.consciousness + amount;
      const newExperience = state.avatar.experience + amount * 10;
      const newLevel = Math.floor(newExperience / 1000) + 1;

      const dimensionsToUnlock = state.dimensions.filter(
        (dim) => !dim.unlocked && dim.requiredConsciousness <= newConsciousness
      );

      return {
        avatar: {
          ...state.avatar,
          consciousness: newConsciousness,
          experience: newExperience,
          level: newLevel,
        },
        dimensions: state.dimensions.map((dim) =>
          dimensionsToUnlock.find((d) => d.id === dim.id)
            ? { ...dim, unlocked: true }
            : dim
        ),
      };
    }),
}));
