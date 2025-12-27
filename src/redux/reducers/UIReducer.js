import { createSlice, createAction } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  isInternetConnected: true,
};


// REDUCER
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showLoader: (state, action) => {
      state.isLoading = action.payload; 
    },
    changeInternetConnectivityState: (state, action) => {
      state.isInternetConnected = action.payload;
    },
  },
});

// ACTIONS
export const { showLoader, changeInternetConnectivityState } = uiSlice.actions;


export default UIReducer = uiSlice.reducer
