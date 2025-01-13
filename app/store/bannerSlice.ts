import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getBannerByCategory , addUpdateBanner, apiDeleteProduct, apiDeleteBanner} from '../services/api';

export interface Banner {
  id: "";
  image: string;
  title: string;
  category?: string
  description: string;
}

interface BannerState {
  data: Banner [];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: BannerState = {
  data: [],
  status: 'loading',
  error: null,
};


export const fetchBannersByCategory = createAsyncThunk(
'banner/fetchByCategory',
  async (category: string) => {
    const response = await getBannerByCategory(category);
    return response;
  }
);

export const fetAllBanner = createAsyncThunk(
  'banner/fetchByCategory',
    async () => {
      const response = await getBannerByCategory("All");
      return response;
    }
  );

export const addBanner = createAsyncThunk(
  'banner/addBanner',
  async (bannerData: Banner) => {
    const response = await addUpdateBanner(bannerData);
    return  response;
  }
);


export const deleteBanner = createAsyncThunk(
  'products/deleteProduct',
  async (id: string, { rejectWithValue }) => {
      await apiDeleteBanner(id);
      return id;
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

