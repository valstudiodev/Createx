import { RootState } from "@/app/store/store";

export const selectInitializationProgress = (
  state: RootState
): number => state.initialization.progress;