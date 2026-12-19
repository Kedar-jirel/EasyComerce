'use client'

import { Search, Bell } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AdminHeader() {
  const { user, logout} = useAuth()
  const router = useRouter()


  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="bg-white border-b border-slate-200 py-4 px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-navy">Welcome back, {user?.username || 'Admin'}</h1>
          <p className="text-sm text-brand-slate">Here are today's stats from your LogyCommerce store.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Bell className="h-5 w-5 text-brand-slate" />
            <span className="absolute -top-1.5 -right-1.5 bg-brand-vermilion text-white text-[10px] font-semibold w-4 h-4 flex items-center justify-center rounded-full tabular-nums">
              4
            </span>
          </div>

          <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0">
        <Avatar className="h-9 w-9 border border-slate-200">
          <AvatarImage src="/placeholder-user.jpg" alt={user?.username || "Admin"} />
          <AvatarFallback className="bg-brand-navy text-white text-sm font-semibold">{user?.username?.charAt(0)?.toUpperCase() || "A"}</AvatarFallback>
        </Avatar>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-56 bg-white shadow-md rounded-[6px]" align="end" forceMount>
      <div className="flex items-center justify-start gap-2 p-2">
        <div className="flex flex-col space-y-1 leading-none">
          {user?.username && <p className="font-medium">{user.username}</p>}
          {user?.email && (
            <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
          )}
        </div>
      </div>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
      <Link href="/profile">Profile</Link>
      </DropdownMenuItem>
      <DropdownMenuItem>Settings
      </DropdownMenuItem>
      <DropdownMenuItem
        className="cursor-pointer"
        onSelect={handleLogout}>
        Log Out
      </DropdownMenuItem>
    </DropdownMenuContent>
    </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

