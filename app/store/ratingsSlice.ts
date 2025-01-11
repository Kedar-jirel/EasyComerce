import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'

export interface Comment {
  id: number
  productId: String
  user: string
  rating: number
  text: string
  date: string
}

interface RatingsState {
  comments: Comment[]
}

const initialState: RatingsState = {
  comments: [
    { id: 1, productId: "1", user: 'John Doe', rating: 5, text: 'Great product! Exactly what I was looking for.', date: '2023-05-15' },
    { id: 2, productId: "1", user: 'Jane Smith', rating: 4, text: 'Good quality, but a bit pricey.', date: '2023-05-14' },
    { id: 3, productId: "2", user: 'Mike Johnson', rating: 3, text: 'Average product. Does the job, but nothing special.', date: '2023-05-13' },
    { id: 4, productId: "3", user: 'Sarah Lee', rating: 5, text: 'Excellent product! Highly recommended.', date: '2023-05-12' },
    { id: 5, productId: "4", user: 'Tom Brown', rating: 4, text: 'Very good, but could be improved in some areas.', date: '2023-05-11' },
  ],
}

// Placeholder for getRatings and addRating functions.  Replace with your actual implementations.
const getRatings = async (productId: String): Promise<Comment[]> => {
  // Replace with your actual API call or data fetching logic
  return new Promise(resolve => setTimeout(() => resolve([{ id: 6, productId: productId, user: 'Test User', rating: 3, text: 'Test comment', date: new Date().toISOString().split('T')[0] }]), 500));
};

const addRating = async (productId: String, rating: number, comment: string): Promise<Comment> => {
  // Replace with your actual API call or data submission logic
  return new Promise(resolve => setTimeout(() => resolve({ id: 7, productId: productId, user: 'Test User', rating: rating, text: comment, date: new Date().toISOString().split('T')[0] }), 500));
};


export const fetchRatings = createAsyncThunk(
  'ratings/fetchRatings',
  async (productId: String) => {
    const ratings = await getRatings(productId);
    return ratings;
  }
);

export const submitRating = createAsyncThunk(
  'ratings/submitRating',
  async ({ productId, rating, comment }: { productId: String, rating: number, comment: string }) => {
    const newRating = await addRating(productId, rating, comment);
    return newRating;
  }
);

export const ratingsSlice = createSlice({
  name: 'ratings',
  initialState,
  reducers: {
    addComment: (state, action: PayloadAction<Omit<Comment, 'id' | 'date'>>) => {
      const newComment = {
        ...action.payload,
        id: Math.max(0, ...state.comments.map(c => c.id)) + 1,
        date: new Date().toISOString().split('T')[0],
      }
      state.comments.push(newComment)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRatings.fulfilled, (state, action) => {
        state.comments = action.payload;
      })
      .addCase(submitRating.fulfilled, (state, action) => {
        state.comments.push(action.payload);
      });
  },
})

export const { addComment } = ratingsSlice.actions

export default ratingsSlice.reducer

