'use client'

import { ShoppingBag, Users, RotateCcw } from 'lucide-react'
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
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.4,
    },
    {
      label: 'Costs',
      data: [20, 35, 25, 45, 35, 25, 35, 20, 35, 20, 25, 20, 25, 30],
      borderColor: 'rgb(201, 203, 207)',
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

  console.log('Role');
  console.log(role);
  
  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login')
    } else {
     
      if (role === 'admin') {
        router.push('/admin')
      } else if (role === 'user') {
        router.push('/')
      } else {
        router.push('/not-authorized')
      }
    }
  }, [user, router])

  return (
    isLoggedIn?<div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <MetricCard
          icon={<ShoppingBag className="h-6 w-6" />}
          title="Total Sales"
          value="$9,328.55"
          subtitle="731 Orders"
          trend={{
            value: "+15.6%",
            label: "+1.4k this week",
            isPositive: true
          }}
          onClick={() => {}}
        />
        <MetricCard
          icon={<Users className="h-6 w-6" />}
          title="Visitors"
          value="12,302"
          subtitle="Avg. time: 4:30m"
          trend={{
            value: "+12.7%",
            label: "+1.2k this week",
            isPositive: true
          }}
          onClick={() => {}}
        />
        <MetricCard
          icon={<RotateCcw className="h-6 w-6" />}
          title="Refunds"
          value="963"
          subtitle="2 Disputed"
          trend={{
            value: "-12.7%",
            label: "-213",
            isPositive: false
          }}
          onClick={() => {}}
        />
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

        <div className="bg-white p-6 rounded-2xl">
          <h2 className="text-lg font-semibold mb-6">Top Categories</h2>
          <div className="relative pt-2">
            <div className="flex justify-center items-center aspect-square">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold">$6.2k</div>
                </div>
              </div>
              <svg className="transform -rotate-90 w-full h-full">
                <circle
                  className="text-gray-200"
                  strokeWidth="10"
                  stroke="currentColor"
                  fill="transparent"
                  r="80"
                  cx="100"
                  cy="100"
                />
                <circle
                  className="text-blue-500"
                  strokeWidth="10"
                  strokeDasharray={472}
                  strokeDashoffset={472 * 0.4}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="80"
                  cx="100"
                  cy="100"
                />
              </svg>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-sm">Electronics</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
                <span className="text-sm">Laptops</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-200 rounded-full mr-2"></div>
                <span className="text-sm">Phones</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>:<div>Loading</div>
  )
}

