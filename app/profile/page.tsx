'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { User, Mail, Shield, ShoppingCart, Package, LogOut, ArrowLeft, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Button } from '@/components/ui/button'
import Footer from '../components/Footer'
import { formatPrice } from '@/lib/format'

interface LastOrderSummary {
  orderId: string
  date: string
  total: number
  paymentMethod: string
}

export default function ProfilePage() {
  const { user, isLoggedIn, logout } = useAuth()
  const router = useRouter()
  const [lastOrder, setLastOrder] = useState<LastOrderSummary | null>(null)

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('lastOrder')
      if (saved) {
        setLastOrder(JSON.parse(saved))
      }
    } catch {
      // Ignore storage read errors
    }
  }, [])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-grow container mx-auto px-4 sm:px-6 py-10 max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-brand-slate hover:text-brand-navy">
            <ArrowLeft size={18} className="mr-2" />
            Back to store
          </Link>
          {isLoggedIn && String(user?.role || '').toLowerCase() === 'admin' && (
            <Link href="/admin" className="inline-flex items-center text-sm font-medium text-brand-vermilion hover:text-brand-vermilion-dark">
              <LayoutDashboard size={16} className="mr-1.5" />
              Back to Admin
            </Link>
          )}
        </div>

        {!isLoggedIn ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
            <User className="mx-auto text-brand-slate" size={40} />
            <h1 className="font-display text-2xl font-bold text-brand-navy">Sign in to view your profile</h1>
            <p className="text-sm text-brand-slate">
              Access your account details, shopping cart, and recent order receipts.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link href="/login?redirect=/profile">
                <Button className="bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg px-6">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" className="border-slate-300 text-brand-navy rounded-lg px-6">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-brand-navy text-white flex items-center justify-center font-display text-2xl font-bold shrink-0">
                  {user?.username?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold text-brand-navy">
                    {user?.username || 'LogyCommerce Member'}
                  </h1>
                  <p className="text-sm text-brand-slate">{user?.email}</p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="border-slate-300 text-brand-crimson hover:bg-red-50 rounded-lg self-start sm:self-center"
              >
                <LogOut size={16} className="mr-2" />
                Log Out
              </Button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold text-brand-navy">Account Details</h2>
              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-3 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-brand-slate">
                    <User size={16} /> Full Name
                  </span>
                  <span className="font-medium text-brand-navy">{user?.username || '-'}</span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-brand-slate">
                    <Mail size={16} /> Email Address
                  </span>
                  <span className="font-medium text-brand-navy">{user?.email || '-'}</span>
                </div>
                <div className="py-3 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-brand-slate">
                    <Shield size={16} /> Role
                  </span>
                  <span className="font-medium text-brand-navy capitalize">{user?.role || 'user'}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/cart"
                className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-sm transition-all flex items-center gap-4"
              >
                <div className="p-3 rounded-lg bg-slate-100 text-brand-navy">
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-brand-navy">Shopping Cart</h3>
                  <p className="text-xs text-brand-slate">Review items ready for checkout</p>
                </div>
              </Link>

              <Link
                href="/order-confirmation"
                className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-sm transition-all flex items-center gap-4"
              >
                <div className="p-3 rounded-lg bg-slate-100 text-brand-navy">
                  <Package size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-brand-navy">Latest Order Receipt</h3>
                  <p className="text-xs text-brand-slate tabular-nums">
                    {lastOrder
                      ? `#${lastOrder.orderId} · ${formatPrice(lastOrder.total)}`
                      : 'View your most recent receipt'}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
