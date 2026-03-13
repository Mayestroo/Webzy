import { useOnboardingStore } from '@/stores/onboarding-store'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CheckCircle2, Globe, Rocket, ShoppingBag, MapPin, Phone, Instagram, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { useMutation, useQuery } from 'convex/react'
import { api } from '@convex/api'
import { useNavigate } from 'react-router'

function Confetti() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 1, 
            scale: Math.random() * 0.5 + 0.5,
            x: '50%',
            y: '50%',
          }}
          animate={{ 
            x: `${Math.random() * 200 - 100}%`,
            y: `${Math.random() * -200 - 50}%`,
            opacity: 0,
            rotate: Math.random() * 360,
          }}
          transition={{ 
            duration: Math.random() * 2 + 1,
            ease: "easeOut",
            delay: Math.random() * 0.2
          }}
          className="absolute w-2 h-2 rounded-sm"
          style={{ 
            backgroundColor: ['#5C6EFF', '#10B981', '#F59E0B', '#F43F5E', '#8B5CF6'][Math.floor(Math.random() * 5)]
          }}
        />
      ))}
    </div>
  )
}

export function StepPublish() {
  const { storeInfo, design, subdomain, setSubdomain, isPublished, publish, businessType } = useOnboardingStore()
  const [isChecking, setIsChecking] = useState(false)
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  
  const createStore = useMutation(api.stores.create)
  const setPublished = useMutation(api.stores.setPublished)
  const upsertProfile = useMutation(api.profiles.upsert)
  const checkSlug = useQuery(api.stores.checkSlugAvailable, { slug: subdomain })
  const navigate = useNavigate()

  useEffect(() => {
    if (storeInfo?.name && !subdomain) {
      const generated = storeInfo.name.toLowerCase().replace(/[^a-z0-9]/g, '-')
      setSubdomain(generated)
    }
  }, [storeInfo?.name, subdomain, setSubdomain])

  useEffect(() => {
    if (subdomain) {
      setIsChecking(true)
      const timer = setTimeout(() => {
        setIsAvailable(checkSlug ?? null)
        setIsChecking(false)
      }, 500)
      return () => clearTimeout(timer)
    } else {
      setIsAvailable(null)
      setIsChecking(false)
    }
  }, [subdomain, checkSlug])

  const handlePublish = async () => {
    if (!isAvailable) {
      toast.error('Please choose an available subdomain')
      return
    }
    
    const toastId = toast.loading("Publishing your store...")
    try {
      // Ensure profile exists
      if (storeInfo?.name) {
        await upsertProfile({ name: storeInfo.name })
      }
      
      // Create the store
      const storeId = await createStore({
        slug: subdomain,
        name: storeInfo?.name || "My Store",
        tagline: storeInfo?.tagline || "",
        businessType: businessType || "phone_shop",
        city: storeInfo?.city || "",
        whatsapp: storeInfo?.whatsapp || "",
        telegram: storeInfo?.telegram || "",
        instagram: storeInfo?.instagram || "",
        primaryColor: design.colorTheme,
        fontPair: design.fontPair,
      })

      // Mark as published
      await setPublished({ storeId, published: true })
      
      toast.success("Store created!", { id: toastId })
      publish()
    } catch (error) {
      toast.error("Failed to create store", { id: toastId })
      console.error(error)
    }
  }

  if (isPublished) {
    return (
      <div className="flex flex-col items-center justify-center text-center space-y-6 py-12 relative">
        <Confetti />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 10, stiffness: 100 }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(34,197,94,0.5)] z-10"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        
        <div className="space-y-2 z-10">
          <h2 className="text-3xl font-bold text-white">Your store is live!</h2>
          <p className="text-white/60">Success! Your store is now ready to receive orders.</p>
        </div>

        <Card className="p-6 bg-white/5 border-white/10 w-full max-w-md z-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-hidden">
              <Globe className="text-primary flex-shrink-0" size={20} />
              <span className="font-medium text-white truncate">{subdomain}.webzy.io</span>
            </div>
            <Button size="sm" variant="outline" onClick={() => window.open(`https://${subdomain}.webzy.io`, '_blank')}>
              Visit Store
            </Button>
          </div>
        </Card>

        <div className="flex gap-4 z-10">
          <Button 
            className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-xl text-lg font-bold shadow-[0_0_20px_rgba(var(--primary),0.3)]"
            onClick={() => navigate('/dashboard')}
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Configuration */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Globe size={20} className="text-primary" />
              Choose Your Subdomain
            </h3>
            <div className="space-y-2">
              <div className="relative">
                <Input 
                  placeholder="my-store" 
                  value={subdomain}
                  onChange={(e) => setSubdomain(e.target.value)}
                  className="bg-white/5 border-white/10 h-12 pr-32"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <span className="text-white/40 font-medium">.webzy.io</span>
                  {isChecking && <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />}
                  {isAvailable === true && <CheckCircle2 size={18} className="text-green-500" />}
                </div>
              </div>
              <p className="text-xs text-white/40">This will be your store's public address.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Rocket size={20} className="text-primary" />
              Launch Checklist
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-green-400">
                <CheckCircle2 size={16} />
                <span>Business type selected</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-green-400">
                <CheckCircle2 size={16} />
                <span>Store information complete</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-green-400">
                <CheckCircle2 size={16} />
                <span>Design theme applied</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <div className="w-4 h-4 rounded-full border border-white/20" />
                <span>Subdomain verified</span>
              </div>
            </div>
          </div>

          <Button 
            className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(var(--primary),0.3)]"
            onClick={handlePublish}
            disabled={!isAvailable || isChecking}
          >
            Publish My Store
          </Button>
        </div>

        {/* Right: Preview */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Store Preview</h3>
          <Card className="overflow-hidden border-white/10 bg-white/5 shadow-2xl relative aspect-[9/16] max-h-[600px] flex flex-col">
            <div 
              className="h-2 w-full" 
              style={{ backgroundColor: design.colorTheme }}
            />
            <div className="p-6 flex-1 space-y-6 overflow-y-auto scrollbar-hide">
              <div className="flex items-center justify-between">
                {design.logoUrl ? (
                  <img src={design.logoUrl} alt="Store Logo" className="h-8 object-contain" />
                ) : (
                  <div className="font-bold text-xl" style={{ color: design.colorTheme }}>
                    {storeInfo?.name || 'My Store'}
                  </div>
                )}
                <ShoppingBag size={20} className="text-white/60" />
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-white leading-tight">
                  {storeInfo?.tagline || 'Welcome to our store'}
                </h1>
                <p className="text-sm text-white/40 flex items-center gap-1">
                  <MapPin size={12} /> {storeInfo?.city || 'Your City'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-white/5 rounded-xl border border-white/10 p-3 flex flex-col justify-end">
                    <div className="w-full h-2 bg-white/10 rounded mb-1" />
                    <div className="w-1/2 h-2 bg-white/10 rounded" />
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 text-white/60">
                  <Phone size={16} />
                  <span className="text-xs">{storeInfo?.whatsapp || 'WhatsApp Number'}</span>
                </div>
                <div className="flex gap-4">
                  <Instagram size={18} className="text-white/40" />
                  <Send size={18} className="text-white/40" />
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-white/5 border-t border-white/10">
              <div 
                className="w-full h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ backgroundColor: design.colorTheme }}
              >
                Send Order on WhatsApp
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
