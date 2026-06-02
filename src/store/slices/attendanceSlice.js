import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { attendanceApi } from '../../api/mockApi';

export const fetchAttendance = createAsyncThunk(
  'attendance/fetchAttendance',
  async ({ page = 1, pageSize = 10 }) => {
    const response = await attendanceApi.getAttendance({ page, pageSize });
    return response;
  }
);

const attendanceSlice = createSlice({
  name: 'attendance',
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
      .addCase(fetchAttendance.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchAttendance.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setPage } = attendanceSlice.actions;
export default attendanceSlice.reducer;
