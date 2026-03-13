import { Button } from '@/components/ui/button'
import { MessageCircle, Send, Instagram, Menu } from 'lucide-react'
import { Doc } from '@convex/dataModel'

interface StoreHeaderProps {
  store: Doc<"stores">
}

export function StoreHeader({ store }: StoreHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          {store.logoUrl ? (
            <img src={store.logoUrl} alt={store.name} className="h-8 w-auto" />
          ) : (
            <span className="text-xl font-bold tracking-tight">{store.name}</span>
          )}
          {store.tagline && (
            <span className="hidden text-sm text-muted-foreground md:inline-block">
              {store.tagline}
            </span>
          )}
        </div>

        <nav className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-2">
            {store.whatsapp && (
              <a href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noreferrer">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MessageCircle className="h-4 w-4" />
                </Button>
              </a>
            )}
            {store.telegram && (
              <a href={`https://t.me/${store.telegram}`} target="_blank" rel="noreferrer">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Send className="h-4 w-4" />
                </Button>
              </a>
            )}
            {store.instagram && (
              <a href={`https://instagram.com/${store.instagram}`} target="_blank" rel="noreferrer">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Instagram className="h-4 w-4" />
                </Button>
              </a>
            )}
          </div>
          <Button style={{ backgroundColor: store.primaryColor }}>
            Contact Us
          </Button>
        </nav>

        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
