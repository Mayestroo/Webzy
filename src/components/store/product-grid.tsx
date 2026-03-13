import { useState } from 'react'
import { Doc } from '@convex/dataModel'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Search } from 'lucide-react'
import { ProductModal } from './product-modal'

interface ProductGridProps {
  products: Doc<"products">[]
  store: Doc<"stores">
}

export function ProductGrid({ products, store }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<Doc<"products"> | null>(null)

  const categories = ['All', ...new Set(products.map((p) => p.category).filter((c): c is string => !!c))]

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="container px-4 py-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Tabs defaultValue="All" className="w-full md:w-auto" onValueChange={setSelectedCategory}>
          <TabsList className="w-full justify-start overflow-x-auto md:w-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg cursor-pointer"
            onClick={() => setSelectedProduct(product)}
          >
            <div className="aspect-square overflow-hidden bg-muted">
              <img
                src={product.imageUrls[0] || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="mb-1 text-xs text-muted-foreground">{product.category}</div>
              <h3 className="mb-2 font-semibold tracking-tight line-clamp-1">{product.name}</h3>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-lg font-bold" style={{ color: store.primaryColor }}>
                  ${product.price}
                </span>
                <Button 
                  size="sm" 
                  className="h-8 px-3"
                  style={{ backgroundColor: store.primaryColor }}
                >
                  Order
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">No products found matching your criteria.</p>
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        store={store}
      />
    </section>
  )
}
