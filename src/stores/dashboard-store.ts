import { create } from 'zustand'

interface User {
  name: string
  email: string
  avatar?: string
}

interface Store {
  name: string
  subdomain: string
  tagline: string
  description: string
  contact: {
    phone: string
    whatsapp: string
    telegram: string
    instagram: string
  }
}

interface DashboardState {
  user: User
  store: Store
  setUser: (user: User) => void
  setStore: (store: Partial<Store>) => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  user: {
    name: 'Alex Rivera',
    email: 'alex@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  store: {
    name: 'TechHaven',
    subdomain: 'techhaven.webzy.io',
    tagline: 'Premium Gadgets for Tech Enthusiasts',
    description: 'We provide the latest and greatest in technology, from smartphones to smart home devices.',
    contact: {
      phone: '+1 234 567 890',
      whatsapp: '+1 234 567 890',
      telegram: '@techhaven',
      instagram: '@techhaven_shop',
    },
  },
  setUser: (user) => set({ user }),
  setStore: (storeUpdate) => set((state) => ({ store: { ...state.store, ...storeUpdate } })),
}))
