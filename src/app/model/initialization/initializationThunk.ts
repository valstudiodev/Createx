import { createAsyncThunk } from '@reduxjs/toolkit';

import { fetchCourses } from '@/entities/course/model/courseThunk';
import { fetchLatestEvents } from '@/entities/event/model/eventThunk';
import { fetchLatestPosts } from '@/entities/post/model/postThunk';

export const initializeApp = createAsyncThunk(
  'app/initialize',
  async (_, { dispatch }) => {
    await Promise.allSettled([
      dispatch(fetchCourses()).unwrap(),
      dispatch(fetchLatestEvents()).unwrap(),
      dispatch(fetchLatestPosts()).unwrap(),
    ]);
  }
);