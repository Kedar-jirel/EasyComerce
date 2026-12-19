'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Menu, Bell } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AppDispatch, RootState } from '@/app/store/store'
import { fetchAllOrders } from '@/app/store/orderSlice'
import { formatPrice } from '@/lib/format'

interface AdminHeaderProps {
  onMenuClick?: () => void
}

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const { user, logout } = useAuth()
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { orders, status: ordersStatus } = useSelector((state: RootState) => state.orders)

  useEffect(() => {
    if (ordersStatus === 'idle') {
      dispatch(fetchAllOrders('All'))
    }
  }, [ordersStatus, dispatch])

  const recentOrders = orders.slice(0, 5)
  const newOrderCount = orders.filter(
    (order) => String(order.status || '').toLowerCase() === 'new'
  ).length

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="bg-white border-b border-slate-200 py-4 px-4 sm:px-6 sticky top-0 z-30">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-brand-navy hover:bg-slate-50 shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-2xl font-bold text-brand-navy truncate">
              Welcome back, {user?.username || 'Admin'}
            </h1>
            <p className="hidden sm:block text-sm text-brand-slate truncate">
              Live store operations for LogyCommerce.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Recent order notifications"
                className="relative h-9 w-9 rounded-full hover:bg-slate-100"
              >
                <Bell className="h-5 w-5 text-brand-slate" />
                {newOrderCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-vermilion text-white text-[10px] font-semibold min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full tabular-nums">
                    {newOrderCount > 99 ? '99+' : newOrderCount}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 bg-white border border-slate-200 shadow-lg rounded-xl p-0" align="end">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-brand-navy">
                  Recent Orders
                </span>
                <span className="text-xs text-brand-slate tabular-nums">
                  {newOrderCount} new
                </span>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {recentOrders.length === 0 ? (
                  <div className="px-4 py-6 text-center text-sm text-brand-slate">
                    No order notifications yet.
                  </div>
                ) : (
                  recentOrders.map((order, idx) => (
                    <Link
                      key={order.id || idx}
                      href="/admin/orders"
                      className="block px-4 py-3 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-brand-navy truncate">
                          {order.shippingDetails?.fullName || order.user?.username || `Order #${order.id ?? idx + 1}`}
                        </span>
                        <span className="text-brand-navy font-medium tabular-nums shrink-0">
                          {formatPrice(
                            (order.priceDetails?.totalPrice ?? 0) +
                              (order.priceDetails?.shippingCharge ?? 0)
                          )}
                        </span>
                      </div>
                      <p className="text-xs text-brand-slate mt-0.5">
                        {String(order.status || 'New')}
                        {order.id ? ` · #${order.id}` : ''}
                      </p>
                    </Link>
                  ))
                )}
              </div>
              <div className="border-t border-slate-100 p-2">
                <Link
                  href="/admin/orders"
                  className="block w-full text-center py-1.5 text-xs font-medium text-brand-vermilion hover:text-brand-vermilion-dark"
                >
                  View all orders
                </Link>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0">
                <Avatar className="h-9 w-9 border border-slate-200">
                  <AvatarImage src="/placeholder-user.jpg" alt={user?.username || 'Admin'} />
                  <AvatarFallback className="bg-brand-navy text-white text-sm font-semibold">
                    {user?.username?.charAt(0)?.toUpperCase() || 'A'}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-white shadow-md rounded-lg border border-slate-200" align="end" forceMount>
              <div className="flex flex-col space-y-1 p-2 leading-none">
                {user?.username && <p className="font-medium text-sm text-brand-navy">{user.username}</p>}
                {user?.email && (
                  <p className="truncate text-xs text-brand-slate">{user.email}</p>
                )}
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href="/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href="/admin/settings">Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-brand-crimson" onSelect={handleLogout}>
                Log Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
