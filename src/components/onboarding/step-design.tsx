import { useOnboardingStore } from '@/stores/onboarding-store'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Upload, X, Check, Type } from 'lucide-react'
import { useState, useRef } from 'react'

const colorThemes = [
  { name: 'Electric Blue', color: '#5C6EFF' },
  { name: 'Emerald', color: '#10B981' },
  { name: 'Sunset Orange', color: '#F59E0B' },
  { name: 'Rose', color: '#F43F5E' },
  { name: 'Purple', color: '#8B5CF6' },
  { name: 'Teal', color: '#14B8A6' },
  { name: 'Slate', color: '#475569' },
  { name: 'Custom', color: 'custom' },
]

const fontPairs = [
  { name: 'Modern', primary: 'Outfit', secondary: 'DM Sans' },
  { name: 'Elegant', primary: 'Playfair Display', secondary: 'Lato' },
  { name: 'Bold', primary: 'Space Grotesk', secondary: 'Inter' },
  { name: 'Warm', primary: 'Fraunces', secondary: 'Source Sans' },
  { name: 'Classic', primary: 'Merriweather', secondary: 'Open Sans' },
]

export function StepDesign() {
  const { design, setDesign } = useOnboardingStore()
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
        setDesign({ logoUrl: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const removeLogo = () => {
    setLogoPreview(null)
    setDesign({ logoUrl: undefined })
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="space-y-10">
      {/* Color Theme Picker */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Color Theme</h3>
        <div className="flex flex-wrap gap-4">
          {colorThemes.map((theme) => (
            <div key={theme.name} className="flex flex-col items-center gap-2">
              <button
                className={cn(
                  "w-12 h-12 rounded-full border-4 transition-all duration-200 relative flex items-center justify-center",
                  design.colorTheme === theme.color ? "border-white scale-110" : "border-white/10 hover:border-white/30"
                )}
                style={{ backgroundColor: theme.color === 'custom' ? '#FFFFFF' : theme.color }}
                onClick={() => setDesign({ colorTheme: theme.color })}
              >
                {theme.color === 'custom' && (
                  <div className="w-full h-full rounded-full bg-conic-gradient from-red-500 via-green-500 to-blue-500" />
                )}
                {design.colorTheme === theme.color && (
                  <Check size={20} className={cn(theme.color === 'custom' || theme.color === '#FFFFFF' ? "text-black" : "text-white")} />
                )}
              </button>
              <span className="text-[10px] text-white/50 uppercase tracking-wider font-bold">{theme.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Font Pair Selector */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Font Pairings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fontPairs.map((pair) => (
            <Card
              key={pair.name}
              className={cn(
                "p-4 cursor-pointer transition-all duration-200 border-2",
                design.fontPair === pair.name 
                  ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(var(--primary),0.3)]" 
                  : "border-white/5 bg-white/5 hover:bg-white/10"
              )}
              onClick={() => setDesign({ fontPair: pair.name })}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={cn(
                  "p-2 rounded-lg",
                  design.fontPair === pair.name ? "bg-primary text-primary-foreground" : "bg-white/10 text-white/70"
                )}>
                  <Type size={18} />
                </div>
                <span className="font-bold">{pair.name}</span>
              </div>
              <div className="space-y-1">
                <p className="text-xl font-bold" style={{ fontFamily: pair.primary }}>Heading Text</p>
                <p className="text-sm text-white/60" style={{ fontFamily: pair.secondary }}>Body text preview goes here.</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Logo Upload */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Store Logo</h3>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div 
            className={cn(
              "w-48 h-48 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200 overflow-hidden relative",
              logoPreview ? "border-primary/50 bg-primary/5" : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
            )}
            onClick={() => fileInputRef.current?.click()}
          >
            {logoPreview ? (
              <>
                <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-contain p-4" />
                <button 
                  className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeLogo()
                  }}
                >
                  <X size={16} />
                </button>
              </>
            ) : (
              <>
                <Upload size={32} className="text-white/30 mb-2" />
                <span className="text-sm font-medium text-white/50">Upload Logo</span>
                <span className="text-xs text-white/30">Drag & drop or click</span>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleLogoUpload}
            />
          </div>
          <div className="flex-1 space-y-2">
            <p className="text-sm text-white/60">Upload your store logo to build brand recognition.</p>
            <p className="text-xs text-white/40">Recommended: PNG or SVG with transparent background.</p>
            <button className="text-sm font-medium text-primary hover:underline" onClick={() => setLogoPreview(null)}>
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
