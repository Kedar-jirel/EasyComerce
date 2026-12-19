'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { toast } from 'sonner'

interface StoreSettings {
  storeName: string
  supportEmail: string
  currency: string
  shippingCharge: number
  enableCod: boolean
  enableCardPayments: boolean
  apiBaseUrl: string
}

const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'LogyCommerce',
  supportEmail: 'support@logycommerce.com',
  currency: 'Rs. (NPR)',
  shippingCharge: 10,
  enableCod: true,
  enableCardPayments: true,
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://a22d-27-34-64-45.ngrok-free.app/api',
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('logycommerce_settings')
      if (saved) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) })
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      localStorage.setItem('logycommerce_settings', JSON.stringify(settings))
      toast.success('Store preferences saved.')
    } catch {
      toast.error('Failed to save store preferences.')
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-navy">Store Settings</h1>
        <p className="text-sm text-brand-slate mt-1">
          Manage your LogyCommerce storefront identity, currency, and checkout preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="storeName">Store Name</Label>
            <Input
              id="storeName"
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
              className="rounded-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="supportEmail">Support Email</Label>
            <Input
              id="supportEmail"
              type="email"
              value={settings.supportEmail}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              className="rounded-lg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currency">Default Currency</Label>
            <Input
              id="currency"
              value={settings.currency}
              readOnly
              className="rounded-lg bg-slate-50 text-brand-slate"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="shippingCharge">Flat Shipping Charge (Rs.)</Label>
            <Input
              id="shippingCharge"
              type="number"
              min={0}
              value={settings.shippingCharge}
              onChange={(e) =>
                setSettings({ ...settings, shippingCharge: Number(e.target.value) || 0 })
              }
              className="rounded-lg tabular-nums"
            />
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <Label htmlFor="apiBaseUrl">Active API Base URL</Label>
          <Input
            id="apiBaseUrl"
            value={settings.apiBaseUrl}
            readOnly
            className="rounded-lg bg-slate-50 text-brand-slate font-mono text-xs"
          />
          <p className="text-xs text-brand-slate">
            Configured via the NEXT_PUBLIC_API_URL environment variable.
          </p>
        </div>

        <div className="space-y-4 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-brand-navy">Cash on Delivery (COD)</p>
              <p className="text-xs text-brand-slate">Allow shoppers to pay upon order arrival.</p>
            </div>
            <Switch
              checked={settings.enableCod}
              onCheckedChange={(checked) => setSettings({ ...settings, enableCod: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-brand-navy">Credit / Debit Card Payments</p>
              <p className="text-xs text-brand-slate">Enable Stripe card payments when API keys are set.</p>
            </div>
            <Switch
              checked={settings.enableCardPayments}
              onCheckedChange={(checked) =>
                setSettings({ ...settings, enableCardPayments: checked })
              }
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button
            type="submit"
            className="bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg px-6"
          >
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  )
}
