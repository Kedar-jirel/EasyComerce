import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getSimilarProducts } from '../services/api';
import { Product } from './productsSlice';

interface SimilarProductsState {
  products: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: SimilarProductsState = {
  products: [],
  status: 'idle',
  error: null,
};

export const fetchSimilarProducts = createAsyncThunk(
  'similarProducts/fetchSimilarProducts',
  async ({ productId, category }: { productId: String; category: string }) => {
    const response = await getSimilarProducts(category);
    return response;
  }
);

const similarProductsSlice = createSlice({
  name: 'similarProducts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSimilarProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSimilarProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.status = 'succeeded';
        state.products = action.payload;
      })
      .addCase(fetchSimilarProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch similar products';
      });
  },
});

export default similarProductsSlice.reducer;
