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
      const isAdminPage = pathname.startsWith('/admin')

      if (!isLoggedIn) {
        if (!isAuthPage) {
          if(isAdminPage){
           if(!isLoggedIn){
            router.push('/login')
           }else{
            router.push('/admin')
           }
          }else{
            router.push('/')
          }
        }
      } else {
        if (user?.role === 'admin') {
          router.push('/admin')
        } else {
          router.push('/')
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

