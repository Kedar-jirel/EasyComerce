import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Footer from '../components/Footer'

const terms = [
  {
    title: '1. Accounts & Accuracy',
    body: 'When creating a LogyCommerce account, you agree to provide accurate contact and delivery information and to keep your login credentials confidential.',
  },
  {
    title: '2. Pricing & Availability',
    body: 'All product prices are listed in Nepalese Rupees (Rs.). Stock counts and item availability may update as orders are confirmed.',
  },
  {
    title: '3. Orders & Receipts',
    body: 'Placing an order generates a confirmation receipt summarizing the items, delivery address, shipping charge, and payment method selected at checkout.',
  },
  {
    title: '4. Acceptable Use',
    body: 'Storefront and administrative tools may only be used for lawful shopping and authorized store management. Unauthorized attempts to access restricted admin routes are prohibited.',
  },
  {
    title: '5. Policy Updates',
    body: 'LogyCommerce may update these terms as new storefront features and payment methods are introduced. Continued use of the store indicates acceptance of the latest terms.',
  },
]

export default function TermsPage() {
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
          <p className="text-xs font-medium text-brand-slate mb-2">
            Legal · Last updated December 2026
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy tracking-tight mb-3 text-balance">
            Terms &amp; Conditions
          </h1>
          <p className="text-brand-slate text-base leading-relaxed">
            The standard terms that apply when browsing, creating an account, or placing orders on LogyCommerce.
          </p>
        </header>

        <div className="space-y-8">
          {terms.map((item) => (
            <section key={item.title}>
              <h2 className="font-display text-xl font-semibold text-brand-navy mb-2">
                {item.title}
              </h2>
              <p className="text-[15px] text-brand-slate leading-relaxed">{item.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 text-sm text-brand-slate flex flex-wrap gap-6">
          <Link href="/privacy" className="text-brand-vermilion hover:text-brand-vermilion-dark font-medium">
            Privacy &amp; Security
          </Link>
          <Link href="/signup" className="hover:text-brand-navy font-medium">
            Create Account
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
