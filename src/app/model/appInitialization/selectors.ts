import { RootState } from "@/app/store/store";

export const selectIsInitialized = (state: RootState): boolean =>
  state.initialization.isInitialized;

export const selectIsInitializing = (state: RootState): boolean =>
  state.initialization.isInitializing;