import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, MapPin, Phone, MessageCircle, Send, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Doc } from '@convex/dataModel'
import { BusinessHours } from '@/hooks/use-store-config'

interface StoreAboutProps {
  store: Doc<"stores">
}

export function StoreAbout({ store }: StoreAboutProps) {
  const businessHours: BusinessHours[] = store.businessHours 
    ? JSON.parse(store.businessHours) 
    : []

  return (
    <section className="container px-4 py-16">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="mb-4 text-3xl font-bold">About Us</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {store.description}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {store.phone && (
              <div className="flex gap-4">
                <div 
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: store.primaryColor }}
                >
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-muted-foreground">{store.phone}</div>
                </div>
              </div>
            )}
            {store.address && (
              <div className="flex gap-4">
                <div 
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: store.primaryColor }}
                >
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">Address</div>
                  <div className="text-muted-foreground">{store.address}</div>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            {store.whatsapp && (
              <a href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noreferrer">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                  <MessageCircle className="h-6 w-6" />
                </Button>
              </a>
            )}
            {store.telegram && (
              <a href={`https://t.me/${store.telegram}`} target="_blank" rel="noreferrer">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                  <Send className="h-6 w-6" />
                </Button>
              </a>
            )}
            {store.instagram && (
              <a href={`https://instagram.com/${store.instagram}`} target="_blank" rel="noreferrer">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                  <Instagram className="h-6 w-6" />
                </Button>
              </a>
            )}
          </div>
        </div>

        <div className="space-y-8">
          {businessHours.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {businessHours.map((hour) => (
                    <div key={hour.day} className="flex justify-between border-b py-2 last:border-0">
                      <span className="font-medium">{hour.day}</span>
                      <span className={hour.closed ? "text-destructive" : ""}>
                        {hour.closed ? 'Closed' : `${hour.open} - ${hour.close}`}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="aspect-video overflow-hidden rounded-xl border bg-muted">
             <div className="flex h-full w-full items-center justify-center text-muted-foreground">
               Map Placeholder
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
