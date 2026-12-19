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
import { Checkbox } from '@/components/ui/checkbox'
import { AppDispatch, RootState } from '@/app/store/store'
import { fetchUsers } from '@/app/store/usersSlice'
import { fetchAllOrders } from '@/app/store/orderSlice'
import { formatPrice } from '@/lib/format'

const PAGE_SIZE = 10

const csvEscape = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`

export default function CustomersPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { list: users, status: usersStatus, error: usersError } = useSelector(
    (state: RootState) => state.users
  )
  const orders = useSelector((state: RootState) => state.orders.orders)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)

  const loadData = () => {
    dispatch(fetchUsers())
    dispatch(fetchAllOrders('All'))
  }

  useEffect(() => {
    loadData()
  }, [dispatch])

  const customerRows = useMemo(() => {
    const statsByEmail = new Map<string, { orderCount: number; totalSpent: number }>()
    orders.forEach((order) => {
      const email = order.user?.email?.toLowerCase()
      if (!email) return
      const existing = statsByEmail.get(email) ?? { orderCount: 0, totalSpent: 0 }
      const orderAmount =
        Number(order.priceDetails?.totalPrice ?? 0) +
        Number(order.priceDetails?.shippingCharge ?? 0)
      statsByEmail.set(email, {
        orderCount: existing.orderCount + 1,
        totalSpent: existing.totalSpent + orderAmount,
      })
    })

    return users.map((user) => {
      const stats = statsByEmail.get(user.email?.toLowerCase() || '') ?? {
        orderCount: 0,
        totalSpent: 0,
      }
      return {
        id: String(user.id),
        username: user.username || 'Unnamed',
        email: user.email || '',
        role: user.role || 'user',
        orderCount: stats.orderCount,
        totalSpent: stats.totalSpent,
      }
    })
  }, [users, orders])

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return customerRows
    return customerRows.filter(
      (c) =>
        c.username.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q)
    )
  }, [customerRows, searchQuery])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / PAGE_SIZE))
  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  const toggleCustomer = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const allVisibleSelected =
    paginatedCustomers.length > 0 &&
    paginatedCustomers.every((c) => selectedIds.includes(c.id))

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      const visibleIds = new Set(paginatedCustomers.map((c) => c.id))
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.has(id)))
    } else {
      const merged = new Set([...selectedIds, ...paginatedCustomers.map((c) => c.id)])
      setSelectedIds(Array.from(merged))
    }
  }

  const handleExport = () => {
    const target =
      selectedIds.length > 0
        ? filteredCustomers.filter((c) => selectedIds.includes(c.id))
        : filteredCustomers
    if (target.length === 0) {
      toast.info('No customers to export.')
      return
    }
    const header = ['ID', 'Name', 'Email', 'Role', 'Orders', 'Total Spent (NPR)']
    const rows = target.map((c) => [
      csvEscape(c.id),
      csvEscape(c.username),
      csvEscape(c.email),
      csvEscape(c.role),
      csvEscape(c.orderCount),
      csvEscape(c.totalSpent.toFixed(2)),
    ])
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'logycommerce-customers.csv'
    link.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${target.length} customer record(s).`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-navy">Customers</h1>
          <p className="text-sm text-brand-slate">
            Live account records enriched with order activity.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadData} className="rounded-lg">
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

      {usersError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-crimson">
          Failed to load customers: {usersError}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, or role..."
            className="pl-9 rounded-lg border-slate-200"
          />
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox checked={allVisibleSelected} onCheckedChange={toggleAllVisible} />
                </TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Orders</TableHead>
                <TableHead className="text-right">Total Spent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usersStatus === 'loading' && customerRows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-brand-slate">
                    Loading customers...
                  </TableCell>
                </TableRow>
              ) : paginatedCustomers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-brand-slate">
                    {searchQuery
                      ? 'No customers match your search.'
                      : 'No customer accounts found in the backend yet.'}
                  </TableCell>
                </TableRow>
              ) : (
                paginatedCustomers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedIds.includes(customer.id)}
                        onCheckedChange={() => toggleCustomer(customer.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium text-brand-navy">
                      {customer.username}
                    </TableCell>
                    <TableCell className="text-brand-slate">{customer.email}</TableCell>
                    <TableCell className="text-brand-slate capitalize">{customer.role}</TableCell>
                    <TableCell className="text-right tabular-nums">{customer.orderCount}</TableCell>
                    <TableCell className="text-right tabular-nums font-medium text-brand-navy">
                      {formatPrice(customer.totalSpent)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="text-sm text-brand-slate tabular-nums">
            {filteredCustomers.length} customer{filteredCustomers.length === 1 ? '' : 's'}
            {selectedIds.length > 0 ? ` · ${selectedIds.length} selected` : ''}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <span className="text-xs text-brand-slate px-2 tabular-nums">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
