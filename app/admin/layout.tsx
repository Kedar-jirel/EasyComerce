// import { useEffect } from 'react'
// import { useRouter } from 'next/router'
import AdminSidebar from './components/AdminSidebar'
import AdminHeader from './components/AdminHeader'

// This is a mock function to check if the user is logged in
// Replace it with your actual authentication logic

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  
  console.log("ReachedHere");
  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
