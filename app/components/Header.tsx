'use client'

import { Search, ShoppingCart, LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '../context/AuthContext'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store/store'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { setSearchQuery } from '../store/searchSlice'
import { fetchCart } from '../store/cartSlice'

export default function Header() {
  const dispatch = useDispatch<AppDispatch>()
  const cart = useSelector((state: RootState) => state.cart)
  const { user, logout, isLoggedIn } = useAuth()
  const [showSearch, setShowSearch] = useState(true)
  const pathname = usePathname()


  let cartItemCount = 0;
  if (Array.isArray(cart.cart?.items) && cart.cart.items.length > 0) {
    cartItemCount = cart.cart.items.reduce((total, item) => {
        if (typeof item.quantity === 'number') {
            return total + item.quantity;
        }
        return total; // Skip invalid items
    }, 0);
} else {
    console.log('Cart is empty, undefined, or not an array.');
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
          <span className="text-sm font-semibold font-dancing">EasyCommerce</span>
       </Link>
          {showSearch && (
            <div className="flex-grow relative mx-4">
              <Input
                type="text"
                placeholder="Search..."
                className="w-full py-2 px-4 pr-10 text-gray-800 bg-white border-1 rounded-full"
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
            </div>
          )}
        </div>
        <div className={`flex items-center space-x-4 ${showSearch ? 'ml-auto' : ''}`}>
          <Link 
            href={isLoggedIn ? "/cart" : "/login?redirect=/cart"} 
            className="hover:text-blue-200 relative" 
            onClick={handleIconClick}
          >
            <ShoppingCart size={24} />
            {isLoggedIn && cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cartItemCount}
              </span>
            )}
          </Link>
          {isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <span>{user?.username}</span>
              <Button onClick={() => { logout(); handleIconClick(); }} variant="ghost" className="hover:bg-blue-700 hover:text-white">
                Logout
              </Button>
            </div>
          ) : (
            <>
              <Link href="/login" className="hover:text-blue-200" onClick={handleIconClick}>
                <LogIn size={24} />
              </Link>
              <Link href="/signup" className="hover:text-blue-200" onClick={handleIconClick}>
                <UserPlus size={24} />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

