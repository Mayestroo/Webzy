import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Check, CreditCard, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function BillingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for starting out',
      features: ['Up to 10 products', 'Basic analytics', 'WhatsApp integration', 'Webzy subdomain'],
      current: false,
    },
    {
      name: 'Business',
      price: '$19',
      description: 'Everything you need to grow',
      features: ['Unlimited products', 'Advanced analytics', 'WhatsApp & Telegram', 'Custom domain', 'Priority support'],
      current: true,
      popular: true,
    },
    {
      name: 'Pro',
      price: '$49',
      description: 'For established businesses',
      features: ['All Business features', 'Multiple stores', 'Team members', 'API access', 'Dedicated manager'],
      current: false,
    }
  ]

  const invoices = [
    { id: 'INV-001', date: 'Mar 01, 2024', amount: '$19.00', status: 'Paid' },
    { id: 'INV-002', date: 'Feb 01, 2024', amount: '$19.00', status: 'Paid' },
    { id: 'INV-003', date: 'Jan 01, 2024', amount: '$19.00', status: 'Paid' },
  ]

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold">Billing & Plans</h1>
        <p className="text-muted-foreground">Manage your subscription and billing information.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card 
            key={plan.name} 
            className={cn(
              "relative bg-card/50 backdrop-blur-sm border-border/50 flex flex-col",
              plan.popular && "border-primary/50 shadow-lg shadow-primary/5"
            )}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground uppercase text-[10px] tracking-widest font-bold px-3">
                  Most Popular
                </Badge>
              </div>
            )}
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {plan.name}
                {plan.current && <Badge variant="secondary" className="font-normal text-xs">Current Plan</Badge>}
              </CardTitle>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <CardDescription className="mt-2">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-6 border-t border-border/50">
              <Button 
                className="w-full" 
                variant={plan.current ? "outline" : "default"}
                disabled={plan.current}
              >
                {plan.current ? 'Manage Subscription' : 'Upgrade Now'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              <CardTitle>Payment Method</CardTitle>
            </div>
            <CardDescription>How you pay for your subscription.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-8 bg-black/20 rounded flex items-center justify-center border border-border/50">
                  <span className="text-[10px] font-bold">VISA</span>
                </div>
                <div>
                  <p className="text-sm font-medium">Visa ending in 4242</p>
                  <p className="text-xs text-muted-foreground">Expires 12/26</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">Edit</Button>
            </div>
          </CardContent>
          <CardFooter className="border-t border-border/50 pt-6">
            <Button variant="outline" size="sm" className="gap-2">
              <ShieldCheck className="w-4 h-4" /> Secure Payments by Stripe
            </Button>
          </CardFooter>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
            <CardDescription>Your recent invoices and receipts.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/50">
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id} className="border-border/50 hover:bg-muted/30">
                    <TableCell className="text-sm">{invoice.date}</TableCell>
                    <TableCell className="text-sm font-medium">{invoice.amount}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 font-normal">
                        {invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Download</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
