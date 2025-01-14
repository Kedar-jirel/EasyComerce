'use client'

import Link from 'next/link'
import { LayoutGrid, BarChart2, Filter, Mail, ShoppingBag, ClipboardList, Users, Settings, UserPlus, Image } from 'lucide-react'

const navItems = [
  { 
    label: 'Overview',
    items: [
      { href: '/admin', icon: BarChart2, label: 'Summary' }
      // { href: '/admin/custom', icon: Filter, label: 'Custom view' },
    ]
  },
  {
    label: 'Store',
    items: [
      { href: '/admin/products', icon: ShoppingBag, label: 'Products' },
      { href: '/admin/banners', icon: Image, label: 'Banners' },
      { href: '/admin/slider', icon: Image, label: 'Sliders' },
      // { href: '/admin/messages', icon: Mail, label: 'Messages', badge: 2 },
      
    ]
  },
  {
    label: 'Order & Payments',
    items: [
      { href: '/admin/orders', icon: ClipboardList, label: 'Orders' },
      { href: '/admin/payments', icon: Image, label: 'Payments' },
    ]
  },
  {
    label: 'Users & Permissions',
    items: [
      { href: '/admin/customer', icon: Users, label: 'Customers' },
      { href: '/admin/users', icon: UserPlus, label: 'Users' },
    ]
  },
  {
    label: 'Settings',
    items: [
      { href: '/admin/settings', icon: Settings, label: 'Settings' },
    ]
  }
]

export default function AdminSidebar() {
  return (
    <aside className="bg-[#1C1C1C] text-gray-400 w-64 min-h-screen p-4">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="text-2xl font-bold text-white">
        <img
              src="/logo.png?height=32&width=32&text=Logo"
              alt="Brickshare logo"
              width={32}
              height={32}
            />
        </div>
        <div className="text-white">EazyCommerce</div>
      </div>
      <nav>
        {navItems.map((group, idx) => (
          <div key={idx} className="mb-6">
            <div className="px-2 mb-2 text-xs uppercase tracking-wider text-gray-500">
              {group.label}
            </div>
            <ul>
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href} 
                    className="flex items-center gap-3 px-2 py-2 rounded hover:bg-gray-800 text-sm"
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                    {/* {item.badge && (
                      <span className="ml-auto bg-gray-700 text-xs px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )} */}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}

