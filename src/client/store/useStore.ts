import { create } from 'zustand'

export interface Stock {
  symbol: string
  quantity: number
  purchase_price: number
  current_price: number
  total_value: number
  gain_loss: number
  gain_loss_percent: number
}

export interface PortfolioSummary {
  total_value: number
  total_invested: number
  total_gain_loss: number
  gain_loss_percent: number
}

export interface TokenUsage {
  model: string
  input_tokens: number
  output_tokens: number
  total_cost: number
  timestamp: string
}

export interface DashboardStore {
  sessionId: string
  portfolio: Stock[]
  portfolioSummary: PortfolioSummary | null
  tokenUsage: TokenUsage[]
  currentTokenCost: number
  showFish: boolean
  musicPlaying: boolean
  theme: 'dark' | 'light'

  setSessionId: (id: string) => void
  setPortfolio: (stocks: Stock[], summary: PortfolioSummary) => void
  addTokenUsage: (usage: TokenUsage) => void
  setCurrentTokenCost: (cost: number) => void
  toggleFish: () => void
  toggleMusic: () => void
  setTheme: (theme: 'dark' | 'light') => void
  reset: () => void
}

const initialState = {
  sessionId: `session-${Date.now()}`,
  portfolio: [],
  portfolioSummary: null,
  tokenUsage: [],
  currentTokenCost: 0,
  showFish: true,
  musicPlaying: false,
  theme: 'dark' as const,
}

export const useStore = create<DashboardStore>((set) => ({
  ...initialState,

  setSessionId: (id: string) => set({ sessionId: id }),

  setPortfolio: (stocks: Stock[], summary: PortfolioSummary) =>
    set({ portfolio: stocks, portfolioSummary: summary }),

  addTokenUsage: (usage: TokenUsage) =>
    set((state) => ({
      tokenUsage: [usage, ...state.tokenUsage].slice(0, 100),
    })),

  setCurrentTokenCost: (cost: number) =>
    set((state) => ({
      currentTokenCost: state.currentTokenCost + cost,
    })),

  toggleFish: () => set((state) => ({ showFish: !state.showFish })),

  toggleMusic: () => set((state) => ({ musicPlaying: !state.musicPlaying })),

  setTheme: (theme: 'dark' | 'light') => set({ theme }),

  reset: () => set(initialState),
}))
