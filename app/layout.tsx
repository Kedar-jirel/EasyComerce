"use client";

import './globals.css'
import { Inter } from 'next/font/google'
import { AuthProvider } from './context/AuthContext'
import { Provider } from 'react-redux'
import { store } from './store/store'
import Header from './components/Header'
import { usePathname } from 'next/navigation'
import { StrictMode } from 'react';

const inter = Inter({ subsets: ['latin'] })

// export const metadata = {
//   title: 'Alibaba Clone',
//   description: 'A simple Alibaba clone built with Next.js',
// }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isAuthPage = pathname === '/login' || pathname === '/signup'

  return (
    <html lang="en">
      <body className={inter.className}>
      <StrictMode>
        <Provider store={store}>
          <AuthProvider>
              {!isAuthPage && <Header />}
              {children}
          </AuthProvider>
        </Provider>
        </StrictMode>
      </body>
    </html>
  )
}

