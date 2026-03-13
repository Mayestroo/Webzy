import { NavLink } from 'react-router'
import { 
  LayoutDashboard, 
  Package, 
  Download,
  Inbox, 
  Palette, 
  BarChart3, 
  Settings, 
  CreditCard,
  ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Package, label: 'Products', href: '/dashboard/products' },
  { icon: Download, label: 'Import', href: '/dashboard/import' },
  { icon: Inbox, label: 'Orders', href: '/dashboard/orders' },
  { icon: Palette, label: 'Customize', href: '/dashboard/customize' },
  { icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
  { icon: CreditCard, label: 'Billing', href: '/dashboard/billing' },
]

export function SidebarNav() {
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild>
                  <NavLink
                    to={item.href}
                    end={item.href === '/dashboard'}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                        isActive 
                          ? "bg-primary text-primary-foreground" 
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )
                    }
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      
      <div className="mt-auto p-4 border-t border-border/50">
        <a 
          href="#" 
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>View My Store</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </SidebarContent>
  )
}
