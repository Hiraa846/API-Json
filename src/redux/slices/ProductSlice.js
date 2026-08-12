import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import ENDPOINTS from "../../api/Endpoints";
export const getProducts = createAsyncThunk(
  "Product/getProducts",

  async () => {
    const response = await fetch(ENDPOINTS.products);

    if (!response.ok) {
      throw new Error("Products fetch nahi ho sake");
    }

    const data = await response.json();

    return data.products;
  }
);

const ProductSlice = createSlice({
  name: "products",

  initialState: {
    products: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default ProductSlice.reducer;