import { Badge } from '@/components/ui/badge'
import { Doc } from '@convex/dataModel'

interface StoreFooterProps {
  store: Doc<"stores">
}

export function StoreFooter({ store }: StoreFooterProps) {
  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <div className="text-lg font-bold">{store.name}</div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Shipping Info</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Badge variant="outline" className="px-3 py-1 font-medium">
              Powered by WEBZY
            </Badge>
          </div>
        </div>
      </div>
    </footer>
  )
}
