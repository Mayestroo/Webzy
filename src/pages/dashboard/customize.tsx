import { useEffect, useState, useRef } from 'react'
import { useStoreConfig } from '@/hooks/use-store-config'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { StorePreview } from '@/components/dashboard/store-preview'
import { ImageUploader } from "@/components/shared/image-uploader"
import { 
  GripVertical,
  Plus,
  Save,
  Loader2,
  ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useQuery, useMutation } from "convex/react"
import { api } from "@convex/api"
import { toast } from 'sonner'

const PRESET_COLORS = [
  { name: 'Electric Blue', value: '#5C6EFF' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Sunset', value: '#F59E0B' },
  { name: 'Rose', value: '#F43F5E' },
  { name: 'Purple', value: '#8B5CF6' },
  { name: 'Teal', value: '#14B8A6' },
  { name: 'Slate', value: '#475569' },
  { name: 'Coral', value: '#FF6B6B' },
]

const FONT_PAIRS = [
  { name: 'Modern Sans', value: 'Inter + Inter', preview: 'Inter' },
  { name: 'Elegant Serif', value: 'Playfair + Source Sans', preview: 'Playfair Display' },
  { name: 'Tech Mono', value: 'JetBrains Mono + Inter', preview: 'JetBrains Mono' },
  { name: 'Classic Serif', value: 'Lora + Merriweather', preview: 'Lora' },
  { name: 'Soft Rounded', value: 'Quicksand + Inter', preview: 'Quicksand' },
]

export default function CustomizePage() {
  const { config, updateConfig, updateSocialLinks, updateBusinessHours, reorderSections } = useStoreConfig()
  const store = useQuery(api.stores.getMyStore)
  const updateStore = useMutation(api.stores.update)
  const [isSaving, setIsSaving] = useState(false)
  const loadedRef = useRef(false)

  useEffect(() => {
    if (store && !loadedRef.current) {
      updateConfig({
        name: store.name,
        tagline: store.tagline || '',
        description: store.description || '',
        themeColor: store.primaryColor,
        fontPair: store.fontPair,
        logoUrl: store.logoUrl,
        bannerUrl: store.bannerUrl,
        businessHours: store.businessHours ? JSON.parse(store.businessHours) : undefined,
        sections: store.sectionsConfig ? JSON.parse(store.sectionsConfig) : undefined,
      })
      updateSocialLinks({
        whatsapp: store.whatsapp || '',
        telegram: store.telegram || '',
        instagram: store.instagram || '',
      })
      loadedRef.current = true
    }
  }, [store, updateConfig, updateSocialLinks])

  const handleSave = async () => {
    if (!store) return
    setIsSaving(true)
    try {
      await updateStore({
        storeId: store._id,
        name: config.name,
        tagline: config.tagline,
        description: config.description,
        primaryColor: config.themeColor,
        fontPair: config.fontPair,
        logoUrl: config.logoUrl,
        bannerUrl: config.bannerUrl,
        whatsapp: config.socialLinks.whatsapp,
        telegram: config.socialLinks.telegram,
        instagram: config.socialLinks.instagram,
        businessHours: JSON.stringify(config.businessHours),
        sectionsConfig: JSON.stringify(config.sections),
      })
      toast.success("Changes saved!")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save changes")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Settings Panel */}
      <div className="w-[400px] shrink-0 border-r bg-background overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Customize</h1>
            <Button 
              size="sm" 
              className="gap-2" 
              onClick={handleSave} 
              disabled={isSaving || !store}
            >
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save
            </Button>
          </div>
          
          <Tabs defaultValue="general">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="appearance">Appearance</TabsTrigger>
              <TabsTrigger value="sections">Sections</TabsTrigger>
              <TabsTrigger value="social">Social</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Store Name</Label>
                <Input 
                  id="name" 
                  value={config.name} 
                  onChange={(e) => updateConfig({ name: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input 
                  id="tagline" 
                  value={config.tagline} 
                  onChange={(e) => updateConfig({ tagline: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  rows={4}
                  value={config.description} 
                  onChange={(e) => updateConfig({ description: e.target.value })} 
                />
              </div>

              <div className="pt-4 border-t border-border/50">
                <Label className="text-xs text-muted-foreground uppercase tracking-wider">Store URL</Label>
                <div className="mt-2 flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
                  <div className="truncate mr-2">
                    <p className="text-sm font-medium truncate">
                      {store?.customDomain ? store.customDomain : `${store?.slug}.webzy.io`}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 text-xs gap-1" asChild>
                    <a href="/dashboard/settings">
                      Edit <ExternalLink className="h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Business Hours</Label>
                <div className="space-y-3">
                  {config.businessHours.map((hour) => (
                    <div key={hour.day} className="flex items-center gap-2">
                      <div className="w-24 text-sm font-medium">{hour.day}</div>
                      {!hour.closed ? (
                        <>
                          <Input 
                            type="time" 
                            className="h-8 w-24" 
                            value={hour.open}
                            onChange={(e) => updateBusinessHours(hour.day, { open: e.target.value })}
                          />
                          <span className="text-muted-foreground">-</span>
                          <Input 
                            type="time" 
                            className="h-8 w-24" 
                            value={hour.close}
                            onChange={(e) => updateBusinessHours(hour.day, { close: e.target.value })}
                          />
                        </>
                      ) : (
                        <div className="flex-1 text-sm text-muted-foreground italic">Closed</div>
                      )}
                      <Switch 
                        checked={!hour.closed} 
                        onCheckedChange={(checked) => updateBusinessHours(hour.day, { closed: !checked })}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="appearance" className="space-y-8">
              <div className="space-y-4">
                <Label>Color Theme</Label>
                <div className="grid grid-cols-4 gap-4">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color.value}
                      className={cn(
                        "h-10 w-10 rounded-full border-2 transition-all",
                        config.themeColor === color.value ? "border-primary scale-110 shadow-md" : "border-transparent"
                      )}
                      style={{ backgroundColor: color.value }}
                      onClick={() => updateConfig({ themeColor: color.value })}
                      title={color.name}
                    />
                  ))}
                  <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-dashed flex items-center justify-center">
                    <Plus className="h-4 w-4 text-muted-foreground" />
                    <input 
                      type="color" 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={(e) => updateConfig({ themeColor: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Font Pair</Label>
                <div className="grid gap-3">
                  {FONT_PAIRS.map((pair) => (
                    <button
                      key={pair.value}
                      className={cn(
                        "flex items-center justify-between rounded-lg border p-4 text-left transition-all hover:bg-muted/50",
                        config.fontPair === pair.value ? "border-primary bg-primary/5 shadow-sm" : "border-border"
                      )}
                      onClick={() => updateConfig({ fontPair: pair.value })}
                    >
                      <div>
                        <div className="font-semibold">{pair.name}</div>
                        <div className="text-xs text-muted-foreground">{pair.value}</div>
                      </div>
                      <div className="text-xl opacity-50" style={{ fontFamily: pair.preview }}>Aa</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <ImageUploader
                  value={config.logoUrl}
                  onChange={(url) => updateConfig({ logoUrl: url || undefined })}
                  aspectRatio="square"
                  label="Store Logo"
                  hint="Recommended: 200x200px square image"
                />
              </div>

              <div className="space-y-4">
                <ImageUploader
                  value={config.bannerUrl}
                  onChange={(url) => updateConfig({ bannerUrl: url || undefined })}
                  aspectRatio="banner"
                  label="Hero Banner"
                  hint="Recommended: 1200x400px wide image"
                />
              </div>
            </TabsContent>

            <TabsContent value="sections" className="space-y-4">
              <Label>Reorder & Toggle Sections</Label>
              <div className="space-y-2">
                {config.sections.map((section, index) => (
                  <div 
                    key={section.id}
                    className="flex items-center gap-3 rounded-lg border bg-card p-3 shadow-sm"
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    <span className="flex-1 font-medium">{section.name}</span>
                    <Switch 
                      checked={section.enabled}
                      onCheckedChange={(checked) => {
                        const newSections = [...config.sections]
                        newSections[index] = { ...section, enabled: checked }
                        reorderSections(newSections)
                      }}
                      disabled={section.id === 'hero' || section.id === 'products'}
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="social" className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="whatsapp">WhatsApp Number</Label>
                <Input 
                  id="whatsapp" 
                  placeholder="e.g. 15551234567"
                  value={config.socialLinks.whatsapp} 
                  onChange={(e) => updateSocialLinks({ whatsapp: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telegram">Telegram Username</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
                  <Input 
                    id="telegram" 
                    className="pl-8"
                    placeholder="username"
                    value={config.socialLinks.telegram} 
                    onChange={(e) => updateSocialLinks({ telegram: e.target.value })} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram Handle</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
                  <Input 
                    id="instagram" 
                    className="pl-8"
                    placeholder="username"
                    value={config.socialLinks.instagram} 
                    onChange={(e) => updateSocialLinks({ instagram: e.target.value })} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="facebook">Facebook Page URL</Label>
                <Input 
                  id="facebook" 
                  placeholder="https://facebook.com/..."
                  value={config.socialLinks.facebook} 
                  onChange={(e) => updateSocialLinks({ facebook: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website URL</Label>
                <Input 
                  id="website" 
                  placeholder="https://..."
                  value={config.socialLinks.website} 
                  onChange={(e) => updateSocialLinks({ website: e.target.value })} 
                />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="flex-1 overflow-hidden">
        <StorePreview config={config} />
      </div>
    </div>
  )
}
