import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '@/services/api';
import { Category, Product } from '@/types';

interface ProductState {
  categories: Category[];
  products: Product[];
  loading: boolean;
}

const initialState: ProductState = { categories: [], products: [], loading: false };

export const fetchHomeData = createAsyncThunk('products/home', async () => {
  const [categories, products] = await Promise.all([api.get<Category[]>('/categories'), api.get<Product[]>('/products')]);
  return { categories: categories.data, products: products.data };
});

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeData.pending, (state) => { state.loading = true; })
      .addCase(fetchHomeData.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.categories;
        state.products = action.payload.products;
      })
      .addCase(fetchHomeData.rejected, (state) => { state.loading = false; });
  }
});

export default productSlice.reducer;
