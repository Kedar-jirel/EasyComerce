'use client'

import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/app/store/store'
import { fetchAllOrders } from '@/app/store/orderSlice'
import { fetchProducts } from '@/app/store/productsSlice'
import { fetchUsers } from '@/app/store/usersSlice'
import { formatPrice } from '@/lib/format'
import AllOrders from './tab/all/page'

const tabs = ['All', 'New', 'On delivery', 'Completed', 'Canceled']

export default function AdminOrders() {
  const dispatch = useDispatch<AppDispatch>()
  const [activeTab, setActiveTab] = useState('All')

  const orders = useSelector((state: RootState) => state.orders.orders)
  const products = useSelector((state: RootState) => state.products.list)
  const users = useSelector((state: RootState) => state.users.list)

  useEffect(() => {
    dispatch(fetchAllOrders('All'))
    dispatch(fetchProducts())
    dispatch(fetchUsers())
  }, [dispatch])

  const totalRevenue = useMemo(
    () =>
      orders.reduce(
        (sum, order) =>
          sum +
          Number(order.priceDetails?.totalPrice ?? 0) +
          Number(order.priceDetails?.shippingCharge ?? 0),
        0
      ),
    [orders]
  )

  const cards = [
    { title: 'Total Order Value', value: formatPrice(totalRevenue), note: 'From live orders' },
    { title: 'Total Orders', value: orders.length.toLocaleString('en-NP'), note: 'All statuses' },
    { title: 'Catalog Products', value: products.length.toLocaleString('en-NP'), note: 'Live items' },
    { title: 'Total Users', value: users.length.toLocaleString('en-NP'), note: 'Registered accounts' },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.title} className="p-5 bg-white border border-slate-200 rounded-xl">
            <h3 className="text-sm font-medium text-brand-slate">{card.title}</h3>
            <div className="mt-2 text-2xl font-bold text-brand-navy tabular-nums">
              {card.value}
            </div>
            <p className="mt-1 text-xs text-slate-400">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
              activeTab === tab
                ? 'bg-brand-navy text-white'
                : 'bg-slate-100 text-brand-slate hover:bg-slate-200 hover:text-brand-navy'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 p-4 rounded-xl">
        <AllOrders type={activeTab} />
      </div>
    </div>
  )
}
