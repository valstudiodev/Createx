import { createAction } from '@reduxjs/toolkit';

export const setInitializationProgress = createAction<number>(
  'initialization/setProgress'
);