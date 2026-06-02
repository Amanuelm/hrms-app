import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { jobApi } from '../../api/mockApi';

export const fetchJobs = createAsyncThunk(
  'jobs/fetchJobs',
  async ({ page = 1, pageSize = 10 }) => {
    const response = await jobApi.getJobs({ page, pageSize });
    return response;
  }
);

export const addJob = createAsyncThunk(
  'jobs/addJob',
  async (jobData) => {
    const response = await jobApi.addJob(jobData);
    return response;
  }
);

const jobSlice = createSlice({
  name: 'jobs',
  initialState: {
    list: [],
    totalCount: 0,
    currentPage: 1,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.currentPage = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addJob.fulfilled, (state, action) => {
        if (state.currentPage === 1) {
          state.list.unshift(action.payload);
          if (state.list.length > 10) state.list.pop();
        }
        state.totalCount += 1;
      });
  },
});

export const { setPage } = jobSlice.actions;
export default jobSlice.reducer;
