'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  BarChart2,
  ShoppingBag,
  ClipboardList,
  Users,
  Settings,
  UserPlus,
  Image as ImageIcon,
  CreditCard,
  Store,
  X,
} from 'lucide-react'

interface AdminSidebarProps {
  open?: boolean
  onClose?: () => void
}

const navItems = [
  {
    label: 'Overview',
    items: [
      { href: '/admin', icon: BarChart2, label: 'Summary' },
    ],
  },
  {
    label: 'Store',
    items: [
      { href: '/admin/products', icon: ShoppingBag, label: 'Products' },
      { href: '/admin/banners', icon: ImageIcon, label: 'Banners' },
      { href: '/admin/slider', icon: ImageIcon, label: 'Sliders' },
    ],
  },
  {
    label: 'Order & Payments',
    items: [
      { href: '/admin/orders', icon: ClipboardList, label: 'Orders' },
      { href: '/admin/payments', icon: CreditCard, label: 'Payments' },
    ],
  },
  {
    label: 'Users & Permissions',
    items: [
      { href: '/admin/customer', icon: Users, label: 'Customers' },
      { href: '/admin/users', icon: UserPlus, label: 'Users' },
    ],
  },
  {
    label: 'Settings',
    items: [
      { href: '/admin/settings', icon: Settings, label: 'Settings' },
    ],
  },
]

export default function AdminSidebar({ open = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname()

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-2 mb-8">
        <Link href="/admin" className="flex items-center gap-2.5" onClick={onClose}>
          <div className="bg-white rounded-lg p-0.5 flex items-center justify-center shrink-0">
            <Image
              src="/assets/aistudio/c4c72ee8-5f15-483b-ae97-ebdfb4b52ee6_cee175d7.png"
              alt="LogyCommerce logo"
              width={28}
              height={28}
              className="rounded-md object-contain"
            />
          </div>
          <span className="font-display text-lg font-bold text-white tracking-tight">
            Logy<span className="text-brand-gradient">Commerce</span>
          </span>
        </Link>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto">
        {navItems.map((group) => (
          <div key={group.label} className="mb-6">
            <div className="px-2 mb-2 text-xs font-medium text-slate-400">
              {group.label}
            </div>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-brand-vermilion text-white font-medium'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="pt-4 mt-4 border-t border-white/10">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap"
        >
          <Store className="h-4 w-4 shrink-0" />
          <span>View Storefront</span>
        </Link>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:block bg-brand-navy text-slate-300 w-64 min-h-screen p-4 shrink-0 border-r border-white/10 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] bg-brand-navy text-slate-300 p-4 h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
