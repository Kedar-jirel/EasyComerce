'use client'

import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { LineChart, Users, ShoppingBag, ShoppingCart, Download, RefreshCw } from 'lucide-react'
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
} from 'chart.js'
import { toast } from 'sonner'
import { AppDispatch, RootState } from '@/app/store/store'
import { fetchAllOrders } from '@/app/store/orderSlice'
import { fetchProducts } from '@/app/store/productsSlice'
import { fetchUsers } from '@/app/store/usersSlice'
import { formatPrice } from '@/lib/format'
import { Button } from '@/components/ui/button'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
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

const getOrderTotal = (order: { priceDetails?: { totalPrice?: number; shippingCharge?: number } }) =>
  Number(order.priceDetails?.totalPrice ?? 0) + Number(order.priceDetails?.shippingCharge ?? 0)

const toDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`

const csvEscape = (value: unknown) => {
  const str = String(value ?? '')
  return `"${str.replace(/"/g, '""')}"`
}

export default function AdminDashboard() {
  const dispatch = useDispatch<AppDispatch>()
  const [days, setDays] = useState<number>(14)

  const { orders, status: ordersStatus, error: ordersError } = useSelector(
    (state: RootState) => state.orders
  )
  const { list: products, status: productsStatus, error: productsError } = useSelector(
    (state: RootState) => state.products
  )
  const { list: users, status: usersStatus, error: usersError } = useSelector(
    (state: RootState) => state.users
  )

  const loadData = () => {
    dispatch(fetchAllOrders('All'))
    dispatch(fetchProducts())
    dispatch(fetchUsers())
  }

  useEffect(() => {
    loadData()
  }, [dispatch])

  const totalRevenue = useMemo(
    () => orders.reduce((sum, order) => sum + getOrderTotal(order), 0),
    [orders]
  )

  const activeOrderCount = useMemo(
    () =>
      orders.filter((order) => String(order.status || '').toLowerCase() !== 'canceled').length,
    [orders]
  )

  const { labels, revenueSeries, orderCountSeries, hasDatedOrders } = useMemo(() => {
    const today = new Date()
    const bucketKeys: string[] = []
    const displayLabels: string[] = []
    const revenueMap = new Map<string, number>()
    const countMap = new Map<string, number>()

    for (let i = days - 1; i >= 0; i -= 1) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      const key = toDateKey(d)
      bucketKeys.push(key)
      displayLabels.push(
        d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      )
      revenueMap.set(key, 0)
      countMap.set(key, 0)
    }

    let datedCount = 0
    orders.forEach((order) => {
      if (!order.createdAt) return
      const parsed = new Date(order.createdAt)
      if (Number.isNaN(parsed.getTime())) return
      const key = toDateKey(parsed)
      if (revenueMap.has(key)) {
        datedCount += 1
        revenueMap.set(key, (revenueMap.get(key) ?? 0) + getOrderTotal(order))
        countMap.set(key, (countMap.get(key) ?? 0) + 1)
      }
    })

    return {
      labels: displayLabels,
      revenueSeries: bucketKeys.map((k) => revenueMap.get(k) ?? 0),
      orderCountSeries: bucketKeys.map((k) => countMap.get(k) ?? 0),
      hasDatedOrders: datedCount > 0,
    }
  }, [orders, days])

  const categoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>()
    products.forEach((product) => {
      const cat = product.category || 'Uncategorized'
      counts.set(cat, (counts.get(cat) ?? 0) + 1)
    })
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [products])

  const salesData = {
    labels,
    datasets: [
      {
        label: 'Revenue (Rs.)',
        data: revenueSeries,
        borderColor: '#E63917',
        backgroundColor: 'rgba(230, 57, 23, 0.1)',
        tension: 0.35,
      },
      {
        label: 'Orders',
        data: orderCountSeries,
        borderColor: '#08142C',
        backgroundColor: 'rgba(8, 20, 44, 0.08)',
        tension: 0.35,
      },
    ],
  }

  const handleExportCsv = () => {
    if (orders.length === 0) {
      toast.info('No orders available to export yet.')
      return
    }
    const header = ['Date', 'Revenue (NPR)', 'Orders']
    const rows = labels.map((label, idx) => [
      csvEscape(label),
      csvEscape(revenueSeries[idx].toFixed(2)),
      csvEscape(orderCountSeries[idx]),
    ])
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `logycommerce-sales-${days}d.csv`
    link.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${days}-day sales summary.`)
  }

  const isLoading =
    ordersStatus === 'loading' || productsStatus === 'loading' || usersStatus === 'loading'
  const firstError = ordersError || productsError || usersError

  return (
    <div className="space-y-6">
      {firstError && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-crimson">
          <span>Unable to load some live store data: {firstError}</span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={loadData}
            className="border-red-200 text-brand-crimson hover:bg-red-100 w-fit"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Retry
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start gap-3">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Total Revenue</h3>
              <div className="text-2xl font-bold text-brand-navy tabular-nums">
                {isLoading && orders.length === 0 ? '—' : formatPrice(totalRevenue)}
              </div>
              <p className="text-slate-400 text-xs mt-1">All recorded orders</p>
            </div>
            <div className="bg-brand-gradient p-3 rounded-lg shrink-0">
              <LineChart className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start gap-3">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Active Orders</h3>
              <div className="text-2xl font-bold text-brand-navy tabular-nums">
                {isLoading && orders.length === 0 ? '—' : activeOrderCount.toLocaleString('en-NP')}
              </div>
              <p className="text-slate-400 text-xs mt-1">Excluding canceled</p>
            </div>
            <div className="bg-brand-navy p-3 rounded-lg shrink-0">
              <ShoppingBag className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start gap-3">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Registered Users</h3>
              <div className="text-2xl font-bold text-brand-navy tabular-nums">
                {isLoading && users.length === 0 ? '—' : users.length.toLocaleString('en-NP')}
              </div>
              <p className="text-slate-400 text-xs mt-1">Accounts in backend</p>
            </div>
            <div className="bg-brand-slate p-3 rounded-lg shrink-0">
              <Users className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex justify-between items-start gap-3">
            <div>
              <h3 className="text-brand-slate text-sm mb-2">Catalog Products</h3>
              <div className="text-2xl font-bold text-brand-navy tabular-nums">
                {isLoading && products.length === 0 ? '—' : products.length.toLocaleString('en-NP')}
              </div>
              <p className="text-slate-400 text-xs mt-1">Live inventory items</p>
            </div>
            <div className="bg-brand-navy-light p-3 rounded-lg shrink-0">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 p-6 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-brand-navy">
                Sales Performance
              </h2>
              <p className="text-xs text-brand-slate mt-0.5">
                Computed live from backend orders
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Chart timeframe"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-brand-navy bg-white"
              >
                <option value={7}>Last 7 Days</option>
                <option value={14}>Last 14 Days</option>
                <option value={30}>Last 30 Days</option>
              </select>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleExportCsv}
                className="rounded-lg border-slate-200 text-brand-navy"
              >
                <Download className="h-4 w-4 mr-1.5" />
                Export CSV
              </Button>
            </div>
          </div>

          <div className="h-72 relative">
            <Line options={chartOptions} data={salesData} />
          </div>

          {!isLoading && !hasDatedOrders && (
            <p className="mt-4 text-xs text-brand-slate">
              {orders.length === 0
                ? 'No orders recorded yet. Once orders arrive from your backend, revenue and order trends appear here.'
                : 'Orders are loaded, but no createdAt timestamps matched this timeframe.'}
            </p>
          )}
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-xl">
          <h2 className="font-display text-lg font-semibold text-brand-navy mb-1">
            Catalog Breakdown
          </h2>
          <p className="text-xs text-brand-slate mb-5">Products per category</p>

          {categoryBreakdown.length === 0 ? (
            <p className="text-sm text-brand-slate py-8 text-center">
              {isLoading ? 'Loading categories...' : 'No products found in the backend catalog.'}
            </p>
          ) : (
            <div className="space-y-4">
              {categoryBreakdown.map((item) => {
                const percent =
                  products.length > 0 ? Math.round((item.count / products.length) * 100) : 0
                return (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-brand-navy truncate pr-2">{item.name}</span>
                      <span className="text-brand-slate tabular-nums shrink-0">
                        {item.count} · {percent}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-navy"
                        style={{ width: `${Math.max(4, percent)}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
