import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  getCartData: {
    products: [],
    itemTotal: 0,
    deliveryCharge: 30,
    subTotal: 0,
    total: 0,
  },
};


// Create a slice
const CartSlice = createSlice({
  name: 'cart', // Name of the slice
  initialState, // Initial state
  reducers: {
    saveGetCartData: (state, action) => {
      state.getCartData = action.payload;
    },
  },
});


// Export actions
export const { saveGetCartData } = CartSlice.actions;

export default cartReducer = CartSlice.reducer;

