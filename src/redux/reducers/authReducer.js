import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userData: null,
  token: null,
  currentLocation: null
};


// Create a slice
const AuthSlice = createSlice({
  name: 'auth', // Name of the slice
  initialState, // Initial state
  reducers: {
    saveUserData: (state, action) => {
      state.userData = action.payload;
    },
    saveToken: (state, action) => {
      state.token = action.payload;
    },
    saveCurrentLocation: (state, action) => {
      state.currentLocation = action.payload;
    },
  },
});


// Export actions
export const { saveUserData, saveToken, saveCurrentLocation } = AuthSlice.actions;

export default authReducer = AuthSlice.reducer;

