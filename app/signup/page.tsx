'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useAuth } from '../context/AuthContext'
import { extractApiError } from '../services/api'
import AuthAlert from '../components/AuthAlert'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Lock, User, Facebook, Linkedin, Eye, EyeOff, Loader2 } from 'lucide-react'
import { toast } from 'sonner'


export default function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [error, setError] = useState('')
  const [errorDetails, setErrorDetails] = useState<string[]>([])
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [successMessage, setSuccessMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const router = useRouter()
  const { signup } = useAuth()

  const clearMessages = () => {
    if (error) setError('')
    if (errorDetails.length > 0) setErrorDetails([])
    if (successMessage) setSuccessMessage('')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    clearMessages()
    if (fieldErrors[name]) {
      setFieldErrors(prev => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearMessages()
    setFieldErrors({})

    const nextFieldErrors: Record<string, string> = {}

    if (!formData.username.trim()) {
      nextFieldErrors.username = 'Please enter your full name.'
    }

    if (!formData.email.trim()) {
      nextFieldErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextFieldErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.password) {
      nextFieldErrors.password = 'Please enter a password.'
    }

    if (!formData.confirmPassword) {
      nextFieldErrors.confirmPassword = 'Please confirm your password.'
    } else if (formData.password !== formData.confirmPassword) {
      nextFieldErrors.confirmPassword = 'Passwords do not match.'
    }

    if (!acceptTerms) {
      nextFieldErrors.terms = 'Please accept the terms and conditions to continue.'
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors)
      const values = Object.values(nextFieldErrors)
      setError(
        values.length === 1
          ? values[0]
          : 'Please check the highlighted fields below and try again.'
      )
      return
    }

    setIsSubmitting(true)
    try {
      const result = await signup(
        formData.username.trim(),
        formData.email.trim(),
        formData.password
      )
      const msg = result.message || 'Your account has been created successfully.'
      setSuccessMessage(msg)
      toast.success(msg)

      if (result.requiresLogin) {
        setTimeout(() => router.push('/login'), 1200)
      } else {
        const target = result.role === 'admin' ? '/admin' : '/'
        setTimeout(() => router.push(target), 600)
      }
    } catch (err) {
      const parsed = extractApiError(err, 'Unable to create your account. Please try again.')
      setError(parsed.message)
      setErrorDetails(parsed.details)
      if (Object.keys(parsed.fieldErrors).length > 0) {
        setFieldErrors(parsed.fieldErrors)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Image */}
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
            <h2 className="font-display text-4xl font-bold leading-tight">
              Discover deals, shop smarter.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Create your account to unlock faster checkout, order tracking, and curated picks.
            </p>
          </div>
          <p className="text-xs text-slate-400">Powered by Logynix Technologies</p>
        </div>
      </div>

      {/* Right side - Signup form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 bg-white">
        <div className="max-w-md w-full mx-auto">
          {/* Logo and Welcome text */}
          <div className="mb-8">
            <div className="flex items-center gap-2.5 mb-6">
              <Image
                src="/assets/aistudio/c4c72ee8-5f15-483b-ae97-ebdfb4b52ee6_cee175d7.png"
                alt="LogyCommerce logo"
                width={36}
                height={36}
                className="rounded-lg object-contain border border-slate-200"
              />
              <span className="font-display text-xl font-bold text-brand-navy">
                Logy<span className="text-brand-gradient">Commerce</span>
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold text-brand-navy mb-2">
              Create your account
            </h1>
            <p className="text-brand-slate text-sm">
              Join LogyCommerce for hassle-free shopping.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {error && (
              <AuthAlert
                variant="error"
                title="Couldn’t create account"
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
                title="Account created"
                message={successMessage}
              />
            )}

            <div className="space-y-4">
              <div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type="text"
                    name="username"
                    placeholder="Full Name"
                    value={formData.username}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.username)}
                    disabled={isSubmitting}
                    className={`pl-10 rounded-lg ${
                      fieldErrors.username
                        ? 'border-brand-crimson focus-visible:ring-brand-crimson/20'
                        : 'border-slate-200'
                    }`}
                    required
                  />
                </div>
                {fieldErrors.username && (
                  <p className="mt-1.5 text-xs text-brand-crimson">{fieldErrors.username}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    disabled={isSubmitting}
                    className={`pl-10 rounded-lg ${
                      fieldErrors.email
                        ? 'border-brand-crimson focus-visible:ring-brand-crimson/20'
                        : 'border-slate-200'
                    }`}
                    required
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs text-brand-crimson">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.password)}
                    disabled={isSubmitting}
                    className={`pl-10 pr-10 rounded-lg ${
                      fieldErrors.password
                        ? 'border-brand-crimson focus-visible:ring-brand-crimson/20'
                        : 'border-slate-200'
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-navy transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1.5 text-xs text-brand-crimson">{fieldErrors.password}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.confirmPassword)}
                    disabled={isSubmitting}
                    className={`pl-10 pr-10 rounded-lg ${
                      fieldErrors.confirmPassword
                        ? 'border-brand-crimson focus-visible:ring-brand-crimson/20'
                        : 'border-slate-200'
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(prev => !prev)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-navy transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-brand-crimson">{fieldErrors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={acceptTerms}
                  disabled={isSubmitting}
                  onCheckedChange={(checked) => {
                    setAcceptTerms(checked as boolean)
                    clearMessages()
                    if (fieldErrors.terms) {
                      setFieldErrors(prev => {
                        const next = { ...prev }
                        delete next.terms
                        return next
                      })
                    }
                  }}
                />
                <label
                  htmlFor="terms"
                  className="text-sm text-gray-600 cursor-pointer"
                >
                  I accept the{' '}
                  <Link href="/terms" className="text-brand-vermilion hover:text-brand-vermilion-dark font-medium">
                    terms and conditions
                  </Link>
                </label>
              </div>
              {fieldErrors.terms && (
                <p className="mt-1.5 text-xs text-brand-crimson">{fieldErrors.terms}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 bg-brand-navy hover:bg-brand-navy-light text-white font-semibold rounded-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>

            <div className="text-center">
              <p className="text-sm text-brand-slate">
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="text-brand-vermilion hover:text-brand-vermilion-dark font-medium"
                >
                  Login here
                </Link>
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-brand-slate">
                  Or sign up with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Button
                type="button"
                variant="outline"
                className="w-full rounded-lg border-slate-200"
                onClick={() => toast.info('Facebook signup is not enabled yet.')}
              >
                <Facebook className="h-5 w-5 text-brand-navy" />
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full rounded-lg border-slate-200"
                onClick={() => toast.info('LinkedIn signup is not enabled yet.')}
              >
                <Linkedin className="h-5 w-5 text-brand-navy" />
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full rounded-[6px]"
                onClick={() => toast.info('Google signup is not enabled yet.')}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

