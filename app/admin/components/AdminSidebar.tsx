'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { BarChart2, ShoppingBag, ClipboardList, Users, Settings, UserPlus, Image as ImageIcon, CreditCard } from 'lucide-react'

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

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="bg-brand-navy text-slate-300 w-64 min-h-screen p-4 shrink-0 border-r border-white/10">
      <Link href="/admin" className="flex items-center gap-2.5 px-2 mb-8">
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
      <nav>
        {navItems.map((group, idx) => (
          <div key={idx} className="mb-6">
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
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        isActive
                          ? 'bg-brand-vermilion text-white font-medium'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
