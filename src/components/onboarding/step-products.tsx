import { useState } from 'react'
import { useOnboardingStore } from '@/stores/onboarding-store'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { Send, Plus, CheckCircle2, Loader2, Image as ImageIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function StepProducts() {
  const { productImport, setProductImport } = useOnboardingStore()
  const [method, setMethod] = useState<'telegram' | 'manual' | null>(productImport?.method || null)
  const [telegramLink, setTelegramLink] = useState(productImport?.telegramLink || '')
  const [isImporting, setIsImporting] = useState(false)
  const [importDone, setImportDone] = useState(false)

  const handleImport = () => {
    if (!telegramLink) return
    setIsImporting(true)
    // Mock import process
    setTimeout(() => {
      setIsImporting(false)
      setImportDone(true)
      setProductImport({ method: 'telegram', telegramLink })
    }, 1500)
  }

  const selectManual = () => {
    setMethod('manual')
    setProductImport({ method: 'manual' })
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          className={cn(
            "p-8 flex flex-col items-center gap-4 cursor-pointer transition-all duration-200 border-2",
            method === 'telegram' 
              ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(var(--primary),0.3)]" 
              : "border-white/5 bg-white/5 hover:bg-white/10"
          )}
          onClick={() => setMethod('telegram')}
        >
          <div className={cn(
            "p-4 rounded-2xl",
            method === 'telegram' ? "bg-primary text-primary-foreground" : "bg-[#24A1DE] text-white"
          )}>
            <Send size={32} />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold">Import from Telegram</h3>
            <p className="text-sm text-white/60">Auto-sync products from your channel</p>
          </div>
        </Card>

        <Card
          className={cn(
            "p-8 flex flex-col items-center gap-4 cursor-pointer transition-all duration-200 border-2",
            method === 'manual' 
              ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(var(--primary),0.3)]" 
              : "border-white/5 bg-white/5 hover:bg-white/10"
          )}
          onClick={selectManual}
        >
          <div className={cn(
            "p-4 rounded-2xl",
            method === 'manual' ? "bg-primary text-primary-foreground" : "bg-white/10 text-white/70"
          )}>
            <Plus size={32} />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold">Add Manually</h3>
            <p className="text-sm text-white/60">Start with an empty catalog</p>
          </div>
        </Card>
      </div>

      <AnimatePresence mode="wait">
        {method === 'telegram' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">Telegram Channel Link</label>
              <div className="flex gap-2">
                <Input 
                  placeholder="@username or t.me/username" 
                  value={telegramLink}
                  onChange={(e) => setTelegramLink(e.target.value)}
                  className="bg-white/5 border-white/10"
                />
                <Button 
                  onClick={handleImport} 
                  disabled={!telegramLink || isImporting}
                  className="min-w-[140px]"
                >
                  {isImporting ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Importing</>
                  ) : 'Import Products'}
                </Button>
              </div>
            </div>

            {importDone && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-500/20 rounded-xl"
              >
                <div className="p-2 bg-green-500 rounded-full text-white">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-green-400">Found 12 products</p>
                  <p className="text-xs text-white/60">Ready to sync to your store</p>
                </div>
                <div className="flex -space-x-2 ml-auto">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
                      <ImageIcon size={14} className="text-white/40" />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
