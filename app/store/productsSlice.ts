import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import { getProductById, getProducts, apiCreateProduct, apiUpdateProduct, apiDeleteProduct} from '../services/api'


export interface Product {
  id?: string
  name: string
  price: number
  rating?: number
  image: string
  description?: string
  category?: string
  videoId?: string
  stock?: number
  trending?: boolean
  foryou?: boolean

}

interface ProductsState {
  list: Product[]
  selectedProduct: Product | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: ProductsState = {
  list: [],
  selectedProduct: null,
  status: 'loading',
  error: null,
}

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const products = await getProducts();
  return products;
});

export const fetchProductById = createAsyncThunk('products/fetchProductById', async (id: String) => {
  const product = await getProductById(id);
  return product;
});


export const createProduct = createAsyncThunk('products/createProduct', async (newProduct: Product) => {
    const product = await apiCreateProduct(newProduct);
    return product;
  }
);

// Action to delete a product


export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async (updatedProduct: Product, { rejectWithValue }) => {
    const product = await apiUpdateProduct(updatedProduct);
    return product;
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: string, { rejectWithValue }) => {
      await apiDeleteProduct(id);
      return id;
  }
);


export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedProduct: (state, action: PayloadAction<String>) => {
      state.selectedProduct = state.list.find(product => product.id === action.payload) || null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || null
      })
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.selectedProduct = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || null
      })
  },
})

export const { setSelectedProduct } = productsSlice.actions

export default productsSlice.reducer

