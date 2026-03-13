import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { 
  Store, 
  Phone, 
  Instagram, 
  Send, 
  MessageCircle, 
  MapPin, 
  AlertTriangle,
  Loader2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { useQuery, useMutation } from "convex/react"
import { api } from "@convex/api"
import { ImageUploader } from "@/components/shared/image-uploader"
import { DomainSettings } from "@/components/dashboard/domain-settings"

export default function SettingsPage() {
  const store = useQuery(api.stores.getMyStore)
  const updateStore = useMutation(api.stores.update)
  const setPublished = useMutation(api.stores.setPublished)
  
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    description: '',
    phone: '',
    whatsapp: '',
    telegram: '',
    instagram: '',
    address: '',
    logoUrl: '',
  })

  useEffect(() => {
    if (store) {
      setFormData({
        name: store.name,
        tagline: store.tagline || '',
        description: store.description || '',
        phone: store.phone || '',
        whatsapp: store.whatsapp || '',
        telegram: store.telegram || '',
        instagram: store.instagram || '',
        address: store.address || '',
        logoUrl: store.logoUrl || '',
      })
    }
  }, [store])

  const handleSave = async () => {
    if (!store) return
    setIsSaving(true)
    try {
      await updateStore({
        storeId: store._id,
        ...formData
      })
      toast.success('Settings saved successfully!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save settings')
    } finally {
      setIsSaving(false)
    }
  }

  const handleTogglePublish = async () => {
    if (!store) return
    try {
      await setPublished({
        storeId: store._id,
        published: !store.published
      })
      toast.success(store.published ? 'Store unpublished' : 'Store published!')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update status')
    }
  }

  if (store === undefined) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  if (!store) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold">Store not found</h2>
        <p className="text-muted-foreground">Please complete onboarding first.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Configure your store details and preferences.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Store className="w-5 h-5 text-primary" />
            <CardTitle>Store Profile</CardTitle>
          </div>
          <CardDescription>General information about your business.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Store Name</Label>
                <Input 
                  id="name" 
                  value={formData.name} 
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-muted/30 border-border/50"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input 
                  id="tagline" 
                  value={formData.tagline} 
                  onChange={(e) => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
                  className="bg-muted/30 border-border/50"
                />
              </div>
            </div>
            <ImageUploader
              value={formData.logoUrl}
              onChange={(url) => setFormData(prev => ({ ...prev, logoUrl: url || '' }))}
              aspectRatio="square"
              label="Store Logo"
              hint="Recommended: 200x200px"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              value={formData.description} 
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="bg-muted/30 border-border/50 min-h-[100px]"
            />
          </div>
        </CardContent>
        <CardFooter className="border-t border-border/50 pt-6">
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </CardFooter>
      </Card>

      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-primary" />
            <CardTitle>Contact Info</CardTitle>
          </div>
          <CardDescription>How customers can reach you.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="grid gap-2">
            <Label className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-emerald-500" /> WhatsApp
            </Label>
            <Input 
              value={formData.whatsapp} 
              onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
              className="bg-muted/30 border-border/50"
              placeholder="+1 234 567 890"
            />
          </div>
          <div className="grid gap-2">
            <Label className="flex items-center gap-2">
              <Send className="w-4 h-4 text-blue-500" /> Telegram
            </Label>
            <Input 
              value={formData.telegram} 
              onChange={(e) => setFormData(prev => ({ ...prev, telegram: e.target.value }))}
              className="bg-muted/30 border-border/50"
              placeholder="@yourstore"
            />
          </div>
          <div className="grid gap-2">
            <Label className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-pink-500" /> Instagram
            </Label>
            <Input 
              value={formData.instagram} 
              onChange={(e) => setFormData(prev => ({ ...prev, instagram: e.target.value }))}
              className="bg-muted/30 border-border/50"
              placeholder="@yourstore_shop"
            />
          </div>
          <div className="grid gap-2">
            <Label className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-500" /> Address
            </Label>
            <Input 
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              placeholder="123 Street Name, City"
              className="bg-muted/30 border-border/50"
            />
          </div>
        </CardContent>
        <CardFooter className="border-t border-border/50 pt-6">
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </CardFooter>
      </Card>

      {store && (
        <DomainSettings
          storeId={store._id}
          currentSlug={store.slug}
          currentDomain={store.customDomain}
        />
      )}

      <Card className={cn(
        "transition-colors",
        store.published ? "border-rose-500/20 bg-rose-500/5" : "border-emerald-500/20 bg-emerald-500/5"
      )}>
        <CardHeader>
          <div className={cn("flex items-center gap-2", store.published ? "text-rose-500" : "text-emerald-500")}>
            <AlertTriangle className="w-5 h-5" />
            <CardTitle>{store.published ? "Danger Zone" : "Store Status"}</CardTitle>
          </div>
          <CardDescription>
            {store.published 
              ? "Irreversible actions for your store." 
              : "Your store is currently private."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{store.published ? "Unpublish Store" : "Publish Store"}</p>
              <p className="text-xs text-muted-foreground">
                {store.published 
                  ? "Your store will no longer be accessible to customers." 
                  : "Make your store live to the world."}
              </p>
            </div>
            <Button 
              variant="outline" 
              className={cn(
                store.published 
                  ? "border-rose-500/20 hover:bg-rose-500/10 hover:text-rose-500" 
                  : "border-emerald-500/20 hover:bg-emerald-500/10 hover:text-emerald-500"
              )}
              onClick={handleTogglePublish}
            >
              {store.published ? "Unpublish" : "Publish Now"}
            </Button>
          </div>
          {store.published && (
            <>
              <Separator className="bg-rose-500/10" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-rose-500">Delete Store</p>
                  <p className="text-xs text-muted-foreground">Permanently delete your store and all its data.</p>
                </div>
                <Button variant="destructive" onClick={() => toast.error("Please contact support to delete your store.")}>Delete Store</Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
