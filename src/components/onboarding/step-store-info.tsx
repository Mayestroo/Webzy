import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useOnboardingStore } from '@/stores/onboarding-store'
import { 
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage 
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useEffect } from 'react'

const storeInfoSchema = z.object({
  name: z.string().min(2, 'Store name must be at least 2 characters'),
  tagline: z.string().optional(),
  city: z.string().min(2, 'City/Location is required'),
  address: z.string().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().min(6, 'WhatsApp number is required'),
  telegram: z.string().optional(),
  instagram: z.string().optional(),
})

type StoreInfoValues = z.infer<typeof storeInfoSchema>

export function StepStoreInfo() {
  const { storeInfo, setStoreInfo } = useOnboardingStore()
  
  const form = useForm<StoreInfoValues>({
    resolver: zodResolver(storeInfoSchema),
    defaultValues: storeInfo || {
      name: '',
      tagline: '',
      city: '',
      address: '',
      phone: '',
      whatsapp: '',
      telegram: '',
      instagram: '',
    },
  })

  // Update store data as the user types
  useEffect(() => {
    const subscription = form.watch((value) => {
      if (value.name && value.city && value.whatsapp) {
        setStoreInfo(value as StoreInfoValues)
      }
    })
    return () => subscription.unsubscribe()
  }, [form, setStoreInfo])

  return (
    <Form {...form}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-1">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Store Name *</FormLabel>
              <FormControl>
                <Input placeholder="My Awesome Store" {...field} className="bg-white/5 border-white/10" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tagline"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tagline</FormLabel>
              <FormControl>
                <Input placeholder="Quality products, best prices" {...field} className="bg-white/5 border-white/10" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City/Location *</FormLabel>
              <FormControl>
                <Input placeholder="New York" {...field} className="bg-white/5 border-white/10" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Address</FormLabel>
              <FormControl>
                <Input placeholder="123 Main St, Apt 4" {...field} className="bg-white/5 border-white/10" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="+1 234 567 890" {...field} className="bg-white/5 border-white/10" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="whatsapp"
          render={({ field }) => (
            <FormItem>
              <FormLabel>WhatsApp Number * (For orders)</FormLabel>
              <FormControl>
                <Input placeholder="+1 234 567 890" {...field} className="bg-white/5 border-white/10" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="telegram"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Telegram Username</FormLabel>
              <FormControl>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">@</span>
                  <Input placeholder="username" {...field} className="bg-white/5 border-white/10 pl-8" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="instagram"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Instagram Handle</FormLabel>
              <FormControl>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50">@</span>
                  <Input placeholder="username" {...field} className="bg-white/5 border-white/10 pl-8" />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </Form>
  )
}
