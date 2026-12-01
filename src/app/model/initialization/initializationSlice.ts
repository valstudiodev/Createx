import { createSlice } from '@reduxjs/toolkit';

import { initializeApp } from './initializationThunk';

interface InitializationState {
  isInitialized: boolean;
}

const initialState: InitializationState = {
  isInitialized: false,
};

export const initializationSlice = createSlice({
  name: 'initialization',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(initializeApp.fulfilled, (state) => {
      state.isInitialized = true;
    });

    builder.addCase(initializeApp.rejected, (state) => {
      state.isInitialized = true;
    });
  },
});

export default initializationSlice.reducer;