import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getOrders, updateOrderStatus} from '../services/api';
import { Cart } from './cartSlice';
import { Order } from '@stripe/stripe-js';
import { OrderDetail } from './checkoutSlice';


interface CartState {
  orders: OrderDetail[];
  status: 'idle'| 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CartState = {
  orders: [],
  status: 'idle',
  error: null,
};

export const fetchAllOrders = createAsyncThunk('cart/fetchOrder', async (status: string) => {
  const orders = await getOrders(status);
  return Array.isArray(orders) ? orders : [];
});


export const updateOrder = createAsyncThunk('orders/updateOrderStatus',async ({ orderId, status }: { orderId: string; status: string }) => {
    const response = await  updateOrderStatus(orderId, status);
    return response.data;
  }
);


export const orderSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: (state) => {
      state.orders = [];
    },

  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllOrders.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.orders = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch orders';
      });
  }
  
});


export default orderSlice.reducer;
