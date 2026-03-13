import { StatsCard } from '@/components/dashboard/stats-card'
import { 
  Users, 
  Package, 
  ShoppingBag, 
  Eye, 
  Plus, 
  Upload, 
  Palette, 
  Share2 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Link, Navigate } from 'react-router'
import { cn } from '@/lib/utils'
import { useQuery } from "convex/react"
import { api } from "@convex/api"
import { Spinner } from '@/components/ui/spinner'

export default function OverviewPage() {
  const store = useQuery(api.stores.getMyStore)
  const products = useQuery(api.products.listMyProducts)
  const orders = useQuery(api.orders.listMyOrders)
  
  if (store === undefined || products === undefined || orders === undefined) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <Spinner className="w-8 h-8 text-primary" />
      </div>
    )
  }
  
  if (store === null) {
    return <Navigate to="/onboarding" />
  }

  const recentOrders = orders.slice(0, 5)

  const stats = [
    { title: 'Visitors Today', value: '127', trend: { value: 12, isPositive: true }, description: 'from yesterday', icon: <Users className="w-4 h-4" /> },
    { title: 'Total Products', value: String(products.length), description: 'Active in store', icon: <Package className="w-4 h-4" /> },
    { title: 'New Orders', value: String(orders.filter(o => o.status === "new").length), trend: { value: 2, isPositive: true }, description: 'since morning', icon: <ShoppingBag className="w-4 h-4" /> },
    { title: 'Page Views (30d)', value: '3,240', trend: { value: 5, isPositive: true }, description: 'vs last month', icon: <Eye className="w-4 h-4" /> },
  ]

  const quickActions = [
    { label: 'Add New Product', icon: Plus, color: 'bg-blue-500/10 text-blue-500', href: '/dashboard/products' },
    { label: 'Import from Telegram', icon: Upload, color: 'bg-indigo-500/10 text-indigo-500', href: '/dashboard/import' },
    { label: 'Customize Store', icon: Palette, color: 'bg-purple-500/10 text-purple-500', href: '/dashboard/customize' },
    { label: 'Share Store Link', icon: Share2, color: 'bg-emerald-500/10 text-emerald-500', href: '#' },
  ]

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {quickActions.map((action, i) => (
              <Button 
                key={i} 
                variant="outline" 
                className="h-24 flex flex-col items-center justify-center gap-2 border-border/50 hover:bg-muted/50 transition-all group"
                asChild
              >
                <Link to={action.href}>
                  <div className={`p-2 rounded-lg ${action.color} group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium">{action.label}</span>
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { text: 'New order from Ahmed for iPhone 15', time: '2 mins ago' },
                { text: "Product 'Samsung S24' was viewed 23 times", time: '45 mins ago' },
                { text: 'New customer signed up via Telegram', time: '2 hours ago' },
                { text: 'Stock alert: Sony WH-1000XM5 is out of stock', time: '5 hours ago' },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                  <div className="flex-1">
                    <p className="text-foreground">{activity.text}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Recent Orders</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/dashboard/orders">View All Orders</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead>Customer</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order._id} className="border-border/50 hover:bg-muted/30">
                  <TableCell className="font-medium">{order.customerName || "Anonymous"}</TableCell>
                  <TableCell>{order.productId ? "Product Order" : "General Inquiry"}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {new Date(order._creationTime).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "font-normal capitalize",
                        order.status === 'new' && "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
                        order.status === 'seen' && "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20",
                        order.status === 'completed' && "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20",
                        order.status === 'cancelled' && "bg-rose-500/10 text-rose-500 hover:bg-rose-500/20",
                      )}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">-</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
