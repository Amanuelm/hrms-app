import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { employeeApi } from '../../api/mockApi';

export const fetchEmployees = createAsyncThunk(
  'employees/fetchEmployees',
  async ({ page = 1, pageSize = 5 }) => {
    const response = await employeeApi.getEmployees({ page, pageSize });
    return response;
  }
);

export const addEmployee = createAsyncThunk(
  'employees/addEmployee',
  async (employeeData) => {
    const response = await employeeApi.addEmployee(employeeData);
    return response;
  }
);

const employeeSlice = createSlice({
  name: 'employees',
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
      .addCase(fetchEmployees.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addEmployee.fulfilled, (state, action) => {
        // Simple optimistic update: just refetch or insert at top if on page 1
        if (state.currentPage === 1) {
          state.list.unshift(action.payload);
          // Keep pageSize at 5 if we want, but for simplicity just add it
          if (state.list.length > 5) state.list.pop();
        }
        state.totalCount += 1;
      });
  },
});

export const { setPage } = employeeSlice.actions;
export default employeeSlice.reducer;
