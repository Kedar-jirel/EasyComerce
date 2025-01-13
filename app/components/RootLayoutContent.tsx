'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'
import Header from './Header'

export default function RootLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, isLoggedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const handleRouting = () => {
      const isAuthPage = pathname === '/login' || pathname === '/signup'
      const isAdminPage = pathname.startsWith('/admin')

      if (!isLoggedIn) {
        if (!isAuthPage) {
          router.push('/login')
        }
      } else {
        if (user?.role === 'admin') {
          if (!isAdminPage) {
            router.push('/admin')
          }
        } else {
          if (isAdminPage) {
            router.push('/')
          }
        }
      }
    }

    handleRouting()
  }, [isLoggedIn, user, pathname, router])

  // Render nothing while redirecting
  if (
    (!isLoggedIn && pathname !== '/login' && pathname !== '/signup') ||
    (isLoggedIn && user?.role === 'admin' && !pathname.startsWith('/admin')) ||
    (isLoggedIn && user?.role !== 'admin' && pathname.startsWith('/admin'))
  ) {
    return null
  }

  return (
    <>
      {isLoggedIn && user?.role !== 'admin' && pathname !== '/login' && pathname !== '/signup' && <Header />}
      {children}
    </>
  )
}

