import { create } from 'zustand'

export type BusinessType = {
  id: string
  label: string
  icon: string
}

export type StoreInfo = {
  name: string
  tagline?: string
  city: string
  address?: string
  phone?: string
  whatsapp: string
  telegram?: string
  instagram?: string
}

export type ProductImport = {
  method: 'telegram' | 'manual'
  telegramLink?: string
}

export type StoreDesign = {
  colorTheme: string
  fontPair: string
  logoUrl?: string
}

export type OnboardingState = {
  step: number
  businessType: string | null
  storeInfo: StoreInfo | null
  productImport: ProductImport | null
  design: StoreDesign
  subdomain: string
  isPublished: boolean
  
  setStep: (step: number) => void
  setBusinessType: (type: string) => void
  setStoreInfo: (info: StoreInfo) => void
  setProductImport: (importData: ProductImport) => void
  setDesign: (design: Partial<StoreDesign>) => void
  setSubdomain: (subdomain: string) => void
  publish: () => void
  reset: () => void
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 1,
  businessType: null,
  storeInfo: null,
  productImport: null,
  design: {
    colorTheme: '#5C6EFF', // Electric Blue
    fontPair: 'Modern',
  },
  subdomain: '',
  isPublished: false,

  setStep: (step) => set({ step }),
  setBusinessType: (businessType) => set({ businessType }),
  setStoreInfo: (storeInfo) => set({ storeInfo }),
  setProductImport: (productImport) => set({ productImport }),
  setDesign: (design) => set((state) => ({ design: { ...state.design, ...design } })),
  setSubdomain: (subdomain) => set({ subdomain }),
  publish: () => set({ isPublished: true }),
  reset: () => set({
    step: 1,
    businessType: null,
    storeInfo: null,
    productImport: null,
    design: {
      colorTheme: '#5C6EFF',
      fontPair: 'Modern',
    },
    subdomain: '',
    isPublished: false,
  }),
}))
