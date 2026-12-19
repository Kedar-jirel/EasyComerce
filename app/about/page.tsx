import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Footer from '../components/Footer'

const commitments = [
  {
    index: '01.',
    title: 'Transparent Pricing in Rs.',
    body: 'Every product price, shipping charge, and order receipt is displayed consistently in Nepalese Rupees with no hidden conversion surprises at checkout.',
  },
  {
    index: '02.',
    title: 'Verified Catalog Details',
    body: 'We pair clear product descriptions, stock visibility, and customer ratings so you can evaluate items accurately before adding them to your cart.',
  },
  {
    index: '03.',
    title: 'Reliable Order Fulfillment',
    body: 'Orders move through clearly tracked stages from confirmation through dispatch and delivery, backed by itemized receipts for every purchase.',
  },
]

export default function AboutPage() {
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
          <p className="text-xs font-medium text-brand-slate mb-2">Company</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight mb-4 text-balance">
            About LogyCommerce
          </h1>
          <p className="text-brand-slate text-base leading-relaxed">
            LogyCommerce is a modern online storefront engineered by Logynix Technologies to make discovering everyday essentials, electronics, fashion, and home goods fast and straightforward.
          </p>
        </header>

        <section className="space-y-4 mb-12 text-brand-slate text-[15px] leading-relaxed">
          <p>
            Our focus is simplicity: fast category browsing, clear product pages, predictable checkout, and an operational console that keeps inventory, orders, and customer records aligned with live store activity.
          </p>
          <p>
            Rather than cluttering every page with competing popups and confusing currency symbols, LogyCommerce standardizes shopping around Nepalese Rupees (Rs.) and clean, readable layouts across desktop and mobile devices.
          </p>
        </section>

        <section id="quality-guarantee" className="pt-8 border-t border-slate-200 scroll-mt-24">
          <p className="text-xs font-medium text-brand-slate mb-2">Our Standard</p>
          <h2 className="font-display text-2xl font-bold text-brand-navy mb-6">
            Quality Guarantee
          </h2>
          <div className="divide-y divide-slate-200">
            {commitments.map((item) => (
              <div key={item.index} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                <span className="sm:col-span-1 text-sm font-semibold text-brand-vermilion tabular-nums">
                  {item.index}
                </span>
                <div className="sm:col-span-11">
                  <h3 className="font-display text-base font-semibold text-brand-navy mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-slate leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="px-5 py-2.5 text-sm font-medium rounded-lg bg-brand-navy text-white hover:bg-brand-navy-light transition-colors"
          >
            Explore Catalog
          </Link>
          <Link
            href="/help"
            className="text-sm font-medium text-brand-vermilion hover:text-brand-vermilion-dark"
          >
            Visit Help Center
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
