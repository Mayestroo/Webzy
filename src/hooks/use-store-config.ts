import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface BusinessHours {
  day: string
  open: string
  close: string
  closed: boolean
}

export interface StoreConfig {
  name: string
  tagline: string
  description: string
  businessHours: BusinessHours[]
  themeColor: string
  fontPair: string
  logoUrl?: string
  bannerUrl?: string
  sections: {
    id: string
    name: string
    enabled: boolean
  }[]
  socialLinks: {
    whatsapp: string
    telegram: string
    instagram: string
    facebook: string
    website: string
  }
}

interface StoreState {
  config: StoreConfig
  updateConfig: (updates: Partial<StoreConfig>) => void
  updateSocialLinks: (updates: Partial<StoreConfig['socialLinks']>) => void
  updateBusinessHours: (day: string, updates: Partial<BusinessHours>) => void
  reorderSections: (newSections: StoreConfig['sections']) => void
}

const DEFAULT_HOURS: BusinessHours[] = [
  { day: 'Monday', open: '09:00', close: '18:00', closed: false },
  { day: 'Tuesday', open: '09:00', close: '18:00', closed: false },
  { day: 'Wednesday', open: '09:00', close: '18:00', closed: false },
  { day: 'Thursday', open: '09:00', close: '18:00', closed: false },
  { day: 'Friday', open: '09:00', close: '18:00', closed: false },
  { day: 'Saturday', open: '10:00', close: '16:00', closed: false },
  { day: 'Sunday', open: '10:00', close: '16:00', closed: true },
]

const DEFAULT_SECTIONS = [
  { id: 'hero', name: 'Hero Banner', enabled: true },
  { id: 'products', name: 'Product Grid', enabled: true },
  { id: 'about', name: 'About Us', enabled: true },
  { id: 'contact', name: 'Contact Info', enabled: true },
  { id: 'map', name: 'Map Location', enabled: true },
  { id: 'social', name: 'Social Links', enabled: true },
  { id: 'hours', name: 'Business Hours', enabled: true },
]

export const useStoreConfig = create<StoreState>()(
  persist(
    (set) => ({
      config: {
        name: 'My Awesome Store',
        tagline: 'Quality products, delivered to you.',
        description: 'We provide the best selection of gadgets and accessories in town. Our mission is to bring high-quality technology to everyone.',
        businessHours: DEFAULT_HOURS,
        themeColor: '#5C6EFF',
        fontPair: 'Inter + Inter',
        sections: DEFAULT_SECTIONS,
        socialLinks: {
          whatsapp: '',
          telegram: '',
          instagram: '',
          facebook: '',
          website: '',
        },
      },
      updateConfig: (updates) =>
        set((state) => ({
          config: { ...state.config, ...updates },
        })),
      updateSocialLinks: (updates) =>
        set((state) => ({
          config: {
            ...state.config,
            socialLinks: { ...state.config.socialLinks, ...updates },
          },
        })),
      updateBusinessHours: (day, updates) =>
        set((state) => ({
          config: {
            ...state.config,
            businessHours: state.config.businessHours.map((h) =>
              h.day === day ? { ...h, ...updates } : h
            ),
          },
        })),
      reorderSections: (newSections) =>
        set((state) => ({
          config: { ...state.config, sections: newSections },
        })),
    }),
    {
      name: 'webzy-store-config',
    }
  )
)
