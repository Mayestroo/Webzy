import { useState, useEffect } from "react"
import { useQuery, useMutation } from "convex/react"
import { api } from "@convex/api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { 
  Globe, 
  Check, 
  X, 
  Loader2, 
  Copy, 
  ExternalLink,
  AlertCircle,
  Clock
} from "lucide-react"
import { Id } from "@convex/dataModel"

interface DomainSettingsProps {
  storeId: Id<"stores">
  currentSlug: string
  currentDomain?: string | null
}

export function DomainSettings({ storeId, currentSlug, currentDomain }: DomainSettingsProps) {
  const [domainInput, setDomainInput] = useState(currentDomain || "")
  const [isChecking, setIsChecking] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  
  const checkDomainAvailable = useQuery(
    api.stores.checkDomainAvailable,
    domainInput.trim() ? { domain: domainInput.trim() } : "skip"
  )
  
  const setCustomDomain = useMutation(api.stores.setCustomDomain)
  
  // Update availability when query result changes
  useEffect(() => {
    if (checkDomainAvailable !== undefined) {
      setIsAvailable(checkDomainAvailable)
      setIsChecking(false)
    }
  }, [checkDomainAvailable])
  
  const handleDomainChange = (value: string) => {
    setDomainInput(value.toLowerCase().trim())
    setIsAvailable(null)
    if (value.trim()) {
      setIsChecking(true)
    }
  }
  
  const handleSave = async () => {
    if (!domainInput.trim()) {
      // Remove custom domain
      setIsSaving(true)
      try {
        await setCustomDomain({ storeId, customDomain: null })
        toast.success("Custom domain removed")
      } catch (error) {
        toast.error("Failed to remove domain")
      } finally {
        setIsSaving(false)
      }
      return
    }
    
    if (!isAvailable) {
      toast.error("Please enter a valid, available domain")
      return
    }
    
    setIsSaving(true)
    try {
      await setCustomDomain({ storeId, customDomain: domainInput.trim() })
      toast.success("Custom domain saved!")
    } catch (error: any) {
      toast.error(error.message || "Failed to save domain")
    } finally {
      setIsSaving(false)
    }
  }
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard!")
  }
  
  const subdomainUrl = `https://${currentSlug}.webzy.io`
  const customDomainUrl = currentDomain ? `https://${currentDomain}` : null

  return (
    <div className="space-y-6">
      {/* Current URLs */}
      <Card className="bg-[#12121A] border-white/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Globe className="w-5 h-5 text-[#5C6EFF]" />
            Your Store URLs
          </CardTitle>
          <CardDescription>
            Share these links with your customers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Free subdomain */}
          <div className="flex items-center justify-between p-3 bg-[#0A0A0F] rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                Free
              </Badge>
              <span className="text-white font-mono text-sm">{subdomainUrl}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(subdomainUrl)}
                className="text-gray-400 hover:text-white"
              >
                <Copy className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => window.open(subdomainUrl, "_blank")}
                className="text-gray-400 hover:text-white"
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* Custom domain if set */}
          {customDomainUrl && (
            <div className="flex items-center justify-between p-3 bg-[#5C6EFF]/10 rounded-lg border border-[#5C6EFF]/30">
              <div className="flex items-center gap-3">
                <Badge className="bg-[#5C6EFF] text-white">
                  Custom
                </Badge>
                <span className="text-white font-mono text-sm">{customDomainUrl}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(customDomainUrl)}
                  className="text-gray-400 hover:text-white"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => window.open(customDomainUrl, "_blank")}
                  className="text-gray-400 hover:text-white"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Custom Domain Setup */}
      <Card className="bg-[#12121A] border-white/10">
        <CardHeader>
          <CardTitle className="text-lg">Connect Custom Domain</CardTitle>
          <CardDescription>
            Use your own domain name for your store (e.g., shop.yourbusiness.com)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Custom Domain</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  placeholder="shop.yourdomain.com"
                  value={domainInput}
                  onChange={(e) => handleDomainChange(e.target.value)}
                  className="bg-[#0A0A0F] border-white/10 pr-10"
                />
                {isChecking && (
                  <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 animate-spin" />
                )}
                {!isChecking && isAvailable === true && domainInput && (
                  <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" />
                )}
                {!isChecking && isAvailable === false && domainInput && (
                  <X className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                )}
              </div>
              <Button
                onClick={handleSave}
                disabled={isSaving || !!(domainInput && !isAvailable)}
                className="bg-[#5C6EFF] hover:bg-[#4B5EEE]"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : currentDomain ? (
                  "Update"
                ) : (
                  "Connect"
                )}
              </Button>
            </div>
            {!isChecking && isAvailable === false && domainInput && (
              <p className="text-sm text-red-400">
                This domain is already connected to another store
              </p>
            )}
          </div>
          
          {/* DNS Instructions */}
          <div className="p-4 bg-[#0A0A0F] rounded-lg border border-white/5 space-y-3">
            <h4 className="font-medium text-white flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              DNS Configuration Required
            </h4>
            <p className="text-sm text-gray-400">
              To connect your custom domain, add these DNS records at your domain registrar:
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-[#12121A] rounded border border-white/5">
                <div className="space-y-1">
                  <span className="text-xs text-gray-500">Type</span>
                  <p className="text-sm text-white font-mono">CNAME</p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-gray-500">Name</span>
                  <p className="text-sm text-white font-mono">shop (or @)</p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-gray-500">Value</span>
                  <p className="text-sm text-white font-mono">cname.webzy.io</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard("cname.webzy.io")}
                  className="text-gray-400 hover:text-white"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-start gap-2 pt-2">
              <Clock className="w-4 h-4 text-gray-500 mt-0.5" />
              <p className="text-xs text-gray-500">
                DNS changes can take up to 48 hours to propagate. Your domain will work once the records are verified.
              </p>
            </div>
          </div>
          
          {/* Remove domain button */}
          {currentDomain && (
            <Button
              variant="ghost"
              onClick={() => {
                setDomainInput("")
                handleSave()
              }}
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              Remove Custom Domain
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
