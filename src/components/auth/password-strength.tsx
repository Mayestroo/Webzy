import { cn } from "@/lib/utils"

interface PasswordStrengthProps {
  strength: 0 | 1 | 2 | 3 | 4
}

export function PasswordStrength({ strength }: PasswordStrengthProps) {
  const labels = ["Very Weak", "Weak", "Medium", "Strong", "Very Strong"]
  const colors = [
    "bg-red-500",
    "bg-red-400",
    "bg-yellow-500",
    "bg-emerald-500",
    "bg-emerald-600",
  ]

  return (
    <div className="space-y-2 mt-2">
      <div className="flex gap-1 h-1">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "flex-1 rounded-full transition-colors duration-300",
              i < strength ? colors[strength] : "bg-white/10"
            )}
          />
        ))}
      </div>
      <p className={cn("text-[10px] uppercase tracking-wider font-bold", 
        strength === 0 ? "text-zinc-500" : colors[strength].replace('bg-', 'text-')
      )}>
        {strength === 0 ? "Enter password" : labels[strength]}
      </p>
    </div>
  )
}

export function calculateStrength(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0
  let score = 0
  if (password.length > 6) score++
  if (password.length > 10) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  
  return Math.min(4, Math.floor(score)) as 0 | 1 | 2 | 3 | 4
}
