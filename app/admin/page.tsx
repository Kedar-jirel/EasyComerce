'use client'

import { LineChart, Users, ShoppingBag, ShoppingCart, Percent } from 'lucide-react'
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
  Filler,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

const salesData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Sales',
      data: [10, 15, 8, 20, 15, 22, 45, 35, 25, 30, 22, 28],
      fill: true,
      borderColor: 'rgb(255, 127, 106)',
      backgroundColor: 'rgba(255, 127, 106, 0.1)',
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 4,
    },
  ],
}

const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      mode: 'index' as const,
      intersect: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        stepSize: 10,
      },
    },
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
    },
  },
  interaction: {
    intersect: false,
  },
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-500 text-sm mb-2">Total Sales</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#FF7F6A]">$278m</span>
                  <span className="text-green-500 text-sm">+50%</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">Incomes</p>
              </div>
              <div className="bg-[#FF7F6A] p-3 rounded-full">
                <LineChart className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-500 text-sm mb-2">Daily Sales</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#4A89DC]">$421k</span>
                  <span className="text-red-500 text-sm">-33%</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">Sales</p>
              </div>
              <div className="bg-[#4A89DC] p-3 rounded-full">
                <Percent className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-500 text-sm mb-2">Daily User</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#37BC9B]">4,215</span>
                  <span className="text-green-500 text-sm">+48%</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">New Users</p>
              </div>
              <div className="bg-[#37BC9B] p-3 rounded-full">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-gray-500 text-sm mb-2">Products</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#4B89DC]">548</span>
                  <span className="text-green-500 text-sm">+25%</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">New Products</p>
              </div>
              <div className="bg-[#4B89DC] p-3 rounded-full">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-6">Summary Sales</h2>
          <div className="h-[300px]">
            <Line data={salesData} options={options} />
          </div>
        </div>
      </div>
    </div>
  )
}

