import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { payrollApi } from '../../api/mockApi';

export const fetchPayroll = createAsyncThunk(
  'payroll/fetchPayroll',
  async ({ page = 1, pageSize = 10 }) => {
    const response = await payrollApi.getPayroll({ page, pageSize });
    return response;
  }
);

const payrollSlice = createSlice({
  name: 'payroll',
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
      .addCase(fetchPayroll.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPayroll.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchPayroll.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setPage } = payrollSlice.actions;
export default payrollSlice.reducer;
