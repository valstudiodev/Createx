import { RootState } from "@/app/store/store";


export const selectAuthModalType = (state: RootState) => state.authModal.type
export const selectAuthModalRedirectTo = (state: RootState) => state.authModal.redirectTo