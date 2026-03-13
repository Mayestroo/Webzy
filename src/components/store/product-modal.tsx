import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Doc } from '@convex/dataModel'
import { MessageCircle, Send } from 'lucide-react'

interface ProductModalProps {
  product: Doc<"products"> | null
  isOpen: boolean
  onClose: () => void
  store: Doc<"stores">
}

export function ProductModal({ product, isOpen, onClose, store }: ProductModalProps) {
  if (!product) return null

  const handleOrderWhatsApp = () => {
    const message = `Hello! I would like to order: ${product.name} (Price: $${product.price})`
    window.open(`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`, '_blank')
  }

  const handleOrderTelegram = () => {
    const message = `Hello! I would like to order: ${product.name} (Price: $${product.price})`
    window.open(`https://t.me/${store.telegram}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            <img
              src={product.imageUrls[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col space-y-4">
            <DialogHeader>
              <DialogTitle className="text-2xl">{product.name}</DialogTitle>
              <div className="text-2xl font-bold" style={{ color: store.primaryColor }}>
                ${product.price}
              </div>
              <DialogDescription className="pt-2">
                {product.description || `This is a high-quality ${product.category?.toLowerCase() || 'product'} that you will love. Perfect for your daily needs.`}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-auto space-y-2">
              <Button 
                className="w-full" 
                onClick={handleOrderWhatsApp}
                style={{ backgroundColor: store.primaryColor }}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Order via WhatsApp
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={handleOrderTelegram}
              >
                <Send className="mr-2 h-4 w-4" />
                Order via Telegram
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
