import { useOnboardingStore } from '@/stores/onboarding-store'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { 
  Smartphone, Book, Laptop, Shirt, Coffee, Sparkles, 
  Settings, Dumbbell, Pizza, Gamepad2, Gem, Flower2, 
  Home, Guitar, Monitor, ToyBrick, Cake, Pill 
} from 'lucide-react'

const businessTypes = [
  { id: 'phone', label: 'Phone Shop', icon: Smartphone },
  { id: 'bookstore', label: 'Bookstore', icon: Book },
  { id: 'pc', label: 'PC & Laptops', icon: Laptop },
  { id: 'clothing', label: 'Clothing', icon: Shirt },
  { id: 'cafe', label: 'Café', icon: Coffee },
  { id: 'beauty', label: 'Beauty Salon', icon: Sparkles },
  { id: 'auto', label: 'Auto Parts', icon: Settings },
  { id: 'fitness', label: 'Fitness/Gym', icon: Dumbbell },
  { id: 'restaurant', label: 'Restaurant', icon: Pizza },
  { id: 'gaming', label: 'Gaming Store', icon: Gamepad2 },
  { id: 'jewelry', label: 'Jewelry', icon: Gem },
  { id: 'florist', label: 'Florist', icon: Flower2 },
  { id: 'home', label: 'Home Decor', icon: Home },
  { id: 'music', label: 'Music Store', icon: Guitar },
  { id: 'electronics', label: 'Electronics', icon: Monitor },
  { id: 'toys', label: 'Toys & Kids', icon: ToyBrick },
  { id: 'bakery', label: 'Bakery', icon: Cake },
  { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
]

export function StepBusinessType() {
  const { businessType, setBusinessType } = useOnboardingStore()

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {businessTypes.map((type) => {
        const Icon = type.icon
        const isSelected = businessType === type.id
        
        return (
          <Card
            key={type.id}
            className={cn(
              "p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200 hover:scale-105 border-2",
              isSelected 
                ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(var(--primary),0.3)]" 
                : "border-white/5 bg-white/5 hover:bg-white/10"
            )}
            onClick={() => setBusinessType(type.id)}
          >
            <div className={cn(
              "p-3 rounded-full",
              isSelected ? "bg-primary text-primary-foreground" : "bg-white/10 text-white/70"
            )}>
              <Icon size={24} />
            </div>
            <span className={cn(
              "font-medium text-sm text-center",
              isSelected ? "text-white" : "text-white/70"
            )}>
              {type.label}
            </span>
          </Card>
        )
      })}
    </div>
  )
}
