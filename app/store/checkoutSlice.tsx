import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {checkOutOrder} from '../services/api';
import { Cart } from './cartSlice';
import { User } from './usersSlice';


export interface OrderDetail{
    id?: string,
    cartId?: String,
    cart?: Cart,
    status?: String,
    shippingDetails? : ShippingInfo,
    priceDetails?: PriceDetail,
    user?: User,
    createdAt?: string,
    updatedAt?: string,
}

export interface ShippingInfo{
    fullName?: string,
    address?: string,
    city?: string,
    country?: string,
    postalCode?: number,
    contactNumber?: number,
}

export interface  PriceDetail{
    totalPrice: number,
    shippingCharge: number,
    paymentMethod: string
}

interface CheckoutState {
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  
}

interface RootState {
    checkout: CheckoutState;
}

const initialState: CheckoutState = {
  status: 'idle',
  error: null,
};

export const processCheckout = createAsyncThunk(
  'checkout/processCheckout',
  async (orderData: OrderDetail, { rejectWithValue }) => {
    try {
      const response = await checkOutOrder(orderData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Checkout failed');
    }
  }
);


const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    resetCheckoutStatus: (state) => {
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(processCheckout.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(processCheckout.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(processCheckout.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const { resetCheckoutStatus } = checkoutSlice.actions;
export default checkoutSlice.reducer;

