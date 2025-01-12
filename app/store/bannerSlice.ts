import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getBannerByCategory } from '../services/api';

export interface Banner {
  id: number;
  image: string;
  title: string;
  description: string;
}

interface BannerState {
  data: Banner[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: BannerState = {
  data: [],
  status: 'idle',
  error: null,
};

export const fetchBannersByCategory = createAsyncThunk(
'banner/fetchByCategory',
  async (category: string) => {
    const response = await getBannerByCategory(category);
    return response;
  }
);

const bannerSlice = createSlice({
  name: 'banner',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBannersByCategory.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchBannersByCategory.fulfilled, (state, action: PayloadAction<Banner[]>) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchBannersByCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch banners';
      });
  },
});

export default bannerSlice.reducer;

