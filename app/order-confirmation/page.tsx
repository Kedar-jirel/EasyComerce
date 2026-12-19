'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Package, MapPin, CreditCard, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Footer from '../components/Footer'
import { formatPrice } from '@/lib/format'

interface OrderReceiptItem {
  name: string
  quantity: number
  price: number
}

interface OrderReceipt {
  orderId: string
  date: string
  paymentMethod: 'card' | 'cash'
  shippingDetails: {
    fullName: string
    contactNumber: string
    address: string
    city: string
    country: string
    postalCode: string
  }
  items: OrderReceiptItem[]
  subtotal: number
  shippingCharge: number
  total: number
}

export default function OrderConfirmationPage() {
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('lastOrder')
      if (saved) {
        setReceipt(JSON.parse(saved))
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setLoaded(true)
    }
  }, [])

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-brand-slate text-sm">Loading order summary...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-grow container mx-auto px-4 sm:px-6 py-12 max-w-3xl">
        {!receipt ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
            <Package className="mx-auto text-brand-slate" size={40} />
            <h1 className="font-display text-2xl font-bold text-brand-navy">No recent order found</h1>
            <p className="text-sm text-brand-slate max-w-md mx-auto">
              Once you complete a checkout, your order receipt and delivery details will appear here.
            </p>
            <div className="pt-2">
              <Link href="/">
                <Button className="bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg px-6">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-emerald-600" size={30} />
              </div>
              <p className="text-xs font-medium text-emerald-700 mb-1">Order Confirmed</p>
              <h1 className="font-display text-3xl font-bold text-brand-navy mb-2">
                Thank you for your order
              </h1>
              <p className="text-sm text-brand-slate">
                Order <span className="font-semibold text-brand-navy tabular-nums">#{receipt.orderId}</span> · Placed on {receipt.date}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <div className="flex items-center gap-2 text-brand-navy font-display font-semibold mb-2">
                  <MapPin size={18} className="text-brand-vermilion" />
                  <h2>Shipping Address</h2>
                </div>
                <p className="text-sm font-medium text-brand-navy">{receipt.shippingDetails.fullName}</p>
                <p className="text-sm text-brand-slate">{receipt.shippingDetails.address}</p>
                <p className="text-sm text-brand-slate">
                  {receipt.shippingDetails.city}, {receipt.shippingDetails.country} {receipt.shippingDetails.postalCode}
                </p>
                <p className="text-sm text-brand-slate tabular-nums">Phone: {receipt.shippingDetails.contactNumber}</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
                <div className="flex items-center gap-2 text-brand-navy font-display font-semibold mb-2">
                  <CreditCard size={18} className="text-brand-vermilion" />
                  <h2>Payment & Delivery</h2>
                </div>
                <p className="text-sm text-brand-slate">
                  Method:{' '}
                  <span className="font-medium text-brand-navy">
                    {receipt.paymentMethod === 'cash' ? 'Cash on Delivery' : 'Credit / Debit Card'}
                  </span>
                </p>
                <p className="text-sm text-brand-slate">
                  Status: <span className="font-medium text-brand-navy">Preparing shipment</span>
                </p>
                <p className="text-sm text-brand-slate">
                  Total Paid:{' '}
                  <span className="font-semibold text-brand-navy tabular-nums">
                    {formatPrice(receipt.total)}
                  </span>
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="font-display text-lg font-semibold text-brand-navy mb-4">Order Summary</h2>
              <div className="divide-y divide-slate-100">
                {receipt.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-medium text-brand-navy">{item.name}</p>
                      <p className="text-xs text-brand-slate tabular-nums">Qty {item.quantity}</p>
                    </div>
                    <span className="font-medium text-brand-navy tabular-nums">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 mt-3 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-brand-slate">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(receipt.subtotal)}</span>
                </div>
                <div className="flex justify-between text-brand-slate">
                  <span>Shipping</span>
                  <span className="tabular-nums">{formatPrice(receipt.shippingCharge)}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-brand-navy pt-2 border-t border-slate-100">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(receipt.total)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/">
                <Button className="bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg px-6 h-11 font-semibold">
                  Continue Shopping
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="outline" className="border-slate-300 text-brand-navy rounded-lg px-6 h-11">
                  View Profile
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
