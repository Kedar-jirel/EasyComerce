'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Mail, ArrowLeft, Loader2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { extractApiError, forgotPassword } from '../services/api'
import AuthAlert from '../components/AuthAlert'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [errorDetails, setErrorDetails] = useState<string[]>([])
  const [successMessage, setSuccessMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setErrorDetails([])
    setSuccessMessage('')

    const trimmedEmail = email.trim()
    if (!trimmedEmail) {
      setError('Please enter your email address.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await forgotPassword(trimmedEmail)
      setSuccessMessage(response.message)
      setEmail('')
    } catch (err) {
      const parsed = extractApiError(
        err,
        'Password reset is currently unavailable on the server. Please try again later.'
      )
      setError(parsed.message)
      setErrorDetails(parsed.details)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:block lg:w-1/2 relative bg-brand-navy-gradient">
        <Image
          src="/background.png"
          alt="LogyCommerce showcase"
          fill
          className="object-cover opacity-35 mix-blend-luminosity"
        />
        <div className="relative z-10 flex flex-col justify-between h-full p-14 text-white">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-xl p-1">
              <Image
                src="/assets/aistudio/c4c72ee8-5f15-483b-ae97-ebdfb4b52ee6_cee175d7.png"
                alt="LogyCommerce icon"
                width={32}
                height={32}
                className="rounded-lg object-contain"
              />
            </div>
            <span className="font-display text-xl font-bold tracking-tight">LogyCommerce</span>
          </div>
          <div className="max-w-md space-y-3">
            <h2 className="font-display text-4xl font-bold leading-tight text-balance">
              Get back into your account quickly.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Enter the email linked to your LogyCommerce profile and we will send password recovery instructions.
            </p>
          </div>
          <p className="text-xs text-slate-400">Powered by Logynix Technologies</p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 bg-white">
        <div className="max-w-md w-full mx-auto">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-slate hover:text-brand-navy mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to login
          </Link>

          <div className="mb-8">
            <h1 className="font-display text-2xl font-bold text-brand-navy mb-2">
              Reset your password
            </h1>
            <p className="text-brand-slate text-sm leading-relaxed">
              Enter your account email and we&apos;ll send you instructions to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {error && (
              <AuthAlert
                variant="error"
                title="Couldn’t send reset link"
                message={error}
                details={errorDetails}
                onDismiss={() => {
                  setError('')
                  setErrorDetails([])
                }}
              />
            )}

            {successMessage && (
              <AuthAlert
                variant="success"
                title="Check your email"
                message={successMessage}
              />
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="email"
                placeholder="Email"
                value={email}
                disabled={isSubmitting}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                className="pl-10 rounded-lg border-slate-200"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 bg-brand-navy hover:bg-brand-navy-light text-white font-semibold rounded-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending instructions...
                </>
              ) : (
                'Send Reset Link'
              )}
            </Button>

            <div className="text-center text-sm text-brand-slate">
              Remembered your password?{' '}
              <Link
                href="/login"
                className="text-brand-vermilion hover:text-brand-vermilion-dark font-medium"
              >
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
