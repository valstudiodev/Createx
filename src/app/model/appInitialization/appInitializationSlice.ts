import { createSlice } from '@reduxjs/toolkit';

import { initializeApp } from '@/app/model/appInitialization/appInitializationThunk';

interface InitializationState {
  isInitialized: boolean;
  isInitializing: boolean;
  progress: number;
}

const initialState: InitializationState = {
  isInitialized: false,
  isInitializing: false,
  progress: 0,
};

export const initializationSlice = createSlice({
  name: 'initialization',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(initializeApp.pending, (state) => {
        state.isInitializing = true;
      })
      .addCase(initializeApp.fulfilled, (state) => {
        state.isInitializing = false;
        state.isInitialized = true;
      })
      .addCase(initializeApp.rejected, (state) => {
        state.isInitializing = false;
        state.isInitialized = true;
      });
  },
});

export default initializationSlice.reducer;