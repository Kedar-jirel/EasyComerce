'use client'

import { AlertCircle, CheckCircle2, X } from 'lucide-react'

interface AuthAlertProps {
  variant?: 'error' | 'success'
  title?: string
  message: string
  details?: string[]
  onDismiss?: () => void
}

export default function AuthAlert({
  variant = 'error',
  title,
  message,
  details,
  onDismiss,
}: AuthAlertProps) {
  const isError = variant === 'error'

  return (
    <div
      role="alert"
      aria-live={isError ? 'assertive' : 'polite'}
      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-all ${
        isError
          ? 'border-red-200 border-l-4 border-l-brand-crimson bg-red-50/80 text-red-900'
          : 'border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50/80 text-emerald-900'
      }`}
    >
      {isError ? (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
      )}
      <div className="min-w-0 flex-1 space-y-1">
        {title && (
          <p
            className={`text-sm font-semibold leading-tight ${
              isError ? 'text-brand-crimson' : 'text-emerald-800'
            }`}
          >
            {title}
          </p>
        )}
        <p className="leading-relaxed break-words">{message}</p>
        {details && details.length > 0 && (
          <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs opacity-90">
            {details.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className={`shrink-0 rounded-md p-0.5 transition-colors ${
            isError
              ? 'text-red-500 hover:bg-red-100 hover:text-brand-crimson'
              : 'text-emerald-600 hover:bg-emerald-100 hover:text-emerald-800'
          }`}
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
