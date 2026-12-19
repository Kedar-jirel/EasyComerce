'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import Footer from '../components/Footer'

const faqs = [
  {
    question: 'How do I place an order on LogyCommerce?',
    answer:
      'Browse the catalog, open any product to review its details and availability, add the quantity you need to your cart, and complete delivery details at checkout.',
  },
  {
    question: 'Which currency and payment methods are supported?',
    answer:
      'All catalog prices, cart totals, and order receipts are listed in Nepalese Rupees (Rs.). Checkout supports card payments when configured and Cash on Delivery where available.',
  },
  {
    question: 'How can I review my latest order receipt?',
    answer:
      'Immediately after checkout you are taken to a dedicated order confirmation receipt. You can also revisit your latest receipt from your Profile page while signed in.',
  },
  {
    question: 'What if I forgot my account password?',
    answer:
      'Open the Login page and select Forgot password? to request a reset link for your registered email address.',
  },
  {
    question: 'How does shipping and delivery work?',
    answer:
      'Orders are confirmed once checkout completes and move through New, On delivery, and Completed statuses as our team prepares and dispatches your shipment.',
  },
]

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-grow container mx-auto px-6 py-12 max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-slate hover:text-brand-navy mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to store
        </Link>

        <header className="mb-10 pb-8 border-b border-slate-200">
          <p className="text-xs font-medium text-brand-slate mb-2">Customer Service</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight mb-3 text-balance">
            Help Center
          </h1>
          <p className="text-brand-slate text-base leading-relaxed">
            Answers to common questions about ordering, payments, shipping, and account access on LogyCommerce.
          </p>
        </header>

        <section aria-labelledby="faq-heading" className="mb-12">
          <h2 id="faq-heading" className="font-display text-xl font-semibold text-brand-navy mb-4">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-brand-vermilion transition-colors"
                  >
                    <span className="font-medium text-brand-navy text-base">{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-brand-slate transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-brand-slate leading-relaxed pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-brand-navy">
              Need help with your account or cart?
            </h2>
            <p className="text-sm text-brand-slate mt-1">
              Jump directly to your profile, cart, or checkout page.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/profile"
              className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 text-brand-navy hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              My Profile
            </Link>
            <Link
              href="/cart"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-navy text-white hover:bg-brand-navy-light transition-colors whitespace-nowrap"
            >
              View Cart
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
