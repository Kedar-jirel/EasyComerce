'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Trash2 } from 'lucide-react'
import Footer from '../components/Footer'
import { useSelector, useDispatch } from 'react-redux'
import { AppDispatch,RootState } from '../store/store'
import { Button } from "@/components/ui/button"
import { removeItemFromCart, updateItemInCart, fetchAllCarts } from '../store/cartSlice'
import Shimmer from '../components/Shimmer'
import CartItem from './item/cartItem'
import { formatPrice } from '@/lib/format'

export default function Cart() {
  const cart = useSelector((state: RootState) => state.cart);
  const status = useSelector((state: RootState) => state.cart.status)
  const error = useSelector((state: RootState) => state.cart.error)
  const dispatch = useDispatch<AppDispatch>()
  const [checkoutStatus, setCheckoutStatus] = useState<string | null>(null)
  
  let  totalPrice = 0;
  
  
  if (Array.isArray(cart.cart?.items) && cart.cart.items.length > 0) {
    totalPrice = cart.cart.items.reduce((total, item) => {
        if (item && typeof item.product.price === 'number' && typeof item.quantity === 'number') {
            return total + item.product.price * item.quantity;
        }
        return total; // Skip invalid items
    }, 0);
} else {
    console.log('Cart is empty, undefined, or not an array.');
}

  const handleQuantityChange = (id: string, newQuantity: number) => {
    console.log(id);
    if (newQuantity > 0) {
      dispatch(updateItemInCart({ productId:id, quantity: newQuantity}))
    }
  }

  const handleRemoveFromCart = (id: string) => {
    dispatch(removeItemFromCart(id))
  }

  useEffect(() => {
    dispatch(fetchAllCarts())
  }, [dispatch])


  if (status === 'loading') {
    return (
      <div className="min-h-screen flex flex-col">
      <div className="flex-grow container mx-auto px-4 py-8">
            <Link href="/" className="inline-flex items-center text-brand-slate hover:text-brand-navy mb-4 text-sm font-medium">
          <ArrowLeft size={20} className="mr-2" />
          Continue Shopping
        </Link>
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      <div className=" mb-8">
        {[...Array(8)].map((_, index) => (
       <div key={index} className="flex items-center justify-between border-b pb-4">
       <div className="flex items-center space-x-4">
         <Shimmer className="w-20 h-20 rounded" /> {/* Shimmer for image */}
         <div className="space-y-2 w-40">
           <Shimmer className="h-4 w-full" /> {/* Shimmer for item name */}
           <Shimmer className="h-4 w-24" /> {/* Shimmer for price */}
         </div>
       </div>
       <div className="flex items-center space-x-4">
         <Shimmer className="w-16 h-8 rounded" /> {/* Shimmer for quantity */}
         <Shimmer className="w-8 h-8 rounded-full" /> {/* Shimmer for trash button */}
       </div>
     </div>
        ))}
      </div>
      </div>
      </div>
    );
  
  }

  if (status === 'failed') {
    return (<div>Error: {error}</div>);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-brand-slate hover:text-brand-navy mb-4 text-sm font-medium">
          <ArrowLeft size={20} className="mr-2" />
          Continue Shopping
        </Link>
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
        {!cart.cart?.items || cart.cart.items.length === 0  ? (
          <div>
          Your cart is empty
          </div>
        ) :
         (
          <>
            <div className="space-y-4">
              {cart.cart?.items.map((item, index) => (
  <CartItem
  key={index}
  item={item}
  handleQuantityChange={handleQuantityChange}
  handleRemoveFromCart={handleRemoveFromCart}
/>              ))}
            </div>
            <div className="mt-8"> 
              <p className="text-xl font-bold text-brand-navy tabular-nums">Total: {formatPrice(totalPrice)}</p>
              <Link href="/checkout">
                <Button className="mt-4 w-56 h-11 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white font-semibold rounded-lg">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </>
        )}
        {checkoutStatus && (
          <p className="mt-4 text-green-600 font-semibold">{checkoutStatus}</p>
        )}
      </div>
      <Footer />
    </div>
  )
}



