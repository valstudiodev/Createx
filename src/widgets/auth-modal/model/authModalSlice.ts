import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthModalState, AuthModalType } from "./authModal.types";


const initialState: AuthModalState = {
  type: null,
  redirectTo: null
}

interface OpenAuthModalPayload {
  type: Exclude<AuthModalType, null>;
  redirectTo?: string | null;
}

const authModalSlice = createSlice({
  name: 'authModal',
  initialState,
  reducers: {
    openAuthModal: (
      state,
      action: PayloadAction<OpenAuthModalPayload>
    ) => {
      state.type = action.payload.type
      state.redirectTo = action.payload.redirectTo ?? null
    },

    closeAuthModalAction: (state) => {
      state.type = null;
      state.redirectTo = null
    }
  }
})

export const { openAuthModal, closeAuthModalAction } = authModalSlice.actions
export default authModalSlice.reducer