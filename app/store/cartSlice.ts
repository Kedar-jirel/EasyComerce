import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { getCart, addToYourCart, updateCartItem, removeFromCart } from '../services/api';
import { Product } from './productsSlice';

export interface CartItemType{
  product: Product; // Product object, using the Product class
  quantity: number; 
}

export interface Cart {
  id: string;
  userId: string;
  items: CartItemType[];
}

interface CartState {
  cart: Cart | null;
  status: 'loading' | 'succeeded' | 'failed'
  error: string | null;
}

const initialState: CartState = {
  cart: {
    id: '',
    userId: '',
    items: [],
  },
  status: 'loading',
  error: null,
};

export const fetchCart = createAsyncThunk('cart/fetchCart', async () => {
  const cart = await getCart();
  return cart;
});

export const addItemToCart = createAsyncThunk(
  'cart/addItemToCart',
  async ({ productId, quantity }: { productId: string; quantity: number }) => {
    const updatedCart = await addToYourCart(productId, quantity);
    return updatedCart;
  }
);

export const updateItemInCart = createAsyncThunk('cart/updateItemInCart', async ({ productId, quantity }: { productId: string; quantity: number }) => {
  const updatedCart = await updateCartItem(productId, quantity);
  return updatedCart;
});

export const removeItemFromCart = createAsyncThunk('cart/removeItemFromCart', async (productId: string) => {
  const updatedCart = await removeFromCart(productId);
  return updatedCart;
});

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: (state) => {
      state.cart = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || 'Failed to fetch cart';
      })
      .addCase(addItemToCart.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(updateItemInCart.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        state.cart = action.payload;
      });
  },
});

export const { clearCart } = cartSlice.actions;

export default cartSlice.reducer;
