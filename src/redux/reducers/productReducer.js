import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  getAllProducts: null,
};


// Create a slice
const ProductSlice = createSlice({
  name: 'product', // Name of the slice
  initialState, // Initial state
  reducers: {
    saveGetAllProducts: (state, action) => {
      state.getAllProducts = action.payload;
    },
  },
});


// Export actions
export const { saveGetAllProducts } = ProductSlice.actions;

export default productReducer = ProductSlice.reducer;

