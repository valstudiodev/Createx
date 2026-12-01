import { configureStore } from "@reduxjs/toolkit";
import courseReducer from "@/entities/course/model/courseSlice";
import postReducer from "@/entities/post/model/postSlice";
import eventReducer from "@/entities/event/model/eventSlice";
import authReducer from "@/features/auth/model/authSlice";
import authModalReducer from "@/widgets/auth-modal/model/authModalSlice";
import initializationReducer from "@/app/model/appInitialization/appInitializationSlice";

export const store = configureStore({
  reducer: {
    courses: courseReducer,
    posts: postReducer,
    events: eventReducer,
    auth: authReducer,
    authModal: authModalReducer,
    initialization: initializationReducer,
  }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;