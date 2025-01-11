import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getTrendingProducts } from '../services/api';
import { Product } from './productsSlice';

interface TrendingProductsState {
  products: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: TrendingProductsState = {
  products: [],
  status: 'loading',
  error: null,
};

export const fetchTrendingProducts = createAsyncThunk('trendingProducts/fetchTrendingProducts', async (category: string) => {
  const response = await getTrendingProducts(category);
  return response;
});

const trendingProductsSlice = createSlice({
  name: 'trendingProducts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrendingProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTrendingProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.status = 'succeeded';
        state.products = action.payload;
      })
      .addCase(fetchTrendingProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch trending products';
      });
  },
});

export default trendingProductsSlice.reducer;
