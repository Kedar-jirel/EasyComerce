import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { addUpdateSlider, apiDeleteSlider, getImageSliders } from '../services/api';

export interface ImageSlider {
  id: string;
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


export const addSlider = createAsyncThunk(
  'slider/addSlider',
  async (sliderData: ImageSlider) => {
    const response = await addUpdateSlider(sliderData);
    return  response;
  }
);

export const fetchImageSliders = createAsyncThunk('imageSliders/fetchImageSliders', async (category:string) => {
  const response = await getImageSliders(category);
  return response;
});


export const deleteSlider = createAsyncThunk(
  'imageSliders/deleteSlider',
  async (id: string, { rejectWithValue }) => {
      await apiDeleteSlider(id);
      return id;
  }
);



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
        console.log("ReachedHereSliderFulfilled");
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
