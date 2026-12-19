'use client'

import { Search, ShoppingCart, X } from 'lucide-react'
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
import { fetchAllCarts } from '../store/cartSlice'
import { NotificationsDropdown } from './NotificationsDropdown'

export default function Header() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const cart = useSelector((state: RootState) => state.cart)
  const searchQuery = useSelector((state: RootState) => state.search.query)
  const { user, logout, isLoggedIn } = useAuth()
  const [showSearch, setShowSearch] = useState(true)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const pathname = usePathname()

  let cartItemCount = 0
  if (Array.isArray(cart.cart?.items) && cart.cart?.items.length > 0) {
    cartItemCount = cart.cart.items.reduce((total, item) => {
      if (typeof item.quantity === 'number') {
        return total + item.quantity
      }
      return total
    }, 0)
  }

  useEffect(() => {
    const isHome = pathname === '/'
    setShowSearch(isHome)
    if (!isHome) {
      setMobileSearchOpen(false)
    }
  }, [pathname])

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchAllCarts())
    }
  }, [isLoggedIn, dispatch])

  const handleIconClick = () => {
    setShowSearch(false)
    setMobileSearchOpen(false)
  }

  const handleLogout = () => {
    logout()
    handleIconClick()
    router.push('/')
  }

  return (
    <header className="bg-brand-navy text-white border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-6">
        <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <div className="bg-white rounded-lg p-0.5 flex items-center justify-center shrink-0">
            <Image
              src="/assets/aistudio/c4c72ee8-5f15-483b-ae97-ebdfb4b52ee6_cee175d7.png"
              alt="LogyCommerce logo"
              width={28}
              height={28}
              className="rounded-md object-contain"
            />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            Logy<span className="text-brand-gradient">Commerce</span>
          </span>
        </Link>

        {showSearch && (
          <div className="flex-grow max-w-xl relative hidden sm:block">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate" size={18} />
            <Input
              type="text"
              value={searchQuery}
              placeholder="Search products, categories..."
              aria-label="Search products"
              className="w-full h-10 pl-10 pr-4 text-sm text-brand-navy bg-white border-0 rounded-lg focus-visible:ring-2 focus-visible:ring-brand-vermilion"
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />
          </div>
        )}

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {showSearch && (
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
              className="sm:hidden flex items-center justify-center h-10 w-10 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors"
            >
              {mobileSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>
          )}

          <Link
            href={isLoggedIn ? "/cart" : "/login?redirect=/cart"}
            className="relative flex items-center justify-center h-10 w-10 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors"
            onClick={handleIconClick}
            aria-label="Shopping cart"
          >
            <ShoppingCart size={20} />
            {isLoggedIn && cartItemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-brand-vermilion text-white font-semibold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[11px] tabular-nums">
                {cartItemCount}
              </span>
            )}
          </Link>

          {isLoggedIn && <NotificationsDropdown />}

          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0 hover:bg-white/10">
                  <Avatar className="h-9 w-9 border border-white/20">
                    <AvatarImage src="/placeholder-user.jpg" alt={user?.username || "User"} />
                    <AvatarFallback className="bg-brand-vermilion text-white font-semibold text-sm">
                      {user?.username?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white border border-slate-200 shadow-lg rounded-lg" align="end" forceMount>
                <div className="flex flex-col space-y-1 p-2.5">
                  {user?.username && <p className="font-semibold text-sm text-brand-navy">{user.username}</p>}
                  {user?.email && (
                    <p className="w-[200px] truncate text-xs text-brand-slate">{user.email}</p>
                  )}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/cart" className="cursor-pointer">My Cart</Link>
                </DropdownMenuItem>
                {user?.role === 'admin' && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="cursor-pointer">Admin Dashboard</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  className="cursor-pointer text-brand-crimson focus:text-brand-crimson"
                  onSelect={handleLogout}
                >
                  Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="text-white hover:text-white hover:bg-white/10 rounded-lg px-3 sm:px-4 h-9 text-sm font-medium whitespace-nowrap"
                >
                  Login
                </Button>
              </Link>
              <Link href="/signup" className="hidden sm:block">
                <Button className="bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg px-4 h-9 text-sm font-medium whitespace-nowrap transition-colors">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {showSearch && mobileSearchOpen && (
        <div className="sm:hidden px-4 pb-3 border-t border-white/10 pt-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-slate" size={16} />
            <Input
              type="text"
              autoFocus
              value={searchQuery}
              placeholder="Search products, categories..."
              aria-label="Search products"
              className="w-full h-10 pl-9 pr-9 text-sm text-brand-navy bg-white border-0 rounded-lg focus-visible:ring-2 focus-visible:ring-brand-vermilion"
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => dispatch(setSearchQuery(''))}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-slate hover:text-brand-navy"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
