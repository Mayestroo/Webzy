import { useQuery } from "convex/react"
import { api } from "@convex/api"
import { useParams } from "react-router"
import { StoreHeader } from '@/components/store/store-header'
import { StoreHero } from '@/components/store/store-hero'
import { ProductGrid } from '@/components/store/product-grid'
import { StoreAbout } from '@/components/store/store-about'
import { StoreFooter } from '@/components/store/store-footer'

export default function StorePage() {
  const { slug } = useParams<{ slug: string }>()
  
  // Use "skip" when slug is undefined
  const store = useQuery(api.stores.getBySlug, slug ? { slug } : "skip")
  const products = useQuery(api.products.listByStoreSlug, slug ? { slug } : "skip")
  
  // Loading state
  if (store === undefined || products === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0A0F]">
        <div className="animate-spin w-8 h-8 border-2 border-[#5C6EFF] border-t-transparent rounded-full" />
      </div>
    )
  }
  
  // Not found state
  if (store === null) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0A0F] text-white">
        <h1 className="text-4xl font-bold mb-4">Store Not Found</h1>
        <p className="text-gray-400 mb-8">This store doesn't exist or hasn't been published yet.</p>
        <a href="/" className="text-[#5C6EFF] hover:underline">Go to WEBZY</a>
      </div>
    )
  }
  
  // Pass real data to components
  return (
    <div style={{ '--primary-color': store.primaryColor } as React.CSSProperties} className="min-h-screen bg-background">
      <StoreHeader store={store} />
      <main>
        <StoreHero store={store} />
        <ProductGrid products={products} store={store} />
        <StoreAbout store={store} />
      </main>
      <StoreFooter store={store} />
    </div>
  )
}
