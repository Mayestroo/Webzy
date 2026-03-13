import { useState } from 'react'
import { StoreConfig } from '@/hooks/use-store-config'
import { StoreHeader } from '../store/store-header'
import { StoreHero } from '../store/store-hero'
import { ProductGrid } from '../store/product-grid'
import { StoreAbout } from '../store/store-about'
import { StoreFooter } from '../store/store-footer'
import { Monitor, Smartphone, Globe } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { Doc } from '@convex/dataModel'
import { MOCK_PRODUCTS } from '@/data/mock-products'

interface StorePreviewProps {
  config: StoreConfig
}

export function StorePreview({ config }: StorePreviewProps) {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop')

  const mockStore = {
    _id: "preview" as any,
    _creationTime: Date.now(),
    userId: "preview" as any,
    slug: "preview",
    name: config.name,
    tagline: config.tagline,
    description: config.description,
    businessType: "preview",
    logoUrl: config.logoUrl,
    bannerUrl: config.bannerUrl,
    primaryColor: config.themeColor,
    fontPair: config.fontPair,
    whatsapp: config.socialLinks.whatsapp,
    telegram: config.socialLinks.telegram,
    instagram: config.socialLinks.instagram,
    businessHours: JSON.stringify(config.businessHours),
    sectionsConfig: JSON.stringify(config.sections),
    published: true,
  } as Doc<"stores">

  const mockProducts = MOCK_PRODUCTS.map(p => ({
    _id: p.id as any,
    _creationTime: Date.now(),
    storeId: "preview" as any,
    name: p.name,
    price: p.price,
    currency: "USD",
    imageUrls: [p.image],
    category: p.category,
    inStock: p.status === 'In Stock',
    featured: false,
    sortOrder: 0,
    views: 0,
  })) as Doc<"products">[]

  return (
    <div className="flex h-full flex-col overflow-hidden bg-muted/50 p-4 lg:p-8">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-1.5 text-sm font-medium shadow-sm">
          <Globe className="h-4 w-4 text-muted-foreground" />
          <span>yourstore.webzy.io</span>
        </div>

        <ToggleGroup type="single" value={view} onValueChange={(v) => v && setView(v as any)}>
          <ToggleGroupItem value="desktop" aria-label="Desktop view">
            <Monitor className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="mobile" aria-label="Mobile view">
            <Smartphone className="h-4 w-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex flex-1 items-start justify-center overflow-auto">
        <div 
          className={cn(
            "relative origin-top overflow-hidden rounded-xl border bg-background shadow-2xl transition-all duration-300",
            view === 'desktop' ? "w-full" : "max-w-[375px] w-full"
          )}
          style={{ 
            transform: 'scale(0.9)',
            height: '110%' // To compensate for the scale
          }}
        >
          <div className="h-full overflow-y-auto overflow-x-hidden">
            <StoreHeader store={mockStore} />
            <main>
              {config.sections.map((section) => {
                if (!section.enabled) return null
                
                switch (section.id) {
                  case 'hero':
                    return <StoreHero key={section.id} store={mockStore} />
                  case 'products':
                    return <ProductGrid key={section.id} products={mockProducts} store={mockStore} />
                  case 'about':
                    return <StoreAbout key={section.id} store={mockStore} />
                  case 'hours':
                    // Included in About for now, or can be separate
                    return null
                  default:
                    return null
                }
              })}
            </main>
            <StoreFooter store={mockStore} />
          </div>
        </div>
      </div>
    </div>
  )
}
