import { CartItemType } from '@/app/store/cartSlice';
import React, { useEffect, useState } from 'react';
import {Trash2 } from 'lucide-react'
import { useSelector } from 'react-redux';
import { formatPrice } from '@/lib/format';

const CartItem = ({ 
  item, 
  handleQuantityChange, 
  handleRemoveFromCart 
}: {
  item: CartItemType;
  handleQuantityChange: (productId: string, quantity: number) => void;
  handleRemoveFromCart: (productId: string) => void;
}) => {


 const [quantity, setQuantity] = useState(item.quantity??0);
 const [isMounted, setIsMounted] = useState(false);


 const onQuantityUpdated = (productId:string, quantity: number) => {
   setQuantity(quantity);
   handleQuantityChange(productId,quantity);
  }

  useEffect(() => {
    setIsMounted(true);
  }, [])

  if (!isMounted) {
    return null; // Prevents server-side content mismatch during SSR hydration
  }

  return (
    <div className="flex items-center justify-between border-b pb-4">
      <div className="flex items-center space-x-4">
        <img
          src={item.product.image || '/placeholder.svg'}
          alt={item.product.name}
          className="w-20 h-20 object-cover rounded-[6px]"
        >
          </img>
        <div>
          <h2 className="text-lg font-semibold">{item.product?.name??""}</h2>
          <p className="text-brand-slate text-sm tabular-nums">{formatPrice(item.product?.price)}</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      min="1"
                      value={quantity??0}
                      onChange={(e) => {
                        onQuantityUpdated(item.product.id!, parseInt(e.target.value))
                      }}
                      className="border rounded px-2 py-1 w-16 text-center"
                    />
                    <button
                      onClick={()=>{
                        console.log(item.product);
                        handleRemoveFromCart(item.product.id!);
                      }}
                      aria-label={`Remove ${item.product?.name ?? 'item'} from cart`}
                      className="text-brand-crimson hover:opacity-80">
                      <Trash2 size={20} />
                    </button>
     </div>
                
    </div>
  );
};

export default CartItem;