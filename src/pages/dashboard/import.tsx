import { useState } from "react"
import { useAction } from "convex/react"
import { useNavigate } from "react-router"
import { api } from "@convex/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import { MessageCircle, Download, Package, Loader2, Check, AlertCircle } from "lucide-react"

interface ParsedProduct {
  name: string
  description: string
  price: number
  currency: string
  imageUrl: string | null
  selected: boolean
}

export default function ImportPage() {
  const navigate = useNavigate()
  const [channelInput, setChannelInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [products, setProducts] = useState<ParsedProduct[]>([])
  const [step, setStep] = useState<"input" | "preview" | "success">("input")
  const [importedCount, setImportedCount] = useState(0)
  
  const importFromChannel = useAction(api.telegram.importFromChannel)
  const importAndSave = useAction(api.telegram.importAndSaveProducts)
  
  const handleFetch = async () => {
    if (!channelInput.trim()) {
      toast.error("Please enter a channel username")
      return
    }
    
    setIsLoading(true)
    try {
      const result = await importFromChannel({ channelUsername: channelInput })
      
      if (!result.success) {
        toast.error(result.error || "Failed to fetch products")
        return
      }
      
      if (result.products.length === 0) {
        toast.error("No products found in this channel")
        return
      }
      
      setProducts(result.products.map(p => ({ ...p, selected: true })))
      setStep("preview")
      toast.success(`Found ${result.products.length} products!`)
    } catch (error) {
      toast.error("Failed to connect to Telegram")
    } finally {
      setIsLoading(false)
    }
  }
  
  const handleImport = async () => {
    const selectedProducts = products.filter(p => p.selected)
    if (selectedProducts.length === 0) {
      toast.error("Please select at least one product")
      return
    }
    
    setIsLoading(true)
    try {
      const result = await importAndSave({ channelUsername: channelInput })
      
      if (!result.success) {
        toast.error(result.error || "Failed to import products")
        return
      }
      
      setImportedCount(result.count)
      setStep("success")
      toast.success(`Imported ${result.count} products!`)
    } catch (error) {
      toast.error("Failed to import products")
    } finally {
      setIsLoading(false)
    }
  }
  
  const toggleProduct = (index: number) => {
    setProducts(prev => prev.map((p, i) => 
      i === index ? { ...p, selected: !p.selected } : p
    ))
  }
  
  const toggleAll = () => {
    const allSelected = products.every(p => p.selected)
    setProducts(prev => prev.map(p => ({ ...p, selected: !allSelected })))
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Import from Telegram</h1>
        <p className="text-gray-400">
          Import products directly from your Telegram channel. We'll parse product names, prices, and descriptions automatically.
        </p>
      </div>
      
      {step === "input" && (
        <Card className="bg-[#12121A] border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#5C6EFF]" />
              Enter Channel Username
            </CardTitle>
            <CardDescription>
              Paste your Telegram channel link or username (e.g., @mychannel or t.me/mychannel)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <Input
                placeholder="@yourchannel or t.me/yourchannel"
                value={channelInput}
                onChange={(e) => setChannelInput(e.target.value)}
                className="bg-[#0A0A0F] border-white/10"
              />
              <Button 
                onClick={handleFetch}
                disabled={isLoading}
                className="bg-[#5C6EFF] hover:bg-[#4B5EEE] min-w-[140px]"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Fetch Products
                  </>
                )}
              </Button>
            </div>
            
            <div className="p-4 bg-[#0A0A0F] rounded-lg border border-white/5">
              <h4 className="font-medium text-white mb-2">How it works:</h4>
              <ol className="text-sm text-gray-400 space-y-1 list-decimal list-inside">
                <li>Enter your Telegram channel username</li>
                <li>We'll scan recent posts for product information</li>
                <li>Review and select which products to import</li>
                <li>Products are added to your store catalog</li>
              </ol>
            </div>
            
            <div className="flex items-start gap-2 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-200">
                For best results, make sure your channel posts include product names and prices. 
                Posts with photos work best!
              </p>
            </div>
          </CardContent>
        </Card>
      )}
      
      {step === "preview" && (
        <div className="space-y-4">
          <Card className="bg-[#12121A] border-white/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#5C6EFF]" />
                  Found {products.length} Products
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={toggleAll}>
                  {products.every(p => p.selected) ? "Deselect All" : "Select All"}
                </Button>
              </div>
              <CardDescription>
                Review the products below and uncheck any you don't want to import
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {products.map((product, index) => (
                  <div 
                    key={index}
                    className={`flex items-start gap-3 p-3 rounded-lg border transition-colors ${
                      product.selected 
                        ? "bg-[#5C6EFF]/10 border-[#5C6EFF]/30" 
                        : "bg-[#0A0A0F] border-white/5"
                    }`}
                  >
                    <Checkbox
                      checked={product.selected}
                      onCheckedChange={() => toggleProduct(index)}
                      className="mt-1"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-white truncate">{product.name}</h4>
                      <p className="text-sm text-gray-400 line-clamp-2">{product.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                          {product.currency} {product.price.toLocaleString()}
                        </Badge>
                      </div>
                    </div>
                    {product.imageUrl && (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => setStep("input")}
              className="border-white/10"
            >
              Back
            </Button>
            <Button 
              onClick={handleImport}
              disabled={isLoading || products.filter(p => p.selected).length === 0}
              className="bg-[#5C6EFF] hover:bg-[#4B5EEE] flex-1"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Import {products.filter(p => p.selected).length} Products
                </>
              )}
            </Button>
          </div>
        </div>
      )}
      
      {step === "success" && (
        <Card className="bg-[#12121A] border-white/10">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Import Complete!</h2>
              <p className="text-gray-400 mb-6">
                Successfully imported {importedCount} products to your store.
              </p>
              <div className="flex gap-3 justify-center">
                <Button 
                  variant="outline"
                  onClick={() => {
                    setStep("input")
                    setProducts([])
                    setChannelInput("")
                  }}
                  className="border-white/10"
                >
                  Import More
                </Button>
                <Button 
                  className="bg-[#5C6EFF] hover:bg-[#4B5EEE]"
                  onClick={() => navigate("/dashboard/products")}
                >
                  View Products
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
