import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getImageSliders } from '../services/api';

interface ImageSlider {
  id: number;
  imageUrl: string;
  category: string;
}

interface ImageSliderState {
  sliders: ImageSlider[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ImageSliderState = {
  sliders: [],
  status: 'idle',
  error: null,
};

export const fetchImageSliders = createAsyncThunk('imageSliders/fetchImageSliders', async (category:string) => {
  const response = await getImageSliders(category);
  return response;
});

const imageSliderSlice = createSlice({
  name: 'imageSliders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchImageSliders.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchImageSliders.fulfilled, (state, action: PayloadAction<ImageSlider[]>) => {
        state.status = 'succeeded';
        state.sliders = action.payload;
      })
      .addCase(fetchImageSliders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch image sliders';
      });
  },
});

export default imageSliderSlice.reducer;
