import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getForYouProducts } from '../services/api';
import { Product } from './productsSlice';

interface ForYouProductsState {
  products: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ForYouProductsState = {
  products: [],
  status: 'loading',
  error: null,
};

export const fetchForYouProducts = createAsyncThunk('forYouProducts/fetchForYouProducts', async (category: string) => {
  const response = await getForYouProducts(category);
  return response;
});

const forYouProductsSlice = createSlice({
  name: 'forYouProducts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchForYouProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchForYouProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.status = 'succeeded';
        state.products = action.payload;
      })
      .addCase(fetchForYouProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch For You products';
      });
  },
});

export default forYouProductsSlice.reducer;
