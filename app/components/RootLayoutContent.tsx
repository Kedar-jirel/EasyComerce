'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'

const AUTH_ROUTES = new Set(['/login', '/signup', '/forgot-password'])

export default function RootLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || ''
  const isAuthRoute = AUTH_ROUTES.has(pathname)
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/')
  const showStoreHeader = !isAuthRoute && !isAdminRoute

  return (
    <>
      {showStoreHeader && <Header />}
      {children}
    </>
  )
}
