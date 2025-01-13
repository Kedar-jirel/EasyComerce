import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getOrders} from '../services/api';
import { Cart } from './cartSlice';


interface CartState {
  orders: Cart[];
  status: 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CartState = {
  orders: [],
  status: 'loading',
  error: null,
};

export const fetchAllOrders = createAsyncThunk('cart/fetchCart', async () => {
  const cart = await getOrders();
  return cart;
});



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
        state.status = 'succeeded';
        // state.orders = [...action.payload]; // Ensures Immer compatibility
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch cart';
      });
  }
  
});

export const { clearCart } = orderSlice.actions;

export default orderSlice.reducer;
