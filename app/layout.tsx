import './globals.css'
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google'
import { AuthProvider } from './context/AuthContext'
import ReduxProvider from './provider/ReduxProvider'
import { Toaster } from 'sonner'
import RootLayoutContent from './components/RootLayoutContent'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata = {
  title: 'LogyCommerce — Modern Online Store',
  description: 'Shop curated electronics, fashion, home essentials, and more on LogyCommerce.',
  icons: {
    icon: '/assets/aistudio/c4c72ee8-5f15-483b-ae97-ebdfb4b52ee6_cee175d7.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-background text-foreground min-h-screen">
        <ReduxProvider>
          <AuthProvider>
            <RootLayoutContent>{children}</RootLayoutContent>
            <Toaster richColors position="top-right" />
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}
