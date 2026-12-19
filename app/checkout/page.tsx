'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import Footer from '../components/Footer'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store/store'
import { clearCart, fetchAllCarts } from '../store/cartSlice'
import { processCheckout, resetCheckoutStatus } from '../store/checkoutSlice'
import { StripePaymentForm } from '../components/StripePaymentForm'
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import CheckoutWarningDialog from '../components/CheckoutWarningDialog'
import { toast } from 'sonner'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '@/lib/format'

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

export default function Checkout() {
  const router = useRouter()
  const { user } = useAuth()

  const dispatch = useDispatch<AppDispatch>()
  const cart = useSelector((state: RootState) => state.cart.cart)
  const { status: checkoutStatus, error: checkoutError } = useSelector((state: RootState) => state.checkout)
  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.username??"",
    address: '',
    city: '',
    country: '',
    postalCode: '',
    contactNumber: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card')
  const [isWarningOpen, setIsWarningOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false);


  const subtotal = cart?.items.reduce((total, item) => total + item.product.price * item.quantity, 0)
  const shippingCharge = 10 // Fixed shipping charge for this example
  const total = (subtotal??0) + shippingCharge

  useEffect(() => {
    if (checkoutStatus === 'succeeded') {
      dispatch(clearCart())
      toast.success('Order placed successfully!')
      router.push('/order-confirmation')
      dispatch(resetCheckoutStatus())
    }
    if (checkoutStatus === 'failed') {
      toast.error(`Checkout failed: ${checkoutError}`)
      dispatch(resetCheckoutStatus())
    }
  }, [checkoutStatus, checkoutError, dispatch, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setShippingInfo(prev => ({ ...prev, [name]: value }))
  }


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !shippingInfo.fullName.trim() ||
      !shippingInfo.contactNumber.trim() ||
      !shippingInfo.address.trim() ||
      !shippingInfo.city.trim() ||
      !shippingInfo.country.trim() ||
      !shippingInfo.postalCode
    ) {
      toast.error("Please fill out all required shipping fields.");
      return;
    }
    setIsWarningOpen(true);
  };

  const handlePaymentSuccess = () => {
    console.log('Payment successful')
    handleCheckoutConfirm()
  }

  const handleCheckoutConfirm = async () => {
    setIsSubmitting(true);
  
    try {
      // Validate shippingInfo and priceDetails before proceeding
      if (!shippingInfo.fullName || !shippingInfo.address || !shippingInfo.city || !shippingInfo.country) {
        throw new Error("Shipping details are incomplete. Please fill all fields.");
      }
  
      if (!subtotal || !paymentMethod) {
        throw new Error("Price details are incomplete. Please check the total price and payment method.");
      }

      const postalCode = Number(shippingInfo.postalCode);
      const contactNumber = Number(shippingInfo.contactNumber);
  
      if (isNaN(postalCode) || isNaN(contactNumber)) {
        throw new Error("Postal Code and Contact Number must be valid numbers.");
      }
  
      const result = await dispatch(
        processCheckout({
          cartId: cart?.id,
          shippingDetails: {
            fullName: shippingInfo.fullName,
            address: shippingInfo.address,
            city: shippingInfo.city,
            country: shippingInfo.country,
            postalCode: postalCode,
            contactNumber: contactNumber,
          },
          priceDetails: {
            totalPrice: subtotal,
            shippingCharge: shippingCharge,
            paymentMethod: paymentMethod,
          },
        })).unwrap();

      try {
        sessionStorage.setItem(
          'lastOrder',
          JSON.stringify({
            orderId: result?.id || `LC-${Date.now().toString().slice(-6)}`,
            date: new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            }),
            paymentMethod,
            shippingDetails: { ...shippingInfo },
            items: (cart?.items || []).map((item) => ({
              name: item.product.name,
              quantity: item.quantity,
              price: item.product.price,
            })),
            subtotal,
            shippingCharge,
            total,
          })
        );
      } catch {
        // Ignore storage write errors
      }

      // Reset shippingInfo state
      setShippingInfo({
        fullName: user?.username??'',
        address: '',
        city: '',
        country: '',
        postalCode: '',
        contactNumber: '',
      });
  
      // Fetch all carts after successful checkout
      dispatch(fetchAllCarts());
    } catch (error) {
      toast.error(`Failed to complete checkout: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentMethodChange = (value: 'card' | 'cash') => {
    setPaymentMethod(value)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8">
        <Link href="/cart" className="inline-flex items-center text-brand-slate hover:text-brand-navy mb-4 text-sm font-medium">
          <ArrowLeft size={20} className="mr-2" />
          Back to Cart
        </Link>
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
           <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
            <CardContent>
              <div>
              <div>
                  <Label htmlFor="fullName">Full Name<span className='text-red-500 text-[12px]'>(required)</span></Label>
                  <Input
                  className='rounded-[4px]'
                   readOnly = {true}
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={shippingInfo.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className='pt-2'>
                  <Label htmlFor="contactNumber">Contact Number<span className='text-red-500 text-[12px]'>(required)</span></Label>
                  <Input
                    className='rounded-[4px]'
                    type="tel"
                    id="contactNumber"
                    name="contactNumber"
                    value={shippingInfo.contactNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className='pt-2'>
                  <Label htmlFor="address">Address<span className='text-red-500 text-[12px]'>(required)</span></Label>
                  <Input
                    className='rounded-[4px]'
                    type="text"
                    id="address"
                    name="address"
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className='pt-2'>
                  <Label htmlFor="city">City<span className='text-red-500 text-[12px]'>(required)</span></Label>
                  <Input
                    className='rounded-[4px]'
                    type="text"
                    id="city"
                    name="city"
                    value={shippingInfo.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className='pt-2'>
                  <Label htmlFor="country">Country<span className='text-red-500 text-[12px]'>(required)</span></Label>
                  <Input
                    className='rounded-[4px]'
                    type="text"
                    id="country"
                    name="country"
                    value={shippingInfo.country}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className='pt-2'>
                  <Label htmlFor="postalCode">Postal Code<span className='text-red-500 text-[12px]'>(required)</span></Label>
                  <Input
                    className='rounded-[4px]'
                    type="number"
                    id="postalCode"
                    name="postalCode"
                    value={shippingInfo.postalCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </form>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {cart?.items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span>{item.product.name} x {item.quantity}</span>
                    <span className="tabular-nums">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span className="tabular-nums">{formatPrice(shippingCharge)}</span>
                </div>
                <div className="flex justify-between font-bold mt-2">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(total)}</span>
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
              {/* {paymentMethod === 'card' ? (
                <Elements stripe={stripePromise}>
                  <StripePaymentForm
                    amount={total}
                    onSuccess={handlePaymentSuccess}
                    onProceed={handleSubmit}
                  />
                </Elements>
              ) : ( */}
                 <Button 
              onClick={handleSubmit}
              type="submit" 
              disabled={isSubmitting}
              className="w-56 h-11 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white font-semibold rounded-lg">
                {isSubmitting ? "Processing..." : "Proceed Order"}
            </Button>
              {/* // )} */}
            </CardFooter>
          </Card>
        </div>
      
      </main>
      <Footer />
      <CheckoutWarningDialog
        open={isWarningOpen}
        onOpenChange={setIsWarningOpen}
        onConfirm={handleCheckoutConfirm}
        onDismiss={() => setIsWarningOpen(false)}
      />
    </div>
  )
}

