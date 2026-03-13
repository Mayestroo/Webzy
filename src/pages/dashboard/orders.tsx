import { useState } from 'react'
import { 
  MessageCircle, 
  Send, 
  MoreHorizontal, 
  Eye, 
  CheckCircle2, 
  XCircle,
  Package
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { useQuery, useMutation } from "convex/react"
import { api } from "@convex/api"
import { Spinner } from '@/components/ui/spinner'
import { toast } from 'sonner'
import { Doc } from '@convex/dataModel'

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<Doc<"orders"> | null>(null)
  const [filterStatus, setFilterStatus] = useState<'all' | 'new' | 'seen' | 'completed' | 'cancelled'>('all')

  const orders = useQuery(api.orders.listMyOrders)
  const updateStatus = useMutation(api.orders.updateStatus)

  if (orders === undefined) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <Spinner className="w-8 h-8 text-primary" />
      </div>
    )
  }

  const filteredOrders = orders.filter(order => 
    filterStatus === 'all' || order.status === filterStatus
  )

  const handleStatusChange = async (orderId: any, status: string) => {
    try {
      await updateStatus({ orderId, status: status as any })
      toast.success(`Order marked as ${status}`)
      if (selectedOrder?._id === orderId) {
        setSelectedOrder(prev => prev ? { ...prev, status: status as any } : null)
      }
    } catch (error) {
      toast.error("Failed to update status")
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Orders</h1>
          <p className="text-muted-foreground">Manage incoming orders from WhatsApp and Telegram.</p>
        </div>
        <div className="flex gap-2">
          {['all', 'new', 'seen', 'completed'].map((status) => (
            <Button
              key={status}
              variant={filterStatus === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus(status as any)}
              className="h-9 border-border/50 capitalize"
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border/50">
              <TableHead className="w-[100px]">Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow 
                key={order._id} 
                className="border-border/50 hover:bg-muted/30 cursor-pointer group"
                onClick={() => setSelectedOrder(order)}
              >
                <TableCell className="font-mono text-[10px] uppercase">{order._id.slice(0, 8)}...</TableCell>
                <TableCell className="font-medium">{order.customerName || "Anonymous"}</TableCell>
                <TableCell>{order.productId ? "Product Order" : "General Inquiry"}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {order.channel === 'whatsapp' ? (
                      <MessageCircle className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Send className="w-4 h-4 text-blue-500" />
                    )}
                    <span className="text-xs capitalize">{order.channel}</span>
                  </div>
                </TableCell>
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
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2" onClick={() => setSelectedOrder(order)}>
                        <Eye className="w-4 h-4" /> View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="gap-2"
                        onClick={() => handleStatusChange(order._id, 'completed')}
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Mark Completed
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="gap-2 text-rose-500"
                        onClick={() => handleStatusChange(order._id, 'cancelled')}
                      >
                        <XCircle className="w-4 h-4" /> Cancel Order
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-[500px] bg-[#0D0D12] border-border/50">
          {selectedOrder && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-wider">
                    {selectedOrder._id}
                  </Badge>
                  <Badge 
                    variant="secondary" 
                    className={cn(
                      "font-normal capitalize",
                      selectedOrder.status === 'new' && "bg-blue-500/10 text-blue-500",
                      selectedOrder.status === 'seen' && "bg-amber-500/10 text-amber-500",
                      selectedOrder.status === 'completed' && "bg-emerald-500/10 text-emerald-500",
                      selectedOrder.status === 'cancelled' && "bg-rose-500/10 text-rose-500",
                    )}
                  >
                    {selectedOrder.status}
                  </Badge>
                </div>
                <DialogTitle className="text-2xl">{selectedOrder.customerName || "Anonymous"}</DialogTitle>
                <DialogDescription>
                  Order placed via {selectedOrder.channel} on {new Date(selectedOrder._creationTime).toLocaleString()}
                </DialogDescription>
              </DialogHeader>

              <div className="py-6 space-y-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Order Items</h4>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                        <Package className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{selectedOrder.productId ? "Product Order" : "General Inquiry"}</p>
                        <p className="text-xs text-muted-foreground">Qty: 1</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Customer Phone</p>
                    <p className="text-sm font-medium">{selectedOrder.customerPhone || "Not provided"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Channel</p>
                    <p className="text-sm font-medium capitalize">{selectedOrder.channel}</p>
                  </div>
                </div>

                {selectedOrder.message && (
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Customer Message</p>
                    <p className="text-sm bg-muted/30 p-3 rounded-lg border border-border/50 italic">
                      "{selectedOrder.message}"
                    </p>
                  </div>
                )}
              </div>

              <DialogFooter className="gap-2 sm:justify-between">
                <div className="flex gap-2">
                  <Button variant="outline" className="border-border/50" onClick={() => toast.info("Contacting customer not implemented")}>
                    Contact Customer
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                    Close
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button>Update Status</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => handleStatusChange(selectedOrder._id, 'seen')}>Mark Seen</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusChange(selectedOrder._id, 'completed')}>Mark Completed</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusChange(selectedOrder._id, 'cancelled')}>Mark Cancelled</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
