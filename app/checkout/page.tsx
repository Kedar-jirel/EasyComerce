'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import Footer from '../components/Footer'
import { StripePaymentForm } from '../components/StripePaymentForm'
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useSelector } from 'react-redux'
import { RootState } from '../store/store'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function Checkout() {
  const router = useRouter()
  const cart = useSelector((state: RootState) => state.cart);


  // const { cart, clearCart } = useCart()
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  })
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card')

  let  subtotal = 0;
  

  if (Array.isArray(cart.cart?.items) && cart.cart.items.length > 0) {
    subtotal = cart.cart.items.reduce((total, item) => {
        if (item && typeof item.product.price === 'number' && typeof item.quantity === 'number') {
            return total + item.product.price * item.quantity;
        }
        return total; // Skip invalid items
    }, 0);
} else {
    console.log('Cart is empty, undefined, or not an array.');
}
  
  const shippingCharge = 10 // Fixed shipping charge for this example
  const total = subtotal + shippingCharge

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setShippingInfo(prev => ({ ...prev, [name]: value }))
  }

  const handlePaymentMethodChange = (value: 'card' | 'cash') => {
    setPaymentMethod(value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (paymentMethod === 'cash') {
      // Handle cash on delivery
      console.log('Order submitted for cash on delivery:', { cart, shippingInfo, total })
      // clearCart()
      alert('Thank you for your order! You will pay on delivery.')
      router.push('/')
    }
    // For card payments, the submission is handled in StripePaymentForm
  }

  const handlePaymentSuccess = () => {
    console.log('Payment successful')
    // clearCart()
    alert('Thank you for your order! Payment successful.')
    router.push('/')
  }

  return (
    <div className="min-h-screen flex flex-col">

      <main className="flex-grow container mx-auto px-4 py-8">
        <Link href="/cart" className="flex items-center text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft size={20} className="mr-2" />
          Back to Cart
        </Link>
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    type="text"
                    id="fullName"
                    name="fullName"
                    className='rounded-[4px]'
                    value={shippingInfo.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    type="text"
                    id="address"
                    name="address"
                    className='rounded-[4px]'
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    type="text"
                    id="city"
                    name="city"
                    className='rounded-[4px]'
                    value={shippingInfo.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input
                    type="text"
                    id="country"
                    name="country"
                    className='rounded-[4px]'
                    value={shippingInfo.country}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    className='rounded-[4px]'
                    value={shippingInfo.postalCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
              {!cart.cart?.items || cart.cart.items.length === 0  ? (
          <div>
          Your cart is empty
          </div>
        ) :cart.cart?.items.map((item) => (
                  <div key={item.product.id} className="flex justify-between">
                    <span>{item.product.name} x {item.quantity}</span>
                    <span>${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${shippingCharge.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold mt-2">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col items-stretch">
              <div className="mb-4">
                <h3 className="font-semibold mb-2">Payment Method</h3>
                <RadioGroup value={paymentMethod} onValueChange={handlePaymentMethodChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card">Credit/Debit Card</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash">Cash on Delivery</Label>
                  </div>
                </RadioGroup>
              </div>
              {paymentMethod === 'card' ? (
                <Elements stripe={stripePromise}>
                  <StripePaymentForm amount={total} onSuccess={handlePaymentSuccess} />
                </Elements>
              ) : (
                <Button className="mt-4  bg-blue-600 hover:bg-blue-700 text-white rounded-[6px] px-10" onClick={handleSubmit}>Place Order (Cash on Delivery)</Button>
              )}
            </CardFooter>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}

