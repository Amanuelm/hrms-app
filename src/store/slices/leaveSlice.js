import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { leaveApi } from '../../api/mockApi';

export const fetchLeaves = createAsyncThunk(
  'leave/fetchLeaves',
  async ({ page = 1, pageSize = 10 }) => {
    const response = await leaveApi.getLeaves({ page, pageSize });
    return response;
  }
);

const leaveSlice = createSlice({
  name: 'leave',
  initialState: {
    list: [],
    totalCount: 0,
    currentPage: 1,
    status: 'idle',
    error: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.currentPage = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaves.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchLeaves.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setPage } = leaveSlice.actions;
export default leaveSlice.reducer;
