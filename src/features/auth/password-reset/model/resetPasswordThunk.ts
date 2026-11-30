import { createAsyncThunk } from "@reduxjs/toolkit";
import { resetPassword } from "../api/resetPassword";
import { FirebaseError } from "firebase/app";


export const resetPasswordThunk = createAsyncThunk<void, string, { rejectValue: string }>(
  'auth/resetPassword',
  async (email, { rejectWithValue }) => {
    try {
      await resetPassword(email)
      return
    } catch (error) {
      if (error instanceof FirebaseError) {
        return rejectWithValue(error.code)
      }

      return rejectWithValue('auth/unknown-error')
    }
  }
)