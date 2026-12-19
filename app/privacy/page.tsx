import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Footer from '../components/Footer'

const sections = [
  {
    id: 'information',
    title: 'Information We Collect',
    body: 'When you create an account, add items to your cart, or submit an order, we store the details needed to fulfill your request—such as your name, email address, shipping address, contact number, and order history.',
  },
  {
    id: 'usage',
    title: 'How We Use Your Information',
    body: 'Your account and shipping information is used strictly to authenticate your session, prepare and deliver orders, generate receipts, display relevant catalog recommendations, and assist you with support inquiries.',
  },
  {
    id: 'security',
    title: 'Security & Session Protection',
    body: 'Authenticated requests use bearer access tokens scoped to your session, and sensitive payment processing is handled through dedicated payment providers rather than storing raw card details inside the storefront.',
  },
  {
    id: 'controls',
    title: 'Your Account Controls',
    body: 'You can review your active account details on your Profile page and sign out at any time to clear your session credentials from the browser.',
  },
]

export default function PrivacyPage() {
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
            Privacy &amp; Security
          </h1>
          <p className="text-brand-slate text-base leading-relaxed">
            How LogyCommerce handles customer accounts, order records, and session security.
          </p>
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-xl font-semibold text-brand-navy mb-2">
                {section.title}
              </h2>
              <p className="text-[15px] text-brand-slate leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 text-sm text-brand-slate flex flex-wrap gap-6">
          <Link href="/terms" className="text-brand-vermilion hover:text-brand-vermilion-dark font-medium">
            Read Terms &amp; Conditions
          </Link>
          <Link href="/help" className="hover:text-brand-navy font-medium">
            Help Center
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
