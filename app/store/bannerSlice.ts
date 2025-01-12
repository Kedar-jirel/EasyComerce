import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getBannerByCategory } from '../services/api';

export interface Banner {
  title: string;
  description: string;
  buttonText: string;
  image: string;
}

interface BannerState {
  data: Banner | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: BannerState = {
  data: null,
  status: 'idle',
  error: null,
};

export const fetchBannerByCategory = createAsyncThunk(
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
      .addCase(fetchBannerByCategory.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchBannerByCategory.fulfilled, (state, action: PayloadAction<Banner>) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchBannerByCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch banner';
      });
  },
});

export default bannerSlice.reducer;

