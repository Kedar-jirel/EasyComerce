'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'
import Header from './Header'
import { login } from '../services/api'

export default function RootLayoutContent({ children }: { children: React.ReactNode }) {

  const pathname = usePathname()
  const { user, isLoggedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const handleRouting = () => {
      const isAuthPage = pathname === '/login' || pathname === '/signup'

      if (!isLoggedIn) {
        if (!isAuthPage) {
          const path = pathname.startsWith('/admin');
          if(path){
            router.push('/login')
          }
        }
      } else {
        if (user?.role === 'admin') {
          const isAdminPage = pathname === '/admin';
          if(isAdminPage){
            router.push('/admin')
          }
        } 
      }
    }

    handleRouting()
  }, [isLoggedIn, user, pathname, router])


  return (
    <>
      {user?.role !== 'admin' && pathname !== '/login' && pathname !== '/signup' && <Header />}
      {children}
    </>
  )
}

