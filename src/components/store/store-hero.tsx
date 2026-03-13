import { Doc } from '@convex/dataModel'

interface StoreHeroProps {
  store: Doc<"stores">
}

export function StoreHero({ store }: StoreHeroProps) {
  const hasBanner = !!store.bannerUrl

  return (
    <section className="relative h-[400px] w-full overflow-hidden">
      {hasBanner ? (
        <img
          src={store.bannerUrl}
          alt={store.name}
          className="h-full w-full object-cover"
        />
      ) : (
        <div 
          className="h-full w-full" 
          style={{ 
            background: `linear-gradient(135deg, ${store.primaryColor}, ${store.primaryColor}dd)` 
          }} 
        />
      )}
      <div className="absolute inset-0 flex items-center justify-center bg-black/40 px-4 text-center">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            {store.name}
          </h1>
          {store.tagline && (
            <p className="text-lg text-white/90 md:text-xl">
              {store.tagline}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
