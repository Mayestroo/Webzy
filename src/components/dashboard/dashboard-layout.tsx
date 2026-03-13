import { Outlet, useNavigate } from 'react-router'
import { SidebarNav } from './sidebar-nav'
import { 
  Sidebar, 
  SidebarProvider, 
  SidebarTrigger,
  SidebarHeader,
  SidebarFooter,
  SidebarInset
} from '@/components/ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { LogOut, User, Store } from 'lucide-react'
import { useAuthActions } from "@convex-dev/auth/react"
import { useQuery } from "convex/react"
import { api } from "@convex/api"

export function DashboardLayout() {
  const { signOut } = useAuthActions()
  const navigate = useNavigate()
  const profile = useQuery(api.profiles.getMyProfile)
  const store = useQuery(api.stores.getMyStore)

  const handleLogout = async () => {
    await signOut()
    navigate("/")
  }

  const userName = profile?.name ?? "User"
  const storeName = store?.name ?? "My Store"

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#0A0A0F] text-foreground">
        <Sidebar className="border-r border-border/50 bg-[#0D0D12]">
          <SidebarHeader className="p-4 border-b border-border/50">
            <div className="flex items-center gap-2 px-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Store className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl tracking-tight">WEBZY</span>
            </div>
          </SidebarHeader>
          
          <SidebarNav />

          <SidebarFooter className="p-4 border-t border-border/50">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-muted transition-colors text-left">
                  <Avatar className="w-8 h-8 border border-border/50">
                    <AvatarImage src={`https://avatar.vercel.sh/${userName}.png`} />
                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-medium truncate">{userName}</p>
                    <p className="text-xs text-muted-foreground truncate">{storeName}</p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col flex-1 overflow-hidden bg-transparent">
          <header className="h-16 border-b border-border/50 flex items-center justify-between px-6 bg-[#0A0A0F]/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-4 w-px bg-border/50" />
              <h1 className="font-semibold text-lg">Dashboard</h1>
            </div>
          </header>
          
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-8">
              <Outlet />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
