'use client'

import Link from 'next/link'
import { useSelector } from 'react-redux'
import { Bell } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { RootState } from '@/app/store/store'
import { formatPrice } from '@/lib/format'

export function NotificationsDropdown() {
  const orders = useSelector((state: RootState) => state.orders.orders)
  const recentOrders = orders.slice(0, 5)
  const unreadCount = orders.filter(
    (order) => String(order.status || '').toLowerCase() === 'new'
  ).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative h-9 w-9 rounded-full">
          <Bell className="h-5 w-5 text-white" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-brand-vermilion text-white rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-semibold tabular-nums">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80 bg-white border border-slate-200 shadow-lg rounded-xl p-0" align="end">
        <div className="px-4 py-3 font-semibold text-sm text-brand-navy border-b border-slate-100">
          Notifications
        </div>
        <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
          {recentOrders.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-brand-slate">
              You have no new notifications.
            </p>
          ) : (
            recentOrders.map((order, idx) => (
              <Link
                key={order.id || idx}
                href="/order-confirmation"
                className="block px-4 py-3 hover:bg-slate-50 transition-colors"
              >
                <p className="text-sm text-brand-navy font-medium">
                  Order #{order.id ?? idx + 1} · {String(order.status || 'New')}
                </p>
                <p className="text-xs text-brand-slate tabular-nums mt-0.5">
                  {formatPrice(
                    (order.priceDetails?.totalPrice ?? 0) +
                      (order.priceDetails?.shippingCharge ?? 0)
                  )}
                </p>
              </Link>
            ))
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
