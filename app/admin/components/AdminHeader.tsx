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
    <header className="bg-white py-4 px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Welcome back, {user?.username}</h1>
          <p className="text-gray-500">Here are today's stats from your online store!</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
          </div>
          <div className="relative">
            <Bell className="h-6 w-6 text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              4
            </span>
          </div>

          <DropdownMenu>
    <DropdownMenuTrigger asChild className="bg-white rounded-[6px]">
      <Button variant="ghost" className="relative h-8 w-8 rounded-full">
        <Avatar className="h-8 w-8">
          <AvatarImage src={"https://github.com/shadcn.png"} alt={user?.username || ""} />
          <AvatarFallback>{user?.username?.charAt(0) || "U"}</AvatarFallback>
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

