'use client'

import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Search, FileDown, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { AppDispatch, RootState } from '@/app/store/store'
import { fetchAllOrders } from '@/app/store/orderSlice'
import { formatPrice } from '@/lib/format'

const statusFilters = ['All', 'New', 'On delivery', 'Completed', 'Canceled']

const csvEscape = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`

export default function PaymentsPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { orders, status, error } = useSelector((state: RootState) => state.orders)
  const [activeStatus, setActiveStatus] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const loadOrders = () => {
    dispatch(fetchAllOrders('All'))
  }

  useEffect(() => {
    loadOrders()
  }, [dispatch])

  const transactions = useMemo(() => {
    return orders.map((order, idx) => {
      const subtotal = Number(order.priceDetails?.totalPrice ?? 0)
      const shipping = Number(order.priceDetails?.shippingCharge ?? 0)
      return {
        id: String(order.id ?? `ORD-${idx + 1}`),
        amount: subtotal + shipping,
        currency: 'NPR',
        method: order.priceDetails?.paymentMethod || 'Standard',
        status: String(order.status || 'New'),
        customer:
          order.shippingDetails?.fullName || order.user?.username || order.user?.email || '—',
        date: order.createdAt
          ? new Date(order.createdAt).toLocaleString('en-NP')
          : '—',
      }
    })
  }, [orders])

  const stats = useMemo(() => {
    const counts = { all: transactions.length, completed: 0, active: 0, canceled: 0 }
    transactions.forEach((tx) => {
      const s = tx.status.toLowerCase()
      if (s === 'completed') counts.completed += 1
      else if (s === 'canceled' || s === 'cancelled') counts.canceled += 1
      else counts.active += 1
    })
    return counts
  }, [transactions])

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return transactions.filter((tx) => {
      const matchesStatus =
        activeStatus === 'All' || tx.status.toLowerCase() === activeStatus.toLowerCase()
      const matchesQuery =
        !q ||
        tx.id.toLowerCase().includes(q) ||
        tx.customer.toLowerCase().includes(q) ||
        tx.method.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [transactions, activeStatus, searchQuery])

  const handleExport = () => {
    if (filtered.length === 0) {
      toast.info('No payment records to export.')
      return
    }
    const header = ['Order ID', 'Amount (NPR)', 'Currency', 'Method', 'Status', 'Customer', 'Date']
    const rows = filtered.map((tx) => [
      csvEscape(tx.id),
      csvEscape(tx.amount.toFixed(2)),
      csvEscape(tx.currency),
      csvEscape(tx.method),
      csvEscape(tx.status),
      csvEscape(tx.customer),
      csvEscape(tx.date),
    ])
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'logycommerce-payments.csv'
    link.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${filtered.length} payment record(s).`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-navy">Payments</h1>
          <p className="text-sm text-brand-slate">
            Live transaction ledger derived from backend orders (NPR / Rs.).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadOrders} className="rounded-lg">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="rounded-lg border-slate-200 text-brand-navy"
          >
            <FileDown className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-crimson">
          Failed to load payment records: {error}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm font-medium text-brand-slate">All Transactions</p>
          <p className="mt-2 text-2xl font-bold text-brand-navy tabular-nums">{stats.all}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm font-medium text-brand-slate">Completed</p>
          <p className="mt-2 text-2xl font-bold text-emerald-700 tabular-nums">{stats.completed}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm font-medium text-brand-slate">In Progress</p>
          <p className="mt-2 text-2xl font-bold text-brand-navy tabular-nums">{stats.active}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-sm font-medium text-brand-slate">Canceled</p>
          <p className="mt-2 text-2xl font-bold text-brand-crimson tabular-nums">{stats.canceled}</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {statusFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveStatus(filter)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  activeStatus === filter
                    ? 'bg-brand-navy text-white'
                    : 'bg-slate-100 text-brand-slate hover:bg-slate-200 hover:text-brand-navy'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order ID, customer..."
              className="pl-9 rounded-lg border-slate-200"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order Ref</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {status === 'loading' && transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-brand-slate">
                    Loading payment records...
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-brand-slate">
                    {searchQuery || activeStatus !== 'All'
                      ? 'No transactions match your filters.'
                      : 'No payment transactions recorded yet.'}
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="font-mono text-sm text-brand-navy">#{tx.id}</TableCell>
                    <TableCell className="tabular-nums font-medium text-brand-navy">
                      {formatPrice(tx.amount)}{' '}
                      <span className="text-xs font-normal text-brand-slate">{tx.currency}</span>
                    </TableCell>
                    <TableCell className="text-brand-slate">{tx.method}</TableCell>
                    <TableCell className="text-sm font-medium text-brand-navy">{tx.status}</TableCell>
                    <TableCell className="text-brand-slate">{tx.customer}</TableCell>
                    <TableCell className="text-brand-slate tabular-nums">{tx.date}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
