import { useOnboardingStore } from '@/stores/onboarding-store'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

const steps = [
  { id: 1, name: 'Business Type' },
  { id: 2, name: 'Store Info' },
  { id: 3, name: 'Add Products' },
  { id: 4, name: 'Design' },
  { id: 5, name: 'Launch' },
]

export function ProgressBar() {
  const { step } = useOnboardingStore()

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <div className="relative flex justify-between items-center">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/5 -translate-y-1/2 z-0 rounded-full" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 rounded-full transition-all duration-500 ease-in-out" 
          style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
        />

        {/* Steps */}
        {steps.map((s) => {
          const isCompleted = step > s.id
          const isActive = step === s.id
          
          return (
            <div key={s.id} className="relative z-10 flex flex-col items-center gap-3">
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                  isCompleted ? "bg-primary border-primary text-primary-foreground" : 
                  isActive ? "bg-black border-primary text-primary shadow-[0_0_15px_rgba(var(--primary),0.3)]" : 
                  "bg-black border-white/10 text-white/30"
                )}
              >
                {isCompleted ? (
                  <Check size={20} />
                ) : (
                  <span className="font-bold">{s.id}</span>
                )}
              </div>
              <span 
                className={cn(
                  "text-[10px] uppercase font-bold tracking-widest absolute -bottom-6 whitespace-nowrap transition-colors duration-500",
                  isActive ? "text-primary" : "text-white/30"
                )}
              >
                {s.name}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
