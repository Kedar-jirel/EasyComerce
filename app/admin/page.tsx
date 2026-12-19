'use client'
import { LineChart, Users, ShoppingBag, ShoppingCart, Percent, RotateCcw } from 'lucide-react'

import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import MetricCard from './components/MetricCard'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
)

const salesData = {
  labels: ['03 Wed', '04 Thu', '05 Fri', '06 Sat', '07 Sun', '08 Mon', '09 Tue', '10 Wed', '11 Thu', '12 Fri', '13 Sat', '14 Sun', '15 Mon', '16 Tue'],
  datasets: [
    {
      label: 'Earnings',
      data: [30, 40, 45, 35, 40, 60, 55, 45, 35, 40, 35, 25, 35, 50],
      borderColor: '#E63917',
      backgroundColor: 'rgba(230, 57, 23, 0.1)',
      tension: 0.4,
    },
    {
      label: 'Costs',
      data: [20, 35, 25, 45, 35, 25, 35, 20, 35, 20, 25, 20, 25, 30],
      borderColor: '#08142C',
      backgroundColor: 'rgba(8, 20, 44, 0.08)',
      tension: 0.4,
    }
  ],
}

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
    },
  },
}

export default function AdminDashboard() {
  const { user, isLoggedIn, role } = useAuth()
  const router = useRouter()

  
  // useEffect(() => {
  //   if (!isLoggedIn) {
  //     router.push('/login')
  //   } else {
     
  //     if (role === 'admin') {
  //       router.push('/admin')
  //     } else if (role === 'user') {
  //       router.push('/')
  //     } else {
  //       router.push('/not-authorized')
  //     }
  //   }
  // }, [user, router])

  return (
    <div className="min-h-screen bg-gray-50">
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Total Sales</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-brand-navy tabular-nums">Rs. 278m</span>
                <span className="text-emerald-600 text-sm tabular-nums">+50%</span>
              </div>
              <p className="text-slate-400 text-xs mt-1">Incomes</p>
            </div>
            <div className="bg-brand-gradient p-3 rounded-lg">
              <LineChart className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Daily Sales</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-brand-navy tabular-nums">Rs. 421k</span>
                <span className="text-brand-crimson text-sm tabular-nums">-33%</span>
              </div>
              <p className="text-slate-400 text-xs mt-1">Sales</p>
            </div>
            <div className="bg-brand-navy p-3 rounded-lg">
              <Percent className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Daily Users</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-brand-navy tabular-nums">4,215</span>
                <span className="text-emerald-600 text-sm tabular-nums">+48%</span>
              </div>
              <p className="text-slate-400 text-xs mt-1">New Users</p>
            </div>
            <div className="bg-brand-slate p-3 rounded-lg">
              <Users className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Products</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-brand-navy tabular-nums">548</span>
                <span className="text-emerald-600 text-sm tabular-nums">+25%</span>
              </div>
              <p className="text-slate-400 text-xs mt-1">Catalog Items</p>
            </div>
            <div className="bg-brand-navy-light p-3 rounded-lg">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>
  <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
             <h2 className="text-lg font-semibold">Sales Performance</h2>
            <div className="flex gap-4">
               <select className="px-4 py-2 border rounded-full text-sm">
                 <option>Export data</option>
              </select>
               <select className="px-4 py-2 border rounded-full text-sm">
                 <option>Last 14 Days</option>
               </select>
             </div>
           </div>
           <Line options={options} data={salesData} />
         </div> 
    </div>
  </div>
  </div>
    // isLoggedIn?<div className="space-y-6">
    //   <div className="grid grid-cols-4 gap-6">
    //   <div className="container mx-auto px-4 py-8">
    //     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    //       <div className="bg-white rounded-xl p-6 shadow-sm">
    //         <div className="flex justify-between items-start">
    //           <div>
    //             <h3 className="text-gray-500 text-sm mb-2">Total Sales</h3>
    //             <div className="flex items-baseline gap-2">
    //               <span className="text-2xl font-bold text-[#FF7F6A]">$278m</span>
    //               <span className="text-green-500 text-sm">+50%</span>
    //             </div>
    //             <p className="text-gray-400 text-sm mt-1">Incomes</p>
    //           </div>
    //           <div className="bg-[#FF7F6A] p-3 rounded-full">
    //             <LineChart className="h-6 w-6 text-white" />
    //           </div>
    //         </div>
    //       </div>

    //       <div className="bg-white rounded-xl p-6 shadow-sm">
    //         <div className="flex justify-between items-start">
    //           <div>
    //             <h3 className="text-gray-500 text-sm mb-2">Daily Sales</h3>
    //             <div className="flex items-baseline gap-2">
    //               <span className="text-2xl font-bold text-[#4A89DC]">$421k</span>
    //               <span className="text-red-500 text-sm">-33%</span>
    //             </div>
    //             <p className="text-gray-400 text-sm mt-1">Sales</p>
    //           </div>
    //           <div className="bg-[#4A89DC] p-3 rounded-full">
    //             <Percent className="h-6 w-6 text-white" />
    //           </div>
    //         </div>
    //       </div>

    //       <div className="bg-white rounded-xl p-6 shadow-sm">
    //         <div className="flex justify-between items-start">
    //           <div>
    //             <h3 className="text-gray-500 text-sm mb-2">Daily User</h3>
    //             <div className="flex items-baseline gap-2">
    //               <span className="text-2xl font-bold text-[#37BC9B]">4,215</span>
    //               <span className="text-green-500 text-sm">+48%</span>
    //             </div>
    //             <p className="text-gray-400 text-sm mt-1">New Users</p>
    //           </div>
    //           <div className="bg-[#37BC9B] p-3 rounded-full">
    //             <Users className="h-6 w-6 text-white" />
    //           </div>
    //         </div>
    //       </div>

    //       <div className="bg-white rounded-xl p-6 shadow-sm">
    //         <div className="flex justify-between items-start">
    //           <div>
    //             <h3 className="text-gray-500 text-sm mb-2">Products</h3>
    //             <div className="flex items-baseline gap-2">
    //               <span className="text-2xl font-bold text-[#4B89DC]">548</span>
    //               <span className="text-green-500 text-sm">+25%</span>
    //             </div>
    //             <p className="text-gray-400 text-sm mt-1">New Products</p>
    //           </div>
    //           <div className="bg-[#4B89DC] p-3 rounded-full">
    //             <ShoppingCart className="h-6 w-6 text-white" />
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //     </div>
    //   </div>
    //   <div className="grid grid-cols-3 gap-6">
    //     <div className="col-span-2 bg-white p-6 rounded-2xl">
    //       <div className="flex items-center justify-between mb-6">
    //         <h2 className="text-lg font-semibold">Sales Performance</h2>
    //         <div className="flex gap-4">
    //           <select className="px-4 py-2 border rounded-full text-sm">
    //             <option>Export data</option>
    //           </select>
    //           <select className="px-4 py-2 border rounded-full text-sm">
    //             <option>Last 14 Days</option>
    //           </select>
    //         </div>
    //       </div>
    //       <Line options={options} data={salesData} />
    //     </div>

    //     <div className="bg-white p-6 rounded-2xl">
    //       <h2 className="text-lg font-semibold mb-6">Top Categories</h2>
    //       <div className="relative pt-2">
    //         <div className="flex justify-center items-center aspect-square">
    //           <div className="absolute inset-0 flex items-center justify-center">
    //             <div className="text-center">
    //               <div className="text-2xl font-bold">$6.2k</div>
    //             </div>
    //           </div>
    //           <svg className="transform -rotate-90 w-full h-full">
    //             <circle
    //               className="text-gray-200"
    //               strokeWidth="10"
    //               stroke="currentColor"
    //               fill="transparent"
    //               r="80"
    //               cx="100"
    //               cy="100"
    //             />
    //             <circle
    //               className="text-blue-500"
    //               strokeWidth="10"
    //               strokeDasharray={472}
    //               strokeDashoffset={472 * 0.4}
    //               strokeLinecap="round"
    //               stroke="currentColor"
    //               fill="transparent"
    //               r="80"
    //               cx="100"
    //               cy="100"
    //             />
    //           </svg>
    //         </div>
    //         <div className="mt-4 space-y-2">
    //           <div className="flex items-center">
    //             <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
    //             <span className="text-sm">Electronics</span>
    //           </div>
    //           <div className="flex items-center">
    //             <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
    //             <span className="text-sm">Laptops</span>
    //           </div>
    //           <div className="flex items-center">
    //             <div className="w-3 h-3 bg-gray-200 rounded-full mr-2"></div>
    //             <span className="text-sm">Phones</span>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>:<div>Loading</div>
  )
}

