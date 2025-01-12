'use client'

import { Search, ShoppingCart} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '../context/AuthContext'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store/store'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { setSearchQuery } from '../store/searchSlice'
import { fetchCart } from '../store/cartSlice'
import { NotificationsDropdown } from './NotificationsDropdown'

export default function Header() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const cart = useSelector((state: RootState) => state.cart)
  const { user, logout, isLoggedIn } = useAuth()
  const [showSearch, setShowSearch] = useState(true)
  const pathname = usePathname()

  let cartItemCount = 0;
  if (Array.isArray(cart.cart?.items) && cart.cart?.items.length > 0) {
    cartItemCount = cart.cart?.items.reduce((total, item) => {
      if (typeof item.quantity === 'number') {
        return total + item.quantity;
      }
      return total;
    }, 0);
  }

  useEffect(() => {
    setShowSearch(pathname === '/')
  }, [pathname])

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchCart())
    }
  }, [isLoggedIn, dispatch])

  const handleIconClick = () => {
    setShowSearch(false)
  }

  const handleLogout = () => {
    logout()
    handleIconClick()
    router.push('/')
  }

  return (
    <header className="bg-blue-600 text-white p-4">
      <div className={`container mx-auto flex items-center ${!showSearch ? 'justify-between' : ''}`}>
        <div className="flex items-center flex-grow">
          <Link href="/" className="flex items-center gap-2 mr-4">
            <Image
              src="/logo.png?height=32&width=32&text=Logo"
              alt="Brickshare logo"
              width={32}
              height={32}
            />
            <span className="text-sm font-semibold font-dancing">EazyCommerce</span>
          </Link>
          {showSearch && (
            <div className="flex-grow relative mx-4">
              <Input
                type="text"
                placeholder="Search..."
                className="w-full py-2 px-4 pr-10 mx-100 text-gray-800 bg-white border-1 rounded-[6px]"
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
            </div>
          )}
        </div>
        <div className={`flex items-center space-x-4 ${showSearch ? 'ml-auto' : ''}`}>
          <Link 
            href={isLoggedIn ? "/cart" : "/login?redirect=/cart"} 
            className="hover:text-blue-200 relative px-4" 
            onClick={handleIconClick}
          >
            <ShoppingCart size={24} />
            {isLoggedIn && cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cartItemCount}
              </span>
            )}
          </Link>
          {isLoggedIn && <NotificationsDropdown />}
          {isLoggedIn ? (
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
      <DropdownMenuItem asChild>
        <Link href="/dashboard">Dashboard</Link>
      </DropdownMenuItem>
      <DropdownMenuItem asChild>
        <Link href="/profile">Edit Profile</Link>
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        className="cursor-pointer"
        onSelect={handleLogout}
      >
        Log Out
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)  :(
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" 
                     className="text-white hover:text-blue-200 border border-white rounded-[6px] px-4 py-0 hover:bg-blue-500 hover:border-blue-500 transition-all duration-300">
                      Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="ghost" 
                  className="text-white hover:text-blue-200 border border-white rounded-[6px] px-4 py-0 hover:bg-blue-500 hover:border-blue-500 transition-all duration-300">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

