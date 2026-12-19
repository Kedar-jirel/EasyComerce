'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { ShieldAlert, Loader2, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import AdminSidebar from './components/AdminSidebar'
import AdminHeader from './components/AdminHeader'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isLoggedIn, isAuthReady, role } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isAuthReady) return
    if (!isLoggedIn) {
      const target = encodeURIComponent(pathname || '/admin')
      router.replace(`/login?redirect=${target}`)
    }
  }, [isAuthReady, isLoggedIn, pathname, router])

  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-brand-slate gap-3">
        <Loader2 className="h-6 w-6 animate-spin text-brand-navy" />
        <p className="text-sm font-medium">Checking admin session...</p>
      </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-brand-slate gap-3">
        <Loader2 className="h-6 w-6 animate-spin text-brand-navy" />
        <p className="text-sm font-medium">Redirecting to login...</p>
      </div>
    )
  }

  if (String(role).toLowerCase() !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-red-50 flex items-center justify-center">
            <ShieldAlert className="h-6 w-6 text-brand-crimson" />
          </div>
          <h1 className="font-display text-xl font-bold text-brand-navy mb-2">
            Access restricted
          </h1>
          <p className="text-sm text-brand-slate leading-relaxed mb-6">
            This admin portal is restricted to authorized store administrators. Sign in with an admin account or return to the storefront.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-brand-navy text-white hover:bg-brand-navy-light transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Store
            </Link>
            <Link
              href="/login?redirect=/admin"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-brand-navy hover:bg-slate-50 transition-colors"
            >
              Switch Account
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
